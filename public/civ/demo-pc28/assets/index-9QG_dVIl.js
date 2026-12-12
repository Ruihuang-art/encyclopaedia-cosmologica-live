(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kl="170",bs={ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$f=0,su=1,Jf=2,Du=1,Qf=2,ui=3,Wn=0,hn=1,cn=2,ni=0,ts=1,Xn=2,au=3,ru=4,Iu=5,Ji=100,ep=101,tp=102,np=103,ip=104,Nu=200,Fu=201,sp=202,ap=203,Vo=204,Pa=205,rp=206,op=207,lp=208,cp=209,up=210,hp=211,dp=212,fp=213,pp=214,Go=0,Wo=1,Xo=2,Ps=3,jo=4,qo=5,Yo=6,Ko=7,Uu=0,mp=1,gp=2,Fi=0,Ou=1,ku=2,Bu=3,Bl=4,vp=5,zu=6,Hu=7,ou="attached",_p="detached",Vu=300,Ls=301,Ds=302,Zo=303,$o=304,zr=306,vi=1e3,ti=1001,Rr=1002,St=1003,Gu=1004,Sa=1005,Pt=1006,_r=1007,zn=1008,Ln=1009,Wu=1010,Xu=1011,La=1012,zl=1013,_i=1014,Cn=1015,bn=1016,Hl=1017,Vl=1018,Is=1020,ju=35902,qu=1021,Yu=1022,en=1023,Ku=1024,Zu=1025,Ts=1026,Ns=1027,Hr=1028,Gl=1029,$u=1030,Wl=1031,Xl=1033,xr=33776,Mr=33777,yr=33778,Sr=33779,Jo=35840,Qo=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,al=37808,rl=37809,ol=37810,ll=37811,cl=37812,ul=37813,hl=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,vl=37820,_l=37821,br=36492,xl=36494,Ml=36495,Ju=36283,yl=36284,Sl=36285,bl=36286,Da=2300,Ia=2301,Bo=2302,lu=2400,cu=2401,uu=2402,xp=2500,Mp=0,Qu=1,Tl=2,yp=3200,eh=3201,th=0,Sp=1,Bn="",Ut="srgb",fn="srgb-linear",Vr="linear",ut="srgb",_s=7680,hu=519,bp=512,Tp=513,wp=514,nh=515,Ep=516,Ap=517,Rp=518,Cp=519,wl=35044,du="300 es",hi=2e3,Cr=2001;class os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qh=1234567;const Ta=Math.PI/180,Na=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(ih(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function r0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function o0(i,e){return i+Math.random()*(e-i)}function l0(i){return i*(.5-Math.random())}function c0(i){i!==void 0&&(qh=i);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u0(i){return i*Ta}function h0(i){return i*Na}function d0(i){return(i&i-1)===0&&i!==0}function f0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),u=r((e+n)/2),h=a((e-n)/2),d=r((e-n)/2),f=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ws={DEG2RAD:Ta,RAD2DEG:Na,generateUUID:ii,clamp:Ot,euclideanModulo:ih,mapLinear:e0,inverseLerp:t0,lerp:Tr,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:a0,randInt:r0,randFloat:o0,randFloatSpread:l0,seededRandom:c0,degToRad:u0,radToDeg:h0,isPowerOfTwo:d0,ceilPowerOfTwo:f0,floorPowerOfTwo:p0,setQuaternionFromProperEuler:m0,normalize:ft,denormalize:ei};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,n,s,a,r,o,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],y=s[4],M=s[7],E=s[2],w=s[5],b=s[8];return a[0]=r*x+o*_+l*E,a[3]=r*m+o*y+l*w,a[6]=r*p+o*M+l*b,a[1]=c*x+u*_+h*E,a[4]=c*m+u*y+h*w,a[7]=c*p+u*M+h*b,a[2]=d*x+f*_+g*E,a[5]=d*m+f*y+g*w,a[8]=d*p+f*M+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*a,f=c*a-r*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*r)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hc=new qe;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){const i=Pr("canvas");return i.style.display="block",i}const Yh={};function gr(i){i in Yh||(Yh[i]=!0,console.warn(i))}function g0(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function v0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(i.r=wa(i.r),i.g=wa(i.g),i.b=wa(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Kh=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],$h=[.3127,.329],Jh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[fn]:{primaries:Kh,whitePoint:$h,transfer:Vr,toXYZ:Jh,fromXYZ:Qh,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:Kh,whitePoint:$h,transfer:ut,toXYZ:Jh,fromXYZ:Qh,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});let ea;class Dp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ea===void 0&&(ea=Pr("canvas")),ea.width=e.width,ea.height=e.height;const n=ea.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ea}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ui(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let x0=0;class sh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(dc(s[r].image)):a.push(dc(s[r]))}else a=dc(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let M0=0;class zt extends os{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=ti,s=ti,a=Pt,r=zn,o=en,l=Ln,c=zt.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ii(),this.name="",this.source=new sh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Vu;zt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,s=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(f+1)/2,E=(p+1)/2,w=(u+d)/4,b=(h+x)/4,T=(g+m)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(y),s=w/n,a=b/n):M>E?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=w/s,a=T/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=b/a,s=T/a),this.set(n,s,a,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ip extends os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new sh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends Ip{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ah extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jl extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fu extends Yt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new jl(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class pn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),w=Math.atan2(E,p*_);m=Math.sin(m*w)/E,o=Math.sin(o*w)/E}const M=o*_;if(l=l*m+d*M,c=c*m+f*M,u=u*m+g*M,h=h*m+x*M,m===1-o){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(a/2),d=l(n/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),u=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+l*c+r*h-o*u,this.y=n+l*u+o*c-a*h,this.z=s+l*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fc=new F,ed=new pn;class Dn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Zn):Zn.fromBufferAttribute(a,r),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),eo.subVectors(this.max,er),ta.subVectors(e.a,er),na.subVectors(e.b,er),ia.subVectors(e.c,er),Vi.subVectors(na,ta),Gi.subVectors(ia,na),us.subVectors(ta,ia);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-us.z,us.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,us.z,0,-us.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-us.y,us.x,0];return!pc(t,ta,na,ia,eo)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,ta,na,ia,eo))?!1:(to.crossVectors(Vi,Gi),t=[to.x,to.y,to.z],pc(t,ta,na,ia,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Qr=new Dn,ta=new F,na=new F,ia=new F,Vi=new F,Gi=new F,us=new F,er=new F,eo=new F,to=new F,hs=new F;function pc(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){hs.fromArray(i,a);const o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const y0=new Dn,tr=new F,mc=new F;class Yn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):y0.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);const t=tr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(mc)),this.expandByPoint(tr.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new F,gc=new F,no=new F,Wi=new F,vc=new F,io=new F,_c=new F;class Ws{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(gc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(no),o=Wi.dot(this.direction),l=-Wi.dot(no),c=Wi.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-o,d=r*o-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gc).addScaledVector(no,d),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,a){vc.subVectors(t,e),io.subVectors(n,e),_c.crossVectors(vc,io);let r=this.direction.dot(_c),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Wi.subVectors(this.origin,e);const l=o*this.direction.dot(io.crossVectors(Wi,io));if(l<0)return null;const c=o*this.direction.dot(vc.cross(Wi));if(c<0||l+c>r)return null;const u=-o*Wi.dot(_c);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(e,t,n,s,a,r,o,l,c,u,h,d,f,g,x,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,a,r,o,l,c,u,h,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/sa.setFromMatrixColumn(e,0).length(),a=1/sa.setFromMatrixColumn(e,1).length(),r=1/sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const d=r*u,f=r*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*u,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,f=r*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=r*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,b0)}lookAt(e,t,n){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Xi.crossVectors(n,Tn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Xi.crossVectors(n,Tn)),Xi.normalize(),so.crossVectors(Tn,Xi),s[0]=Xi.x,s[4]=so.x,s[8]=Tn.x,s[1]=Xi.y,s[5]=so.y,s[9]=Tn.y,s[2]=Xi.z,s[6]=so.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],M=n[11],E=n[15],w=s[0],b=s[4],T=s[8],S=s[12],v=s[1],R=s[5],N=s[9],I=s[13],U=s[2],k=s[6],D=s[10],B=s[14],G=s[3],X=s[7],K=s[11],$=s[15];return a[0]=r*w+o*v+l*U+c*G,a[4]=r*b+o*R+l*k+c*X,a[8]=r*T+o*N+l*D+c*K,a[12]=r*S+o*I+l*B+c*$,a[1]=u*w+h*v+d*U+f*G,a[5]=u*b+h*R+d*k+f*X,a[9]=u*T+h*N+d*D+f*K,a[13]=u*S+h*I+d*B+f*$,a[2]=g*w+x*v+m*U+p*G,a[6]=g*b+x*R+m*k+p*X,a[10]=g*T+x*N+m*D+p*K,a[14]=g*S+x*I+m*B+p*$,a[3]=_*w+y*v+M*U+E*G,a[7]=_*b+y*R+M*k+E*X,a[11]=_*T+y*N+M*D+E*K,a[15]=_*S+y*I+M*B+E*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+a*l*h-s*c*h-a*o*d+n*c*d+s*o*f-n*l*f)+x*(+t*l*f-t*c*d+a*r*d-s*r*f+s*c*u-a*l*u)+m*(+t*c*h-t*o*f-a*r*h+n*r*f+a*o*u-n*c*u)+p*(-s*o*u-t*l*h+t*o*d+s*r*h-n*r*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,y=g*d*c-u*m*c-g*l*f+r*m*f+u*l*p-r*d*p,M=u*x*c-g*h*c+g*o*f-r*x*f-u*o*p+r*h*p,E=g*h*l-u*x*l-g*o*d+r*x*d+u*o*m-r*h*m,w=t*_+n*y+s*M+a*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=_*b,e[1]=(x*d*a-h*m*a-x*s*f+n*m*f+h*s*p-n*d*p)*b,e[2]=(o*m*a-x*l*a+x*s*c-n*m*c-o*s*p+n*l*p)*b,e[3]=(h*l*a-o*d*a-h*s*c+n*d*c+o*s*f-n*l*f)*b,e[4]=y*b,e[5]=(u*m*a-g*d*a+g*s*f-t*m*f-u*s*p+t*d*p)*b,e[6]=(g*l*a-r*m*a-g*s*c+t*m*c+r*s*p-t*l*p)*b,e[7]=(r*d*a-u*l*a+u*s*c-t*d*c-r*s*f+t*l*f)*b,e[8]=M*b,e[9]=(g*h*a-u*x*a-g*n*f+t*x*f+u*n*p-t*h*p)*b,e[10]=(r*x*a-g*o*a+g*n*c-t*x*c-r*n*p+t*o*p)*b,e[11]=(u*o*a-r*h*a-u*n*c+t*h*c+r*n*f-t*o*f)*b,e[12]=E*b,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*b,e[14]=(g*o*s-r*x*s-g*n*l+t*x*l+r*n*m-t*o*m)*b,e[15]=(r*h*s-u*o*s+u*n*l-t*h*l-r*n*d+t*o*d)*b,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,h=o+o,d=a*c,f=a*u,g=a*h,x=r*u,m=r*h,p=o*h,_=l*c,y=l*u,M=l*h,E=n.x,w=n.y,b=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+y)*b,s[9]=(m-_)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=sa.set(s[0],s[1],s[2]).length();const r=sa.set(s[4],s[5],s[6]).length(),o=sa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const c=1/a,u=1/r,h=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=hi){const l=this.elements,c=2*a/(t-e),u=2*a/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(o===hi)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Cr)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=hi){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(r-a),d=(t+e)*c,f=(n+s)*u;let g,x;if(o===hi)g=(r+a)*h,x=-2*h;else if(o===Cr)g=a*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const sa=new F,$n=new we,S0=new F(0,0,0),b0=new F(1,1,1),Xi=new F,so=new F,Tn=new F,td=new we,nd=new pn;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let T0=0;const id=new F,aa=new pn,wi=new we,ao=new F,nr=new F,w0=new F,E0=new pn,sd=new F(1,0,0),ad=new F(0,1,0),rd=new F(0,0,1),od={type:"added"},A0={type:"removed"},ra={type:"childadded",child:null},xc={type:"childremoved",child:null};class bt extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new F,t=new In,n=new pn,s=new F(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new qe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(nr,ao,this.up):wi.lookAt(ao,nr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(wi),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),ra.child=e,this.dispatchEvent(ra),ra.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A0),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}bt.DEFAULT_UP=new F(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new F,Ei=new F,Mc=new F,Ai=new F,oa=new F,la=new F,ld=new F,yc=new F,Sc=new F,bc=new F,Tc=new it,wc=new it,Ec=new it;class Sn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Jn.subVectors(s,t),Ei.subVectors(n,t),Mc.subVectors(e,t);const r=Jn.dot(Jn),o=Jn.dot(Ei),l=Jn.dot(Mc),c=Ei.dot(Ei),u=Ei.dot(Mc),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(r*u-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Tc.setScalar(0),wc.setScalar(0),Ec.setScalar(0),Tc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Tc,a.x),r.addScaledVector(wc,a.y),r.addScaledVector(Ec,a.z),r}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ei.subVectors(e,t),Jn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;oa.subVectors(s,n),la.subVectors(a,n),yc.subVectors(e,n);const l=oa.dot(yc),c=la.dot(yc);if(l<=0&&c<=0)return t.copy(n);Sc.subVectors(e,s);const u=oa.dot(Sc),h=la.dot(Sc);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(n).addScaledVector(oa,r);bc.subVectors(e,a);const f=oa.dot(bc),g=la.dot(bc);if(g>=0&&f<=g)return t.copy(a);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(la,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return ld.subVectors(a,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(ld,o);const p=1/(m+x+d);return r=x*p,o=d*p,t.copy(n).addScaledVector(oa,r).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=ih(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Ac(r,a,e+1/3),this.g=Ac(r,a,e),this.b=Ac(r,a,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=Np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return et.fromWorkingColorSpace(on.copy(this),e),Math.round(Ot(on.r*255,0,255))*65536+Math.round(Ot(on.g*255,0,255))*256+Math.round(Ot(on.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(on.copy(this),t);const n=on.r,s=on.g,a=on.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ut){et.fromWorkingColorSpace(on.copy(this),e);const t=on.r,n=on.g,s=on.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(ro);const n=Tr(ji.h,ro.h,t),s=Tr(ji.s,ro.s,t),a=Tr(ji.l,ro.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new De;De.NAMES=Np;let R0=0;class Gn extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ii(),this.name="",this.blending=ts,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Pa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends Gn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new F,oo=new ve;class _t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),a=ft(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}}class rh extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oh extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Tt extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let C0=0;const On=new we,Rc=new bt,ca=new F,wn=new Dn,ir=new Dn,$t=new F;class xt extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?oh:rh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Tt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];wn.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ir.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(wn.min,ir.min),wn.expandByPoint($t),$t.addVectors(wn.max,ir.max),wn.expandByPoint($t)):(wn.expandByPoint(ir.min),wn.expandByPoint(ir.max))}wn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)$t.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared($t));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$t.fromBufferAttribute(o,c),l&&(ca.fromBufferAttribute(e,c),$t.add(ca)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new F,l[T]=new F;const c=new F,u=new F,h=new F,d=new ve,f=new ve,g=new ve,x=new F,m=new F;function p(T,S,v){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),d.fromBufferAttribute(a,T),f.fromBufferAttribute(a,S),g.fromBufferAttribute(a,v),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[T].add(x),o[S].add(x),o[v].add(x),l[T].add(m),l[S].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,S=_.length;T<S;++T){const v=_[T],R=v.start,N=v.count;for(let I=R,U=R+N;I<U;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new F,M=new F,E=new F,w=new F;function b(T){E.fromBufferAttribute(s,T),w.copy(E);const S=o[T];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),M.crossVectors(w,S);const R=M.dot(l[T])<0?-1:1;r.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,S=_.length;T<S;++T){const v=_[T],R=v.start,N=v.count;for(let I=R,U=R+N;I<U;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new _t(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cd=new we,ds=new Ws,lo=new Yn,ud=new F,co=new F,uo=new F,ho=new F,Cc=new F,fo=new F,hd=new F,po=new F;class Bt extends bt{constructor(e=new xt,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){fo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(Cc.fromBufferAttribute(h,e),r?fo.addScaledVector(Cc,u):fo.addScaledVector(Cc.sub(t),u))}t.add(fo)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(a),ds.copy(e.ray).recast(e.near),!(lo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(lo,ud)===null||ds.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(cd.copy(a).invert(),ds.copy(e.ray).applyMatrix4(cd),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,E=y;M<E;M+=3){const w=o.getX(M),b=o.getX(M+1),T=o.getX(M+2);s=mo(this,p,e,n,c,u,h,w,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=mo(this,r,e,n,c,u,h,_,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,E=y;M<E;M+=3){const w=M,b=M+1,T=M+2;s=mo(this,p,e,n,c,u,h,w,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const _=m,y=m+1,M=m+2;s=mo(this,r,e,n,c,u,h,_,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function P0(i,e,t,n,s,a,r,o){let l;if(e.side===hn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Wn,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,co),i.getVertexPosition(l,uo),i.getVertexPosition(c,ho);const u=P0(i,e,t,n,co,uo,ho,hd);if(u){const h=new F;Sn.getBarycoord(hd,co,uo,ho,h),s&&(u.uv=Sn.getInterpolatedAttribute(s,o,l,c,h,new ve)),a&&(u.uv1=Sn.getInterpolatedAttribute(a,o,l,c,h,new ve)),r&&(u.normal=Sn.getInterpolatedAttribute(r,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};Sn.getNormal(co,uo,ho,d.normal),u.face=d,u.barycoord=h}return u}class Xs extends xt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2));function g(x,m,p,_,y,M,E,w,b,T,S){const v=M/b,R=E/T,N=M/2,I=E/2,U=w/2,k=b+1,D=T+1;let B=0,G=0;const X=new F;for(let K=0;K<D;K++){const $=K*R-I;for(let re=0;re<k;re++){const xe=re*v-N;X[x]=xe*_,X[m]=$*y,X[p]=U,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(re/b),h.push(1-K/T),B+=1}}for(let K=0;K<T;K++)for(let $=0;$<b;$++){const re=d+$+k*K,xe=d+$+k*(K+1),Z=d+($+1)+k*(K+1),ee=d+($+1)+k*K;l.push(re,xe,ee),l.push(xe,Z,ee),G+=6}o.addGroup(f,G,S),f+=G,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fa(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){const e={};for(let t=0;t<i.length;t++){const n=Fa(i[t]);for(const s in n)e[s]=n[s]}return e}function L0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Fs={clone:Fa,merge:vn};var D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class It extends Gn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fa(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lh extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new F,dd=new ve,fd=new ve;class ln extends lh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ua=-90,ha=1;class Up extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ua,ha,e,t);s.layers=this.layers,this.add(s);const a=new ln(ua,ha,e,t);a.layers=this.layers,this.add(a);const r=new ln(ua,ha,e,t);r.layers=this.layers,this.add(r);const o=new ln(ua,ha,e,t);o.layers=this.layers,this.add(o);const l=new ln(ua,ha,e,t);l.layers=this.layers,this.add(l);const c=new ln(ua,ha,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ch extends zt{constructor(e,t,n,s,a,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ls,super(e,t,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Op extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ch(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),a=new It({name:"CubemapFromEquirect",uniforms:Fa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ni});a.uniforms.tEquirect.value=t;const r=new Bt(s,a),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=Pt),new Up(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const Pc=new F,N0=new F,F0=new qe;class Pi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Pc.subVectors(n,t).cross(N0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||F0.getNormalMatrix(e),s=this.coplanarPoint(Pc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new Yn,go=new F;class Yl{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,a=new Pi,r=new Pi){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],_=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-a,d-c,m-f,M-p).normalize(),n[1].setComponents(l+a,d+c,m+f,M+p).normalize(),n[2].setComponents(l+r,d+u,m+g,M+_).normalize(),n[3].setComponents(l-r,d-u,m-g,M-_).normalize(),n[4].setComponents(l-o,d-h,m-x,M-y).normalize(),t===hi)n[5].setComponents(l+o,d+h,m+x,M+y).normalize();else if(t===Cr)n[5].setComponents(o,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kp(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function U0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class Us extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const _=p*d-r;for(let y=0;y<c;y++){const M=y*h-a;g.push(M,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const y=_+c*p,M=_+c*(p+1),E=_+1+c*(p+1),w=_+1+c*p;f.push(y,M,w),f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.width,e.height,e.widthSegments,e.heightSegments)}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`struct PhysicalMaterial {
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
}`,Ug=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Gv=`#if DEPTH_PACKING == 3200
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
}`,Wv=`#define DISTANCE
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
}`,Xv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 diffuse;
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
}`,Jv=`#define LAMBERT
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
}`,Qv=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:O0,alphahash_pars_fragment:k0,alphamap_fragment:B0,alphamap_pars_fragment:z0,alphatest_fragment:H0,alphatest_pars_fragment:V0,aomap_fragment:G0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:j0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:K0,iridescence_fragment:Z0,bumpmap_pars_fragment:$0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:eg,clipping_planes_vertex:tg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:ag,common:rg,cube_uv_reflection_fragment:og,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:ug,emissivemap_fragment:hg,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:vg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Cg,envmap_vertex:xg,fog_vertex:Mg,fog_pars_vertex:yg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:wg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:Ug,lights_fragment_maps:Og,lights_fragment_end:kg,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Vg,map_fragment:Gg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:jg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:Kg,morphcolor_vertex:Zg,morphnormal_vertex:$g,morphtarget_pars_vertex:Jg,morphtarget_vertex:Qg,normal_fragment_begin:ev,normal_fragment_maps:tv,normal_pars_fragment:nv,normal_pars_vertex:iv,normal_vertex:sv,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:rv,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:lv,iridescence_pars_fragment:cv,opaque_fragment:uv,packing:hv,premultiplied_alpha_fragment:dv,project_vertex:fv,dithering_fragment:pv,dithering_pars_fragment:mv,roughnessmap_fragment:gv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:xv,shadowmap_vertex:Mv,shadowmask_pars_fragment:yv,skinbase_vertex:Sv,skinning_pars_vertex:bv,skinning_vertex:Tv,skinnormal_vertex:wv,specularmap_fragment:Ev,specularmap_pars_fragment:Av,tonemapping_fragment:Rv,tonemapping_pars_fragment:Cv,transmission_fragment:Pv,transmission_pars_fragment:Lv,uv_pars_fragment:Dv,uv_pars_vertex:Iv,uv_vertex:Nv,worldpos_vertex:Fv,background_vert:Uv,background_frag:Ov,backgroundCube_vert:kv,backgroundCube_frag:Bv,cube_vert:zv,cube_frag:Hv,depth_vert:Vv,depth_frag:Gv,distanceRGBA_vert:Wv,distanceRGBA_frag:Xv,equirect_vert:jv,equirect_frag:qv,linedashed_vert:Yv,linedashed_frag:Kv,meshbasic_vert:Zv,meshbasic_frag:$v,meshlambert_vert:Jv,meshlambert_frag:Qv,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:a_,meshphysical_vert:r_,meshphysical_frag:o_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:u_,points_frag:h_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},be={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:vn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:vn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:vn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:vn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:vn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:vn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:vn([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:vn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:vn([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:vn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:vn([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:vn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:vn([be.lights,be.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Qn.physical={uniforms:vn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const vo={r:0,b:0,g:0},ps=new In,g_=new we;function v_(i,e,t,n,s,a,r){const o=new De(0);let l=a===!0?0:1,c,u,h=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1;const M=g(_);M===null?p(o,l):M&&M.isColor&&(p(M,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===zr)?(u===void 0&&(u=new Bt(new Xs(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Fa(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(ps)),u.material.toneMapped=et.getTransfer(M.colorSpace)!==ut,(h!==M||d!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Bt(new Us(2,2),new It({name:"BackgroundMaterial",uniforms:Fa(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(vo,Fp(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:m}}function __(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(v,R,N,I,U){let k=!1;const D=h(I,N,R);a!==D&&(a=D,c(a.object)),k=f(v,I,N,U),k&&g(v,I,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(v,R,N,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,R,N){const I=N.wireframe===!0;let U=n[v.id];U===void 0&&(U={},n[v.id]=U);let k=U[R.id];k===void 0&&(k={},U[R.id]=k);let D=k[I];return D===void 0&&(D=d(l()),k[I]=D),D}function d(v){const R=[],N=[],I=[];for(let U=0;U<t;U++)R[U]=0,N[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:I,object:v,attributes:{},index:null}}function f(v,R,N,I){const U=a.attributes,k=R.attributes;let D=0;const B=N.getAttributes();for(const G in B)if(B[G].location>=0){const K=U[G];let $=k[G];if($===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),K===void 0||K.attribute!==$||$&&K.data!==$.data)return!0;D++}return a.attributesNum!==D||a.index!==I}function g(v,R,N,I){const U={},k=R.attributes;let D=0;const B=N.getAttributes();for(const G in B)if(B[G].location>=0){let K=k[G];K===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));const $={};$.attribute=K,K&&K.data&&($.data=K.data),U[G]=$,D++}a.attributes=U,a.attributesNum=D,a.index=I}function x(){const v=a.newAttributes;for(let R=0,N=v.length;R<N;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){const N=a.newAttributes,I=a.enabledAttributes,U=a.attributeDivisors;N[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),U[v]!==R&&(i.vertexAttribDivisor(v,R),U[v]=R)}function _(){const v=a.newAttributes,R=a.enabledAttributes;for(let N=0,I=R.length;N<I;N++)R[N]!==v[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function y(v,R,N,I,U,k,D){D===!0?i.vertexAttribIPointer(v,R,N,U,k):i.vertexAttribPointer(v,R,N,I,U,k)}function M(v,R,N,I){x();const U=I.attributes,k=N.getAttributes(),D=R.defaultAttributeValues;for(const B in k){const G=k[B];if(G.location>=0){let X=U[B];if(X===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){const K=X.normalized,$=X.itemSize,re=e.get(X);if(re===void 0)continue;const xe=re.buffer,Z=re.type,ee=re.bytesPerElement,oe=Z===i.INT||Z===i.UNSIGNED_INT||X.gpuType===zl;if(X.isInterleavedBufferAttribute){const me=X.data,Se=me.stride,Fe=X.offset;if(me.isInstancedInterleavedBuffer){for(let He=0;He<G.locationSize;He++)p(G.location+He,me.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let He=0;He<G.locationSize;He++)m(G.location+He);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let He=0;He<G.locationSize;He++)y(G.location+He,$/G.locationSize,Z,K,Se*ee,(Fe+$/G.locationSize*He)*ee,oe)}else{if(X.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)p(G.location+me,X.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<G.locationSize;me++)m(G.location+me);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let me=0;me<G.locationSize;me++)y(G.location+me,$/G.locationSize,Z,K,$*ee,$/G.locationSize*me*ee,oe)}}else if(D!==void 0){const K=D[B];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}_()}function E(){T();for(const v in n){const R=n[v];for(const N in R){const I=R[N];for(const U in I)u(I[U].object),delete I[U];delete R[N]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const R=n[v.id];for(const N in R){const I=R[N];for(const U in I)u(I[U].object),delete I[U];delete R[N]}delete n[v.id]}function b(v){for(const R in n){const N=n[R];if(N[v.id]===void 0)continue;const I=N[v.id];for(const U in I)u(I[U].object),delete I[U];delete N[v.id]}}function T(){S(),r=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function x_(i,e,t){let n;function s(c){n=c}function a(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M_(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==en&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const T=b===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Cn&&!T)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:E,maxSamples:w}}function y_(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Pi,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||a&&!m)a?u(null):c();else{const _=a?0:n,y=_*4;let M=p.clippingState||null;l.value=M,M=u(g,d,y,f);for(let E=0;E!==y;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==x;++y,M+=4)r.copy(h[y]).applyMatrix4(_,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function S_(i){let e=new WeakMap;function t(r,o){return o===Zo?r.mapping=Ls:o===$o&&(r.mapping=Ds),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Zo||o===$o)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Op(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Os extends lh{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ba=4,pd=[.125,.215,.35,.446,.526,.582],Ms=20,Lc=new Os,md=new De;let Dc=null,Ic=0,Nc=0,Fc=!1;const xs=(1+Math.sqrt(5))/2,da=1/xs,gd=[new F(-xs,da,0),new F(xs,da,0),new F(-da,0,xs),new F(da,0,xs),new F(0,xs,-da),new F(0,xs,da),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class pu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Dc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Ic,Nc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:bn,format:en,colorSpace:fn,depthBuffer:!1},s=vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b_(a)),this._blurMaterial=T_(a,e,t)}return s}_compileMaterial(e){const t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,s){const o=new ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(md),u.toneMapping=Fi,u.autoClear=!1;const f=new di({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Bt(new Xs,f);let x=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(md),x=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;_o(s,_*y,p>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Bt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;_o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Lc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=gd[(s-a-1)%gd.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Bt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),x=a/g,m=isFinite(a)?1+Math.floor(u*x):Ms;m>Ms&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);const p=[];let _=0;for(let b=0;b<Ms;++b){const T=b/x,S=Math.exp(-T*T/2);p.push(S),b===0?_+=S:b<m&&(_+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const M=this._sizeLods[s],E=3*M*(s>y-ba?s-y+ba:0),w=4*(this._cubeSize-M);_o(t,E,w,3*M,2*M),l.setRenderTarget(t),l.render(h,Lc)}}function b_(i){const e=[],t=[],n=[];let s=i;const a=i-ba+1+pd.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-ba?l=pd[r-i+ba-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,T=w>2?0:-1,S=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];_.set(S,x*g*w),y.set(d,m*g*w);const v=[w,w,w,w,w,w];M.set(v,p*g*w)}const E=new xt;E.setAttribute("position",new _t(_,x)),E.setAttribute("uv",new _t(y,m)),E.setAttribute("faceIndex",new _t(M,p)),e.push(E),s>ba&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vd(i,e,t){const n=new Yt(i,e,t);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T_(i,e,t){const n=new Float32Array(Ms),s=new F(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function _d(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function xd(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function w_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zo||l===$o,u=l===Ls||l===Ds;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new pu(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new pu(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function E_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A_(i,e,t,n){const s={},a=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",r),delete s[d.id];const f=a.get(d);f&&(e.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let y=0,M=_.length;y<M;y+=3){const E=_[y+0],w=_[y+1],b=_[y+2];d.push(E,w,w,b,b,E)}}else if(g!==void 0){const _=g.array;x=g.version;for(let y=0,M=_.length/3-1;y<M;y+=3){const E=y+0,w=y+1,b=y+2;d.push(E,w,w,b,b,E)}}else return;const m=new(Pp(d)?oh:rh)(d,1);m.version=x;const p=a.get(h);p&&e.remove(p),a.set(h,m)}function u(h){const d=a.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function R_(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,a,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,a,d*r,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function C_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function P_(i,e,t){const n=new WeakMap,s=new it;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let v=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let E=o.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const b=new Float32Array(E*w*4*h),T=new ah(b,E,w,h);T.type=Cn,T.needsUpdate=!0;const S=M*4;for(let R=0;R<h;R++){const N=p[R],I=_[R],U=y[R],k=E*w*4*R;for(let D=0;D<N.count;D++){const B=D*S;g===!0&&(s.fromBufferAttribute(N,D),b[k+B+0]=s.x,b[k+B+1]=s.y,b[k+B+2]=s.z,b[k+B+3]=0),x===!0&&(s.fromBufferAttribute(I,D),b[k+B+4]=s.x,b[k+B+5]=s.y,b[k+B+6]=s.z,b[k+B+7]=0),m===!0&&(s.fromBufferAttribute(U,D),b[k+B+8]=s.x,b[k+B+9]=s.y,b[k+B+10]=s.z,b[k+B+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new ve(E,w)},n.set(o,d),o.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function L_(i,e,t,n){let s=new WeakMap;function a(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}class Lr extends zt{constructor(e,t,n,s,a,r,o,l,c,u=Ts){if(u!==Ts&&u!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ts&&(n=_i),n===void 0&&u===Ns&&(n=Is),super(null,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:St,this.minFilter=l!==void 0?l:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Bp=new zt,Md=new Lr(1,1),zp=new ah,Hp=new jl,Vp=new ch,yd=[],Sd=[],bd=new Float32Array(16),Td=new Float32Array(9),wd=new Float32Array(4);function Xa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=yd[s];if(a===void 0&&(a=new Float32Array(s),yd[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function D_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function U_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),Zt(t,n)}}function O_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),Zt(t,n)}}function k_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),Zt(t,n)}}function B_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function V_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function G_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function X_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Md.compareFunction=nh,a=Md):a=Bp,t.setTexture2D(e||a,s)}function Y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hp,s)}function K_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vp,s)}function Z_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function $_(i){switch(i){case 5126:return D_;case 35664:return I_;case 35665:return N_;case 35666:return F_;case 35674:return U_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return W_;case 36295:return X_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(i,e){i.uniform1fv(this.addr,e)}function Q_(i,e){const t=Xa(e,this.size,2);i.uniform2fv(this.addr,t)}function e1(i,e){const t=Xa(e,this.size,3);i.uniform3fv(this.addr,t)}function t1(i,e){const t=Xa(e,this.size,4);i.uniform4fv(this.addr,t)}function n1(i,e){const t=Xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i1(i,e){const t=Xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s1(i,e){const t=Xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a1(i,e){i.uniform1iv(this.addr,e)}function r1(i,e){i.uniform2iv(this.addr,e)}function o1(i,e){i.uniform3iv(this.addr,e)}function l1(i,e){i.uniform4iv(this.addr,e)}function c1(i,e){i.uniform1uiv(this.addr,e)}function u1(i,e){i.uniform2uiv(this.addr,e)}function h1(i,e){i.uniform3uiv(this.addr,e)}function d1(i,e){i.uniform4uiv(this.addr,e)}function f1(i,e,t){const n=this.cache,s=e.length,a=Kl(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Bp,a[r])}function p1(i,e,t){const n=this.cache,s=e.length,a=Kl(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Hp,a[r])}function m1(i,e,t){const n=this.cache,s=e.length,a=Kl(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Vp,a[r])}function g1(i,e,t){const n=this.cache,s=e.length,a=Kl(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||zp,a[r])}function v1(i){switch(i){case 5126:return J_;case 35664:return Q_;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return a1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return u1;case 36295:return h1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}class _1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}}class x1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v1(t.type)}}class M1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Uc=/(\w+)(\])?(\[|\.)?/g;function Ed(i,e){i.seq.push(e),i.map[e.id]=e}function y1(i,e,t){const n=i.name,s=n.length;for(Uc.lastIndex=0;;){const a=Uc.exec(n),r=Uc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ed(t,c===void 0?new _1(o,i,e):new x1(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new M1(o),Ed(t,h)),t=h}}}class zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);y1(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Ad(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const S1=37297;let b1=0;function T1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Rd=new qe;function w1(i){et._getMatrix(Rd,et.workingColorSpace,i);const e=`mat3( ${Rd.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+T1(i.getShaderSource(e),r)}else return s}function E1(i,e){const t=w1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function A1(i,e){let t;switch(e){case Ou:t="Linear";break;case ku:t="Reinhard";break;case Bu:t="Cineon";break;case Bl:t="ACESFilmic";break;case zu:t="AgX";break;case Hu:t="Neutral";break;case vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xo=new F;function R1(){et.getLuminanceCoefficients(xo);const i=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function P1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function vr(i){return i!==""}function Pd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(D1,N1)}const I1=new Map;function N1(i,e){let t=Ke[e];if(t===void 0){const n=I1.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(F1,U1)}function U1(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Id(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function O1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function k1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function z1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uu:e="ENVMAP_BLENDING_MULTIPLY";break;case mp:e="ENVMAP_BLENDING_MIX";break;case gp:e="ENVMAP_BLENDING_ADD";break}return e}function H1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function V1(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=O1(t),c=k1(t),u=B1(t),h=z1(t),d=H1(t),f=C1(t),g=P1(a),x=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),p.length>0&&(p+=`
`)):(m=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),p=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Fi?A1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,E1("linearToOutputTexel",t.outputColorSpace),R1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),r=mu(r),r=Pd(r,t),r=Ld(r,t),o=mu(o),o=Pd(o,t),o=Ld(o,t),r=Dd(r),o=Dd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+r,M=_+p+o,E=Ad(s,s.VERTEX_SHADER,y),w=Ad(s,s.FRAGMENT_SHADER,M);s.attachShader(x,E),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),I=s.getShaderInfoLog(E).trim(),U=s.getShaderInfoLog(w).trim();let k=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,w);else{const B=Cd(s,E,"vertex"),G=Cd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+B+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||U==="")&&(D=!1);D&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(E),s.deleteShader(w),T=new zo(s,x),S=L1(s,x)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,S1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}let G1=0;class W1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new X1(e),t.set(e,n)),n}}class X1{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}}function j1(i,e,t,n,s,a,r){const o=new ql,l=new W1,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,R,N,I){const U=N.fog,k=I.geometry,D=S.isMeshStandardMaterial?N.environment:null,B=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),G=B&&B.mapping===zr?B.image.height:null,X=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const K=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=K!==void 0?K.length:0;let re=0;k.morphAttributes.position!==void 0&&(re=1),k.morphAttributes.normal!==void 0&&(re=2),k.morphAttributes.color!==void 0&&(re=3);let xe,Z,ee,oe;if(X){const ot=Qn[X];xe=ot.vertexShader,Z=ot.fragmentShader}else xe=S.vertexShader,Z=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),oe=l.getFragmentShaderID(S);const me=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,Qe=!!S.map,Ye=!!S.matcap,lt=!!B,j=!!S.aoMap,Vt=!!S.lightMap,Ze=!!S.bumpMap,$e=!!S.normalMap,ke=!!S.displacementMap,ct=!!S.emissiveMap,Oe=!!S.metalnessMap,O=!!S.roughnessMap,C=S.anisotropy>0,Y=S.clearcoat>0,ae=S.dispersion>0,le=S.iridescence>0,J=S.sheen>0,Pe=S.transmission>0,de=C&&!!S.anisotropyMap,Re=Y&&!!S.clearcoatMap,je=Y&&!!S.clearcoatNormalMap,fe=Y&&!!S.clearcoatRoughnessMap,Le=le&&!!S.iridescenceMap,Be=le&&!!S.iridescenceThicknessMap,ze=J&&!!S.sheenColorMap,Ce=J&&!!S.sheenRoughnessMap,Je=!!S.specularMap,Xe=!!S.specularColorMap,pt=!!S.specularIntensityMap,W=Pe&&!!S.transmissionMap,Te=Pe&&!!S.thicknessMap,Q=!!S.gradientMap,se=!!S.alphaMap,Ae=S.alphaTest>0,ge=!!S.alphaHash,Ge=!!S.extensions;let yt=Fi;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(yt=i.toneMapping);const Gt={shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:xe,fragmentShader:Z,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:fn,alphaToCoverage:!!S.alphaToCoverage,map:Qe,matcap:Ye,envMap:lt,envMapMode:lt&&B.mapping,envMapCubeUVHeight:G,aoMap:j,lightMap:Vt,bumpMap:Ze,normalMap:$e,displacementMap:d&&ke,emissiveMap:ct,normalMapObjectSpace:$e&&S.normalMapType===Sp,normalMapTangentSpace:$e&&S.normalMapType===th,metalnessMap:Oe,roughnessMap:O,anisotropy:C,anisotropyMap:de,clearcoat:Y,clearcoatMap:Re,clearcoatNormalMap:je,clearcoatRoughnessMap:fe,dispersion:ae,iridescence:le,iridescenceMap:Le,iridescenceThicknessMap:Be,sheen:J,sheenColorMap:ze,sheenRoughnessMap:Ce,specularMap:Je,specularColorMap:Xe,specularIntensityMap:pt,transmission:Pe,transmissionMap:W,thicknessMap:Te,gradientMap:Q,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:se,alphaTest:Ae,alphaHash:ge,combine:S.combine,mapUv:Qe&&x(S.map.channel),aoMapUv:j&&x(S.aoMap.channel),lightMapUv:Vt&&x(S.lightMap.channel),bumpMapUv:Ze&&x(S.bumpMap.channel),normalMapUv:$e&&x(S.normalMap.channel),displacementMapUv:ke&&x(S.displacementMap.channel),emissiveMapUv:ct&&x(S.emissiveMap.channel),metalnessMapUv:Oe&&x(S.metalnessMap.channel),roughnessMapUv:O&&x(S.roughnessMap.channel),anisotropyMapUv:de&&x(S.anisotropyMap.channel),clearcoatMapUv:Re&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(S.sheenRoughnessMap.channel),specularMapUv:Je&&x(S.specularMap.channel),specularColorMapUv:Xe&&x(S.specularColorMap.channel),specularIntensityMapUv:pt&&x(S.specularIntensityMap.channel),transmissionMapUv:W&&x(S.transmissionMap.channel),thicknessMapUv:Te&&x(S.thicknessMap.channel),alphaMapUv:se&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&($e||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Qe||se),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Se,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:re,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Qe&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===ut,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===cn,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(v,S),y(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const v=g[S.type];let R;if(v){const N=Qn[v];R=Fs.clone(N.uniforms)}else R=S.uniforms;return R}function E(S,v){let R;for(let N=0,I=u.length;N<I;N++){const U=u[N];if(U.cacheKey===v){R=U,++R.usedTimes;break}}return R===void 0&&(R=new V1(i,v,S,a),u.push(R)),R}function w(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:T}}function q1(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fd(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){const p=r(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){const p=r(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Y1),n.length>1&&n.sort(d||Nd),s.length>1&&s.sort(d||Nd)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:u,sort:c}}function K1(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Fd,i.set(n,[r])):s>=a.length?(r=new Fd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new De};break;case"SpotLight":t={position:new F,direction:new F,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function $1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let J1=0;function Q1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ex(i){const e=new Z1,t=$1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,a=new we,r=new we;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,y=0,M=0,E=0,w=0,b=0;c.sort(Q1);for(let S=0,v=c.length;S<v;S++){const R=c[S],N=R.color,I=R.intensity,U=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*I,h+=N.g*I,d+=N.b*I;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],I);b++}else if(R.isDirectionalLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,G=t.get(R);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=D,f++}else if(R.isSpotLight){const D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(N).multiplyScalar(I),D.distance=U,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[x]=D;const B=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,B.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=B.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,M++}x++}else if(R.isRectAreaLight){const D=e.get(R);D.color.copy(N).multiplyScalar(I),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const B=R.shadow,G=t.get(R);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=D,g++}else if(R.isHemisphereLight){const D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(I),D.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,T.directionalLength=f,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=b,n.version=J1++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ud(i){const e=new ex(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function a(u){t.push(u)}function r(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function tx(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Ud(i),e.set(s,[o])):a>=r.length?(o=new Ud(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class hh extends Gn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gp extends Gn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`;function sx(i,e,t){let n=new Yl;const s=new ve,a=new ve,r=new it,o=new hh({depthPacking:eh}),l=new Gp,c={},u=t.maxTextureSize,h={[Wn]:hn,[hn]:Wn,[cn]:cn},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new xt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(w,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ni),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=p!==ui&&this.type===ui,U=p===ui&&this.type!==ui;for(let k=0,D=w.length;k<D;k++){const B=w[k],G=B.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const X=G.getFrameExtents();if(s.multiply(X),a.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/X.x),s.x=a.x*X.x,G.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/X.y),s.y=a.y*X.y,G.mapSize.y=a.y)),G.map===null||I===!0||U===!0){const $=this.type!==ui?{minFilter:St,magFilter:St}:{};G.map!==null&&G.map.dispose(),G.map=new Yt(s.x,s.y,$),G.map.texture.name=B.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const K=G.getViewportCount();for(let $=0;$<K;$++){const re=G.getViewport($);r.set(a.x*re.x,a.y*re.y,a.x*re.z,a.y*re.w),N.viewport(r),G.updateMatrices(B,$),n=G.getFrustum(),M(b,T,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===ui&&_(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,R)};function _(w,b){const T=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,T,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,T,f,x,null)}function y(w,b,T,S){let v=null;const R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)v=R;else if(v=T.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const N=v.uuid,I=b.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let k=U[I];k===void 0&&(k=v.clone(),U[I]=k,b.addEventListener("dispose",E)),v=k}if(v.visible=b.visible,v.wireframe=b.wireframe,S===ui?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=i.properties.get(v);N.light=T}return v}function M(w,b,T,S,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===ui)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const I=e.update(w),U=w.material;if(Array.isArray(U)){const k=I.groups;for(let D=0,B=k.length;D<B;D++){const G=k[D],X=U[G.materialIndex];if(X&&X.visible){const K=y(w,X,S,v);w.onBeforeShadow(i,w,b,T,I,K,G),i.renderBufferDirect(T,null,I,K,w,G),w.onAfterShadow(i,w,b,T,I,K,G)}}}else if(U.visible){const k=y(w,U,S,v);w.onBeforeShadow(i,w,b,T,I,k,null),i.renderBufferDirect(T,null,I,k,w,null),w.onAfterShadow(i,w,b,T,I,k,null)}}const N=w.children;for(let I=0,U=N.length;I<U;I++)M(N[I],b,T,S,v)}function E(w){w.target.removeEventListener("dispose",E);for(const T in c){const S=c[T],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const ax={[Go]:Wo,[Xo]:Yo,[jo]:Ko,[Ps]:qo,[Wo]:Go,[Yo]:Xo,[Ko]:jo,[qo]:Ps};function rx(i,e){function t(){let W=!1;const Te=new it;let Q=null;const se=new it(0,0,0,0);return{setMask:function(Ae){Q!==Ae&&!W&&(i.colorMask(Ae,Ae,Ae,Ae),Q=Ae)},setLocked:function(Ae){W=Ae},setClear:function(Ae,ge,Ge,yt,Gt){Gt===!0&&(Ae*=yt,ge*=yt,Ge*=yt),Te.set(Ae,ge,Ge,yt),se.equals(Te)===!1&&(i.clearColor(Ae,ge,Ge,yt),se.copy(Te))},reset:function(){W=!1,Q=null,se.set(-1,0,0,0)}}}function n(){let W=!1,Te=!1,Q=null,se=null,Ae=null;return{setReversed:function(ge){if(Te!==ge){const Ge=e.get("EXT_clip_control");Te?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const yt=Ae;Ae=null,this.setClear(yt)}Te=ge},getReversed:function(){return Te},setTest:function(ge){ge?me(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ge){Q!==ge&&!W&&(i.depthMask(ge),Q=ge)},setFunc:function(ge){if(Te&&(ge=ax[ge]),se!==ge){switch(ge){case Go:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ge}},setLocked:function(ge){W=ge},setClear:function(ge){Ae!==ge&&(Te&&(ge=1-ge),i.clearDepth(ge),Ae=ge)},reset:function(){W=!1,Q=null,se=null,Ae=null,Te=!1}}}function s(){let W=!1,Te=null,Q=null,se=null,Ae=null,ge=null,Ge=null,yt=null,Gt=null;return{setTest:function(ot){W||(ot?me(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ot){Te!==ot&&!W&&(i.stencilMask(ot),Te=ot)},setFunc:function(ot,mn,Fn){(Q!==ot||se!==mn||Ae!==Fn)&&(i.stencilFunc(ot,mn,Fn),Q=ot,se=mn,Ae=Fn)},setOp:function(ot,mn,Fn){(ge!==ot||Ge!==mn||yt!==Fn)&&(i.stencilOp(ot,mn,Fn),ge=ot,Ge=mn,yt=Fn)},setLocked:function(ot){W=ot},setClear:function(ot){Gt!==ot&&(i.clearStencil(ot),Gt=ot)},reset:function(){W=!1,Te=null,Q=null,se=null,Ae=null,ge=null,Ge=null,yt=null,Gt=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,M=null,E=null,w=null,b=new De(0,0,0),T=0,S=!1,v=null,R=null,N=null,I=null,U=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,B=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=B>=2);let X=null,K={};const $=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),xe=new it().fromArray($),Z=new it().fromArray(re);function ee(W,Te,Q,se){const Ae=new Uint8Array(4),ge=i.createTexture();i.bindTexture(W,ge),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Q;Ge++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Te+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return ge}const oe={};oe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(i.DEPTH_TEST),r.setFunc(Ps),Ze(!1),$e(su),me(i.CULL_FACE),j(ni);function me(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Se(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Fe(W,Te){return h[W]!==Te?(i.bindFramebuffer(W,Te),h[W]=Te,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Te),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function He(W,Te){let Q=f,se=!1;if(W){Q=d.get(Te),Q===void 0&&(Q=[],d.set(Te,Q));const Ae=W.textures;if(Q.length!==Ae.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ge=Ae.length;ge<Ge;ge++)Q[ge]=i.COLOR_ATTACHMENT0+ge;Q.length=Ae.length,se=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,se=!0);se&&i.drawBuffers(Q)}function Qe(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const Ye={[Ji]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};Ye[np]=i.MIN,Ye[ip]=i.MAX;const lt={[Nu]:i.ZERO,[Fu]:i.ONE,[sp]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[rp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function j(W,Te,Q,se,Ae,ge,Ge,yt,Gt,ot){if(W===ni){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),W!==Iu){if(W!==m||ot!==S){if((p!==Ji||M!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,M=Ji),ot)switch(W){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,y=null,E=null,w=null,b.set(0,0,0),T=0,m=W,S=ot}return}Ae=Ae||Te,ge=ge||Q,Ge=Ge||se,(Te!==p||Ae!==M)&&(i.blendEquationSeparate(Ye[Te],Ye[Ae]),p=Te,M=Ae),(Q!==_||se!==y||ge!==E||Ge!==w)&&(i.blendFuncSeparate(lt[Q],lt[se],lt[ge],lt[Ge]),_=Q,y=se,E=ge,w=Ge),(yt.equals(b)===!1||Gt!==T)&&(i.blendColor(yt.r,yt.g,yt.b,Gt),b.copy(yt),T=Gt),m=W,S=!1}function Vt(W,Te){W.side===cn?Se(i.CULL_FACE):me(i.CULL_FACE);let Q=W.side===hn;Te&&(Q=!Q),Ze(Q),W.blending===ts&&W.transparent===!1?j(ni):j(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),a.setMask(W.colorWrite);const se=W.stencilWrite;o.setTest(se),se&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ct(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(W){v!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),v=W)}function $e(W){W!==$f?(me(i.CULL_FACE),W!==R&&(W===su?i.cullFace(i.BACK):W===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),R=W}function ke(W){W!==N&&(D&&i.lineWidth(W),N=W)}function ct(W,Te,Q){W?(me(i.POLYGON_OFFSET_FILL),(I!==Te||U!==Q)&&(i.polygonOffset(Te,Q),I=Te,U=Q)):Se(i.POLYGON_OFFSET_FILL)}function Oe(W){W?me(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function O(W){W===void 0&&(W=i.TEXTURE0+k-1),X!==W&&(i.activeTexture(W),X=W)}function C(W,Te,Q){Q===void 0&&(X===null?Q=i.TEXTURE0+k-1:Q=X);let se=K[Q];se===void 0&&(se={type:void 0,texture:void 0},K[Q]=se),(se.type!==W||se.texture!==Te)&&(X!==Q&&(i.activeTexture(Q),X=Q),i.bindTexture(W,Te||oe[W]),se.type=W,se.texture=Te)}function Y(){const W=K[X];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(W){xe.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),xe.copy(W))}function Ce(W){Z.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function Je(W,Te){let Q=c.get(Te);Q===void 0&&(Q=new WeakMap,c.set(Te,Q));let se=Q.get(W);se===void 0&&(se=i.getUniformBlockIndex(Te,W.name),Q.set(W,se))}function Xe(W,Te){const se=c.get(Te).get(W);l.get(Te)!==se&&(i.uniformBlockBinding(Te,se,W.__bindingPointIndex),l.set(Te,se))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},X=null,K={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,M=null,E=null,w=null,b=new De(0,0,0),T=0,S=!1,v=null,R=null,N=null,I=null,U=null,xe.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:me,disable:Se,bindFramebuffer:Fe,drawBuffers:He,useProgram:Qe,setBlending:j,setMaterial:Vt,setFlipSided:Ze,setCullFace:$e,setLineWidth:ke,setPolygonOffset:ct,setScissorTest:Oe,activeTexture:O,bindTexture:C,unbindTexture:Y,compressedTexImage2D:ae,compressedTexImage3D:le,texImage2D:Le,texImage3D:Be,updateUBOMapping:Je,uniformBlockBinding:Xe,texStorage2D:je,texStorage3D:fe,texSubImage2D:J,texSubImage3D:Pe,compressedTexSubImage2D:de,compressedTexSubImage3D:Re,scissor:ze,viewport:Ce,reset:pt}}function Od(i,e,t,n){const s=ox(n);switch(t){case qu:return i*e;case Ku:return i*e;case Zu:return i*e*2;case Hr:return i*e/s.components*s.byteLength;case Gl:return i*e/s.components*s.byteLength;case $u:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case Yu:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case Xl:return i*e*4/s.components*s.byteLength;case xr:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tl:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case br:case xl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ju:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sl:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ox(i){switch(i){case Ln:case Wu:return{byteLength:1,components:1};case La:case Xu:case bn:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case _i:case zl:case Cn:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lx(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,C){return f?new OffscreenCanvas(O,C):Pr("canvas")}function x(O,C,Y){let ae=1;const le=Oe(O);if((le.width>Y||le.height>Y)&&(ae=Y/Math.max(le.width,le.height)),ae<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const J=Math.floor(ae*le.width),Pe=Math.floor(ae*le.height);h===void 0&&(h=g(J,Pe));const de=C?g(J,Pe):h;return de.width=J,de.height=Pe,de.getContext("2d").drawImage(O,0,0,J,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+J+"x"+Pe+")."),de}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function _(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,C,Y,ae,le=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let J=C;if(C===i.RED&&(Y===i.FLOAT&&(J=i.R32F),Y===i.HALF_FLOAT&&(J=i.R16F),Y===i.UNSIGNED_BYTE&&(J=i.R8)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.R8UI),Y===i.UNSIGNED_SHORT&&(J=i.R16UI),Y===i.UNSIGNED_INT&&(J=i.R32UI),Y===i.BYTE&&(J=i.R8I),Y===i.SHORT&&(J=i.R16I),Y===i.INT&&(J=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(J=i.RG32F),Y===i.HALF_FLOAT&&(J=i.RG16F),Y===i.UNSIGNED_BYTE&&(J=i.RG8)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.RG8UI),Y===i.UNSIGNED_SHORT&&(J=i.RG16UI),Y===i.UNSIGNED_INT&&(J=i.RG32UI),Y===i.BYTE&&(J=i.RG8I),Y===i.SHORT&&(J=i.RG16I),Y===i.INT&&(J=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(J=i.RGB16UI),Y===i.UNSIGNED_INT&&(J=i.RGB32UI),Y===i.BYTE&&(J=i.RGB8I),Y===i.SHORT&&(J=i.RGB16I),Y===i.INT&&(J=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),Y===i.UNSIGNED_INT&&(J=i.RGBA32UI),Y===i.BYTE&&(J=i.RGBA8I),Y===i.SHORT&&(J=i.RGBA16I),Y===i.INT&&(J=i.RGBA32I)),C===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),C===i.RGBA){const Pe=le?Vr:et.getTransfer(ae);Y===i.FLOAT&&(J=i.RGBA32F),Y===i.HALF_FLOAT&&(J=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(J=Pe===ut?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(O,C){let Y;return O?C===null||C===_i||C===Is?Y=i.DEPTH24_STENCIL8:C===Cn?Y=i.DEPTH32F_STENCIL8:C===La&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===_i||C===Is?Y=i.DEPTH_COMPONENT24:C===Cn?Y=i.DEPTH_COMPONENT32F:C===La&&(Y=i.DEPTH_COMPONENT16),Y}function E(O,C){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==St&&O.minFilter!==Pt?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function w(O){const C=O.target;C.removeEventListener("dispose",w),T(C),C.isVideoTexture&&u.delete(C)}function b(O){const C=O.target;C.removeEventListener("dispose",b),v(C)}function T(O){const C=n.get(O);if(C.__webglInit===void 0)return;const Y=O.source,ae=d.get(Y);if(ae){const le=ae[C.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(O),Object.keys(ae).length===0&&d.delete(Y)}n.remove(O)}function S(O){const C=n.get(O);i.deleteTexture(C.__webglTexture);const Y=O.source,ae=d.get(Y);delete ae[C.__cacheKey],r.memory.textures--}function v(O){const C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(C.__webglFramebuffer[ae]))for(let le=0;le<C.__webglFramebuffer[ae].length;le++)i.deleteFramebuffer(C.__webglFramebuffer[ae][le]);else i.deleteFramebuffer(C.__webglFramebuffer[ae]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ae])}else{if(Array.isArray(C.__webglFramebuffer))for(let ae=0;ae<C.__webglFramebuffer.length;ae++)i.deleteFramebuffer(C.__webglFramebuffer[ae]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ae=0;ae<C.__webglColorRenderbuffer.length;ae++)C.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ae]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Y=O.textures;for(let ae=0,le=Y.length;ae<le;ae++){const J=n.get(Y[ae]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(Y[ae])}n.remove(O)}let R=0;function N(){R=0}function I(){const O=R;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),R+=1,O}function U(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function k(O,C){const Y=n.get(O);if(O.isVideoTexture&&ke(O),O.isRenderTargetTexture===!1&&O.version>0&&Y.__version!==O.version){const ae=O.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Y,O,C);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function D(O,C){const Y=n.get(O);if(O.version>0&&Y.__version!==O.version){Z(Y,O,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function B(O,C){const Y=n.get(O);if(O.version>0&&Y.__version!==O.version){Z(Y,O,C);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function G(O,C){const Y=n.get(O);if(O.version>0&&Y.__version!==O.version){ee(Y,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}const X={[vi]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Rr]:i.MIRRORED_REPEAT},K={[St]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[_r]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},$={[bp]:i.NEVER,[Cp]:i.ALWAYS,[Tp]:i.LESS,[nh]:i.LEQUAL,[wp]:i.EQUAL,[Rp]:i.GEQUAL,[Ep]:i.GREATER,[Ap]:i.NOTEQUAL};function re(O,C){if(C.type===Cn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Pt||C.magFilter===_r||C.magFilter===Sa||C.magFilter===zn||C.minFilter===Pt||C.minFilter===_r||C.minFilter===Sa||C.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,X[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,X[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,X[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,K[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,K[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,$[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===St||C.minFilter!==Sa&&C.minFilter!==zn||C.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function xe(O,C){let Y=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",w));const ae=C.source;let le=d.get(ae);le===void 0&&(le={},d.set(ae,le));const J=U(C);if(J!==O.__cacheKey){le[J]===void 0&&(le[J]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),le[J].usedTimes++;const Pe=le[O.__cacheKey];Pe!==void 0&&(le[O.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(C)),O.__cacheKey=J,O.__webglTexture=le[J].texture}return Y}function Z(O,C,Y){let ae=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ae=i.TEXTURE_3D);const le=xe(O,C),J=C.source;t.bindTexture(ae,O.__webglTexture,i.TEXTURE0+Y);const Pe=n.get(J);if(J.version!==Pe.__version||le===!0){t.activeTexture(i.TEXTURE0+Y);const de=et.getPrimaries(et.workingColorSpace),Re=C.colorSpace===Bn?null:et.getPrimaries(C.colorSpace),je=C.colorSpace===Bn||de===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let fe=x(C.image,!1,s.maxTextureSize);fe=ct(C,fe);const Le=a.convert(C.format,C.colorSpace),Be=a.convert(C.type);let ze=y(C.internalFormat,Le,Be,C.colorSpace,C.isVideoTexture);re(ae,C);let Ce;const Je=C.mipmaps,Xe=C.isVideoTexture!==!0,pt=Pe.__version===void 0||le===!0,W=J.dataReady,Te=E(C,fe);if(C.isDepthTexture)ze=M(C.format===Ns,C.type),pt&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,ze,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ze,fe.width,fe.height,0,Le,Be,null));else if(C.isDataTexture)if(Je.length>0){Xe&&pt&&t.texStorage2D(i.TEXTURE_2D,Te,ze,Je[0].width,Je[0].height);for(let Q=0,se=Je.length;Q<se;Q++)Ce=Je[Q],Xe?W&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ce.width,Ce.height,Le,Be,Ce.data):t.texImage2D(i.TEXTURE_2D,Q,ze,Ce.width,Ce.height,0,Le,Be,Ce.data);C.generateMipmaps=!1}else Xe?(pt&&t.texStorage2D(i.TEXTURE_2D,Te,ze,fe.width,fe.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Le,Be,fe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,fe.width,fe.height,0,Le,Be,fe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Xe&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,ze,Je[0].width,Je[0].height,fe.depth);for(let Q=0,se=Je.length;Q<se;Q++)if(Ce=Je[Q],C.format!==en)if(Le!==null)if(Xe){if(W)if(C.layerUpdates.size>0){const Ae=Od(Ce.width,Ce.height,C.format,C.type);for(const ge of C.layerUpdates){const Ge=Ce.data.subarray(ge*Ae/Ce.data.BYTES_PER_ELEMENT,(ge+1)*Ae/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ge,Ce.width,Ce.height,1,Le,Ge)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ce.width,Ce.height,fe.depth,Le,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ze,Ce.width,Ce.height,fe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ce.width,Ce.height,fe.depth,Le,Be,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,ze,Ce.width,Ce.height,fe.depth,0,Le,Be,Ce.data)}else{Xe&&pt&&t.texStorage2D(i.TEXTURE_2D,Te,ze,Je[0].width,Je[0].height);for(let Q=0,se=Je.length;Q<se;Q++)Ce=Je[Q],C.format!==en?Le!==null?Xe?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ce.width,Ce.height,Le,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?W&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ce.width,Ce.height,Le,Be,Ce.data):t.texImage2D(i.TEXTURE_2D,Q,ze,Ce.width,Ce.height,0,Le,Be,Ce.data)}else if(C.isDataArrayTexture)if(Xe){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,ze,fe.width,fe.height,fe.depth),W)if(C.layerUpdates.size>0){const Q=Od(fe.width,fe.height,C.format,C.type);for(const se of C.layerUpdates){const Ae=fe.data.subarray(se*Q/fe.data.BYTES_PER_ELEMENT,(se+1)*Q/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,fe.width,fe.height,1,Le,Be,Ae)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Le,Be,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,fe.width,fe.height,fe.depth,0,Le,Be,fe.data);else if(C.isData3DTexture)Xe?(pt&&t.texStorage3D(i.TEXTURE_3D,Te,ze,fe.width,fe.height,fe.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Le,Be,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,fe.width,fe.height,fe.depth,0,Le,Be,fe.data);else if(C.isFramebufferTexture){if(pt)if(Xe)t.texStorage2D(i.TEXTURE_2D,Te,ze,fe.width,fe.height);else{let Q=fe.width,se=fe.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,ze,Q,se,0,Le,Be,null),Q>>=1,se>>=1}}else if(Je.length>0){if(Xe&&pt){const Q=Oe(Je[0]);t.texStorage2D(i.TEXTURE_2D,Te,ze,Q.width,Q.height)}for(let Q=0,se=Je.length;Q<se;Q++)Ce=Je[Q],Xe?W&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Le,Be,Ce):t.texImage2D(i.TEXTURE_2D,Q,ze,Le,Be,Ce);C.generateMipmaps=!1}else if(Xe){if(pt){const Q=Oe(fe);t.texStorage2D(i.TEXTURE_2D,Te,ze,Q.width,Q.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Be,fe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Le,Be,fe);m(C)&&p(ae),Pe.__version=J.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ee(O,C,Y){if(C.image.length!==6)return;const ae=xe(O,C),le=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+Y);const J=n.get(le);if(le.version!==J.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);const Pe=et.getPrimaries(et.workingColorSpace),de=C.colorSpace===Bn?null:et.getPrimaries(C.colorSpace),Re=C.colorSpace===Bn||Pe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const je=C.isCompressedTexture||C.image[0].isCompressedTexture,fe=C.image[0]&&C.image[0].isDataTexture,Le=[];for(let se=0;se<6;se++)!je&&!fe?Le[se]=x(C.image[se],!0,s.maxCubemapSize):Le[se]=fe?C.image[se].image:C.image[se],Le[se]=ct(C,Le[se]);const Be=Le[0],ze=a.convert(C.format,C.colorSpace),Ce=a.convert(C.type),Je=y(C.internalFormat,ze,Ce,C.colorSpace),Xe=C.isVideoTexture!==!0,pt=J.__version===void 0||ae===!0,W=le.dataReady;let Te=E(C,Be);re(i.TEXTURE_CUBE_MAP,C);let Q;if(je){Xe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Je,Be.width,Be.height);for(let se=0;se<6;se++){Q=Le[se].mipmaps;for(let Ae=0;Ae<Q.length;Ae++){const ge=Q[Ae];C.format!==en?ze!==null?Xe?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,ge.width,ge.height,ze,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,Je,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,ge.width,ge.height,ze,Ce,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,Je,ge.width,ge.height,0,ze,Ce,ge.data)}}}else{if(Q=C.mipmaps,Xe&&pt){Q.length>0&&Te++;const se=Oe(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Je,se.width,se.height)}for(let se=0;se<6;se++)if(fe){Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le[se].width,Le[se].height,ze,Ce,Le[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,Le[se].width,Le[se].height,0,ze,Ce,Le[se].data);for(let Ae=0;Ae<Q.length;Ae++){const Ge=Q[Ae].image[se].image;Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,Ge.width,Ge.height,ze,Ce,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,Je,Ge.width,Ge.height,0,ze,Ce,Ge.data)}}else{Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ze,Ce,Le[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,ze,Ce,Le[se]);for(let Ae=0;Ae<Q.length;Ae++){const ge=Q[Ae];Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,ze,Ce,ge.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,Je,ze,Ce,ge.image[se])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),J.__version=le.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function oe(O,C,Y,ae,le,J){const Pe=a.convert(Y.format,Y.colorSpace),de=a.convert(Y.type),Re=y(Y.internalFormat,Pe,de,Y.colorSpace),je=n.get(C),fe=n.get(Y);if(fe.__renderTarget=C,!je.__hasExternalTextures){const Le=Math.max(1,C.width>>J),Be=Math.max(1,C.height>>J);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,J,Re,Le,Be,C.depth,0,Pe,de,null):t.texImage2D(le,J,Re,Le,Be,0,Pe,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),$e(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,le,fe.__webglTexture,0,Ze(C)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,le,fe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(O,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){const ae=C.depthTexture,le=ae&&ae.isDepthTexture?ae.type:null,J=M(C.stencilBuffer,le),Pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Ze(C);$e(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,J,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,J,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,J,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,O)}else{const ae=C.textures;for(let le=0;le<ae.length;le++){const J=ae[le],Pe=a.convert(J.format,J.colorSpace),de=a.convert(J.type),Re=y(J.internalFormat,Pe,de,J.colorSpace),je=Ze(C);Y&&$e(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Re,C.width,C.height):$e(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,Re,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Re,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=n.get(C.depthTexture);ae.__renderTarget=C,(!ae.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);const le=ae.__webglTexture,J=Ze(C);if(C.depthTexture.format===Ts)$e(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(C.depthTexture.format===Ns)$e(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Fe(O){const C=n.get(O),Y=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const ae=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ae){const le=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ae.removeEventListener("dispose",le)};ae.addEventListener("dispose",le),C.__depthDisposeCallback=le}C.__boundDepthTexture=ae}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Se(C.__webglFramebuffer,O)}else if(Y){C.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ae]),C.__webglDepthbuffer[ae]===void 0)C.__webglDepthbuffer[ae]=i.createRenderbuffer(),me(C.__webglDepthbuffer[ae],O,!1);else{const le=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),me(C.__webglDepthbuffer,O,!1);else{const ae=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(O,C,Y){const ae=n.get(O);C!==void 0&&oe(ae.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Fe(O)}function Qe(O){const C=O.texture,Y=n.get(O),ae=n.get(C);O.addEventListener("dispose",b);const le=O.textures,J=O.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=C.version,r.memory.textures++),J){Y.__webglFramebuffer=[];for(let de=0;de<6;de++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[de]=[];for(let Re=0;Re<C.mipmaps.length;Re++)Y.__webglFramebuffer[de][Re]=i.createFramebuffer()}else Y.__webglFramebuffer[de]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let de=0;de<C.mipmaps.length;de++)Y.__webglFramebuffer[de]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let de=0,Re=le.length;de<Re;de++){const je=n.get(le[de]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),r.memory.textures++)}if(O.samples>0&&$e(O)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let de=0;de<le.length;de++){const Re=le[de];Y.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[de]);const je=a.convert(Re.format,Re.colorSpace),fe=a.convert(Re.type),Le=y(Re.internalFormat,je,fe,Re.colorSpace,O.isXRRenderTarget===!0),Be=Ze(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Le,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Y.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),me(Y.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),re(i.TEXTURE_CUBE_MAP,C);for(let de=0;de<6;de++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)oe(Y.__webglFramebuffer[de][Re],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else oe(Y.__webglFramebuffer[de],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let de=0,Re=le.length;de<Re;de++){const je=le[de],fe=n.get(je);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),re(i.TEXTURE_2D,je),oe(Y.__webglFramebuffer,O,je,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(de=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ae.__webglTexture),re(de,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)oe(Y.__webglFramebuffer[Re],O,C,i.COLOR_ATTACHMENT0,de,Re);else oe(Y.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,de,0);m(C)&&p(de),t.unbindTexture()}O.depthBuffer&&Fe(O)}function Ye(O){const C=O.textures;for(let Y=0,ae=C.length;Y<ae;Y++){const le=C[Y];if(m(le)){const J=_(O),Pe=n.get(le).__webglTexture;t.bindTexture(J,Pe),p(J),t.unbindTexture()}}}const lt=[],j=[];function Vt(O){if(O.samples>0){if($e(O)===!1){const C=O.textures,Y=O.width,ae=O.height;let le=i.COLOR_BUFFER_BIT;const J=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(O),de=C.length>1;if(de)for(let Re=0;Re<C.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<C.length;Re++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const je=n.get(C[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,le,i.NEAREST),l===!0&&(lt.length=0,j.length=0,lt.push(i.COLOR_ATTACHMENT0+Re),O.depthBuffer&&O.resolveDepthBuffer===!1&&(lt.push(J),j.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<C.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const je=n.get(C[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ze(O){return Math.min(s.maxSamples,O.samples)}function $e(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ke(O){const C=r.render.frame;u.get(O)!==C&&(u.set(O,C),O.update())}function ct(O,C){const Y=O.colorSpace,ae=O.format,le=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Y!==fn&&Y!==Bn&&(et.getTransfer(Y)===ut?(ae!==en||le!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Oe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=G,this.rebindTextures=He,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=$e}function Wp(i,e){function t(n,s=Bn){let a;const r=et.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===La)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===en)return i.RGBA;if(n===Ku)return i.LUMINANCE;if(n===Zu)return i.LUMINANCE_ALPHA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Hr)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===$u)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===xr||n===Mr||n===yr||n===Sr)if(r===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===el||n===tl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Jo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===nl||n===il)return r===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===sl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===rl||n===ol||n===ll||n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===_l)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===al)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===xl||n===Ml)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===br)return r===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===yl||n===Sl||n===bl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===br)return a.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Xp extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _n extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cx={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`;class dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new zt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new It({vertexShader:ux,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fx extends os{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const x=new dx,m=t.getContextAttributes();let p=null,_=null;const y=[],M=[],E=new ve;let w=null;const b=new ln;b.viewport=new it;const T=new ln;T.viewport=new it;const S=[b,T],v=new Xp;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=y[Z];return ee===void 0&&(ee=new Oc,y[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=y[Z];return ee===void 0&&(ee=new Oc,y[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=y[Z];return ee===void 0&&(ee=new Oc,y[Z]=ee),ee.getHandSpace()};function I(Z){const ee=M.indexOf(Z.inputSource);if(ee===-1)return;const oe=y[ee];oe!==void 0&&(oe.update(Z.inputSource,Z.frame,c||r),oe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<y.length;Z++){const ee=M[Z];ee!==null&&(M[Z]=null,y[Z].disconnect(ee))}R=null,N=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,_=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Yt(f.framebufferWidth,f.framebufferHeight,{format:en,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,oe=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ns:Ts,oe=m.stencil?Is:_i);const Se={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Yt(d.textureWidth,d.textureHeight,{format:en,type:Ln,depthTexture:new Lr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Z){for(let ee=0;ee<Z.removed.length;ee++){const oe=Z.removed[ee],me=M.indexOf(oe);me>=0&&(M[me]=null,y[me].disconnect(oe))}for(let ee=0;ee<Z.added.length;ee++){const oe=Z.added[ee];let me=M.indexOf(oe);if(me===-1){for(let Fe=0;Fe<y.length;Fe++)if(Fe>=M.length){M.push(oe),me=Fe;break}else if(M[Fe]===null){M[Fe]=oe,me=Fe;break}if(me===-1)break}const Se=y[me];Se&&Se.connect(oe)}}const D=new F,B=new F;function G(Z,ee,oe){D.setFromMatrixPosition(ee.matrixWorld),B.setFromMatrixPosition(oe.matrixWorld);const me=D.distanceTo(B),Se=ee.projectionMatrix.elements,Fe=oe.projectionMatrix.elements,He=Se[14]/(Se[10]-1),Qe=Se[14]/(Se[10]+1),Ye=(Se[9]+1)/Se[5],lt=(Se[9]-1)/Se[5],j=(Se[8]-1)/Se[0],Vt=(Fe[8]+1)/Fe[0],Ze=He*j,$e=He*Vt,ke=me/(-j+Vt),ct=ke*-j;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ct),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Se[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Oe=He+ke,O=Qe+ke,C=Ze-ct,Y=$e+(me-ct),ae=Ye*Qe/O*Oe,le=lt*Qe/O*Oe;Z.projectionMatrix.makePerspective(C,Y,ae,le,Oe,O),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function X(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ee=Z.near,oe=Z.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),v.near=T.near=b.near=ee,v.far=T.far=b.far=oe,(R!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,N=v.far),b.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,v.layers.mask=b.layers.mask|T.layers.mask;const me=Z.parent,Se=v.cameras;X(v,me);for(let Fe=0;Fe<Se.length;Fe++)X(Se[Fe],me);Se.length===2?G(v,b,T):v.projectionMatrix.copy(b.projectionMatrix),K(Z,v,me)};function K(Z,ee,oe){oe===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(oe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Na*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let $=null;function re(Z,ee){if(u=ee.getViewerPose(c||r),g=ee,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let me=!1;oe.length!==v.cameras.length&&(v.cameras.length=0,me=!0);for(let Fe=0;Fe<oe.length;Fe++){const He=oe[Fe];let Qe=null;if(f!==null)Qe=f.getViewport(He);else{const lt=h.getViewSubImage(d,He);Qe=lt.viewport,Fe===0&&(e.setRenderTargetTextures(_,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(_))}let Ye=S[Fe];Ye===void 0&&(Ye=new ln,Ye.layers.enable(Fe),Ye.viewport=new it,S[Fe]=Ye),Ye.matrix.fromArray(He.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(He.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Fe===0&&(v.matrix.copy(Ye.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),me===!0&&v.cameras.push(Ye)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const Fe=h.getDepthInformation(oe[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(e,Fe,s.renderState)}}for(let oe=0;oe<y.length;oe++){const me=M[oe],Se=y[oe];me!==null&&Se!==void 0&&Se.update(me,ee,c||r)}$&&$(Z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const xe=new kp;xe.setAnimationLoop(re),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}}const ms=new In,px=new we;function mx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),u(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,ms.copy(M),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(ms)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const M=y.program;n.uniformBlockBinding(_,M)}function c(_,y){let M=s[_.id];M===void 0&&(g(_),M=u(_),s[_.id]=M,_.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(_,E);const w=e.render.frame;a[_.id]!==w&&(d(_),a[_.id]=w)}function u(_){const y=h();_.__bindingPointIndex=y;const M=i.createBuffer(),E=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const y=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,b=M.length;w<b;w++){const T=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,v=T.length;S<v;S++){const R=T[S];if(f(R,w,S,E)===!0){const N=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let k=0;k<I.length;k++){const D=I[k],B=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+U,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,M,E){const w=_.value,b=y+"_"+M;if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:E[b]=w.clone(),!0;{const T=E[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(_){const y=_.uniforms;let M=0;const E=16;for(let b=0,T=y.length;b<T;b++){const S=Array.isArray(y[b])?y[b]:[y[b]];for(let v=0,R=S.length;v<R;v++){const N=S[v],I=Array.isArray(N.value)?N.value:[N.value];for(let U=0,k=I.length;U<k;U++){const D=I[U],B=x(D),G=M%E,X=G%B.boundary,K=G+X;M+=X,K!==0&&E-K<B.storage&&(M+=E-K),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=B.storage}}}const w=M%E;return w>0&&(M+=E-w),_.__size=M,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const M=r.indexOf(y.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class jp{constructor(e={}){const{canvas:t=Lp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=Fi,this.toneMappingExposure=1;const M=this;let E=!1,w=0,b=0,T=null,S=-1,v=null;const R=new it,N=new it;let I=null;const U=new De(0);let k=0,D=t.width,B=t.height,G=1,X=null,K=null;const $=new it(0,0,D,B),re=new it(0,0,D,B);let xe=!1;const Z=new Yl;let ee=!1,oe=!1;const me=new we,Se=new we,Fe=new F,He=new it,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function lt(){return T===null?G:1}let j=n;function Vt(P,A){return t.getContext(P,A)}try{const P={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ge,!1),j===null){const A="webgl2";if(j=Vt(A,P),j===null)throw Vt(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ze,$e,ke,ct,Oe,O,C,Y,ae,le,J,Pe,de,Re,je,fe,Le,Be,ze,Ce,Je,Xe,pt,W;function Te(){Ze=new E_(j),Ze.init(),Xe=new Wp(j,Ze),$e=new M_(j,Ze,e,Xe),ke=new rx(j,Ze),$e.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),ct=new C_(j),Oe=new q1,O=new lx(j,Ze,ke,Oe,$e,Xe,ct),C=new S_(M),Y=new w_(M),ae=new U0(j),pt=new __(j,ae),le=new A_(j,ae,ct,pt),J=new L_(j,le,ae,ct),ze=new P_(j,$e,O),fe=new y_(Oe),Pe=new j1(M,C,Y,Ze,$e,pt,fe),de=new mx(M,Oe),Re=new K1,je=new tx(Ze),Be=new v_(M,C,Y,ke,J,f,l),Le=new sx(M,J,$e),W=new gx(j,ct,$e,ke),Ce=new x_(j,Ze,ct),Je=new R_(j,Ze,ct),ct.programs=Pe.programs,M.capabilities=$e,M.extensions=Ze,M.properties=Oe,M.renderLists=Re,M.shadowMap=Le,M.state=ke,M.info=ct}Te();const Q=new fx(M,j);this.xr=Q,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const P=Ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(D,B,!1))},this.getSize=function(P){return P.set(D,B)},this.setSize=function(P,A,H=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,B=A,t.width=Math.floor(P*G),t.height=Math.floor(A*G),H===!0&&(t.style.width=P+"px",t.style.height=A+"px"),this.setViewport(0,0,P,A)},this.getDrawingBufferSize=function(P){return P.set(D*G,B*G).floor()},this.setDrawingBufferSize=function(P,A,H){D=P,B=A,G=H,t.width=Math.floor(P*H),t.height=Math.floor(A*H),this.setViewport(0,0,P,A)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,A,H,V){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,A,H,V),ke.viewport(R.copy($).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,A,H,V){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,A,H,V),ke.scissor(N.copy(re).multiplyScalar(G).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(P){ke.setScissorTest(xe=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(P=!0,A=!0,H=!0){let V=0;if(P){let z=!1;if(T!==null){const q=T.texture.format;z=q===Xl||q===Wl||q===Gl}if(z){const q=T.texture.type,te=q===Ln||q===_i||q===La||q===Is||q===Hl||q===Vl,ue=Be.getClearColor(),he=Be.getClearAlpha(),_e=ue.r,Me=ue.g,ie=ue.b;te?(g[0]=_e,g[1]=Me,g[2]=ie,g[3]=he,j.clearBufferuiv(j.COLOR,0,g)):(x[0]=_e,x[1]=Me,x[2]=ie,x[3]=he,j.clearBufferiv(j.COLOR,0,x))}else V|=j.COLOR_BUFFER_BIT}A&&(V|=j.DEPTH_BUFFER_BIT),H&&(V|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Re.dispose(),je.dispose(),Oe.dispose(),C.dispose(),Y.dispose(),J.dispose(),pt.dispose(),W.dispose(),Pe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",$a),Q.removeEventListener("sessionend",qr),Si.stop()};function se(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=ct.autoReset,A=Le.enabled,H=Le.autoUpdate,V=Le.needsUpdate,z=Le.type;Te(),ct.autoReset=P,Le.enabled=A,Le.autoUpdate=H,Le.needsUpdate=V,Le.type=z}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ge(P){const A=P.target;A.removeEventListener("dispose",Ge),yt(A)}function yt(P){Gt(P),Oe.remove(P)}function Gt(P){const A=Oe.get(P).programs;A!==void 0&&(A.forEach(function(H){Pe.releaseProgram(H)}),P.isShaderMaterial&&Pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,A,H,V,z,q){A===null&&(A=Qe);const te=z.isMesh&&z.matrixWorld.determinant()<0,ue=Zr(P,A,H,V,z);ke.setMaterial(V,te);let he=H.index,_e=1;if(V.wireframe===!0){if(he=le.getWireframeAttribute(H),he===void 0)return;_e=2}const Me=H.drawRange,ie=H.attributes.position;let Ee=Me.start*_e,Ne=(Me.start+Me.count)*_e;q!==null&&(Ee=Math.max(Ee,q.start*_e),Ne=Math.min(Ne,(q.start+q.count)*_e)),he!==null?(Ee=Math.max(Ee,0),Ne=Math.min(Ne,he.count)):ie!=null&&(Ee=Math.max(Ee,0),Ne=Math.min(Ne,ie.count));const Ue=Ne-Ee;if(Ue<0||Ue===1/0)return;pt.setup(z,V,ue,H,he);let nt,Ie=Ce;if(he!==null&&(nt=ae.get(he),Ie=Je,Ie.setIndex(nt)),z.isMesh)V.wireframe===!0?(ke.setLineWidth(V.wireframeLinewidth*lt()),Ie.setMode(j.LINES)):Ie.setMode(j.TRIANGLES);else if(z.isLine){let ye=V.linewidth;ye===void 0&&(ye=1),ke.setLineWidth(ye*lt()),z.isLineSegments?Ie.setMode(j.LINES):z.isLineLoop?Ie.setMode(j.LINE_LOOP):Ie.setMode(j.LINE_STRIP)}else z.isPoints?Ie.setMode(j.POINTS):z.isSprite&&Ie.setMode(j.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ie.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))Ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const ye=z._multiDrawStarts,Rt=z._multiDrawCounts,We=z._multiDrawCount,Et=he?ae.get(he).bytesPerElement:1,Mn=Oe.get(V).currentProgram.getUniforms();for(let mt=0;mt<We;mt++)Mn.setValue(j,"_gl_DrawID",mt),Ie.render(ye[mt]/Et,Rt[mt])}else if(z.isInstancedMesh)Ie.renderInstances(Ee,Ue,z.count);else if(H.isInstancedBufferGeometry){const ye=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Rt=Math.min(H.instanceCount,ye);Ie.renderInstances(Ee,Ue,Rt)}else Ie.render(Ee,Ue)};function ot(P,A,H){P.transparent===!0&&P.side===cn&&P.forceSinglePass===!1?(P.side=hn,P.needsUpdate=!0,Un(P,A,H),P.side=Wn,P.needsUpdate=!0,Un(P,A,H),P.side=cn):Un(P,A,H)}this.compile=function(P,A,H=null){H===null&&(H=P),p=je.get(H),p.init(A),y.push(p),H.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),P!==H&&P.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const V=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const q=z.material;if(q)if(Array.isArray(q))for(let te=0;te<q.length;te++){const ue=q[te];ot(ue,H,z),V.add(ue)}else ot(q,H,z),V.add(q)}),y.pop(),p=null,V},this.compileAsync=function(P,A,H=null){const V=this.compile(P,A,H);return new Promise(z=>{function q(){if(V.forEach(function(te){Oe.get(te).currentProgram.isReady()&&V.delete(te)}),V.size===0){z(P);return}setTimeout(q,10)}Ze.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let mn=null;function Fn(P){mn&&mn(P)}function $a(){Si.stop()}function qr(){Si.start()}const Si=new kp;Si.setAnimationLoop(Fn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(P){mn=P,Q.setAnimationLoop(P),P===null?Si.stop():Si.start()},Q.addEventListener("sessionstart",$a),Q.addEventListener("sessionend",qr),this.render=function(P,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(A),A=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,A,T),p=je.get(P,y.length),p.init(A),y.push(p),Se.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),Z.setFromProjectionMatrix(Se),oe=this.localClippingEnabled,ee=fe.init(this.clippingPlanes,oe),m=Re.get(P,_.length),m.init(),_.push(m),Q.enabled===!0&&Q.isPresenting===!0){const q=M.xr.getDepthSensingMesh();q!==null&&Ja(q,A,-1/0,M.sortObjects)}Ja(P,A,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(X,K),Ye=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ye&&Be.addToRenderList(m,P),this.info.render.frame++,ee===!0&&fe.beginShadows();const H=p.state.shadowsArray;Le.render(H,P,A),ee===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,z=m.transmissive;if(p.setupLights(),A.isArrayCamera){const q=A.cameras;if(z.length>0)for(let te=0,ue=q.length;te<ue;te++){const he=q[te];Qs(V,z,P,he)}Ye&&Be.render(P);for(let te=0,ue=q.length;te<ue;te++){const he=q[te];Yr(m,P,he,he.viewport)}}else z.length>0&&Qs(V,z,P,A),Ye&&Be.render(P),Yr(m,P,A);T!==null&&(O.updateMultisampleRenderTarget(T),O.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(M,P,A),pt.resetDefaultState(),S=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],ee===!0&&fe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ja(P,A,H,V){if(P.visible===!1)return;if(P.layers.test(A.layers)){if(P.isGroup)H=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(A);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){V&&He.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Se);const te=J.update(P),ue=P.material;ue.visible&&m.push(P,te,ue,H,He.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){const te=J.update(P),ue=P.material;if(V&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),He.copy(P.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),He.copy(te.boundingSphere.center)),He.applyMatrix4(P.matrixWorld).applyMatrix4(Se)),Array.isArray(ue)){const he=te.groups;for(let _e=0,Me=he.length;_e<Me;_e++){const ie=he[_e],Ee=ue[ie.materialIndex];Ee&&Ee.visible&&m.push(P,te,Ee,H,He.z,ie)}}else ue.visible&&m.push(P,te,ue,H,He.z,null)}}const q=P.children;for(let te=0,ue=q.length;te<ue;te++)Ja(q[te],A,H,V)}function Yr(P,A,H,V){const z=P.opaque,q=P.transmissive,te=P.transparent;p.setupLightsView(H),ee===!0&&fe.setGlobalState(M.clippingPlanes,H),V&&ke.viewport(R.copy(V)),z.length>0&&ls(z,A,H),q.length>0&&ls(q,A,H),te.length>0&&ls(te,A,H),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Qs(P,A,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Yt(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?bn:Ln,minFilter:zn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const q=p.state.transmissionRenderTarget[V.id],te=V.viewport||R;q.setSize(te.z,te.w);const ue=M.getRenderTarget();M.setRenderTarget(q),M.getClearColor(U),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),Ye&&Be.render(H);const he=M.toneMapping;M.toneMapping=Fi;const _e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ee===!0&&fe.setGlobalState(M.clippingPlanes,V),ls(P,H,V),O.updateMultisampleRenderTarget(q),O.updateRenderTargetMipmap(q),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let ie=0,Ee=A.length;ie<Ee;ie++){const Ne=A[ie],Ue=Ne.object,nt=Ne.geometry,Ie=Ne.material,ye=Ne.group;if(Ie.side===cn&&Ue.layers.test(V.layers)){const Rt=Ie.side;Ie.side=hn,Ie.needsUpdate=!0,Qa(Ue,H,V,nt,Ie,ye),Ie.side=Rt,Ie.needsUpdate=!0,Me=!0}}Me===!0&&(O.updateMultisampleRenderTarget(q),O.updateRenderTargetMipmap(q))}M.setRenderTarget(ue),M.setClearColor(U,k),_e!==void 0&&(V.viewport=_e),M.toneMapping=he}function ls(P,A,H){const V=A.isScene===!0?A.overrideMaterial:null;for(let z=0,q=P.length;z<q;z++){const te=P[z],ue=te.object,he=te.geometry,_e=V===null?te.material:V,Me=te.group;ue.layers.test(H.layers)&&Qa(ue,A,H,he,_e,Me)}}function Qa(P,A,H,V,z,q){P.onBeforeRender(M,A,H,V,z,q),P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(M,A,H,V,P,q),z.transparent===!0&&z.side===cn&&z.forceSinglePass===!1?(z.side=hn,z.needsUpdate=!0,M.renderBufferDirect(H,A,V,z,P,q),z.side=Wn,z.needsUpdate=!0,M.renderBufferDirect(H,A,V,z,P,q),z.side=cn):M.renderBufferDirect(H,A,V,z,P,q),P.onAfterRender(M,A,H,V,z,q)}function Un(P,A,H){A.isScene!==!0&&(A=Qe);const V=Oe.get(P),z=p.state.lights,q=p.state.shadowsArray,te=z.state.version,ue=Pe.getParameters(P,z.state,q,A,H),he=Pe.getProgramCacheKey(ue);let _e=V.programs;V.environment=P.isMeshStandardMaterial?A.environment:null,V.fog=A.fog,V.envMap=(P.isMeshStandardMaterial?Y:C).get(P.envMap||V.environment),V.envMapRotation=V.environment!==null&&P.envMap===null?A.environmentRotation:P.envMapRotation,_e===void 0&&(P.addEventListener("dispose",Ge),_e=new Map,V.programs=_e);let Me=_e.get(he);if(Me!==void 0){if(V.currentProgram===Me&&V.lightsStateVersion===te)return Kr(P,ue),Me}else ue.uniforms=Pe.getUniforms(P),P.onBeforeCompile(ue,M),Me=Pe.acquireProgram(ue,he),_e.set(he,Me),V.uniforms=ue.uniforms;const ie=V.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ie.clippingPlanes=fe.uniform),Kr(P,ue),V.needsLights=Jr(P),V.lightsStateVersion=te,V.needsLights&&(ie.ambientLightColor.value=z.state.ambient,ie.lightProbe.value=z.state.probe,ie.directionalLights.value=z.state.directional,ie.directionalLightShadows.value=z.state.directionalShadow,ie.spotLights.value=z.state.spot,ie.spotLightShadows.value=z.state.spotShadow,ie.rectAreaLights.value=z.state.rectArea,ie.ltc_1.value=z.state.rectAreaLTC1,ie.ltc_2.value=z.state.rectAreaLTC2,ie.pointLights.value=z.state.point,ie.pointLightShadows.value=z.state.pointShadow,ie.hemisphereLights.value=z.state.hemi,ie.directionalShadowMap.value=z.state.directionalShadowMap,ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ie.spotShadowMap.value=z.state.spotShadowMap,ie.spotLightMatrix.value=z.state.spotLightMatrix,ie.spotLightMap.value=z.state.spotLightMap,ie.pointShadowMap.value=z.state.pointShadowMap,ie.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Me,V.uniformsList=null,Me}function cs(P){if(P.uniformsList===null){const A=P.currentProgram.getUniforms();P.uniformsList=zo.seqWithValue(A.seq,P.uniforms)}return P.uniformsList}function Kr(P,A){const H=Oe.get(P);H.outputColorSpace=A.outputColorSpace,H.batching=A.batching,H.batchingColor=A.batchingColor,H.instancing=A.instancing,H.instancingColor=A.instancingColor,H.instancingMorph=A.instancingMorph,H.skinning=A.skinning,H.morphTargets=A.morphTargets,H.morphNormals=A.morphNormals,H.morphColors=A.morphColors,H.morphTargetsCount=A.morphTargetsCount,H.numClippingPlanes=A.numClippingPlanes,H.numIntersection=A.numClipIntersection,H.vertexAlphas=A.vertexAlphas,H.vertexTangents=A.vertexTangents,H.toneMapping=A.toneMapping}function Zr(P,A,H,V,z){A.isScene!==!0&&(A=Qe),O.resetTextureUnits();const q=A.fog,te=V.isMeshStandardMaterial?A.environment:null,ue=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:fn,he=(V.isMeshStandardMaterial?Y:C).get(V.envMap||te),_e=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Me=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ie=!!H.morphAttributes.position,Ee=!!H.morphAttributes.normal,Ne=!!H.morphAttributes.color;let Ue=Fi;V.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ue=M.toneMapping);const nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ie=nt!==void 0?nt.length:0,ye=Oe.get(V),Rt=p.state.lights;if(ee===!0&&(oe===!0||P!==v)){const Nt=P===v&&V.id===S;fe.setState(V,P,Nt)}let We=!1;V.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==Rt.state.version||ye.outputColorSpace!==ue||z.isBatchedMesh&&ye.batching===!1||!z.isBatchedMesh&&ye.batching===!0||z.isBatchedMesh&&ye.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ye.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ye.instancing===!1||!z.isInstancedMesh&&ye.instancing===!0||z.isSkinnedMesh&&ye.skinning===!1||!z.isSkinnedMesh&&ye.skinning===!0||z.isInstancedMesh&&ye.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ye.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ye.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ye.instancingMorph===!1&&z.morphTexture!==null||ye.envMap!==he||V.fog===!0&&ye.fog!==q||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==fe.numPlanes||ye.numIntersection!==fe.numIntersection)||ye.vertexAlphas!==_e||ye.vertexTangents!==Me||ye.morphTargets!==ie||ye.morphNormals!==Ee||ye.morphColors!==Ne||ye.toneMapping!==Ue||ye.morphTargetsCount!==Ie)&&(We=!0):(We=!0,ye.__version=V.version);let Et=ye.currentProgram;We===!0&&(Et=Un(V,A,z));let Mn=!1,mt=!1,li=!1;const at=Et.getUniforms(),Wt=ye.uniforms;if(ke.useProgram(Et.program)&&(Mn=!0,mt=!0,li=!0),V.id!==S&&(S=V.id,mt=!0),Mn||v!==P){ke.buffers.depth.getReversed()?(me.copy(P.projectionMatrix),v0(me),_0(me),at.setValue(j,"projectionMatrix",me)):at.setValue(j,"projectionMatrix",P.projectionMatrix),at.setValue(j,"viewMatrix",P.matrixWorldInverse);const an=at.map.cameraPosition;an!==void 0&&an.setValue(j,Fe.setFromMatrixPosition(P.matrixWorld)),$e.logarithmicDepthBuffer&&at.setValue(j,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&at.setValue(j,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,mt=!0,li=!0)}if(z.isSkinnedMesh){at.setOptional(j,z,"bindMatrix"),at.setOptional(j,z,"bindMatrixInverse");const Nt=z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),at.setValue(j,"boneTexture",Nt.boneTexture,O))}z.isBatchedMesh&&(at.setOptional(j,z,"batchingTexture"),at.setValue(j,"batchingTexture",z._matricesTexture,O),at.setOptional(j,z,"batchingIdTexture"),at.setValue(j,"batchingIdTexture",z._indirectTexture,O),at.setOptional(j,z,"batchingColorTexture"),z._colorsTexture!==null&&at.setValue(j,"batchingColorTexture",z._colorsTexture,O));const Kn=H.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ze.update(z,H,Et),(mt||ye.receiveShadow!==z.receiveShadow)&&(ye.receiveShadow=z.receiveShadow,at.setValue(j,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Wt.envMap.value=he,Wt.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&A.environment!==null&&(Wt.envMapIntensity.value=A.environmentIntensity),mt&&(at.setValue(j,"toneMappingExposure",M.toneMappingExposure),ye.needsLights&&$r(Wt,li),q&&V.fog===!0&&de.refreshFogUniforms(Wt,q),de.refreshMaterialUniforms(Wt,V,G,B,p.state.transmissionRenderTarget[P.id]),zo.upload(j,cs(ye),Wt,O)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(zo.upload(j,cs(ye),Wt,O),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&at.setValue(j,"center",z.center),at.setValue(j,"modelViewMatrix",z.modelViewMatrix),at.setValue(j,"normalMatrix",z.normalMatrix),at.setValue(j,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Nt=V.uniformsGroups;for(let an=0,ci=Nt.length;an<ci;an++){const jh=Nt[an];W.update(jh,Et),W.bind(jh,Et)}}return Et}function $r(P,A){P.ambientLightColor.needsUpdate=A,P.lightProbe.needsUpdate=A,P.directionalLights.needsUpdate=A,P.directionalLightShadows.needsUpdate=A,P.pointLights.needsUpdate=A,P.pointLightShadows.needsUpdate=A,P.spotLights.needsUpdate=A,P.spotLightShadows.needsUpdate=A,P.rectAreaLights.needsUpdate=A,P.hemisphereLights.needsUpdate=A}function Jr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,A,H){Oe.get(P.texture).__webglTexture=A,Oe.get(P.depthTexture).__webglTexture=H;const V=Oe.get(P);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,A){const H=Oe.get(P);H.__webglFramebuffer=A,H.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(P,A=0,H=0){T=P,w=A,b=H;let V=!0,z=null,q=!1,te=!1;if(P){const he=Oe.get(P);if(he.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(j.FRAMEBUFFER,null),V=!1;else if(he.__webglFramebuffer===void 0)O.setupRenderTarget(P);else if(he.__hasExternalTextures)O.rebindTextures(P,Oe.get(P.texture).__webglTexture,Oe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ie=P.depthTexture;if(he.__boundDepthTexture!==ie){if(ie!==null&&Oe.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(P)}}const _e=P.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(te=!0);const Me=Oe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Me[A])?z=Me[A][H]:z=Me[A],q=!0):P.samples>0&&O.useMultisampledRTT(P)===!1?z=Oe.get(P).__webglMultisampledFramebuffer:Array.isArray(Me)?z=Me[H]:z=Me,R.copy(P.viewport),N.copy(P.scissor),I=P.scissorTest}else R.copy($).multiplyScalar(G).floor(),N.copy(re).multiplyScalar(G).floor(),I=xe;if(ke.bindFramebuffer(j.FRAMEBUFFER,z)&&V&&ke.drawBuffers(P,z),ke.viewport(R),ke.scissor(N),ke.setScissorTest(I),q){const he=Oe.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+A,he.__webglTexture,H)}else if(te){const he=Oe.get(P.texture),_e=A||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,he.__webglTexture,H||0,_e)}S=-1},this.readRenderTargetPixels=function(P,A,H,V,z,q,te){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&(ue=ue[te]),ue){ke.bindFramebuffer(j.FRAMEBUFFER,ue);try{const he=P.texture,_e=he.format,Me=he.type;if(!$e.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=P.width-V&&H>=0&&H<=P.height-z&&j.readPixels(A,H,V,z,Xe.convert(_e),Xe.convert(Me),q)}finally{const he=T!==null?Oe.get(T).__webglFramebuffer:null;ke.bindFramebuffer(j.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(P,A,H,V,z,q,te){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&(ue=ue[te]),ue){const he=P.texture,_e=he.format,Me=he.type;if(!$e.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(A>=0&&A<=P.width-V&&H>=0&&H<=P.height-z){ke.bindFramebuffer(j.FRAMEBUFFER,ue);const ie=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ie),j.bufferData(j.PIXEL_PACK_BUFFER,q.byteLength,j.STREAM_READ),j.readPixels(A,H,V,z,Xe.convert(_e),Xe.convert(Me),0);const Ee=T!==null?Oe.get(T).__webglFramebuffer:null;ke.bindFramebuffer(j.FRAMEBUFFER,Ee);const Ne=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await g0(j,Ne,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ie),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,q),j.deleteBuffer(ie),j.deleteSync(Ne),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,A=null,H=0){P.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),A=arguments[0]||null,P=arguments[1]);const V=Math.pow(2,-H),z=Math.floor(P.image.width*V),q=Math.floor(P.image.height*V),te=A!==null?A.x:0,ue=A!==null?A.y:0;O.setTexture2D(P,0),j.copyTexSubImage2D(j.TEXTURE_2D,H,0,0,te,ue,z,q),ke.unbindTexture()},this.copyTextureToTexture=function(P,A,H=null,V=null,z=0){P.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1],A=arguments[2],z=arguments[3]||0,H=null);let q,te,ue,he,_e,Me,ie,Ee,Ne;const Ue=P.isCompressedTexture?P.mipmaps[z]:P.image;H!==null?(q=H.max.x-H.min.x,te=H.max.y-H.min.y,ue=H.isBox3?H.max.z-H.min.z:1,he=H.min.x,_e=H.min.y,Me=H.isBox3?H.min.z:0):(q=Ue.width,te=Ue.height,ue=Ue.depth||1,he=0,_e=0,Me=0),V!==null?(ie=V.x,Ee=V.y,Ne=V.z):(ie=0,Ee=0,Ne=0);const nt=Xe.convert(A.format),Ie=Xe.convert(A.type);let ye;A.isData3DTexture?(O.setTexture3D(A,0),ye=j.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(O.setTexture2DArray(A,0),ye=j.TEXTURE_2D_ARRAY):(O.setTexture2D(A,0),ye=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,A.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,A.unpackAlignment);const Rt=j.getParameter(j.UNPACK_ROW_LENGTH),We=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Et=j.getParameter(j.UNPACK_SKIP_PIXELS),Mn=j.getParameter(j.UNPACK_SKIP_ROWS),mt=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Ue.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ue.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,he),j.pixelStorei(j.UNPACK_SKIP_ROWS,_e),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Me);const li=P.isDataArrayTexture||P.isData3DTexture,at=A.isDataArrayTexture||A.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Wt=Oe.get(P),Kn=Oe.get(A),Nt=Oe.get(Wt.__renderTarget),an=Oe.get(Kn.__renderTarget);ke.bindFramebuffer(j.READ_FRAMEBUFFER,Nt.__webglFramebuffer),ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let ci=0;ci<ue;ci++)li&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,z,Me+ci),P.isDepthTexture?(at&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,z,Ne+ci),j.blitFramebuffer(he,_e,q,te,ie,Ee,q,te,j.DEPTH_BUFFER_BIT,j.NEAREST)):at?j.copyTexSubImage3D(ye,z,ie,Ee,Ne+ci,he,_e,q,te):j.copyTexSubImage2D(ye,z,ie,Ee,Ne+ci,he,_e,q,te);ke.bindFramebuffer(j.READ_FRAMEBUFFER,null),ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else at?P.isDataTexture||P.isData3DTexture?j.texSubImage3D(ye,z,ie,Ee,Ne,q,te,ue,nt,Ie,Ue.data):A.isCompressedArrayTexture?j.compressedTexSubImage3D(ye,z,ie,Ee,Ne,q,te,ue,nt,Ue.data):j.texSubImage3D(ye,z,ie,Ee,Ne,q,te,ue,nt,Ie,Ue):P.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,z,ie,Ee,q,te,nt,Ie,Ue.data):P.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,z,ie,Ee,Ue.width,Ue.height,nt,Ue.data):j.texSubImage2D(j.TEXTURE_2D,z,ie,Ee,q,te,nt,Ie,Ue);j.pixelStorei(j.UNPACK_ROW_LENGTH,Rt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,We),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Et),j.pixelStorei(j.UNPACK_SKIP_ROWS,Mn),j.pixelStorei(j.UNPACK_SKIP_IMAGES,mt),z===0&&A.generateMipmaps&&j.generateMipmap(ye),ke.unbindTexture()},this.copyTextureToTexture3D=function(P,A,H=null,V=null,z=0){return P.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,P=arguments[2],A=arguments[3],z=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,A,H,V,z)},this.initRenderTarget=function(P){Oe.get(P).__webglFramebuffer===void 0&&O.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?O.setTextureCube(P,0):P.isData3DTexture?O.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?O.setTexture2DArray(P,0):O.setTexture2D(P,0),ke.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,ke.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class El extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new F;class Ua{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),a=ft(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ua(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ss extends Gn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fa;const sr=new F,pa=new F,ma=new F,ga=new ve,ar=new ve,qp=new we,Mo=new F,rr=new F,yo=new F,kd=new ve,kc=new ve,Bd=new ve;class Al extends bt{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",fa===void 0){fa=new xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dh(t,5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute("position",new Ua(n,3,0,!1)),fa.setAttribute("uv",new Ua(n,2,3,!1))}this.geometry=fa,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pa.setFromMatrixScale(this.matrixWorld),qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pa.multiplyScalar(-ma.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;So(Mo.set(-.5,-.5,0),ma,r,pa,s,a),So(rr.set(.5,-.5,0),ma,r,pa,s,a),So(yo.set(.5,.5,0),ma,r,pa,s,a),kd.set(0,0),kc.set(1,0),Bd.set(1,1);let o=e.ray.intersectTriangle(Mo,rr,yo,!1,sr);if(o===null&&(So(rr.set(-.5,.5,0),ma,r,pa,s,a),kc.set(0,1),o=e.ray.intersectTriangle(Mo,yo,rr,!1,sr),o===null))return;const l=e.ray.origin.distanceTo(sr);l<e.near||l>e.far||t.push({distance:l,point:sr.clone(),uv:Sn.getInterpolation(sr,Mo,rr,yo,kd,kc,Bd,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function So(i,e,t,n,s,a){ga.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ar.x=a*ga.x-s*ga.y,ar.y=s*ga.x+a*ga.y):ar.copy(ga),i.copy(e),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(qp)}const zd=new F,Hd=new it,Vd=new it,vx=new F,Gd=new we,bo=new F,Bc=new Yn,Wd=new we,zc=new Ws;class Yp extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(s),e.ray.intersectsSphere(Bc)!==!1&&(Wd.copy(s).invert(),zc.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Hd.fromBufferAttribute(s.attributes.skinIndex,e),Vd.fromBufferAttribute(s.attributes.skinWeight,e),zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=Vd.getComponent(a);if(r!==0){const o=Hd.getComponent(a);Gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(vx.copy(zd).applyMatrix4(Gd),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class fh extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gr extends zt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=St,u=St,h,d){super(null,r,o,l,c,u,s,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xd=new we,_x=new we;class Zl{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:_x;Xd.multiplyMatrices(o,t[a]),Xd.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Zl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Gr(t,e,e,en,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new fh),this.bones.push(r),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Rl extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const va=new we,jd=new we,To=[],qd=new Dn,xx=new we,or=new Bt,lr=new Yn;class ph extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,va),qd.copy(e.boundingBox).applyMatrix4(va),this.boundingBox.union(qd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,va),lr.copy(e.boundingSphere).applyMatrix4(va),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,va),jd.multiplyMatrices(n,va),or.matrixWorld=jd,or.raycast(e,To);for(let r=0,o=To.length;r<o;r++){const l=To[r];l.instanceId=a,l.object=this,t.push(l)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,Hr,Cn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mh extends Gn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cl=new F,Pl=new F,Yd=new we,cr=new Ws,wo=new Yn,Hc=new F,Kd=new F;class $l extends bt{constructor(e=new xt,t=new mh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Cl.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cl.distanceTo(Pl);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=a,e.ray.intersectsSphere(wo)===!1)return;Yd.copy(s).invert(),cr.copy(e.ray).applyMatrix4(Yd);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){const p=u.getX(x),_=u.getX(x+1),y=Eo(this,e,cr,l,p,_);y&&t.push(y)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),p=Eo(this,e,cr,l,x,m);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){const p=Eo(this,e,cr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=Eo(this,e,cr,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Eo(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(Cl.fromBufferAttribute(r,s),Pl.fromBufferAttribute(r,a),t.distanceSqToSegment(Cl,Pl,Hc,Kd)>n)return;Hc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Hc);if(!(l<e.near||l>e.far))return{distance:l,point:Kd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Zd=new F,$d=new F;class Kp extends $l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Zd.fromBufferAttribute(t,s),$d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zd.distanceTo($d);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zp extends $l{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class gh extends Gn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jd=new we,gu=new Ws,Ao=new Yn,Ro=new F;class vh extends bt{constructor(e=new xt,t=new gh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=a,e.ray.intersectsSphere(Ao)===!1)return;Jd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Jd);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Ro.fromBufferAttribute(h,m),Qd(Ro,m,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,x=f;g<x;g++)Ro.fromBufferAttribute(h,g),Qd(Ro,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Qd(i,e,t,n,s,a,r){const o=gu.distanceSqToPoint(i);if(o<t){const l=new F;gu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class $p extends zt{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jp{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ve:new F);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new F,s=[],a=[],r=[],o=new F,l=new we;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new F)}a[0]=new F,r[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ot(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Ot(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function _h(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,h){let d=(r-a)/c-(o-a)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+h)+(l-o)/h;d*=u,f*=u,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const Co=new F,Vc=new _h,Gc=new _h,Wc=new _h;class xh extends Jp{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(Co.subVectors(s[0],s[1]).add(s[0]),c=Co);const h=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(Co.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),Gc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),Wc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Gc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Wc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Vc.calc(l),Gc.calc(l),Wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Jl extends xt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],u=1/t,h=new F,d=new ve,f=new F,g=new F,x=new F;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){const y=n+_*u*s,M=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*M,h.y=e[w].y,h.z=e[w].x*E,r.push(h.x,h.y,h.z),d.x=_/t,d.y=w/(e.length-1),o.push(d.x,d.y);const b=l[3*w+0]*M,T=l[3*w+1],S=l[3*w+0]*E;c.push(b,T,S)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const M=y+_*e.length,E=M,w=M+e.length,b=M+e.length+1,T=M+1;a.push(E,w,T),a.push(b,T,w)}this.setIndex(a),this.setAttribute("position",new Tt(r,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.points,e.segments,e.phiStart,e.phiLength)}}class Ql extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),u(),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(a.slice(),3)),this.setAttribute("uv",new Tt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new F,M=new F,E=new F;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],M),f(t[w+2],E),l(y,M,E,_)}function l(_,y,M,E){const w=E+1,b=[];for(let T=0;T<=w;T++){b[T]=[];const S=_.clone().lerp(M,T/w),v=y.clone().lerp(M,T/w),R=w-T;for(let N=0;N<=R;N++)N===0&&T===w?b[T][N]=S:b[T][N]=S.clone().lerp(v,N/R)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){const v=Math.floor(S/2);S%2===0?(d(b[T][v+1]),d(b[T+1][v]),d(b[T][v])):(d(b[T][v+1]),d(b[T+1][v+1]),d(b[T+1][v]))}}function c(_){const y=new F;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(_),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function u(){const _=new F;for(let y=0;y<a.length;y+=3){_.x=a[y+0],_.y=a[y+1],_.z=a[y+2];const M=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;r.push(M,1-E)}g(),h()}function h(){for(let _=0;_<r.length;_+=6){const y=r[_+0],M=r[_+2],E=r[_+4],w=Math.max(y,M,E),b=Math.min(y,M,E);w>.9&&b<.1&&(y<.2&&(r[_+0]+=1),M<.2&&(r[_+2]+=1),E<.2&&(r[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function f(_,y){const M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const _=new F,y=new F,M=new F,E=new F,w=new ve,b=new ve,T=new ve;for(let S=0,v=0;S<a.length;S+=9,v+=6){_.set(a[S+0],a[S+1],a[S+2]),y.set(a[S+3],a[S+4],a[S+5]),M.set(a[S+6],a[S+7],a[S+8]),w.set(r[v+0],r[v+1]),b.set(r[v+2],r[v+3]),T.set(r[v+4],r[v+5]),E.copy(_).add(y).add(M).divideScalar(3);const R=m(E);x(w,v+0,_,R),x(b,v+2,y,R),x(T,v+4,M,R)}}function x(_,y,M,E){E<0&&_.x===1&&(r[y]=_.x-1),M.x===0&&M.z===0&&(r[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.vertices,e.indices,e.radius,e.details)}}class ec extends Ql{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ec(e.radius,e.detail)}}const Po=new F,Lo=new F,Xc=new F,Do=new Sn;class Qp extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),a=Math.cos(Ta*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:p}=Do;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Do.getNormal(Xc),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){const y=(_+1)%3,M=h[_],E=h[y],w=Do[u[_]],b=Do[u[y]],T=`${M}_${E}`,S=`${E}_${M}`;S in d&&d[S]?(Xc.dot(d[S].normal)<=a&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),d[S]=null):T in d||(d[T]={index0:c[_],index1:c[y],normal:Xc.clone()})}}for(const g in d)if(d[g]){const{index0:x,index1:m}=d[g];Po.fromBufferAttribute(o,x),Lo.fromBufferAttribute(o,m),f.push(Po.x,Po.y,Po.z),f.push(Lo.x,Lo.y,Lo.z)}this.setAttribute("position",new Tt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class tc extends xt{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let M=0;p===0&&r===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){const w=E/t;h.x=-e*Math.cos(s+w*a)*Math.sin(r+y*o),h.y=e*Math.cos(r+y*o),h.z=e*Math.sin(s+w*a)*Math.sin(r+y*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+M,1-y),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=u[p][_+1],M=u[p][_],E=u[p+1][_],w=u[p+1][_+1];(p!==0||r>0)&&f.push(y,M,w),(p!==n-1||l<Math.PI)&&f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nc extends xt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],l=[],c=[],u=new F,h=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*a,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;r.push(x,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class em extends It{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class ns extends Gn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends ns{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Io(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yx(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ef(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=i[o+l]}return s}function tm(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push.apply(t,r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class ja{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class nm extends ja{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case cu:a=e,o=2*t-n;break;case uu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:r=e,l=2*n-t;break;case uu:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let E=0;E!==o;++E)a[E]=p*r[u+E]+_*r[c+E]+y*r[l+E]+M*r[h+E];return a}}class im extends ja{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)a[d]=r[c+d]*h+r[l+d]*u;return a}}class sm extends ja{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class oi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new im(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Mx(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const h=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ia;class js extends oi{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Da;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Mh extends oi{}Mh.prototype.ValueTypeName="color";class ks extends oi{}ks.prototype.ValueTypeName="number";class am extends ja{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)pn.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Bs extends oi{InterpolantFactoryMethodLinear(e){return new am(this.times,this.values,this.getValueSize(),e)}}Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class qs extends oi{constructor(e,t,n){super(e,t,n)}}qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Da;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class zs extends oi{}zs.prototype.ValueTypeName="vector";class rm{constructor(e="",t=-1,n=[],s=xp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(bx(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,r=n.length;a!==r;++a)t.push(oi.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const u=yx(l);l=ef(l,1,u),c=ef(c,1,u),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new ks(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(a);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,x){if(f.length!==0){const m=[],p=[];tm(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const m=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){const y=d[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new ks(".morphTargetInfluence["+x+"]",m,p))}l=f.length*r}else{const f=".bones["+t[h].name+"]";n(zs,f+".position",d,"pos",s),n(Bs,f+".quaternion",d,"rot",s),n(zs,f+".scale",d,"scl",s)}}return s.length===0?null:new this(a,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ks;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return Mh;case"quaternion":return Bs;case"bool":case"boolean":return js;case"string":return qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Sx(i.type);if(i.times===void 0){const t=[],n=[];tm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class om{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const lm=new om;class Ys{constructor(e){this.manager=e!==void 0?e:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class Tx extends Error{constructor(e,t){super(e),this.response=t}}class yh extends Ys{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Ii.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ri[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const m=new ReadableStream({start(p){_();function _(){h.read().then(({done:y,value:M})=>{if(y)p.close();else{x+=M.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,b=u.length;w<b;w++){const T=u[w];T.onProgress&&T.onProgress(E)}p.enqueue(M),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Tx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ii.add(e,c);const u=Ri[e];delete Ri[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Ri[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class cm extends Ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ii.get(e);if(r!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r;const o=Pr("img");function l(){u(),Ii.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(h){u(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class Sh extends Ys{constructor(e){super(e)}load(e,t,n,s){const a=new zt,r=new cm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class Wr extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const jc=new we,tf=new F,nf=new F;class bh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yl,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wx extends bh{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Na*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class um extends Wr{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new wx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const sf=new we,ur=new F,qc=new F;class Ex extends bh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(ur),qc.copy(n.position),qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qc),n.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf)}}class Th extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ex}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ax extends bh{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Ax}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hm extends Wr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ea{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class dm extends Ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ii.get(e);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),a.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(e,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ii.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Ii.add(e,l),a.manager.itemStart(e)}}class wh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=af(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=af();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function af(){return performance.now()}const Eh="\\[\\]\\.:\\/",Rx=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",Cx="[^"+Eh.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Lx=/(WCOD+)?/.source.replace("WCOD",Cx),Dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Nx=new RegExp("^"+Px+Lx+Dx+Ix+"$"),Fx=["material","materials","bones","map"];class Ux{constructor(e,t,n){const s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ht{constructor(e,t,n){this.path=t,this.parsedPath=n||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ht.Composite(e,t,n):new ht(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){const t=Nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);Fx.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=Ux;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const rf=new we;class Ox{constructor(e,t,n=0,s=1/0){this.ray=new Ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(e,t=!0,n=[]){return vu(e,this,n,t),n.sort(of),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)vu(e[s],this,n,t);return n.sort(of),n}}function of(i,e){return i.distance-e.distance}function vu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)vu(a[r],e,t,!0)}}class _u{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fm extends os{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);const kx=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Bl,AddEquation:Ji,AddOperation:gp,AdditiveBlending:Xn,AgXToneMapping:zu,AlphaFormat:qu,AlwaysCompare:Cp,AlwaysDepth:Wo,AlwaysStencilFunc:hu,AmbientLight:hm,AnimationClip:rm,ArrayCamera:Xp,AttachedBindMode:ou,BackSide:hn,BasicDepthPacking:yp,Bone:fh,BooleanKeyframeTrack:js,Box3:Dn,BoxGeometry:Xs,BufferAttribute:_t,BufferGeometry:xt,ByteType:Wu,Cache:Ii,Camera:lh,CanvasTexture:$p,CatmullRomCurve3:xh,CineonToneMapping:Bu,ClampToEdgeWrapping:ti,Clock:wh,Color:De,ColorKeyframeTrack:Mh,ColorManagement:et,ConstantAlphaFactor:fp,ConstantColorFactor:hp,Controls:fm,CubeCamera:Up,CubeReflectionMapping:Ls,CubeRefractionMapping:Ds,CubeTexture:ch,CubeUVReflectionMapping:zr,CubicInterpolant:nm,CullFaceBack:su,CullFaceFront:Jf,CullFaceNone:$f,Curve:Jp,CustomBlending:Iu,CustomToneMapping:vp,Data3DTexture:jl,DataArrayTexture:ah,DataTexture:Gr,DefaultLoadingManager:lm,DepthFormat:Ts,DepthStencilFormat:Ns,DepthTexture:Lr,DetachedBindMode:_p,DirectionalLight:ic,DiscreteInterpolant:sm,DodecahedronGeometry:ec,DoubleSide:cn,DstAlphaFactor:rp,DstColorFactor:lp,EdgesGeometry:Qp,EqualCompare:wp,EqualDepth:jo,EquirectangularReflectionMapping:Zo,EquirectangularRefractionMapping:$o,Euler:In,EventDispatcher:os,FileLoader:yh,Float32BufferAttribute:Tt,FloatType:Cn,FrontSide:Wn,Frustum:Yl,GLSL3:du,GreaterCompare:Ep,GreaterDepth:Yo,GreaterEqualCompare:Rp,GreaterEqualDepth:qo,Group:_n,HalfFloatType:bn,ImageBitmapLoader:dm,ImageLoader:cm,ImageUtils:Dp,InstancedBufferAttribute:Rl,InstancedMesh:ph,IntType:zl,InterleavedBuffer:dh,InterleavedBufferAttribute:Ua,Interpolant:ja,InterpolateDiscrete:Da,InterpolateLinear:Ia,InterpolateSmooth:Bo,KeepStencilOp:_s,KeyframeTrack:oi,LatheGeometry:Jl,Layers:ql,LessCompare:Tp,LessDepth:Xo,LessEqualCompare:nh,LessEqualDepth:Ps,Light:Wr,Line:$l,LineBasicMaterial:mh,LineLoop:Zp,LineSegments:Kp,LinearFilter:Pt,LinearInterpolant:im,LinearMipmapLinearFilter:zn,LinearMipmapNearestFilter:_r,LinearSRGBColorSpace:fn,LinearToneMapping:Ou,LinearTransfer:Vr,Loader:Ys,LoaderUtils:Ea,LoadingManager:om,LuminanceAlphaFormat:Zu,LuminanceFormat:Ku,MOUSE:bs,Material:Gn,MathUtils:ws,Matrix3:qe,Matrix4:we,MaxEquation:ip,Mesh:Bt,MeshBasicMaterial:di,MeshDepthMaterial:hh,MeshDistanceMaterial:Gp,MeshPhysicalMaterial:ri,MeshStandardMaterial:ns,MinEquation:np,MirroredRepeatWrapping:Rr,MixOperation:mp,MultiplyBlending:ru,MultiplyOperation:Uu,NearestFilter:St,NearestMipmapLinearFilter:Sa,NearestMipmapNearestFilter:Gu,NeutralToneMapping:Hu,NeverCompare:bp,NeverDepth:Go,NoBlending:ni,NoColorSpace:Bn,NoToneMapping:Fi,NormalAnimationBlendMode:xp,NormalBlending:ts,NotEqualCompare:Ap,NotEqualDepth:Ko,NumberKeyframeTrack:ks,Object3D:bt,ObjectSpaceNormalMap:Sp,OneFactor:Fu,OneMinusConstantAlphaFactor:pp,OneMinusConstantColorFactor:dp,OneMinusDstAlphaFactor:op,OneMinusDstColorFactor:cp,OneMinusSrcAlphaFactor:Pa,OneMinusSrcColorFactor:ap,OrthographicCamera:Os,PCFShadowMap:Du,PCFSoftShadowMap:Qf,PMREMGenerator:pu,PerspectiveCamera:ln,Plane:Pi,PlaneGeometry:Us,PointLight:Th,Points:vh,PointsMaterial:gh,PolyhedronGeometry:Ql,PropertyBinding:ht,Quaternion:pn,QuaternionKeyframeTrack:Bs,QuaternionLinearInterpolant:am,RED_GREEN_RGTC2_Format:Sl,RED_RGTC1_Format:Ju,REVISION:kl,RGBADepthPacking:eh,RGBAFormat:en,RGBAIntegerFormat:Xl,RGBA_ASTC_10x10_Format:gl,RGBA_ASTC_10x5_Format:fl,RGBA_ASTC_10x6_Format:pl,RGBA_ASTC_10x8_Format:ml,RGBA_ASTC_12x10_Format:vl,RGBA_ASTC_12x12_Format:_l,RGBA_ASTC_4x4_Format:al,RGBA_ASTC_5x4_Format:rl,RGBA_ASTC_5x5_Format:ol,RGBA_ASTC_6x5_Format:ll,RGBA_ASTC_6x6_Format:cl,RGBA_ASTC_8x5_Format:ul,RGBA_ASTC_8x6_Format:hl,RGBA_ASTC_8x8_Format:dl,RGBA_BPTC_Format:br,RGBA_ETC2_EAC_Format:sl,RGBA_PVRTC_2BPPV1_Format:tl,RGBA_PVRTC_4BPPV1_Format:el,RGBA_S3TC_DXT1_Format:Mr,RGBA_S3TC_DXT3_Format:yr,RGBA_S3TC_DXT5_Format:Sr,RGBFormat:Yu,RGB_BPTC_SIGNED_Format:xl,RGB_BPTC_UNSIGNED_Format:Ml,RGB_ETC1_Format:nl,RGB_ETC2_Format:il,RGB_PVRTC_2BPPV1_Format:Qo,RGB_PVRTC_4BPPV1_Format:Jo,RGB_S3TC_DXT1_Format:xr,RGFormat:$u,RGIntegerFormat:Wl,RawShaderMaterial:em,Ray:Ws,Raycaster:Ox,RedFormat:Hr,RedIntegerFormat:Gl,ReinhardToneMapping:ku,RenderTarget:Ip,RepeatWrapping:vi,ReverseSubtractEquation:tp,SIGNED_RED_GREEN_RGTC2_Format:bl,SIGNED_RED_RGTC1_Format:yl,SRGBColorSpace:Ut,SRGBTransfer:ut,Scene:El,ShaderChunk:Ke,ShaderLib:Qn,ShaderMaterial:It,ShortType:Xu,Skeleton:Zl,SkinnedMesh:Yp,Source:sh,Sphere:Yn,SphereGeometry:tc,Spherical:_u,SpotLight:um,Sprite:Al,SpriteMaterial:ss,SrcAlphaFactor:Vo,SrcAlphaSaturateFactor:up,SrcColorFactor:sp,StaticDrawUsage:wl,StringKeyframeTrack:qs,SubtractEquation:ep,SubtractiveBlending:au,TOUCH:ys,TangentSpaceNormalMap:th,Texture:zt,TextureLoader:Sh,TorusGeometry:nc,Triangle:Sn,TriangleFanDrawMode:Tl,TriangleStripDrawMode:Qu,TrianglesDrawMode:Mp,UVMapping:Vu,Uint16BufferAttribute:rh,Uint32BufferAttribute:oh,UniformsLib:be,UniformsUtils:Fs,UnsignedByteType:Ln,UnsignedInt248Type:Is,UnsignedInt5999Type:ju,UnsignedIntType:_i,UnsignedShort4444Type:Hl,UnsignedShort5551Type:Vl,UnsignedShortType:La,VSMShadowMap:ui,Vector2:ve,Vector3:F,Vector4:it,VectorKeyframeTrack:zs,WebGL3DRenderTarget:fu,WebGLCoordinateSystem:hi,WebGLCubeRenderTarget:Op,WebGLRenderTarget:Yt,WebGLRenderer:jp,WebGLUtils:Wp,WebGPUCoordinateSystem:Cr,WrapAroundEnding:uu,ZeroCurvatureEnding:lu,ZeroFactor:Nu,ZeroSlopeEnding:cu,createCanvasElement:Lp},Symbol.toStringTag,{value:"Module"})),lf={type:"change"},Rh={type:"start"},pm={type:"end"},No=new Ws,cf=new Pi,Bx=Math.cos(70*ws.DEG2RAD),Xt=new F,yn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yc=1e-6;class zx extends fm{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new pn,this._lastTargetPosition=new F,this._quat=new pn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _u,this._sphericalDelta=new _u,this._scale=1,this._panOffset=new F,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new F,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vx.bind(this),this._onPointerDown=Hx.bind(this),this._onPointerUp=Gx.bind(this),this._onContextMenu=Zx.bind(this),this._onMouseWheel=jx.bind(this),this._onKeyDown=qx.bind(this),this._onTouchStart=Yx.bind(this),this._onTouchMove=Kx.bind(this),this._onMouseDown=Wx.bind(this),this._onMouseMove=Xx.bind(this),this._interceptControlDown=$x.bind(this),this._interceptControlUp=Jx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lf),this.update(),this.state=vt.NONE}update(e=null){const t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Xt.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(No.origin.copy(this.object.position),No.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(No.direction))<Bx?this.object.lookAt(this.target):(cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),No.intersectPlane(cf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Yc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yc||this._lastTargetPosition.distanceToSquared(this.target)>Yc?(this.dispatchEvent(lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Xt.copy(s).sub(this.target);let a=Xt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Hx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Vx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Gx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pm),this.state=vt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Wx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=vt.DOLLY;break;case bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}break;case bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Rh)}function Xx(i){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jx(i){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(i.preventDefault(),this.dispatchEvent(Rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pm))}function qx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Yx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=vt.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=vt.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Rh)}function Kx(i){switch(this._trackPointer(i),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=vt.NONE}}function Zx(i){this.enabled!==!1&&i.preventDefault()}function $x(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qx(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),a=n?n.count:s.count;let r=0;const o=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,y=o.length;_<y;_++){const M=o[_],E=i.attributes[M];l[M]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const w=i.morphAttributes[M];w&&(c[M]||(c[M]=[]),w.forEach((b,T)=>{const S=new b.array.constructor(b.count*b.itemSize);c[M][T]=new b.constructor(S,b.itemSize,b.normalized)}))}const f=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=f*x;for(let _=0;_<a;_++){const y=n?n.getX(_):_;let M="";for(let E=0,w=o.length;E<w;E++){const b=o[E],T=i.getAttribute(b),S=T.itemSize;for(let v=0;v<S;v++)M+=`${~~(T[h[v]](y)*x+m)},`}if(M in t)u.push(t[M]);else{for(let E=0,w=o.length;E<w;E++){const b=o[E],T=i.getAttribute(b),S=i.morphAttributes[b],v=T.itemSize,R=l[b],N=c[b];for(let I=0;I<v;I++){const U=h[I],k=d[I];if(R[k](r,T[U](y)),S)for(let D=0,B=S.length;D<B;D++)N[D][k](r,S[D][U](y))}}t[M]=r,u.push(r),r++}}const p=i.clone();for(const _ in i.attributes){const y=l[_];if(p.setAttribute(_,new y.constructor(y.array.slice(0,r*y.itemSize),y.itemSize,y.normalized)),_ in c)for(let M=0;M<c[_].length;M++){const E=c[_][M];p.morphAttributes[_][M]=new E.constructor(E.array.slice(0,r*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(u),p}function uf(i,e){if(e===Mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tl||e===Qu){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Tl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class mm extends Ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new _M(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Ea.extractUrlBase(e);r=Ea.resolveURL(c,this.path)}else r=Ea.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new yh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gm){try{r[tt.KHR_BINARY_GLTF]=new xM(e)}catch(h){s&&s(h);return}a=JSON.parse(r[tt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new DM(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){const h=a.extensionsUsed[u],d=a.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:r[h]=new nM;break;case tt.KHR_DRACO_MESH_COMPRESSION:r[h]=new MM(a,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:r[h]=new yM;break;case tt.KHR_MESH_QUANTIZATION:r[h]=new SM;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function eM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tM{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],fn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ic(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Th(u),c.distance=h;break;case"spot":c=new um(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class nM{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return di}extendParams(e,t,n){const s=[];e.color=new De(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],fn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Ut))}return Promise.all(s)}}class iM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class sM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(o,o)}return Promise.all(a)}}class aM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class rM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class oM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ut)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class lM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class cM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(o[0],o[1],o[2],fn),Promise.all(a)}}class uM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class hM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(o[0],o[1],o[2],fn),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Ut)),Promise.all(a)}}class dM{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class fM{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class pM{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class mM{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class gM{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class vM{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(u*h);return r.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class _M{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const g of h){const x=new we,m=new F,p=new pn,_=new F(1,1,1),y=new ph(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&_.fromBufferAttribute(l.SCALE,M),y.setMatrixAt(M,x.compose(m,p,_));for(const M in l)if(M==="_COLOR_0"){const E=l[M];y.instanceColor=new Rl(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);bt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const gm="glTF",hr=12,hf={JSON:1313821514,BIN:5130562};class xM{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-hr,a=new DataView(e,hr);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===hf.JSON){const c=new Uint8Array(e,hr+r,o);this.content=n.decode(c)}else if(l===hf.BIN){const c=hr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class MM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const u in r){const h=xu[u]||u.toLowerCase();o[h]=r[u]}for(const u in e.attributes){const h=xu[u]||u.toLowerCase();if(r[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Aa[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,fn,d)})})}}class yM{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class SM{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class vm extends ja{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,_=1-m,y=p-d+h;for(let M=0;M!==o;M++){const E=r[x+M+o],w=r[x+M+l]*u,b=r[g+M+o],T=r[g+M]*u;a[M]=_*E+y*w+m*b+p*T}return a}}const bM=new pn;class TM extends vm{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return bM.fromArray(a).normalize().toArray(a),a}}const kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Aa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},df={9728:St,9729:Pt,9984:Gu,9985:_r,9986:Sa,9987:zn},ff={33071:ti,33648:Rr,10497:vi},Kc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wM={CUBICSPLINE:void 0,LINEAR:Ia,STEP:Da},Zc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function EM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ns({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),i.DefaultMaterial}function gs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function AM(i,e,t){let n=!1,s=!1,a=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(a){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function RM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function CM(i){let e;const t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$c(t.attributes):e=i.indices+":"+$c(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$c(i.targets[n]);return e}function $c(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const LM=new we;class DM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new Sh(this.options.manager):this.textureLoader=new dm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return gs(a,o,s),Ci(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,u]of r.children.entries())a(u,o.children[c])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(Ea.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Kc[s.type],o=Aa[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new _t(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Kc[s.type],c=Aa[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,m;if(f&&f!==h){const p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(_);y||(x=new c(o,p*f,s.count*f/u),y=new dh(x,f/u),t.cache.add(_,y)),m=new Ua(y,l,d%f/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),m=new _t(x,l,g);if(s.sparse!==void 0){const p=Kc.SCALAR,_=Aa[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new _(r[1],y,s.sparse.count*p),w=new c(r[2],M,s.sparse.count*l);o!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,T=E.length;b<T;b++){const S=E[b];if(m.setX(S,w[b*l]),l>=2&&m.setY(S,w[b*l+1]),l>=3&&m.setZ(S,w[b*l+2]),l>=4&&m.setW(S,w[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return u.magFilter=df[d.magFilter]||Pt,u.minFilter=df[d.minFilter]||zn,u.wrapS=ff[d.wrapS]||vi,u.wrapT=ff[d.wrapT]||vi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==St&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:r.mimeType});return l=o.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){const m=new zt(x);m.needsUpdate=!0,d(m)}),t.load(Ea.resolveURL(h,a.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Ci(h,r),h.userData.mimeType=r.mimeType||PM(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[tt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new gh,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new mh,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ns}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){const h=s[tt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ut)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=cn);const u=a.alphaMode||Zc.OPAQUE;if(u===Zc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Zc.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==di&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ve(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==di&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==di){const h=a.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],fn)}return a.emissiveTexture!==void 0&&r!==di&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Ut)),Promise.all(c).then(function(){const h=new r(o);return a.name&&(h.name=a.name),Ci(h,a),t.associations.set(h,{materials:e}),a.extensions&&gs(s,h,a),h})}createUniqueName(e){const t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return pf(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=CM(c),h=s[u];if(h)r.push(h.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=pf(new xt,c,t),s[u]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const u=r[l].material===void 0?EM(this.cache):this.getDependency("material",r[l].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const x=u[f],m=r[f];let p;const _=c[f];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new Yp(x,_):new Bt(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===kn.TRIANGLE_STRIP?p.geometry=uf(p.geometry,Qu):m.mode===kn.TRIANGLE_FAN&&(p.geometry=uf(p.geometry,Tl));else if(m.mode===kn.LINES)p=new Kp(x,_);else if(m.mode===kn.LINE_STRIP)p=new $l(x,_);else if(m.mode===kn.LINE_LOOP)p=new Zp(x,_);else if(m.mode===kn.POINTS)p=new vh(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&RM(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),Ci(p,a),m.extensions&&gs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&gs(s,h[0],a),h[0];const d=new _n;a.extensions&&gs(s,d,a),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(ws.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h){o.push(h);const d=new we;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zl(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),u.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let _=0,y=d.length;_<y;_++){const M=d[_],E=f[_],w=g[_],b=x[_],T=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const S=n._createAnimationTracks(M,E,w,b,T);if(S)for(let v=0;v<S.length;v++)p.push(S[v])}return new rm(a,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)r.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,LM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new fh:c.length>1?u=new _n:c.length===1?u=c[0]:u=new bt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=r),Ci(u,a),a.extensions&&gs(n,u,a),a.matrix!==void 0){const h=new we;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new _n;n.name&&(a.name=s.createUniqueName(n.name)),Ci(a,n),n.extensions&&gs(t,a,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)a.add(l[u]);const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof Gn||d instanceof zt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];Yi[a.path]===Yi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Yi[a.path]){case Yi.weights:c=ks;break;case Yi.rotation:c=Bs;break;case Yi.position:case Yi.scale:c=zs;break;default:switch(n.itemSize){case 1:c=ks;break;case 2:case 3:default:c=zs;break}break}const u=s.interpolation!==void 0?wM[s.interpolation]:Ia,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Yi[a.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mu(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Bs?TM:vm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function IM(i,e,t){const n=e.attributes,s=new Dn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const u=Mu(Aa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new F,l=new F;for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=Mu(Aa[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new Yn;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function pf(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(const r in n){const o=xu[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return et.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Ci(i,e),IM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?AM(i,e.targets,t):i})}const Ch={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const NM=new Os(-1,1,1,-1,0,1);class FM extends xt{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}}const UM=new FM;class sc{constructor(e){this._mesh=new Bt(UM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,NM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ac extends Ks{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof It?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fs.clone(e.uniforms),this.material=new It({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new sc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class mf extends Ks{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class OM extends Ks{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class kM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ac(Ch),this.copyPass.material.blending=ni,this.clock=new wh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mf!==void 0&&(r instanceof mf?n=!0:r instanceof OM&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class BM extends Ks{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const zM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Oa extends Ks{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(a,r,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Yt(a,r,{type:bn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Yt(a,r,{type:bn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const o=zM;this.highPassUniforms=Fs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Ch;this.copyUniforms=Fs.clone(u.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new di,this.fsQuad=new sc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Oa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Oa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new It({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new It({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Oa.BlurDirectionX=new ve(1,0);Oa.BlurDirectionY=new ve(0,1);const HM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class VM extends Ks{constructor(){super();const e=HM;this.uniforms=Fs.clone(e.uniforms),this.material=new em({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new sc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ou?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class GM extends Ks{constructor(e){super();const t=Ch;this.textureID="tDiffuse",this.uniforms=Fs.clone(t.uniforms),this.material=new It({uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,blending:ni}),this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new Yt(1,1,{type:bn}),this.renderTarget.texture.name="SavePass.rt"),this.needsSwap=!1,this.fsQuad=new sc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),e.setRenderTarget(this.renderTarget),this.clear&&e.clear(),this.fsQuad.render(e)}setSize(e,t){this.renderTarget.setSize(e,t)}dispose(){this.renderTarget.dispose(),this.material.dispose(),this.fsQuad.dispose()}}const _m=`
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
`,WM=`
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
`,XM=`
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
`,gf=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,jM=`
precision highp float;
varying vec2 vUv;
uniform float uSliceZ;      // 0..1
uniform float uHalfSize;    // box half extent (world)
${_m}
${WM}
${XM}
void main() {
  vec3 p = (vec3(vUv, uSliceZ) * 2.0 - 1.0) * uHalfSize;
  vec3 d = densityField(p);
  gl_FragColor = vec4(d.x, d.y, 1.0, d.z);
}
`,qM=`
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
`,YM="43A8Go3nv0Eh35AOZeIC9TPaRJNasGlK7tc68ZMTVpor0Wz7iC3Wgr2r/NoJZn3WEbKGaZwlWqcOMmCPeyihXCCCtV/TdKVm7FKxNv+BKZZrpgeBJtIXg79iJn5F4PjAYRA4q5xE8ZUKyVyFHsXvPlr5LRq4CYDcTfga4lP/kkfuMKPyVBI2uIoqzXanQFu/Hudi8MFx9i6nBJ7NaS8Bg7DqfdwGxWQg4UsxouVQjAOX3KlQ5c89bsmynUO8B8ivZtYEySiB9gGeXvEJmBfr0Eh7tDmYCkKN5nX/G7qMTtcdlUcnV3SlOH1rEpRxK6+/I245kHb8mB6JA2mANdlyETuXd0WSwdxKfBy+SNa1cIygESviUqreXLdNN1mq6qA8cFvMtecZ97LR6rr1PNBhe0fqxRRer0gw69Un8qkeVoi+UemyGVyobsvmM2eGVC8H+VnHiBrMeiENxpfdEXYj88QJ/oQ0j00AiShXqQfeFv+kC4LaKQXAY6JQt12N5Z/6FSTbbTn+LA4/jqr4Id/FPa3ZbkT9ZzSg2W8ohETQZLMymhNpocPdXpxCHcSBTZs0zGezTJ7vheF3FDvGCkgsz4NeowmKzprgulgIoHgS7mV/JJa2BJHwsT7sYfm+ClWI4XpR2EMrDm/K/HhlkOm5WYwg8zLRbUAOyv6Xbtd8ZKz2Nrjse1BlIILtKdJEkbueSxbqMVzBTIAXjAKuMOWkGD+8qyHwfbrkNa4Q2S8icwFB4XhUkBu5WYwtrxn0ukECxpBJKMMS8rNMccRirzNYAPfJpHfkDyjVV8qcT3uUbcn4AmPNk1emHoZQlvFGp9H4v5gUrMf6JqTbSoBVJZzmcNUbZ+GgQJLVAzmX/RrldYrVOVOG0Wud9nO7H9Y58SRJjy7qchX6P2jtCcxbthdmgSlf1wdlN3XpAWnQ4jiKD1CZ8HgGsFswdqbhEIVP18Ala7ILILpCrBMvRONqDrld23eiTji2BYzXLbxyO4ef40yxPO6hSIe0mUK9EqhdxLIvqlg9zvyDyB30V7lsLZ8OQ+iVY/yPNep+mGD7qILNG6wMwuOCm8lNrHudId0F8zMNy4oie+bUF2D4M5Twdh/7fwq/jS0Xat9HiiXMQK3tXoCmLcRM3wJa2LUKiipTmUT+hyhaGdolYucTQ/5kxVR3lm39UcEwDVXEI26FB0zWZ0XrI9ubU6sLwGGdffcIjs4b9dkSdaJoxR5Nzz3AA+VzZTvPs2zudzW+WdSBrJEmvdkVqQJnk6fxf9uvzT3mlxTLiGFw9bpBlO811BhScTezTXlZPbaEKfWRduxsn9UzteuUBfVDkwmk9I4LMEsY6DizW+o+0bdyOkmfG1O3J6ZzNbWjSAR84yhytAHlwZnfKb0Dm8oc6EaoOA+sJPZYfBEhqFF+MK/HSh9rt8nvoml+Rx+ahOAZJ4voA2b/jlzA91Ed5xPTOIYcWKRDaIUdX/uIaPAyjtMHWMDcYYMXQo/JX9zDZxPWVoXiO5h0XQPejPnJcjFMYPrHri583Q0yggDSeC7AX6fG9NaO/yuvSdIPp0Pirl9w/3ubLEfMuOKl+ixGnuSN+ymhzRH6J9VAwhAtpgbywJ4JVmzUQ5zEbeJBmrCL+06WC2ZLDnfL6547dMUffgtOJ7QU5IvwDJdoNgOIbww6HrtyAGN9q1OEtZZPZeVYj7B32RaWuiDzTKok8GTcO24i6Hgtt8M4GVcGkPEwVdiTzaDDP2pTsHQoT8J51LnzrXtcQe+0R+cVNfQceK/RI0QSOuyATjaJEl/Qkw9UGZ8Gz6xA3aBdldp/vN9itaL4FzbyhR/UATf52RztqlcjlU3o0pwz2STBjKFtyOo4m4Hdaswpp/fK4LB5OIS7yn7zXL2DFO6HI/dpqU0mFYdGbbx4SmLpqZLHf6FejkAQ32QuBsQWgpJqWAXgXCoISr8N/rdaixxlAXAs6gr9SSu14EaQMVVvAq5CDC/zb8vqACtb5AiZMHFaFka7CMww/oO/popsVP0LqfXPPbh9+I5gcTGhS+bAPZxSvaFa1qdylhAkatj9xUrU5I3GoD96rpnPi6XWE8r9tt4rZ+d6tGxGGfA5s95EySx4Sx+X26Ua0+ggkwZzr9p++RhCjR9lNVLI7aCzHJgrdbpWgR3XDlM6/BpBuH1PIj+G9JpPIKWR2VvPdiSiG2K8nuiHDGdSQayDVcj1FzJeIpDOasHmA/eFPXkFXjuApmEWN/1ktJHhYMJyJu1njaEFrnUP0Tz2ASqeDUvnlH/uNxRvsM0y7cMAOrLYQofE8EqrB9w6erDQE6fBTOTTDPXokwTOSCXvMQuD261YMsDx0F02wolh3VXFfvpltwTQUY3YVkD5JHmSbPspemSlCpl25C+GTp0pW9ts+iaJbrZPQMGr3nKGo7xqnUoDld4RR2zkJaDuFbhzrjaNzCw+cKsm9ALFYJ65FtpbnBzkUNE5uxNZt/IO6ZAyG5WwM5vLIX1pGppZEUDNHfM3zvl3IIOUDLRLfC+XRB/kFadY8N8Ruph8qBuJReYLyou+D3DsJWP/lm4hxHRFt/FjCulZFN8wivApuffje0+rhxhhtjqp1lb1yWjiCM7xUG6+hx56X0YuauA203NTpTdK8zCqkIDJRNekO2GqzVV+PsdGeP+kXsXUUDaOAl4r6W/GoVLrwix0PhmPWKqEYKEG20Waw/+Lz+xPD/yyJ+9qf7XVQVcBsR2KCt/4hQAq4aPXh7sDkLBDCHWoaMex2ZMKQCiPCGP7nQGu1CL+vzwqfPgxDa44B6MhvpNdg8IalwVfIZ7h9jR4UrouSxiavm8QH2grUTntGIL63CGcRxS+Vf/T4Ed9HYm76UY0cw3elbTNW2vX53RXgT+tBjHXQ+HL/HcRvGWYzvFpknbT6olN+ZSr8sJz0WSVvA08fvYydaWCaBWwyDfcXWuAmaZNZ+wgTqmRJkm4F/TLZuigcFaLqDVQiNIpShXkJceoP2CyMs48WtwOnSLkLkpc69OKZOEfuTWacOinTynLGvbYFMeKAHPxFYTIYpXdJHlLFPW7ECdoses9cauEnQRY/Q4h8Ah9uBiARYlWtqTNcaooUgXK7EwN9CZaBpXvDbVVLHusRTO43jyf+jECpTmN0LCUPHzmwxiVBd7CX0K0NH/cn5Fj426l6Mcz/AB8HZAQwbORPp1fiM/BjEPTcYRBw5HpXvzUgGMLVa/VcFG96xwuYgHSTZ3zXH4j+xHt2Y7AblI/wh9LLAZfrddpP/TlOGf7G3opst47eRr8rjOg4GYeOgmWJaHG6ngfRIf3DVpt4cb+h3ItQ822T6IveGVKGivOpoH80pvzd5ITTr2bVYLbSKPW8W0AVKRmvA9f8gaxd9C+cFcYSS27mOPEKrGcgUWiVKwe2wuNbDnTk7sKqvfiAl0TNYxTuz0g74bSJQjKLHMJV8MYl/Yu10t/xydRi/mkTeOz9pDTawhcF3o+8MEkEjfuZr6j+RPphhtU1ps7d7WU23OxF2jdyKNyM7FhqJTjuIkzSq2D4yKR6j2Z2BlELhCFNgN8qj7+jqjYZgaM3Xa3B5JKejOtYsRB9GwiiE7sLUbGB+aEKklcEeH/dxbyQh9oz+d1Pgi2bBWrdF265WmZ2Mlm7CNTyTTqTc0wVvmZ01vmxyZY3QR2KuKyy2EOv2r0VqE49q4ElrlBjU+/Nlyq/ZsPvWDJnFfUMf/KAX6v9BxaRZ/dD7aCIXGhFbNsSCuEPRXyiLtOl6aBBzX/nxzjgCPRlV56zO1qINQCnYTYC3wsVR35iUXxDoZMIpE5UiV1j8Euh3RhmgC79ZI6yxypaNqvb50e/NgWXUmSetOtiw+5cUIa2lE1p3/pLstv7EfHj9ylNNEndqW/4m6i79G9pgj7rxXO90njP13dhuwLxf2WATTMQWguyPG+5iVSQTRgpv0JwIwm+AvCVWWwGye5YzrvbX4Dr+U7ZAq0QhdjMeNAbU/nOacoxX4RJHOjU30jRlntfwy1j3M7EaNvAMfV6ylO3WagtHJGkqI8+oxTmgWuFkm7WpEZUJoq93vbiZgRgdUhllsJbY2x1Uy/MeBiuI3BpdZL56lVhdpjufiXGXWRyIMx6BJb1eMYeQzcznT2gsqe6Ndp+sjei8JOBcdXtetgxXq62u1SNPxnlAT1PRDlLXQSYifPBB+xRS6BWkizBTupHXk+yIYpt+5Jpy9A4SJWLQ0/Ibd/EF01qWso+Ug1qwItRYUcmwymG9Kuh53Paxz6mYfyNp/7kukT4J/A9GPiVvK9mPsEN21ZxH9hEr1olP55i6kyR3LVG+6f33Udm4f+0qLzYsx04lY6cCJJs4FUOce2W3u+alB1xTwk2H0Wm9BrDktirZ/RIpcAs/KIRqzVwGDunAH1lrFAhA+80GYUTnENO7gnQryC7sNb2gzsqd9HFwnbQSrRCYqta1IviUMosowu333pQ4r93Tmfzxs0Bk0T0FThviNRzmAvkD/vsuKUWK19548CmiwU/nkylGQli2+r6pUZ76Nc/hDppLr6CHXrxB9TCrwWZ1Enc1nrbZnfdCiFZDqPeucE9lOmeyc3vyDbElH6atdLpI+5QssAvffUMVSFY7RIMcyWA3HIXtxQojzXknH0MqvIkuUPv4HzPK65GqPMaxa3o3HC2Qteyor4ZaDGNB2yYOYHax3yo057niDLvwLgeh6CP7VKIDaTGINnEqjOXITZCHxJsSykIFqO+EXpCf8yR98iORmF60kEdSxFhqp4yj2A0FTghF42FGdD/HM4m/XB1mPh9XzTre+9/jC3SCSZQLod92VBytgEacYweVCsxJR/Y5z8uWqqnea21AfrWQ30IjSwmSrC2O22khCoJldrEakqhhafZStGAVl83wzodvFYot6LDJV5TOUXmNokiVvzDNRRjkIq0Bs6VJNtKNmOvKFw+UgYdK0FheVM3tCOQuxQk75WB+iLb82bP45rpRjKKm400VT7szOngFa0b+QUPiuoyADieVnygA7A/z+cTWQTiMUJ6Y8+V8YrX3y6GbF3Cjdvz7I6xh7ktCX3w1E4s5EFgL0WbCTvwQ3TOwKezWq47HE0shKYw2jcpR59sTDw20BY0mai/iFumjoM+THayKD9HETuXaR+TxLSYgSJ3V/7S+esPuCeXkSR+mTtvH5OmBddg/baTCOMMkhg5RjCAXqsI7h/L0zZtPDLo2mIWSJi3i+XeSYM+5M3dqsv7nsU0qQlYY/EA4ZyHiymRxoz/YjjRyaiZjyt+AO2zIlX0m2Q5jiW4BWqeQgcglHtAJpIf6yKUtjDabDaWvOcRrwjmT1yEO94L0/W57fLdoveXyPUB7XGkArPd+Sebu0QmDb3Thlh8wVVzo1kROAmrT7muPIGvQ/4nUktBoPGFm/VT67GiFO2zBr9oTcPl1QLr8NwqD547lAeu10VUjwndkWouSqgyXVDwus19r6VdMPSE2w3zg==";let Jc=null;function KM(){if(Jc)return Jc;const i=atob(YM),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);const t=new Gr(e,64,64,Hr,Ln);return t.wrapS=t.wrapT=vi,t.magFilter=t.minFilter=St,t.generateMipmaps=!1,t.colorSpace=Bn,t.unpackAlignment=1,t.needsUpdate=!0,Jc=t,t}const ZM=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,$M=`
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
uniform float uStarVis; // pc19e CPU LOS transmittance camera->star (0 buried .. 1 clear)

varying vec3 vWorldPos;
${_m}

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
float fgLane(vec3 pl) {
  float r0 = length(pl);
  if (r0 > 2.4 * uR) return 0.0;
  // lumpy boundary: radius warped by low-freq noise → no spherical limb doughnut
  float lump = vnoise(pl / uR * 0.85 + uLaneSeed.zxy * 0.37 + 3.1);
  float r = r0 * (0.72 + 0.62 * lump);
  float shell = smoothstep(0.22 * uR, 0.60 * uR, r0) * (1.0 - smoothstep(1.30 * uR, 1.90 * uR, r));
  if (shell < 1e-3) return 0.0;
  vec3 q = pl / uR * 1.35 + uLaneSeed;
  float wv = vnoise(q * 1.7 + 7.3);
  vec3 lq = q + vec3(wv * 0.95, wv * 0.25, -wv * 0.75);
  float nz = 0.58 * vnoise(lq * vec3(1.0, 2.3, 1.0)) + 0.27 * vnoise(lq * 3.1 + 19.1) + 0.15 * vnoise(lq * 7.3 + 41.7);
  // ridged band → lanes are filament ribbons, not fog sheets
  float band = 1.0 - abs(nz - 0.56) / 0.075;
  // pc14d: low-freq clump mask → lane PATCHES with clean black-metal gaps
  float clump = smoothstep(0.42, 0.62, vnoise(q * 0.75 + vec3(31.0, 5.0, 17.0)));
  float bb = clamp(band, 0.0, 1.0);
  return bb * bb * clump * shell;
}
void main() {
  if (uBaked < 0.5) discard;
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

  float dt = (tFar - tNear) / float(uSteps);
  // Spatial dither only in open gas — near metal it creates circular stipple/leak rings.
  // pc19: decorrelated per-pixel dither (no IGN diagonal hatch, no metal-side slicing)
  float jitter = texture(uBlueNoise, gl_FragCoord.xy / 64.0).r; // pc19b blue noise
  if (uBnScramble > 0.5) { // pc26e: de-tile (per-64px-tile offset + value rotation)
    vec2 tile26 = floor(gl_FragCoord.xy / 64.0);
    vec3 h26 = fract(sin(vec3(dot(tile26, vec2(127.1, 311.7)), dot(tile26, vec2(269.5, 183.3)), dot(tile26, vec2(419.2, 371.9)))) * 43758.5453);
    jitter = fract(texture(uBlueNoise, (gl_FragCoord.xy + floor(h26.xy * 64.0)) / 64.0).r + h26.z);
  }
  float t = tNear + dt * jitter;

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
    if (i >= uSteps || max(max(Tr.r, Tr.g), Tr.b) < 0.01) break;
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
      float gk = exp(-ndk / 0.028);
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
      float ld = fgLane(pl) * laneOpen * mix(laneRadOpen, 1.0, laneMetal);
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
    if (!frontPassed || t < tScene + softW * 0.55) {
      densFrontMax = max(densFrontMax, densRaw);
      densFrontAcc += densRaw * dt;
    }
    // pc13c: wider coplanar wrap so dens hugging metal buries decks
    if (tScene < 1e19 && abs(t - tScene) < softW * 1.85) {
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
`,dr={cinematic:{steps:84,detail:1},perf:{steps:24,detail:0}},Es={oil:{id:"oil",label:"oil",densScale:1.12,hueBias:0,wrapTight:1.02,film:1,filmOpd:1.85,sat:1.45,emission:.58,rim:.85,glow:.11,rays:.18,extinctionMul:1.08,intensity:1.18,hgFwd:.78,hgBack:-.36,hgFwdW:.72,sigmaRgb:[.75,1,1.32],dustMul:1,gasEmit:1,phaseBoost:1,flareMul:.65,grainMul:1},cool:{id:"cool",label:"cool",densScale:1.02,hueBias:-.48,wrapTight:1.08,film:.48,filmOpd:1.55,sat:1.32,emission:1.05,rim:1.2,glow:.16,rays:.34,extinctionMul:.95,intensity:1.15,hgFwd:.86,hgBack:-.28,hgFwdW:.82,sigmaRgb:[.62,.95,1.45],dustMul:.75,gasEmit:1.25,phaseBoost:1.15,flareMul:.7,grainMul:.9},warm:{id:"warm",label:"warm",densScale:1.15,hueBias:.52,wrapTight:1.04,film:1.2,filmOpd:2.15,sat:1.52,emission:.88,rim:1,glow:.12,rays:.2,extinctionMul:1.12,intensity:1.16,hgFwd:.68,hgBack:-.48,hgFwdW:.58,sigmaRgb:[.92,1.05,1.18],dustMul:1.25,gasEmit:.78,phaseBoost:.9,flareMul:.55,grainMul:1.1},thin:{id:"thin",label:"thin",densScale:.72,hueBias:-.12,wrapTight:.94,film:1.3,filmOpd:2.35,sat:1.38,emission:1.2,rim:1.35,glow:.18,rays:.38,extinctionMul:.75,intensity:1.2,hgFwd:.9,hgBack:-.22,hgFwdW:.88,sigmaRgb:[.55,.88,1.38],dustMul:.55,gasEmit:1.45,phaseBoost:1.3,flareMul:.75,grainMul:.85},dense:{id:"dense",label:"dense",densScale:1.65,hueBias:.18,wrapTight:1.3,film:.7,filmOpd:1.35,sat:1.36,emission:.78,rim:.9,glow:.1,rays:.16,extinctionMul:1.35,intensity:1.12,hgFwd:.62,hgBack:-.55,hgFwdW:.5,sigmaRgb:[.88,1.1,1.42],dustMul:1.5,gasEmit:.65,phaseBoost:.75,flareMul:.45,grainMul:1.2}},Ll=Object.keys(Es);function Qi(i){let e=i>>>0||1;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function As(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function wr(i){const e=Qi((i^As("nebula:look")^3266489909)>>>0),t={oil:1.15,cool:1.1,warm:1,thin:.95,dense:.75};let n=0;for(const a of Ll)n+=t[a]||1;let s=e()*n;for(const a of Ll)if(s-=t[a]||1,s<=0)return a;return"oil"}function JM(i,e){const t=Es[e]||Es.oil,n=Qi((i^As("nebula:optics:"+t.id)^2246822507)>>>0),s=(r,o)=>r+(o-r)*n(),a=t.sigmaRgb||[.75,1,1.32];return{densScale:t.densScale*s(.9,1.12),hueBias:t.hueBias+s(-.1,.1),wrapTight:t.wrapTight*s(.9,1.12),film:t.film*s(.88,1.14),filmOpd:t.filmOpd*s(.85,1.2),sat:t.sat*s(.94,1.08),emission:t.emission*s(.9,1.12),rim:t.rim*s(.88,1.14),glow:t.glow*s(.85,1.2),rays:t.rays*s(.85,1.2),extinctionMul:t.extinctionMul*s(.92,1.1),intensity:t.intensity,hgFwd:t.hgFwd+s(-.06,.06),hgBack:t.hgBack+s(-.08,.08),hgFwdW:t.hgFwdW+s(-.08,.08),sigmaRgb:[a[0]*s(.9,1.12),a[1]*s(.94,1.08),a[2]*s(.9,1.12)],dustMul:t.dustMul*s(.85,1.2),gasEmit:t.gasEmit*s(.85,1.2),phaseBoost:t.phaseBoost*s(.88,1.15),flareMul:t.flareMul*s(.9,1.12),grainMul:t.grainMul*s(.9,1.12)}}function vf(i,e){if(!i)return i;const t={...i,sigmaRgb:[...i.sigmaRgb||[.75,1,1.32]]},n=e?.warmth??.5,s=e?.sizeBias??1;return t.film=(t.film??1)*(.85+.35*n),t.filmOpd=(t.filmOpd??1.85)*(1.15-.3*n),t.hgFwd=(t.hgFwd??.78)+.08*(1-n)-.05*n,t.hgBack=(t.hgBack??-.36)-.06*n,t.hgFwdW=(t.hgFwdW??.72)+.1*(1-n)-.08*n,t.gasEmit=(t.gasEmit??1)*(1.2-.35*n),t.dustMul=(t.dustMul??1)*(.8+.4*n),t.sigmaRgb[0]*=.9+.25*n,t.sigmaRgb[2]*=1.15-.3*n,t.glow=(t.glow??.055)*(.85+.25*s),t.rays=(t.rays??.14)*(.9+.25*(1-n)+.1*s),t.flareMul=(t.flareMul??1)*(.85+.35*(e?.flareBias??1)),t.hueBias=(t.hueBias??0)+(n-.5)*.18,t}const ka={oil:{id:"oil",label:"oil",warm:.35,greenCap:.88,film:[0,.55,.8],p0:[.02,.78,1],p1:[.08,.71,1],p2:[1,.19,.47],p3:[.46,.15,1],acc:[.69,.2,1]},hubble:{id:"hubble",label:"hubble",warm:.65,greenCap:1.25,film:[.1,.3,.62],p0:[.1,.78,1],p1:[.1,.85,.72],p2:[1,.6,.1],p3:[.8,.22,.06],acc:[.25,.45,1]},halpha:{id:"halpha",label:"halpha",warm:.8,greenCap:.8,film:[0,.62,.72],p0:[1,.5,.62],p1:[1,.22,.36],p2:[.85,.05,.2],p3:[.36,.04,.24],acc:[.22,.55,1]},emerald:{id:"emerald",label:"emerald",warm:.2,greenCap:1.5,film:[.4,.1,.62],p0:[.12,1,.85],p1:[.04,.88,.5],p2:[0,.62,.48],p3:[.02,.3,.4],acc:[.95,.28,.7]},ember:{id:"ember",label:"ember",warm:1,greenCap:.95,film:[0,.18,.42],p0:[1,.7,.22],p1:[1,.4,.08],p2:[.92,.12,.06],p3:[.38,.04,.12],acc:[.15,.7,1]},azure:{id:"azure",label:"azure",warm:0,greenCap:.95,film:[.55,.62,.78],p0:[.55,.88,1],p1:[.18,.55,1],p2:[.12,.24,.95],p3:[.14,.06,.48],acc:[.78,.4,1]},aurora:{id:"aurora",label:"aurora",warm:.25,greenCap:1.5,film:[.3,.05,.7],p0:[.18,1,.62],p1:[.08,.8,.92],p2:[.55,.2,1],p3:[.85,.1,.55],acc:[1,.72,.18]},sunset:{id:"sunset",label:"sunset",warm:.9,greenCap:.95,film:[.05,.35,.65],p0:[1,.78,.3],p1:[1,.45,.35],p2:[.92,.14,.55],p3:[.26,.1,.62],acc:[.1,.8,1]},uv:{id:"uv",label:"uv",warm:.3,greenCap:.8,film:[.6,.7,.9],p0:[.8,.6,1],p1:[.6,.25,1],p2:[.3,.2,1],p3:[.2,.04,.42],acc:[1,.3,.6]},tidal:{id:"tidal",label:"tidal",warm:.55,greenCap:1.2,film:[.45,.25,.1],p0:[.3,.95,1],p1:[0,.62,.72],p2:[.95,.45,.22],p3:[.32,.1,.16],acc:[1,.8,.28]}},_f=Object.keys(ka);function xf(i,e){const t=.57735027,n=Math.cos(e),s=Math.sin(e),a=t*(i[0]+i[1]+i[2]),r=t*(i[2]-i[1]),o=t*(i[0]-i[2]),l=t*(i[1]-i[0]);return[Math.max(0,i[0]*n+r*s+t*a*(1-n)),Math.max(0,i[1]*n+o*s+t*a*(1-n)),Math.max(0,i[2]*n+l*s+t*a*(1-n))]}function QM(i,e=null){const t=Qi((Math.imul(i>>>0,2654435761)^As("nebula:palette"))>>>0);t(),t();const n=e?.warmth??.5;let s=0;const a=_f.map(o=>{const l=ka[o].warm,c=.7+.6*(1-Math.abs(l-n));return s+=c,c});let r=t()*s;for(let o=0;o<a.length;o++)if(r-=a[o],r<=0)return _f[o];return"oil"}function Mf(i,e){const t=ka[e]||ka.oil,n=Qi((i^As("nebula:palette:"+t.id)^2135587861)>>>0),s=(g,x)=>g+(x-g)*n(),a=s(-.32,.32),r=g=>xf(g,a),o=r(t.p0),l=r(t.p1),c=r(t.p2),u=r(t.p3),h=xf(t.acc,a+s(-.25,.25)),d=u.map(g=>g*.24+.012),f=o.map(g=>.55+.45*g);return{id:t.id,label:t.label,p0:o,p1:l,p2:c,p3:u,acc:h,deep:d,silver:f,accentAmt:s(.25,.6),hueSpread:s(.35,1.1)*(n()<.5?-1:1),greenCap:t.greenCap,filmPhase:t.film.map(g=>g+s(-.08,.08))}}const ey=`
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
  float spark = aRnd.z;
  // dust motes: pale star-lit; sparkles: near-white with palette edge
  vec3 c = mix(pal, vec3(1.0), 0.30 + 0.45 * spark) * sc;
  float tw = 0.88 + 0.12 * sin(aRnd.x * 43.0); // pc20: static phase (no uTime flicker)
  float size = aSize * uPixelScale / max(-mv.z, 0.1);
  float px = max(size, 1.0);
  // sub-pixel motes keep tiny energy; aRnd.x varies brightness (fine dust field)
  float cov = min(1.0, size * size);
  float brightVar = mix(0.35, 1.55, aRnd.x);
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
  gl_PointSize = min(px, 4.5);
  vSig = 0.0;
  if (uDustAA > 0.5) {
    // pc24a root fix: old splat was exp(-9.5 r^2) over a <=4.5 px sprite (sigma <= 0.52 px) and sub-pixel motes
    // were 1-px points whose single sample swung 1 -> ~0 with sub-pixel position => motes popped under any motion.
    // Now: same mean energy as before, but a Gaussian with sigma >= uDustSigMin px on an odd footprint covering
    // +-2.6 sigma, so the sampled sum is ~independent of sub-pixel position (temporally stable).
    float sE = min(size, 4.5);
    float sig = max(uDustSigK * sE, uDustSigMin);
    float eK = 0.0827 * sE * sE * mix(0.04, 1.25, spark) + 0.0206 * sE * sE * spark; // old mean soft + glint energy
    vec3 eCol = Tl * c * I * uDustBright * mix(0.22, 3.6, spark) * tw * brightVar * clamp(uIntensity, 0.0, 1.5)
         * eK * mix(1.0, uDustSparkGain, spark);
    if (uDustPeakCap > 0.0) { // pc26a: widen only motes whose peak would exceed the cap (energy unchanged)
      float eL = dot(eCol, vec3(0.2126, 0.7152, 0.0722));
      sig = max(sig, sqrt(eL / (6.2831853 * uDustPeakCap)));
    }
    sig = min(sig, 2.15);
    float P = min(2.0 * ceil(3.2 * sig) + 1.0, 15.0);
    vCol = eCol / (6.2831853 * sig * sig);
    vSig = sig / (0.5 * P);
    gl_PointSize = P;
    vArea = 0.0;
    if (uDustArea > 0.5) { // pc27a: energy-conserving pixel-area splat, footprint covers kernel support + 1/2 px
      float halfW = 0.5 * uDustKBox + 3.0 * uDustKSig + 0.5;
      gl_PointSize = min(2.0 * ceil(halfW) + 1.0, 15.0);
      vCol = eCol; // energy; fragment multiplies by the pixel's area fraction
      vArea = 1.0;
    }
  }
  gl_Position = projectionMatrix * mv;
  vCpx = (gl_Position.xy / gl_Position.w * 0.5 + 0.5) * uResolution; // pc27a
}
`,ty=`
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
varying vec2  vCpx;  // pc27a
varying float vArea; // pc27a
uniform float uDustKSig;
uniform float uDustKBox;
uniform float uDustPeakK;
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
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  // Softer Gaussian falloff — fine dust, not hard golf-ball discs
  float soft = exp(-r2 * 9.5);
  float glint = vSpark * (max(0.0, 1.0 - abs(q.x) * 11.0) + max(0.0, 1.0 - abs(q.y) * 11.0)) * (1.0 - r2) * 0.40;
  // Additive sparkles with soft metal depth bury (pc16: no punch-through hulls)
  vec3 emit = vCol * (soft * mix(0.04, 1.25, vSpark) + glint * 0.85);
  float alpha = soft * mix(0.008, 0.32, vSpark);
  if (vArea > 0.5) { // pc27a: pixel-area integral of the kernel (phase-exact, energy-exact)
    vec2 d27 = gl_FragCoord.xy - vCpx;
    float w27 = pxw27(d27.x) * pxw27(d27.y);
    emit = vCol * w27;
    if (uDustPeakK > 0.0) { float l27 = dot(emit, vec3(0.2126, 0.7152, 0.0722)); emit /= 1.0 + l27 / uDustPeakK; }
    alpha = min(1.0, w27 * 4.0) * mix(0.008, 0.32, vSpark);
  } else if (vSig > 0.0) { // pc24a resolved splat (energy normalised in vertex)
    float k2 = 0.5 / (vSig * vSig);
    float g = exp(-r2 * k2);
    emit = vCol * g / max(1.0 - exp(-k2), 0.5);
    alpha = g * mix(0.008, 0.32, vSpark);
  }
  if (uHasDepth > 0.5) {
    float dz = texture2D(uDepth, gl_FragCoord.xy / uResolution).x;
    if (dz < 0.99999) {
      float sceneZ = dustViewZ(dz);
      // pc16e: kill dust behind metal AND within a contact band (no sparkles on hull)
      float gap = sceneZ - vViewZ;
      // pc20: HARD bury on/behind metal -- soft smoothstep(0,..) flickered from depth precision
      float band = max(0.04 * uR, 0.12);
      float gate = smoothstep(band * 0.15, band, gap); // pc25g: continuous contact fade (was hard 0 below 0.35 band -> toggles)
      emit *= gate;
      alpha *= gate;
    }
  }
  if (alpha < 1e-6 && max(emit.r, max(emit.g, emit.b)) < 1e-6) discard; // pc25g: was 0.002 -> cut Gaussian tails / dim motes by sub-pixel phase
  gl_FragColor = vec4(emit, alpha);
}
`;function yf(i){const e=i(),t=i()*Math.PI*2,n=i()*Math.PI*2,s=Math.sqrt(1-e),a=Math.sqrt(e),r=new pn(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n));return new we().makeRotationFromQuaternion(r)}const Sf=.04,ny=.3,_a=5,xa=4,vs=18e3,bf=.72;function iy(i=500,e={}){const t=e.structureRadius??8,n=t*1.95,s=t*2,a=e.prebaked||null,r=a?.size??e.bakeSize??(e.perfMode?80:96),o=e.depthAware??!0,l=e.seed??3.1,c=1.45/(t/8),u=new _n;u.name="NebulaWrapRoot";const h=new _n;h.name="NebulaVolume";const d=new _n;d.name="NebulaNear(unused)",u.add(h,d);const f={format:en,type:Ln,minFilter:Pt,magFilter:Pt,depthBuffer:!1,stencilBuffer:!1};let g=null,x=null,m=!1;if(a){const A=a.data instanceof ArrayBuffer?new Uint8Array(a.data):a.data,H=new jl(A,r,r,r);H.format=en,H.type=Ln,H.minFilter=Pt,H.magFilter=Pt,H.wrapS=H.wrapT=H.wrapR=ti,H.flipY=!1,H.unpackAlignment=1,H.needsUpdate=!0,x=H,m=!0}else g=new fu(r,r,r,f),g.texture.wrapS=g.texture.wrapT=g.texture.wrapR=ti,x=g.texture;const p=new Yt(1,1,{depthBuffer:!0,stencilBuffer:!1,magFilter:St,minFilter:St});p.texture.magFilter=St,p.texture.minFilter=St,p.depthTexture=new Lr(1,1),p.depthTexture.type=_i,p.depthTexture.magFilter=St,p.depthTexture.minFilter=St;const _=new di({colorWrite:!1,depthWrite:!0,depthTest:!0,side:cn}),y=new hh({depthPacking:eh,side:cn}),M=5;let E=!1;const w=new ve,b=new F,T=[],S=new De,v={uVol:{value:x},uDepth:{value:p.depthTexture},uUseDepth:{value:o?1:0},uResolution:{value:new ve(1,1)},uCamNear:{value:.1},uCamFar:{value:2e3},uCamForward:{value:new F(0,0,-1)},uCenter:{value:new F},uBoundR:{value:n},uHalfSize:{value:s},uR:{value:t},uStarPos:{value:new F(0,0,0)},uStarColor:{value:new De(1,.95,.88)},uStarPower:{value:1},uExtinction:{value:c},uEmission:{value:.62},uRim:{value:1},uGlow:{value:.04},uFilm:{value:1},uRays:{value:0},uSat:{value:1.42},uIntensity:{value:1},uSteps:{value:dr.cinematic.steps},uDetail:{value:dr.cinematic.detail},uTime:{value:0},uQuality:{value:1},uBaked:{value:m?1:0},uDensScale:{value:1},uHueBias:{value:0},uWrapTight:{value:1},uSigmaRgb:{value:new F(.75,1,1.32)},uFilmOpd:{value:1.85},uHgFwd:{value:.78},uHgBack:{value:-.36},uHgFwdW:{value:.72},uDustMul:{value:1},uGasEmit:{value:1},uPhaseBoost:{value:1},uProxyC:{value:new F},uLobeCount:{value:1},uLobeC:{value:Array.from({length:_a},()=>new F)},uLobeM:{value:Array.from({length:_a},()=>new qe)},uLobeW:{value:new Array(_a).fill(1)},uLobeHue:{value:new Array(_a).fill(0)},uLobeLit:{value:new Array(_a).fill(1)},uStarCount:{value:1},uStarsPos:{value:Array.from({length:xa},()=>new F)},uStarsPow:{value:new Array(xa).fill(1)},uStarsScale:{value:new Array(xa).fill(1)},uStarsCol:{value:Array.from({length:xa},()=>new De(1,.95,.88))},uLite:{value:0},uStructGlow:{value:1},uLaneSeed:{value:new F(3.7,11.2,5.9)},uLaneAmt:{value:1},uLaneBright:{value:1},uRadFade:{value:new F(1,1.85,.05)},uLaneFade:{value:new it(1,1.65,1.2,2)},uLaneOpenEmit:{value:.3},uLaneMetalEmit:{value:.35},uPal0:{value:new De},uPal1:{value:new De},uPal2:{value:new De},uPal3:{value:new De},uPalAccent:{value:new De},uPalDeep:{value:new De},uPalSilver:{value:new De},uAccentAmt:{value:.4},uHueSpread:{value:.6},uGreenCap:{value:.88},uFilmPhase:{value:new F(0,.55,.8)},uBlueNoise:{value:KM()},uBnScramble:{value:1},uEdgeAA:{value:0},uEdgeAASharp:{value:0},uStarVis:{value:1},uPc22Dbg:{value:0},uPc22Thick:{value:.9},uPc22Bury:{value:1},uPc22Lo:{value:.3},uPc23:{value:1},uPc23Lmax:{value:.5},uPc23Amb:{value:0},uPc23Edge:{value:.4},uFilmLook:{value:1},uPc24Iri:{value:1},uPc26Hue:{value:.65},uPc27Guard:{value:1},uPc27ThinSat:{value:.62},uPc27LimeBack:{value:1},uPc27SourD:{value:.2},uPc28Steer:{value:1},uPc28GreenAmp:{value:1},uPc28Off:{value:.5},uPc26Gain:{value:1},uPc26Th:{value:new it(.1,.5,0,0)},uPc25Hue:{value:.4},uPc24SatMax:{value:.86},uPc23Exp:{value:.75},uPc23NearL:{value:1.85}},R=new It({vertexShader:ZM,fragmentShader:$M,uniforms:v,transparent:!0,premultipliedAlpha:!0,blending:Iu,blendSrc:Fu,blendDst:Pa,blendSrcAlpha:Nu,blendDstAlpha:Pa,depthWrite:!1,depthTest:!1,side:hn}),N=new tc(1,48,32),I=new Bt(N,R);I.name="NebulaRaymarchVolume",I.scale.setScalar(n),I.frustumCulled=!1,I.renderOrder=5,h.add(I);let U=(e.layoutSeed??1)>>>0,k=!0,D=.8;const B=a?a.data instanceof ArrayBuffer?new Uint8Array(a.data):a.data:null,G=new xt,X=new Float32Array(vs*3),K=new Float32Array(vs),$=new Float32Array(vs),re=new Float32Array(vs*4);G.setAttribute("position",new _t(X,3)),G.setAttribute("aSize",new _t(K,1)),G.setAttribute("aDens",new _t($,1)),G.setAttribute("aRnd",new _t(re,4)),G.boundingSphere=new Yn(new F,t*6);const xe={uTime:{value:0},uPixelScale:{value:700},uDustBright:{value:bf},uIntensity:v.uIntensity,uStructGlow:v.uStructGlow,uDepth:v.uDepth,uHasDepth:v.uUseDepth,uResolution:v.uResolution,uCamNear:v.uCamNear,uCamFar:v.uCamFar,uR:v.uR,uStarCount:v.uStarCount,uStarsPos:v.uStarsPos,uStarsPow:v.uStarsPow,uStarsScale:v.uStarsScale,uStarsCol:v.uStarsCol,uPal0:v.uPal0,uPal1:v.uPal1,uPal2:v.uPal2,uPalAccent:v.uPalAccent,uVol:v.uVol,uHalfSize:v.uHalfSize,uWrapTight:v.uWrapTight,uDensScale:v.uDensScale,uExtinction:v.uExtinction,uLobeCount:v.uLobeCount,uLobeC:v.uLobeC,uLobeM:v.uLobeM,uLobeW:v.uLobeW,uCenter:v.uCenter,uProxyC:v.uProxyC,uBoundR:v.uBoundR,uPc22Thick:v.uPc22Thick,uDustLos:{value:1},uDustAA:{value:1},uDustSigMin:{value:.65},uDustSparkGain:{value:1},uDustSigK:{value:.1147},uDustPeakCap:{value:0},uDustArea:{value:1},uDustKSig:{value:.2},uDustKBox:{value:2},uDustPeakK:{value:.5}},Z=new It({vertexShader:ey,fragmentShader:ty,uniforms:xe,transparent:!0,premultipliedAlpha:!0,blending:Xn,depthWrite:!1,depthTest:!0}),ee=new vh(G,Z);ee.name="NebulaStardust",ee.frustumCulled=!1,ee.renderOrder=7,ee.visible=m,h.add(ee);function oe(){const A=de==="multi"?je?.28:.55:je?.75:1,H=Math.round(vs*D*A);G.setDrawRange(0,Math.max(0,Math.min(vs,H)))}function me(A){if(!B)return null;const H=r,V=Math.floor((A[0]+.5)*H),z=Math.floor((A[1]+.5)*H),q=Math.floor((A[2]+.5)*H);if(V<0||z<0||q<0||V>=H||z>=H||q>=H)return[0,0];const te=((q*H+z)*H+V)*4;return[B[te]/255,B[te+3]/255]}function Se(A){if(!B)return 0;const H=r,V=(A[0]+.5)*H-.5,z=(A[1]+.5)*H-.5,q=(A[2]+.5)*H-.5,te=Math.floor(V),ue=Math.floor(z),he=Math.floor(q),_e=V-te,Me=z-ue,ie=q-he;let Ee=0;for(let Ne=0;Ne<2;Ne++)for(let Ue=0;Ue<2;Ue++)for(let nt=0;nt<2;nt++){const Ie=te+nt,ye=ue+Ue,Rt=he+Ne;if(Ie<0||ye<0||Rt<0||Ie>=H||ye>=H||Rt>=H)continue;const We=(nt?_e:1-_e)*(Ue?Me:1-Me)*(Ne?ie:1-ie);Ee+=We*B[((Rt*H+ye)*H+Ie)*4]/255}return Ee}function Fe(){if(k=!1,!J.length)return;const A=Qi((U^As("nebula:stardust")^1540483477)>>>0),H=v.uWrapTight.value,V=2*s,z=(ie,Ee,Ne)=>{const Ue=Math.min(1,Math.max(0,(Ne-ie)/(Ee-ie)));return Ue*Ue*(3-2*Ue)},q=J.map(ie=>ie.w*Math.max(...ie.s)**2),te=q.reduce((ie,Ee)=>ie+Ee,0),ue=()=>{let ie=A()*te;for(let Ee=0;Ee<q.length;Ee++)if(ie-=q[Ee],ie<=0)return Ee;return 0},he=je||de==="multi"?6:14,_e=J.map(()=>Array.from({length:he},()=>{const ie=new F(A()*2-1,A()*2-1,A()*2-1);return ie.lengthSq()>1e-4?ie.normalize():new F(0,1,0)}));J.filter(ie=>ie.lit>.5);const Me=new F;for(let ie=0;ie<vs;ie++){let Ee=0,Ne=0,Ue=0,nt=0,Ie=.35;{const Rt=ue(),We=J[Rt];let Et=null;for(let Mn=0;Mn<40;Mn++){let mt;if(A()<.6){const an=_e[Rt][Math.floor(A()*_e[Rt].length)];mt=new F(an.x+(A()-.5)*.7,an.y+(A()-.5)*.7,an.z+(A()-.5)*.7).normalize()}else{if(mt=new F(A()*2-1,A()*2-1,A()*2-1),mt.lengthSq()<1e-4)continue;mt.normalize()}const li=(A()+A()+A()-1.5)*.9,at=Math.min(1.88,Math.max(.55,1.08+li*.55))*t,Wt=[mt.x*at,mt.y*at,mt.z*at],Kn=me([Wt[0]/V,Wt[1]/V,Wt[2]/V]);let Nt;if(Kn){const[an,ci]=Kn;Nt=.05+.95*Math.min(1,z(.03,.35,an)*(1-.55*z(.55,1,an))+.6*ci),Ie=an}else Nt=Math.exp(-((at/t-1.05)**2)/.18),Ie=Nt;if(A()<Nt){Et=Wt;break}Et=Wt}Me.set(Et[0]*We.s[0],Et[1]*We.s[1],Et[2]*We.s[2]).divideScalar(H).applyMatrix4(We.rot).add(We.c),Ee=Me.x,Ne=Me.y,Ue=Me.z,nt=We.hue}X[ie*3]=Ee,X[ie*3+1]=Ne,X[ie*3+2]=Ue;const ye=A()<.12?1:0;K[ie]=ye?.035+.028*A():.003+.007*A()**3.2,$[ie]=ye?.04:Math.min(1,Ie*1.35+.08),re[ie*4]=A(),re[ie*4+1]=A(),re[ie*4+2]=ye,re[ie*4+3]=nt}G.attributes.position.needsUpdate=!0,G.attributes.aSize.needsUpdate=!0,G.attributes.aDens.needsUpdate=!0,G.attributes.aRnd.needsUpdate=!0,oe()}const He=new ve;ee.onBeforeRender=(A,H,V)=>{k&&Fe();const z=A.getRenderTarget(),q=z?z.height:A.getDrawingBufferSize(He).y;V.isPerspectiveCamera&&(xe.uPixelScale.value=q/(2*Math.tan(ws.degToRad(V.fov)/2)))};let Qe=0;function Ye(A,H,V){const z=A.getRenderTarget();z?w.set(z.width,z.height):A.getDrawingBufferSize(w);const q=Math.max(1,w.x|0),te=Math.max(1,w.y|0);(p.width!==q||p.height!==te)&&(p.depthTexture.dispose(),p.setSize(q,te),p.depthTexture=new Lr(q,te),p.depthTexture.type=_i,p.depthTexture.magFilter=St,p.depthTexture.minFilter=St,v.uDepth.value=p.depthTexture),v.uResolution.value.copy(w),Qe<=0||T.length===0?(T.length=0,H.traverseVisible(Ie=>{if(Ie===u)return;const ye=Ie.material;(Ie.isSprite||Ie.isPoints||Ie.isLine||Ie.isLineSegments||ye&&!Array.isArray(ye)&&(ye.transparent&&!ye.depthWrite||ye.blending!==ts&&!ye.depthWrite))&&Ie.visible&&T.push(Ie)}),Qe=de==="multi"?45:90):Qe--,u.visible=!1;for(const Ie of T)Ie.visible=!1;const ue=H.overrideMaterial,he=A.autoClear,_e=A.xr.enabled,Me=A.shadowMap.autoUpdate,ie=A.getClearColor(S),Ee=A.getClearAlpha();A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.autoClear=!0;const Ne=H.background;H.background=null;const Ue=V.layers.mask,nt=1<<M;A.setClearColor(16777215,1),H.overrideMaterial=y,A.setRenderTarget(p),A.clear(!0,!0,!0),V.layers.mask=Ue&~nt,A.render(H,V),Ue&nt&&(V.layers.mask=nt,H.overrideMaterial=_,A.autoClear=!1,A.render(H,V)),V.layers.mask=Ue,H.background=Ne,E=!0,A.setClearColor(ie,Ee),H.overrideMaterial=ue,A.autoClear=he,A.xr.enabled=_e,A.shadowMap.autoUpdate=Me,A.setRenderTarget(z);for(const Ie of T)Ie.visible=!0;u.visible=!0}let lt=!1,j=0,Vt=e.onBakeProgress||null;function Ze(A){if(m||lt||!g)return;lt=!0;const H=new Us(2,2),V=new Os(-1,1,1,-1,0,1),z=new It({vertexShader:gf,fragmentShader:jM,uniforms:{uSliceZ:{value:0},uHalfSize:{value:s},uR:{value:t},uSeed:{value:l},uCoverage:{value:1.12}},depthTest:!1,depthWrite:!1}),q=new fu(r,r,r,f),te=new It({vertexShader:gf,fragmentShader:qM,uniforms:{uSliceZ:{value:0},uHalfSize:{value:s},uDensityTex:{value:q.texture},uStarLocal:{value:new F},uExtinction:{value:c}},depthTest:!1,depthWrite:!1}),ue=new Bt(H,z);ue.frustumCulled=!1;const he=new El;he.add(ue);const _e=A.xr.enabled;A.xr.enabled=!1,u.updateMatrixWorld(!0);const Me=new F().setFromMatrixPosition(u.matrixWorld);te.uniforms.uStarLocal.value.copy(v.uStarPos.value).sub(Me);const ie=[[z,q],[te,g]];let Ee=0,Ne=0;const Ue=Math.max(4,Math.floor(r/16)),nt=r*2;function Ie(){const ye=A.getRenderTarget(),Rt=A.autoClear;A.autoClear=!1;const[We,Et]=ie[Ee];ue.material=We;const Mn=Math.min(Ne+Ue,r);for(;Ne<Mn;Ne++)We.uniforms.uSliceZ.value=(Ne+.5)/r,A.setRenderTarget(Et,Ne),A.render(he,V);if(A.setRenderTarget(ye),A.autoClear=Rt,j=(Ee*r+Ne)/nt,Vt&&Vt(j),Ne>=r&&(Ee+=1,Ne=0),Ee>=ie.length){A.xr.enabled=_e,q.dispose(),z.dispose(),te.dispose(),H.dispose(),m=!0,lt=!1,v.uBaked.value=1,ee.visible=!0,Vt&&Vt(1);return}requestAnimationFrame(Ie)}requestAnimationFrame(Ie)}function $e(A){Ze(A)}let ke=-1,ct=!1;function Oe(A,H,V){if(!m||!o||!V?.isPerspectiveCamera)return v.uUseDepth.value=0,null;v.uCenter.value.setFromMatrixPosition(u.matrixWorld),Le(),v.uCamNear.value=V.near,v.uCamFar.value=V.far,V.getWorldDirection(b),v.uCamForward.value.copy(b);const z=A.info?.render?.frame??performance.now();return!ct&&z!==ke&&(Ye(A,H,V),ke=A.info?.render?.frame??z),v.uUseDepth.value=1,v.uDepth.value}I.onBeforeRender=(A,H,V)=>{if(!m){Ze(A),v.uCenter.value.setFromMatrixPosition(u.matrixWorld),v.uUseDepth.value=0;return}Oe(A,H,V),ct=!1};const O=c,C=n;let Y="oil";const ae=!!a;function le(A){const H=Math.max(.7,Math.min(1.6,A)),V=Math.abs(H-v.uWrapTight.value)>1e-4;v.uWrapTight.value=H,Be(),V&&(k=!0)}let J=[],Pe=[],de="single";Qe=0;let Re=dr.cinematic.steps,je=!!e.perfMode;function fe(){const A=Math.min(de==="multi"?3:_a,J.length);v.uLobeCount.value=A;for(let V=0;V<A;V++){const z=J[V];v.uLobeC.value[V].copy(z.c);const q=z.rot.elements,te=[q[0],q[1],q[2]],ue=[q[4],q[5],q[6]],he=[q[8],q[9],q[10]],[_e,Me,ie]=z.s;v.uLobeM.value[V].set(te[0]/_e,te[1]/_e,te[2]/_e,ue[0]/Me,ue[1]/Me,ue[2]/Me,he[0]/ie,he[1]/ie,he[2]/ie),v.uLobeW.value[V]=z.w,v.uLobeHue.value[V]=z.hue,v.uLobeLit.value[V]=z.lit}const H=Math.min(xa,Pe.length);v.uStarCount.value=H;for(let V=0;V<H;V++)v.uStarsPos.value[V].copy(Pe[V].pos),v.uStarsScale.value[V]=Pe[V].scale;Le()}function Le(){const A=v.uStarCount.value;for(let H=0;H<A;H++)v.uStarsCol.value[H].copy(v.uStarColor.value),v.uStarsPow.value[H]=v.uStarPower.value*(Pe[H]?.powMul??1)}function Be(){const A=v.uWrapTight.value,H=1.95*t/Math.max(.85,Math.min(A,1.45));let V=new F;if(J.length>1){const ue=new Dn;for(const he of J){const _e=H*Math.max(...he.s);ue.expandByPoint(he.c.clone().addScalar(_e)),ue.expandByPoint(he.c.clone().addScalar(-_e))}ue.getCenter(V)}let z=0;for(const ue of J)z=Math.max(z,ue.c.distanceTo(V)+H*Math.max(...ue.s));J.length||(z=C/Math.max(.85,Math.min(A,1.45))),z=Math.min(z,t*5.5),v.uProxyC.value.copy(V),v.uBoundR.value=z,I.position.copy(V),I.scale.setScalar(z);const q=Math.max(1,Pe.length||v.uStarCount.value||1),te=Math.min(1.35,Math.max(1,z/(C/Math.max(.85,Math.min(A,1.45)))));if(q>1||de==="multi"){const ue=(q>=3,.65*(je?.75:1)),he=je?32:72;v.uSteps.value=Math.max(24,Math.min(he,Math.round(Re*ue)))}else v.uSteps.value=Math.max(24,Math.min(96,Math.round(Re*Math.min(1.05,te))))}function ze(A,H=U){U=H>>>0;{const te=Qi((U^2654435769)>>>0);v.uLaneSeed.value.set(te()*40,te()*40,te()*40)}const V=Qi((U^As("nebula:lobes")^374761393)>>>0),z=(te,ue)=>te+(ue-te)*V(),q=(A&&A.length?A:[{center:[0,0,0],radius:t}]).slice(0,xa);if(J=[],Pe=[],q.length<=1)de="single",J.push({c:new F,rot:yf(V),s:[1,1,1],w:1,hue:0,lit:1}),Pe.push({pos:new F,scale:1,powMul:1});else{de="multi",Qe=0;const te=je?z(1.08,1.28):z(1.22,1.42),ue=V()<.5?-1:1;let he=[0];if(q.length>=2){let _e=1,Me=-1;const ie=new F().fromArray(q[0].center||[0,0,0]);for(let Ee=1;Ee<q.length;Ee++){const Ue=new F().fromArray(q[Ee].center||[0,0,0]).distanceTo(ie);Ue>Me&&(Me=Ue,_e=Ee)}he.push(_e)}q.forEach((_e,Me)=>{const ie=new F().fromArray(_e.center||[0,0,0]),Ee=(_e.radius||t*.5)/t,Ne=Math.max(.42,Math.min(.95,Ee*te*(Me?z(.95,1.12):1)));Pe.push({pos:ie.clone(),scale:Me?Math.max(.38,Ne*.65):Math.max(.5,Ne),powMul:Me?z(.32,.42):1})}),he.forEach((_e,Me)=>{const ie=q[_e],Ee=new F().fromArray(ie.center||[0,0,0]),Ne=(ie.radius||t*.5)/t,Ue=Math.max(.48,Math.min(1,Ne*te*(Me?z(.95,1.12):1))),nt=[z(.85,1.08),z(.8,1.05),z(.85,1.1)].map(Ie=>Ie*Ue);J.push({c:Ee,rot:yf(V),s:nt,w:Me?z(.78,.95):1,hue:Me?ue*z(.28,.58):0,lit:1})})}v.uLite.value=de==="multi"?1:0,de==="multi"&&(v.uDetail.value=0,v.uQuality.value=0),fe(),Be(),Ce?Je(Ce,{keepIntensity:!1}):de==="multi"&&(v.uRays.value=0,v.uDensScale.value=Math.max(v.uDensScale.value,1.15),v.uIntensity.value=Math.min(1.12,Math.max(.75,v.uIntensity.value*1.04))),k=!0,oe()}let Ce=null;function Je(A,{keepIntensity:H=!1}={}){if(!A)return null;Ce=A;const V=de==="multi",z=V?1.48:1.08;v.uDensScale.value=(A.densScale??1)*z,v.uHueBias.value=A.hueBias,v.uFilm.value=V?Math.min(A.film??1,.12):Math.min(A.film??1,.28),v.uFilmLook.value=V?Math.min(A.film??1,.55):A.film??1,v.uFilmOpd.value=A.filmOpd??1.85,v.uSat.value=Math.min(A.sat??1.2,1.12);const q=ae?1:.62/.85;v.uEmission.value=A.emission*q*(V?1.42:1.32),v.uRim.value=V?Math.min(.35,(A.rim??1)*.4):Math.min(.45,(A.rim??1)*.48),v.uGlow.value=V?Math.max(.008,(A.glow??.12)*.14):Math.max(.01,(A.glow??.14)*.18),v.uRays.value=0,v.uExtinction.value=O*(A.extinctionMul??1),v.uHgFwd.value=A.hgFwd??.78,v.uHgBack.value=A.hgBack??-.36,v.uHgFwdW.value=A.hgFwdW??.72;const te=A.sigmaRgb||[.75,1,1.32];if(v.uSigmaRgb.value.set(te[0],te[1],te[2]),v.uDustMul.value=A.dustMul??1,v.uGasEmit.value=Math.min(1.95,(A.gasEmit??1)*1.38),v.uPhaseBoost.value=Math.min(1.85,(A.phaseBoost??1)*1.28),le(A.wrapTight),!H){const ue=ae?1:.8,he=(A.intensity??1.15)*ue*(V?1.22:1.08);v.uIntensity.value=Math.min(1.55,Math.max(1,he*1.15))}return A}function Xe(A,{keepIntensity:H=!1,seed:V=null,starLook:z=null}={}){const q=Es[A]||Es.oil;Y=q.id;let te;return V!=null?(te=JM(V,q.id),z&&(te=vf(te,z))):(te={densScale:q.densScale,hueBias:q.hueBias,wrapTight:q.wrapTight,film:q.film,filmOpd:q.filmOpd,sat:q.sat,emission:q.emission,rim:q.rim,glow:q.glow,rays:q.rays,extinctionMul:q.extinctionMul,intensity:q.intensity,hgFwd:q.hgFwd,hgBack:q.hgBack,hgFwdW:q.hgFwdW,sigmaRgb:[...q.sigmaRgb],dustMul:q.dustMul,gasEmit:q.gasEmit,phaseBoost:q.phaseBoost,flareMul:q.flareMul,grainMul:q.grainMul},z&&(te=vf(te,z))),Je(te,{keepIntensity:H}),{look:q,optics:te}}function pt(A,{forceLook:H=null,forcePalette:V=null,starLook:z=null,keepIntensity:q=!1}={}){const te=H&&Es[H]?H:wr(A),ue=Xe(te,{keepIntensity:q,seed:A,starLook:z}),he=V&&ka[V]?V:QM(A,z),_e=Jr(he,A),Me=Qi((A^As("nebula:dust"))>>>0),ie={thin:1.15,dense:.75}[te]??1;return D=Math.min(1,(.82+.28*Me())*ie),xe.uDustBright.value=bf*(.8+.4*Me())*(ue.optics?.gasEmit??1)**.3,oe(),{...ue,palette:_e}}function W(A){const H=A?dr.perf:dr.cinematic;je=!!A,Re=H.steps,v.uSteps.value=H.steps,v.uDetail.value=de==="multi"?0:H.detail,v.uQuality.value=A||de==="multi"?0:1,Be(),oe()}function Te(A){v.uIntensity.value=A}function Q(A){v.uTime.value=A,xe.uTime.value=0}new ve;let se=999,Ae=1;const ge=new Yt(4,4,{type:bn,format:en,magFilter:Pt,minFilter:Pt,depthBuffer:!1,stencilBuffer:!1});ge.texture.name="NebulaVolOccMask";const Ge={uVol:v.uVol,uHalfSize:v.uHalfSize,uWrapTight:v.uWrapTight,uDensScale:v.uDensScale,uExtinction:v.uExtinction,uIntensity:v.uIntensity,uSigmaRgb:v.uSigmaRgb,uLobeCount:v.uLobeCount,uLobeC:v.uLobeC,uLobeM:v.uLobeM,uLobeW:v.uLobeW,uCenter:v.uCenter,uStarsPos:v.uStarsPos,uCamPos:{value:new F},uInvProjView:{value:new we},uPc23Edge25:{value:.495}},yt=new It({uniforms:Ge,depthTest:!1,depthWrite:!1,vertexShader:`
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
`}),Gt=new El,ot=new Os(-1,1,1,-1,0,1),mn=new Bt(new Us(2,2),yt);mn.frustumCulled=!1,Gt.add(mn);const Fn=new we,$a=new we;function qr(A,H,V=!1){if(!m||!A||!H||(se++,!V&&se<(de==="multi"?6:1)))return ge.texture;Ge.uPc23Edge25.value=v.uPc23&&v.uPc23.value>.5&&v.uPc23Edge?v.uPc23Edge.value:.495,se=0;const q=A.getRenderTarget(),te=64,ue=36;(ge.width!==te||ge.height!==ue)&&ge.setSize(te,ue),Ge.uCamPos.value.copy(H.position),$a.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Fn.copy($a).invert(),Ge.uInvProjView.value.copy(Fn);const he=A.autoClear;return A.autoClear=!0,A.setRenderTarget(ge),A.render(Gt,ot),A.setRenderTarget(q),A.autoClear=he,ge.texture}function Si(){return ge.texture}function Ja(){return ge}function Yr(){return Ae}const Qs=new F,ls=new F,Qa=new F,Un=new F,cs={key:"",val:1};function Kr(A,H=0){if(!B||!m||!J.length)return 1;const V=de==="multi"?20:400,z=(A.x*V).toFixed(0),q=(A.y*V).toFixed(0),te=(A.z*V).toFixed(0),ue=H+":"+z+","+q+","+te;if(cs.key===ue)return cs.val;const he=v.uCenter.value;ls.copy(v.uStarsPos.value[H]).add(he),Qs.copy(ls).sub(A);const _e=Qs.length();if(_e<.001)return 1;const ie=Math.max(1,v.uStarCount.value||1)>1?je?16:24:je?48:72,Ee=_e/ie,Ue=v.uWrapTight.value/(2*s),nt=v.uLobeCount.value;let Ie=0;for(let Et=0;Et<ie-1;Et++){Qa.copy(A).addScaledVector(Qs,(Et+.5)/ie).sub(he);let Mn=1;for(let mt=0;mt<nt;mt++){Un.copy(Qa).sub(v.uLobeC.value[mt]).applyMatrix3(v.uLobeM.value[mt]).multiplyScalar(Ue);const li=Math.max(Math.abs(Un.x),Math.abs(Un.y),Math.abs(Un.z));if(li>.495)continue;const at=Se([Un.x,Un.y,Un.z]);let Wt=1;if(v.uPc23&&v.uPc23.value>.5&&v.uPc23Edge){const Kn=v.uPc23Edge.value,Nt=Math.min(1,Math.max(0,(li-Kn)/Math.max(.495-Kn,1e-4)));Wt=1-Nt*Nt*(3-2*Nt)}Mn*=1-Math.min(1,at*v.uLobeW.value[mt]*Wt)}Ie+=(1-Mn)*v.uDensScale.value*Ee}const ye=v.uSigmaRgb.value,Rt=(ye.x+ye.y+ye.z)/3,We=Math.exp(-Ie*v.uExtinction.value*Rt*2.45*Math.min(1.15,v.uIntensity.value));return cs.key=ue,cs.val=We,H===0&&(Ae=We),We}let Zr=null;function $r(A){if(!A)return null;Zr=A,v.uPal0.value.setRGB(...A.p0),v.uPal1.value.setRGB(...A.p1),v.uPal2.value.setRGB(...A.p2),v.uPal3.value.setRGB(...A.p3),v.uPalAccent.value.setRGB(...A.acc),v.uPalDeep.value.setRGB(...A.deep),v.uPalSilver.value.setRGB(...A.silver),v.uAccentAmt.value=A.accentAmt,v.uHueSpread.value=A.hueSpread,v.uGreenCap.value=A.greenCap,v.uFilmPhase.value.set(...A.filmPhase);{let H=0,V=0,z=0;const q=(ue,he)=>{const[_e,Me,ie]=ue,Ee=Math.max(_e,Me,ie),Ne=Math.min(_e,Me,ie);if(Ee<=0||Ee-Ne<1e-4)return;const Ue=Ee-Ne;let nt=Ee===_e?(Me-ie)/Ue%6:Ee===Me?(ie-_e)/Ue+2:(_e-Me)/Ue+4;nt*=Math.PI/3;const Ie=he*(Ue/Ee)*Ee;H+=Ie*Math.cos(nt),V+=Ie*Math.sin(nt),z+=Ie};q(A.p0,1),q(A.p1,1),q(A.p2,1),q(A.acc,Math.min(1,A.accentAmt??.5));const te=z>0?1-Math.hypot(H,V)/z:0;A.pc26Spread=te,v.uPc26Gain.value=1-Math.min(1,Math.max(0,(te-Sf)/(ny-Sf)))}return A}function Jr(A,H=U){return $r(Mf(H,A))}function P(){u.removeFromParent(),G.dispose(),Z.dispose(),N.dispose(),R.dispose(),_.dispose(),y.dispose(),p.depthTexture?.dispose(),p.dispose(),ge.dispose(),yt.dispose(),mn.geometry.dispose(),g?.dispose(),x&&x.isData3DTexture&&x.dispose(),m=!1}return ze(e.stars||null,U),$r(Mf(U,"oil")),W(!!e.perfMode),Xe(e.look||"oil"),{root:u,mesh:I,material:R,midGroup:h,nearGroup:d,setQuality:W,setIntensity:Te,setLook:Xe,setLookFromSeed:pt,applyOptics:Je,getLook:()=>Y,getOptics:()=>Ce,getPalette:()=>Zr,starTransmittance:Kr,ensureVolOccMask:qr,getVolOccMask:Si,getVolOccTarget:Ja,getHullDepthTexture:()=>E?p.texture:null,getVolOccScalar:Yr,getDepthTexture:()=>v.uUseDepth.value>.5?v.uDepth.value:null,ensureDepth:(A,H,V)=>{ct=!1;const z=Oe(A,H,V);return ct=!0,z},setPalette:Jr,setLayout:ze,getLayout:()=>({kind:de,lobes:J.length,stars:Pe.length,boundR:v.uBoundR.value,steps:v.uSteps.value}),dust:ee,applyWrapTight:le,update:Q,dispose:P,bake:$e,get uniforms(){return v}}}const Hs=Math.PI*2,sy=Math.PI*(3-Math.sqrt(5)),jt=F;function Ra(i){return typeof i=="string"&&i.startsWith("glyph")}function xm(i){const e=[];for(let t=0;t<i;t++){const n=1-t/Math.max(1,i-1)*2,s=Math.sqrt(Math.max(0,1-n*n)),a=sy*t;e.push(new jt(Math.cos(a)*s,n,Math.sin(a)*s).normalize())}return e}function ay(i){const e=Math.abs(i.x)<.9?new jt(1,0,0):new jt(0,1,0);return new jt().crossVectors(i,e).normalize()}function Ma(i,e,{phase:t=0,y:n=0,majEvery:s=3,gap:a=0}={}){const r=[],o=Hs-a,l=t+a/2;for(let c=0;c<=e;c++){const u=l+c/e*o;r.push(new jt(Math.cos(u)*i,Math.sin(u)*i,n))}return{pts:r,radius:i,n:e,phase:t,y:n,majEvery:s,closed:a<1e-4,weight:"maj"}}function Tf(i,e,t,n=3,s=0,a=0){const r=[];for(let o=0;o<t;o++){const l=a+o/t*Hs,c=Math.cos(l),u=Math.sin(l),h=o%n===0,d=h?e:i+(e-i)*.62;r.push({pts:[new jt(c*i,u*i,s),new jt(c*d,u*d,s)],weight:h?"maj":"min",maj:h})}return r}function ry(i,e,t,n,s=6){return xm(i).map((r,o)=>{const l=o%s===0,c=l?n:t;return{pts:[r.clone().multiplyScalar(e),r.clone().multiplyScalar(c)],weight:l?"maj":"min",maj:l}})}function oy(i,e,t,n,s=28){const a=[];for(let r=0;r<t;r++){const o=r/t*Hs,l=[];for(let c=0;c<=s;c++){const u=c/s,h=i*Math.pow(e/i,u),d=o+u*n;l.push(new jt(Math.cos(d)*h,Math.sin(d)*h,0))}a.push({pts:l,weight:r===0?"maj":"min",maj:r===0})}return a}function ly(i,e,t,n=6){const s=i.clone().normalize(),a=e.clone().normalize(),r=[];for(let o=0;o<=n;o++){const l=o/n,c=Math.max(-1,Math.min(1,s.dot(a))),u=Math.acos(c);let h;if(u<1e-4)h=s.clone();else{const d=Math.sin(u);h=s.clone().multiplyScalar(Math.sin((1-l)*u)/d).addScaledVector(a,Math.sin(l*u)/d)}r.push(h.normalize().multiplyScalar(t))}return r}function cy(i,e,t=0){let n;n=new ec(e,0);const s=new Qp(n,1),a=s.attributes.position.array,r=new Set,o=[];let l=0;const c=e*.95;for(let u=0;u<a.length;u+=6){const h=new jt(a[u],a[u+1],a[u+2]),d=new jt(a[u+3],a[u+4],a[u+5]),f=`${h.x.toFixed(3)},${h.y.toFixed(3)},${h.z.toFixed(3)}`,g=`${d.x.toFixed(3)},${d.y.toFixed(3)},${d.z.toFixed(3)}`,x=f<g?f+">"+g:g+">"+f;if(r.has(x))continue;r.add(x);const m=h.distanceTo(d);if(m<1e-4||m>c||h.clone().add(d).multiplyScalar(.5).length()<e*.62)continue;const _=m>e*.55?7:5,y=ly(h,d,e,_);o.push({pts:y,weight:l%3===0?"maj":"sec",maj:l%3===0}),l++}return n.dispose(),s.dispose(),o}function uy(i,e=12,t=6,n=24){const s=[],a=(r,o)=>new jt(i*Math.cos(r)*Math.cos(o),i*Math.sin(r),i*Math.cos(r)*Math.sin(o));for(let r=0;r<e;r++){const o=r/e*Hs,l=r%3===0,c=[];for(let u=0;u<=n;u++){const h=u/n*Math.PI-Math.PI/2;c.push(a(h,o))}s.push({pts:c,weight:l?"maj":"min",maj:l})}for(let r=1;r<t;r++){const o=r/t*Math.PI-Math.PI/2,l=r*2===t,c=[],u=n*2;for(let h=0;h<=u;h++){const d=h/u*Hs;c.push(a(o,d))}s.push({pts:c,weight:l?"maj":"min",maj:l,closed:!0})}return s}function hy(i,e,t=.55){const n=xm(e),s=[];for(let a=0;a<e;a++){if(a%5===0)continue;const r=n[a].clone().multiplyScalar(i),o=ay(n[a]),l=new jt().crossVectors(n[a],o).normalize(),c=8,u=t*(.7+.3*(a*17%10)/10),h=[];for(let d=0;d<=c;d++){const f=(d/c-.5)*u;h.push(r.clone().addScaledVector(o,Math.sin(f)*i*.22).addScaledVector(l,(Math.cos(f)-1)*i*.08))}s.push({pts:h,weight:a%7===0?"maj":"min",maj:a%7===0})}return s}function dy(i,e,{az0:t=0,perf:n=!1}={}){const s=[],a=[],r=new we().makeRotationFromEuler(new In(.12,t*.15,.06,"YXZ")),o=h=>h.map(d=>d.clone().applyMatrix4(r)),l=h=>({...h,pts:o(h.pts)});if(i==="orrery"){const h=[.88*e,1.02*e,1.16*e,1.3*e];h.forEach((d,f)=>{const g=.55+f*.12,x=Ma(d,n?36:52,{phase:Math.PI*.5+t*.2+f*.08,gap:g,majEvery:2});s.push({...x,pts:o(x.pts),weight:f<3?"maj":"sec"})}),Tf(.78*e,h[h.length-1],2,1,0,t).forEach(d=>a.push(l({...d,weight:"sec",maj:!1}))),oy(1.08*e,1.22*e,1,.85,n?12:18).forEach(d=>a.push(l({...d,weight:"sec",maj:!1})))}else if(i==="radiate")ry(n?10:12,.62*e,.88*e,1.08*e,2).forEach(d=>{a.push(l({...d,weight:"maj",maj:!0}))}),[.78,.96,1.12].forEach((d,f)=>{const g=Ma(d*e,40,{phase:t+f*.15,gap:.24+f*.08});s.push({...g,pts:o(g.pts),weight:f<2?"maj":"sec"})});else if(i==="geodesic"){const h=[.9*e,1.04*e,1.18*e,1.32*e];h.forEach((d,f)=>{const g=.08+f*.1,x=t*.12+f*.18,m=.55+f*.12,p=Ma(d,n?36:52,{phase:Math.PI*.5+t*.15+f*.09,gap:m,majEvery:2});p.pts=p.pts.map(_=>{const y=_.clone(),M=y.y*Math.cos(g)-y.z*Math.sin(g),E=y.y*Math.sin(g)+y.z*Math.cos(g);return y.y=M,y.z=E,y.applyAxisAngle(new jt(0,0,1),x).applyMatrix4(r)}),s.push({...p,weight:f<3?"maj":"sec"})}),Tf(.8*e,h[h.length-1],2,1,0,t).forEach(d=>a.push(l({...d,weight:"sec",maj:!1})));for(let d=0;d<2;d++){const f=(.78+d*.16)*e,g=n?22:30,x=t+d*1.05,m=Math.PI*1.25,p=[];for(let _=0;_<=g;_++){const y=x+_/g*m,M=Math.sin(_/g*Math.PI)*.24*e*(d===0?1:-.9);p.push(new jt(Math.cos(y)*f,Math.sin(y)*f,M).applyMatrix4(r))}a.push({pts:p,weight:"maj",maj:!0})}}else if(i==="soccer"){cy("dodeca",.92*e,0).slice(0,n?4:6).forEach((d,f)=>{a.push(l({...d,weight:f%2===0?"maj":"sec",maj:f%2===0}))});for(let d=0;d<3;d++){const f=.24+d*.34,g=Ma((.78+d*.14)*e,44,{phase:t+d*.22,gap:.22+d*.1});g.pts=g.pts.map(x=>{const m=x.clone(),p=m.y*Math.cos(f)-m.z*Math.sin(f),_=m.y*Math.sin(f)+m.z*Math.cos(f);return m.y=p,m.z=_,m.applyAxisAngle(new jt(0,1,0),t+d*.7).applyMatrix4(r)}),s.push({...g,weight:d<2?"maj":"sec"})}}else if(i==="latlong"){uy(.98*e,n?6:8,4,n?16:24).forEach(h=>a.push(l(h)));for(let h=0;h<2;h++){const d=t+h*(Math.PI/2);a.push(l({pts:[new jt(Math.cos(d)*.55*e,Math.sin(d)*.55*e,0),new jt(Math.cos(d)*1.12*e,Math.sin(d)*1.12*e,0)],weight:"maj",maj:!0}))}[.82,1,1.14].forEach((h,d)=>{const f=Ma(h*e,40,{phase:t+d*.1,gap:.22+d*.08});s.push({...f,pts:o(f.pts),weight:d<2?"maj":"sec"})})}else hy(.94*e,n?14:22,.9).forEach(h=>a.push(l({...h,weight:"maj",maj:!0}))),[.84,1.02,1.16].forEach((h,d)=>{const f=Ma(h*e,36,{phase:t+d*.2,gap:.3+d*.1});s.push({...f,pts:o(f.pts),weight:d<2?"maj":"sec"})});const c=new jt(0,1,0).transformDirection(r),u=[];for(let h=0;h<8;h++){const d=t+h/8*Hs,f=new jt(Math.cos(d)*e,Math.sin(d)*e,0).applyMatrix4(r);u.push({P:f,N:f.clone().normalize(),T:c.clone()})}return{kind:i,F:r,axis:c,rings:s,paths:a,sockets:u,ring:{F:r,axis:c,radius:e,a0:0,a1:Hs,closed:!0,virtual:!0}}}const fy=!1,ce=(1+Math.sqrt(5))/2,pe=Math.PI*2,Ph=Math.PI*(3-Math.sqrt(5)),ne=F;function yi(i){let e=i>>>0||1;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function si(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const L=(i,e,t)=>e+(t-e)*i(),Ba=(i,e)=>i[Math.floor(e()*i.length)],pi=(i,e,t)=>Math.min(t,Math.max(e,i));function Ct(i,e=.12,t=.06){const n=Math.min(i,1-i)/e;if(n>=1)return 1;const s=n*n*(3-2*n);return t+(1-t)*Math.sqrt(s)}function Xr(i,e=.12){return e+(1-e)*Math.pow(1-i,.85)}function jr(i){const e=Math.abs(i.y)>.92?new ne(1,0,0):new ne(0,1,0),t=new ne().crossVectors(e,i).normalize(),n=new ne().crossVectors(t,i).normalize();return{t1:t,t2:n}}function tn(i,e,t=0){return new we().makeRotationFromEuler(new In(i,e,t,"YXZ"))}function xi(i){const e=Math.abs(i.x)<.6?new ne(1,0,0):Math.abs(i.y)<.6?new ne(0,1,0):new ne(0,0,1);return e.sub(i.clone().multiplyScalar(e.dot(i))).normalize()}function py(i){if(!i.length)return new xt;let e=0;for(const o of i)e+=o.attributes.position.count;const t=new Float32Array(e*3),n=new Float32Array(e*3),s=[];let a=0;for(const o of i){const l=o.attributes.position,c=o.attributes.normal;if(t.set(l.array.subarray(0,l.count*3),a*3),c&&n.set(c.array.subarray(0,l.count*3),a*3),o.index){const u=o.index.array;for(let h=0;h<u.length;h++)s.push(u[h]+a)}else for(let u=0;u<l.count;u++)s.push(a+u);a+=l.count}const r=new xt;return r.setAttribute("position",new _t(t,3)),r.setAttribute("normal",new _t(n,3)),r.setIndex(s),r}function my(i){return i?i.perf&&i.multi?.12:i.perf?.18:i.multi?.16:.28:.28}function za(i,e,t=8){return Math.max(t,Math.round(e*my(i)))}function gy(i){if(!i.length)return new xt;let e=py(i);try{e=Qx(e,1e-4)}catch{}return e.attributes.normal||e.computeVertexNormals(),e}function vy(i,{closed:e=!1,segs:t=56,sides:n=10,section:s=()=>[.1,.1],power:a=2,roll:r=null,up:o=null,caps:l=!0,profile:c=null}={}){const u=new xh(i,e,"centripetal"),h=e?t:t+1,d=o?null:u.computeFrenetFrames(t,e),f=!e&&l,g=c?c.flatMap((v,R)=>[v,c[(R+1)%c.length]]):null;g&&(n=g.length);const x=g?c.length:0,m=h*n+(f?g?2*(x+1):2:0),p=new Float32Array(m*3),_=new ne,y=new ne,M=new ne,E=new ne,w=new ne,b=2/a;for(let v=0;v<h;v++){const R=v/t;u.getPointAt(R,_),o?(u.getTangentAt(R,y),w.copy(typeof o=="function"?o(R,_):o),E.crossVectors(y,w),E.lengthSq()<1e-10&&E.copy(xi(y)),E.normalize(),M.crossVectors(E,y).normalize()):(M.copy(d.normals[v]),E.copy(d.binormals[v]));const[N,I]=s(R),U=r?r(R):0;for(let k=0;k<n;k++){let D,B;if(g)D=N*g[k][0],B=I*g[k][1];else{const X=k/n*pe+U,K=Math.cos(X),$=Math.sin(X);D=N*Math.sign(K)*Math.pow(Math.abs(K),b),B=I*Math.sign($)*Math.pow(Math.abs($),b)}const G=(v*n+k)*3;p[G]=_.x+M.x*D+E.x*B,p[G+1]=_.y+M.y*D+E.y*B,p[G+2]=_.z+M.z*D+E.z*B}}const T=[];for(let v=0;v<t;v++){const R=e?(v+1)%h:v+1;for(let N=0;N<n;N+=g?2:1){const I=(N+1)%n,U=v*n+N,k=R*n+N,D=R*n+I,B=v*n+I;T.push(U,B,k,k,B,D)}}if(f&&g){let v=h*n;for(const[R,N,I]of[[0,0,!0],[(h-1)*n,1,!1]]){u.getPointAt(N,_),p.set([_.x,_.y,_.z],v*3);for(let U=0;U<x;U++){const k=(R+2*U)*3;p[(v+1+U)*3]=p[k],p[(v+1+U)*3+1]=p[k+1],p[(v+1+U)*3+2]=p[k+2]}for(let U=0;U<x;U++){const k=v+1+U,D=v+1+(U+1)%x;I?T.push(v,D,k):T.push(v,k,D)}v+=x+1}}else if(f){const v=h*n,R=v+1;u.getPointAt(0,_),p.set([_.x,_.y,_.z],v*3),u.getPointAt(1,_),p.set([_.x,_.y,_.z],R*3);const N=(h-1)*n;for(let I=0;I<n;I++){const U=(I+1)%n;T.push(v,U,I),T.push(R,N+I,N+U)}}const S=new xt;return S.setAttribute("position",new _t(p,3)),S.setIndex(T),S.computeVertexNormals(),S}function fr({c:i=.28,gx:e=[],gy:t=[],w:n=.14,g:s=.3}={}){const a=[],r=1-i;a.push([1,-r]);for(const o of[...e].sort((l,c)=>l-c))a.push([1,o-n],[1-s,o-n],[1-s,o+n],[1,o+n]);a.push([1,r],[r,1]);for(const o of[...t].sort((l,c)=>c-l))a.push([o+n,1],[o+n,1-s],[o-n,1-s],[o-n,1]);a.push([-r,1],[-1,r]);for(const o of[...e].sort((l,c)=>c-l))a.push([-1,o+n],[-1+s,o+n],[-1+s,o-n],[-1,o-n]);a.push([-1,-r],[-r,-1]);for(const o of[...t].sort((l,c)=>l-c))a.push([o-n,-1],[o-n,-1+s],[o+n,-1+s],[o+n,-1]);return a.push([r,-1]),a}const Vs={oct:fr({c:.32}),band:fr({c:.22,gy:[0],w:.16,g:.32}),deck:fr({c:.35,gx:[-.42,.42],w:.09,g:.28}),blade:fr({c:.45,gx:[0],w:.1,g:.3}),mast:fr({c:.3,gy:[0],w:.12,g:.25})},pr=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),2/e),qa={ribbon:{prof:i=>{const e=Math.cos(i),t=Math.sin(i),n=1+.07*t+.03*Math.sin(2*i),s=1+.12*Math.pow(Math.max(0,Math.abs(Math.sin(i*2))-.55),1.5);return[pr(e,3.1)*n*s,pr(t,2.9)*(1+.04*Math.abs(e))]},pinch:.06,sides:12,edge:"flat"},deck:{prof:i=>{const e=Math.cos(i),t=Math.sin(i),n=e>0?pr(e,2.6)*(1+.06*t):-.48*pr(-e,3.4),s=1+.14*Math.pow(Math.max(0,Math.sin(i*2)),2.2);return[n,pr(t,3)*s]},pinch:.05,sides:12,edge:"flat"},blade:{prof:i=>{const e=Math.cos(i),t=Math.sin(i),n=1+.22*t+.05*Math.sin(3*i);return[e*Math.pow(Math.abs(e),.55)*n,t*(1+.03*Math.abs(e))]},pinch:.07,sides:10,edge:"sharp"},round:{prof:i=>[Math.cos(i),Math.sin(i)],pinch:0,sides:8,edge:"flat"}},_y={band:"ribbon",deck:"deck",blade:"blade",oct:"round",mast:"ribbon"};function xy(i,{segs:e=64,sides:t=12,section:n,prof:s,caps:a=!0,swap:r=!1}){const o=Array.from({length:t},(g,x)=>{const m=x/t*pe,[p,_]=s(r?-m:m);return r?[_,p]:[p,_]}),l=e+1,c=new Float32Array((l*t+(a?2:0))*3);let u=null,h=null;for(let g=0;g<l;g++){const x=g/e,m=i.frameAt(x);g===0&&(u=m.P),g===e&&(h=m.P);const[p,_]=n(x);for(let y=0;y<t;y++){const M=p*o[y][0],E=_*o[y][1],w=(g*t+y)*3;c[w]=m.P.x+m.U.x*M+m.B.x*E,c[w+1]=m.P.y+m.U.y*M+m.B.y*E,c[w+2]=m.P.z+m.U.z*M+m.B.z*E}}const d=[];for(let g=0;g<e;g++)for(let x=0;x<t;x++){const m=(x+1)%t,p=g*t+x,_=(g+1)*t+x,y=(g+1)*t+m,M=g*t+m;d.push(p,M,_,_,M,y)}if(a){const g=l*t,x=g+1;c.set([u.x,u.y,u.z],g*3),c.set([h.x,h.y,h.z],x*3);const m=(l-1)*t;for(let p=0;p<t;p++){const _=(p+1)%t;d.push(g,_,p),d.push(x,m+p,m+_)}}const f=new xt;return f.setAttribute("position",new _t(c,3)),f.setIndex(d),f.computeVertexNormals(),f}function My(i,e){if(i==="sharp"){const n=pi(e/.2,0,1);return .16+.84*Math.pow(n*n*(3-2*n),.6)}return i==="roll"?1+.75*Math.exp(-((e/.045)**2)):.82+.18*pi(e/.12,0,1)}function rc(i,{segU:e=32,segV:t=16,closedV:n=!1,thick:s,edges:a={u0:!1,u1:!0,v0:!0,v1:!0},edge:r="flat"}){const o=e+1,l=n?t:t+1,c=o*l,u=new Array(c);for(let T=0;T<o;T++)for(let S=0;S<l;S++)u[T*l+S]=i(T/e,S/t);const h=new Float32Array(c*2*3),d=new ne,f=new ne,g=new ne,x=new ne(0,1,0);for(let T=0;T<o;T++)for(let S=0;S<l;S++){const v=T*l+S,R=Math.max(0,T-1),N=Math.min(o-1,T+1),I=n?(S-1+l)%l:Math.max(0,S-1),U=n?(S+1)%l:Math.min(l-1,S+1);d.subVectors(u[N*l+S],u[R*l+S]),f.subVectors(u[T*l+U],u[T*l+I]),g.crossVectors(d,f),g.lengthSq()<1e-14?g.copy(x):(g.normalize(),x.copy(g));const k=T/e,D=S/t;let B=.5;a.u0&&(B=Math.min(B,k)),a.u1&&(B=Math.min(B,1-k)),n||(a.v0&&(B=Math.min(B,D)),a.v1&&(B=Math.min(B,1-D)));const G=.5*Math.max(.001,s(k,D)*My(r,B)),X=u[v];h.set([X.x+g.x*G,X.y+g.y*G,X.z+g.z*G],v*3),h.set([X.x-g.x*G,X.y-g.y*G,X.z-g.z*G],(c+v)*3)}const m=(T,S)=>T*l+S,p=n?l:l-1,_=[],y=[];for(let T=0;T<e;T++)for(let S=0;S<p;S++){const v=(S+1)%l;_.push(m(T,S),m(T+1,S),m(T,v),m(T+1,S),m(T+1,v),m(T,v)),y.push(c+m(T,S),c+m(T,v),c+m(T+1,S),c+m(T+1,S),c+m(T,v),c+m(T+1,v))}const M=[Ca(h.slice(),_,null),Ca(h.slice(),y,null)],E=(T,S)=>{const v=[];for(let I=0;I<T.length-1;I++){const U=T[I],k=T[I+1];v.push(U,k,U+c,k,k+c,U+c)}const R=Math.floor(T.length/2),N=u[T[R]].clone().sub(u[S[R]]);M.push(Ca(h.slice(),v,()=>N))},w=T=>{const S=[];for(let v=0;v<l;v++)S.push(m(T,v));return n&&S.push(m(T,0)),S},b=T=>{const S=[];for(let v=0;v<o;v++)S.push(m(v,T));return S};return E(w(0),w(1)),E(w(e),w(e-1)),n||(E(b(0),b(1)),E(b(l-1),b(l-2))),M}function xn(i,e,t=[2,3,5]){const n=t.map((s,a)=>({k:s,a:e*(a?L(i,.3,.65)/(a+.5):1),p:i()*pe}));return s=>{let a=0;for(const r of n)a+=r.a*Math.sin(r.k*s+r.p);return a}}function Ht(i,e){const t=xn(i,e,[1,2,3]);return n=>1+t(n*pe*.83)}function as(i,e){const t=L(i,.9,1.7),n=i()*pe,s=i()*pe;return a=>e*(Math.sin(pe*t*a+n)+.35*Math.sin(pe*2.6*t*a+s))}function wt(i,e=.2,t=.04){const n=Math.min(i,1-i);return Ct(i,e,t)*(1+.12*Math.exp(-(((n-e*1.25)/(e*.55))**2)))}const Ha=(i,e,t)=>{const n=pi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function yy(i){const e=[],t=i==="blade"?1.05:i==="deck"?.72:.78;let n=0;for(let a=0;a<=24;a++){const r=a/24,o=Math.max(.001,Math.pow(Math.sin(Math.PI*r),t)*(1+.22*(.5-r)));n=Math.max(n,o),e.push(new ve(o,r-.5))}const s=new Jl(e,20);return s.rotateZ(-Math.PI/2),s.scale(1,1/n,1/n),s.deleteAttribute("uv"),s.computeVertexNormals(),s}function Sy(i){let e="A",t="AB";for(;t.length<i;){const n=t;t=t+e,e=n}return t.slice(0,i).split("")}function Dr(i,e,t,{bow:n=null,segs:s=14,endScale:a=.7}={}){const r=i.clone().add(e).multiplyScalar(.5);n&&r.add(n);const o=[];for(let u=0;u<=8;u++){const h=u/8;o.push(i.clone().multiplyScalar((1-h)*(1-h)).addScaledVector(r,2*(1-h)*h).addScaledVector(e,h*h))}const l=e.clone().sub(i).normalize(),c=xi(l);return ki({perf:!1},Va(o,()=>c),{profile:"oct",modules:1,segs:s,section:u=>{const h=t*(a+(1.25-a)*Math.pow(Math.abs(2*u-1),3));return[h,h*1.15]}}).geos[0]}function Ca(i,e,t){const n=Math.floor(e.length/6)*3;if(t&&e.length>=3){const a=u=>new ne(i[e[u]*3],i[e[u]*3+1],i[e[u]*3+2]),r=a(n),o=a(n+1),l=a(n+2);if(o.clone().sub(r).cross(l.clone().sub(r)).dot(t(r.add(o).add(l).multiplyScalar(1/3)))<0)for(let u=0;u<e.length;u+=3){const h=e[u+1];e[u+1]=e[u+2],e[u+2]=h}}const s=new xt;return s.setAttribute("position",new _t(i,3)),s.setIndex(e),s.computeVertexNormals(),s}const by=i=>i>0;function Oi({R:i,c:e,outline:t,s0:n=0,s1:s=1,psi0:a=0,psiSpan:r=pe,lift:o,thick:l,segS:c=12,segP:u=48}){const h=r>=pe-1e-6,{t1:d,t2:f}=jr(e),g=h?u:u+1,x=c+1,m=x*g,p=new Float32Array(m*2*3);for(let N=0;N<x;N++){const I=N/c,U=n+(s-n)*I;for(let k=0;k<g;k++){const D=k/u,B=a+r*D,G=U*t(B),X=e.clone().multiplyScalar(Math.cos(G)).addScaledVector(d,Math.cos(B)*Math.sin(G)).addScaledVector(f,Math.sin(B)*Math.sin(G)),K=i*(1+o(U,B,D)),$=l(U,D),re=N*g+k;p.set([X.x*K,X.y*K,X.z*K],re*3),p.set([X.x*(K-$),X.y*(K-$),X.z*(K-$)],(m+re)*3)}}const _=(N,I)=>N*g+I,y=(N,I)=>m+N*g+I,M=h?g:g-1,E=[],w=[];for(let N=0;N<c;N++)for(let I=0;I<M;I++){const U=(I+1)%g;E.push(_(N,I),_(N+1,I),_(N,U),_(N+1,I),_(N+1,U),_(N,U)),w.push(y(N,I),y(N,U),y(N+1,I),y(N+1,I),y(N,U),y(N+1,U))}const b=N=>N.clone().normalize(),T=[Ca(p.slice(),E,b),Ca(p.slice(),w,N=>b(N).negate())];function S(N,I){const U=[];for(let X=0;X<N.length-1;X++){const K=N[X],$=N[X+1];U.push(K,$,K+m,$,$+m,K+m)}const k=Math.floor(N.length/2),D=new ne().fromArray(p,N[k]*3),B=new ne().fromArray(p,I[k]*3),G=D.clone().sub(B);T.push(Ca(p.slice(),U,()=>G))}const v=N=>{const I=[];for(let U=0;U<g;U++)I.push(_(N,U));return h&&I.push(_(N,0)),I},R=N=>{const I=[];for(let U=0;U<x;U++)I.push(_(U,N));return I};return S(v(c),v(c-1)),by(n)&&S(v(0),v(1)),h||(S(R(0),R(1)),S(R(g-1),R(g-2))),T}const Ty="/kitbash/modules.glb",$i={modules:new Map,status:"idle"},yu=new Set;function wy(){$i.status!=="idle"||typeof window>"u"||($i.status="loading",new mm().load(Ty,i=>{i.scene.updateMatrixWorld(!0),i.scene.traverse(e=>{if(!e.isMesh||!e.userData||!e.userData.L)return;const t=e.geometry.clone();t.applyMatrix4(e.matrixWorld),$i.modules.set(e.name,{geo:t,L:e.userData.L,a:e.userData.a,b:e.userData.b})}),$i.status=$i.modules.size?"ready":"failed";for(const e of yu)e()},void 0,i=>{$i.status="failed",console.warn("[kitbash] Blender modules unavailable → procedural loft fallback",i?.message||i)}))}const Ho=i=>$i.status==="ready"&&$i.modules.get(i)||null;function Ey(i,e,t){const n=i.geo.attributes.position,s=i.geo.attributes.normal,a=new Float32Array(n.count*3),r=new Float32Array(n.count*3),o=new ne,l=new ne;for(let u=0;u<n.count;u++){const h=pi(n.getX(u)/i.L,0,1),d=n.getY(u)/i.a,f=n.getZ(u)/i.b,g=e(h),[x,m]=t(h);o.copy(g.P).addScaledVector(g.U,d*x).addScaledVector(g.B,f*m),a[u*3]=o.x,a[u*3+1]=o.y,a[u*3+2]=o.z,l.set(0,0,0).addScaledVector(g.T,s.getX(u)*i.L/Math.max(g.len,1e-4)).addScaledVector(g.U,s.getY(u)*i.a/Math.max(x,1e-4)).addScaledVector(g.B,s.getZ(u)*i.b/Math.max(m,1e-4)).normalize(),r[u*3]=l.x,r[u*3+1]=l.y,r[u*3+2]=l.z}const c=new xt;return c.setAttribute("position",new _t(a,3)),c.setAttribute("normal",new _t(r,3)),i.geo.index&&c.setIndex(i.geo.index.clone()),c}const Qc=new Map;function Mm(i,e){const t=i+":"+e;if(!Qc.has(t)){const n=vy([new ne(0,0,0),new ne(.5,0,0),new ne(1,0,0)],{segs:e,up:new ne(0,1,0),profile:Vs[i],section:()=>[1,1]});Qc.set(t,{geo:n,L:1,a:1,b:1})}return Qc.get(t)}function Ay(i,e,t){const n=Math.cos(t),s=Math.sin(t),a=i.clone().multiplyScalar(n).addScaledVector(e,s),r=e.clone().multiplyScalar(n).addScaledVector(i,-s);return[a,r]}function Lh({F:i,radius:e,a0:t,a1:n,y:s=null,r:a=null,roll:r=null}){const o=new ne(0,1,0).transformDirection(i),l=u=>{const h=e*(a?a(u):1);return new ne(Math.cos(u)*h,s?s(u):0,Math.sin(u)*h)};let c=0;for(let u=0;u<64;u++)c+=l(t+(n-t)*u/64).distanceTo(l(t+(n-t)*(u+1)/64));return{length:c,theta:u=>t+(n-t)*u,frameAt(u){const h=t+(n-t)*u,d=l(h).applyMatrix4(i),f=l(h+.001).sub(l(h-.001)).transformDirection(i);let g=new ne().crossVectors(f,o).normalize(),x=new ne().crossVectors(g,f).normalize();return r&&([x,g]=Ay(x,g,r(u))),{P:d,T:f,U:x,B:g}},ring:{F:i,axis:o,radius:e,a0:t,a1:n,y:s,r:a,closed:!1}}}function Va(i,e){const t=new xh(i,!1,"centripetal");return{length:t.getLength(),frameAt(n){const s=t.getPointAt(n),a=t.getTangentAt(n),r=new ne().crossVectors(a,e(n,s));r.lengthSq()<1e-10&&r.copy(xi(a)),r.normalize();const o=new ne().crossVectors(r,a).normalize();return{P:s,T:a,U:o,B:r}}}}function ki(i,e,{kit:t=null,profile:n="band",modules:s=8,joint:a=.006,section:r,segs:o=160,pinch:l=null}){const c=Sy(s),u=c.map(m=>m==="A"?1:1/(ce*ce)),h=u.reduce((m,p)=>m+p,0),d=za(i,o,i?.multi?10:12);if(i.style!=="hard"){const m=qa[_y[n]||"ribbon"],p=[0];let _=0;for(const k of u)_+=k,p.push(_/h);const y=c.map((k,D)=>({s0:p[D],s1:p[D+1],kind:k})),M=Math.min(...y.map(k=>k.s1-k.s0)),E=Math.max(.012,M*.3),w=s>1?l??m.pinch:0,b=k=>{let D=0;for(const B of y)B.kind==="B"&&(D=Math.max(D,Ha(B.s0-E,B.s0+E,k)*(1-Ha(B.s1-E,B.s1+E,k))));return D},T=k=>{let D=0;for(let B=1;B<p.length-1;B++)D+=Math.exp(-(((k-p[B])/E)**2));return 1-w*Math.min(1,D)},S=k=>{const[D,B]=r(k,"A"),G=c.includes("B")?b(k):0;let X=D,K=B;if(G>0){const[re,xe]=r(k,"B");X=D+(re-D)*G,K=B+(xe-B)*G}const $=T(k);return[Math.max(.001,X*$),Math.max(.001,K*$)]},[v,R]=S(.5),N=i.perf||i.multi?.55:.75,I=Math.max(6,Math.round(m.sides*N));return{geos:[xy(e,{segs:Math.max(8,Math.ceil(d*1)),sides:I,section:S,prof:m.prof,swap:v>R})],spans:y}}const f=[],g=[];let x=0;return c.forEach((m,p)=>{const _=x/h+(p?a/2:0);x+=u[p];const y=x/h-(p<c.length-1?a/2:0),M=e.length*(y-_),E=T=>({...e.frameAt(_+(y-_)*T),len:M});let w=t&&(Ho(`mod_${t}_${m}`)||Ho(`mod_${t}_A`)),b=m;w?(i.kitSource="blender",Ho(`mod_${t}_${m}`)&&(b="A")):w=Mm(Vs[n]?n:"band",Math.max(3,Math.ceil(d*(y-_)))),f.push(Ey(w,E,T=>r(_+(y-_)*T,b))),g.push({s0:_,s1:y,kind:m})}),{geos:f,spans:g}}function Nn(i,e,{kit:t=null,modules:n=6,joint:s=.012,up:a,section:r,profile:o="band",segs:l=72}){return ki(i,Va(e,a),{kit:t,profile:o,modules:n,joint:s,section:r,segs:l}).geos}const Ry=["radial","concentric","spiral","polyNest","dumbbell"];function Cy(i,e){const t=yi((e^si(i+":grammar")^2654435769)>>>0);return{motif:Ba(Ry,t),fold:Ba([5,6,7,8],t),az0:t()*pe}}function zi(i,e=i.fold,t=0){return Array.from({length:e},(n,s)=>i.az0+t+s/e*pe)}function Mt(i,e,t=.12){if(!e||e.closed)return!0;const n=e.a1-e.a0,s=((i-e.a0)%pe+pe)%pe;return s>=t&&s<=n-t}function dt(i,e,t=i.radius,n=0){const s=(i.y?i.y(e):0)+n;return i.r&&t===i.radius&&(t*=i.r(e)),new ne(Math.cos(e)*t,s,Math.sin(e)*t).applyMatrix4(i.F)}const ym=i=>[i,i/ce,i/(ce*ce),i/(ce*ce*ce)];function Dl(i,{F:e,radius:t,gap:n,phase:s,y:a=null,section:r,segs:o=72,profile:l="oct"}){const c=s+n/2,u=s+pe-n/2,h=Lh({F:e,radius:t,a0:c,a1:u,y:a}),{geos:d}=ki(i,h,{profile:typeof l=="string"?l:"oct",modules:1,segs:o,section:f=>r(f,h.theta(f))});return{geo:d[0],ring:h.ring}}function Jt(i,{F:e,radius:t,gap:n,phase:s,y:a=null,r=null,roll:o=null,section:l,profile:c="band",kit:u=null,modules:h=8,joint:d=.022,segs:f=80}){const g=s+n/2,x=s+pe-n/2,m=Lh({F:e,radius:t,a0:g,a1:x,y:a,r,roll:o}),{geos:p,spans:_}=ki(i,m,{kit:u,profile:c,modules:h,joint:d*(i.lang?.joint||1)/(x-g),segs:f,section:(y,M)=>l(y,m.theta(y),M)});return{geos:p,spans:_,path:m,ring:m.ring}}const Lt=(i,e,t)=>i==="B"?[e*.92,t*1.14]:[e,t];function Su(i,e,t,n,s,a,r){const o=Math.max(s,Math.max(a,r)*2.8),l=Math.min(a,o*.22),c=Math.min(r,o*.22),u=i.style==="hard"?i.lang.major?.kit==="deck"?"deck_B":i.lang.major?.kit==="blade"?"blade_A":"band_B":i.lang.pod;return Ky(u,e,t,n,[o,l,c])}function Py(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.95,1.3),L(t,-.7,.7),L(t,-.15,.15)),r=e*L(t,.08,.14),o=xn(t,r*.35,[3,5]),l=xn(t,.03,[2,3]),c=Ht(t,.14),u=as(t,.26),{geos:h,ring:d}=Jt(i,{F:a,radius:e,gap:L(t,.75,1.2),phase:n.az0,y:f=>r*Math.cos(2*(f-n.az0))+o(f),r:f=>1+l(f),roll:u,...i.lang.major,modules:5,joint:.01,section:(f,g,x)=>{const m=wt(f,.18,.06)*c(f),p=.55+.45*Math.cos(2*(g-n.az0)+.4*Math.sin(g));return Lt(x,e/ce**3.4*(.55+.45*p)*m,s[0]*ce*1.15*m*(1.25-.25*p))}});return{geos:h,ring:d,axis:d.axis,label:"saddleBand"}}function Ly(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,1,1.35),L(t,-.6,.6)),r=m=>{const p=xn(t,m,[2,3]);return _=>p(_)*Math.sin(_)**2},o=r(e*.07),l=r(e*.06),c=Ht(t,.14),u=Ht(t,.14),h=(m,p,_)=>(y,M,E)=>{const w=wt(y,.16,.07)*p(y)*(.82+.18*Math.cos(M)**2);return Lt(E,m*w*_,s[0]*1.55*w*_)},d=Jt(i,{F:a,radius:e,gap:L(t,.65,1.05),phase:n.az0,y:o,roll:as(t,.2),...i.lang.major,modules:5,joint:.01,section:h(e/ce**3.8,c,1.15)}),f=a.clone().multiply(new we().makeRotationX(Math.PI/2+L(t,-.25,.25))),g=Jt(i,{F:f,radius:e*.965,gap:L(t,.85,1.25),phase:n.az0+Math.PI,y:l,roll:as(t,.2),...i.lang.major,modules:4,joint:.01,section:h(e/ce**4.4,u,1)}),x=[];for(const m of[0,Math.PI]){if(!Mt(m,d.ring,.15)||!Mt(m,g.ring,.15))continue;const p=dt(d.ring,m),_=dt(g.ring,m),y=p.clone().add(_).multiplyScalar(.5),M=dt(d.ring,m+.001).sub(p).normalize(),E=s[0]*ce**2.6;x.push(Su(i,y,M,d.ring.axis,E*2.8,E*1.25,s[0]*ce*1.3))}return{geos:[...d.geos,...g.geos],ring:d.ring,rings:[d.ring,g.ring],axis:d.ring.axis,instances:x,label:"crossedBands"}}function Dy(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=L(t,-.1,.45),o=(t()<.5?0:Math.PI)+L(t,-.55,.55),l=new ne(Math.cos(r)*Math.cos(o),Math.sin(r),Math.cos(r)*Math.sin(o)).normalize(),c=L(t,.82,.94),u=L(t,.48,.62),h=L(t,0,pe),d=L(t,0,pe),f=L(t,0,pe),g=R=>pi(c*(1+u*Math.cos(R-h)+.14*Math.cos(2*(R-h))+.06*Math.cos(3*(R-h)+d)+.03*Math.cos(5*R+f)),.32,1.55),x=L(t,.55,.9),m=h+Math.PI,p=L(t,.18,.26),_=R=>(R-p)/(1-p),y=[];y.push(...Oi({R:e*.98,c:l,outline:g,s0:p,s1:1,psi0:m+x/2,psiSpan:pe-x,lift:(R,N)=>{const I=_(R);return .045*Math.pow(Math.sin(Math.PI*I),.85)*(.55+.45*Math.cos(N-h))+.2*I*I*I*Math.pow(Math.max(0,Math.cos(N-h)),2)+.022*Math.sin(2*N+d)*Math.sin(Math.PI*I)},thick:(R,N)=>s[0]*(.38+.72*Math.pow(Math.sin(Math.PI*_(R)),.55))*(.4+.6*Math.pow(Math.sin(Math.PI*N),.35)),segS:a?5:8,segP:a?28:48}));const M=l.clone().applyAxisAngle(xi(l),L(t,.18,.38)).normalize(),E=c/Math.sqrt(ce),w=h+L(t,.45,.95)*(t()<.5?1:-1),b=R=>pi(E*(1+u*.85*Math.cos(R-w)+.1*Math.cos(2*(R-w))),.28,1.3);if(y.push(...Oi({R:e*.88,c:M,outline:b,s0:p+.06,s1:.92,psi0:m+x/2+.15,psiSpan:pe-x-.35,lift:(R,N)=>{const I=_(R);return-.04*I-.02*Math.sin(Math.PI*I)},thick:(R,N)=>s[1]*(.45+.7*Math.pow(Math.sin(Math.PI*_(R)),.55))*(.45+.55*Math.pow(Math.sin(Math.PI*N),.4)),segS:a?4:7,segP:a?22:40})),t()<.55){const R=l.clone().applyAxisAngle(xi(l),L(t,-.45,-.2)).normalize(),N=c/ce,I=h+Math.PI*L(t,.3,.7);y.push(...Oi({R:e*.72,c:R,outline:U=>pi(N*(.7+.45*Math.pow(Math.max(0,Math.cos(U-I)),1.1)),.25,1.1),s0:.22,s1:.88,psi0:I-.7,psiSpan:L(t,1.3,1.9),lift:U=>-.03*Math.sin(Math.PI*U),thick:U=>s[1]*(.35+.65*Math.sin(Math.PI*U)),segS:a?4:6,segP:a?14:24}))}const{t1:T,t2:S}=jr(l),v=[];for(let R=0;R<12;R++){const N=m+x/2+(pe-x)*(R+.5)/12,I=g(N)*.94,U=l.clone().multiplyScalar(Math.cos(I)).addScaledVector(T,Math.cos(N)*Math.sin(I)).addScaledVector(S,Math.sin(N)*Math.sin(I));v.push({P:U.multiplyScalar(e),N:U.clone().normalize(),kind:"rim"})}return{geos:y,axis:l,shell:{c:l,A:c,psiLong:h},sockets:v,label:"mountainShell"}}function Iy(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.3,.6),L(t,0,pe),L(t,-.1,.1)),r=e*L(t,.045,.08),o=xn(t,e*.03,[2,3,5]),l=xn(t,.035,[2,3]),c=Ht(t,.16),{geos:u,ring:h}=Jt(i,{F:a,radius:e*1.02,gap:L(t,.55,.9),phase:n.az0,y:d=>r*Math.sin(d-n.az0*.5)+o(d),r:d=>1+l(d),roll:as(t,.14),...i.lang.major,modules:6,joint:.01,section:(d,f,g)=>{const x=wt(d,.14,.07),[m,p]=[s[0]*ce*1.45*x*(.75+.25*c(d+.3)),e/ce**2.7*(.78+.22*Math.cos(3*f+.5*Math.sin(f)))*x*c(d)];return g==="B"?[m*1.18,p*.92]:[m,p]}});return{geos:u,ring:h,axis:h.axis,label:"accretionRibbon"}}function Ny(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.42,.7),L(t,0,pe),L(t,-.08,.08)),r=xn(t,e*.05,[2,3]),o=Ht(t,.18),{geos:l,ring:c}=Jt(i,{F:a,radius:e*1.08,gap:L(t,.95,1.5),phase:n.az0,y:r,roll:as(t,.24),...i.lang.major,modules:4,joint:.014,section:h=>{const d=wt(h,.22,.04)*o(h);return[s[0]*ce*1.7*d,e/ce**2.65*(.75+.3*Math.sin(Math.PI*h))*d]}}),u=[...l];if(t()<.7){const h=a.clone().multiply(new we().makeTranslation(0,-s[0]*ce*1.2,0)),d=Ht(t,.2),f=Jt(i,{F:h,radius:e*1.02,gap:L(t,1.1,1.7),phase:n.az0+L(t,.15,.4),y:g=>r(g)*.6,roll:as(t,.18),...i.lang.major,modules:3,joint:.014,section:g=>{const x=wt(g,.2,.06)*d(g);return[s[1]*ce*1.25*x,e/ce**3.15*(.7+.35*Math.sin(Math.PI*g))*x]}});u.push(...f.geos)}return{geos:u,ring:c,axis:c.axis,label:"brokenRibbon",wellArm:!0}}function Fy(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.35,.8),L(t,0,pe),L(t,-.15,.15)),r=new ne(0,1,0).transformDirection(a),o=t()<.4?2:1,l=e*1.18,c=e*.36,u=L(t,1,1.3),h=Math.log(l/c)/(u*pe),d=e*L(t,.22,.38)*(t()<.5?1:-1),f=e*L(t,.018,.035),g=t()*pe,x=[],m=[];for(let _=0;_<o;_++){const y=n.az0+_*Math.PI,M=[];for(let w=0;w<=72;w++){const b=w/72*u*pe,T=l*Math.exp(-h*b),S=-d*Math.pow((l-T)/(l-c),1.5)+f*Math.sin(1.6*b+g+_);M.push(new ne(Math.cos(y+b)*T,S,Math.sin(y+b)*T).applyMatrix4(a))}for(let w=0;w<16;w+=4)m.push(Xy(M[w],M[w+1],r));const E=Ht(t,.12);x.push(...Nn(i,M,{...i.lang.major,modules:i.multi?2:5,up:()=>r,segs:za(i,96,12),section:(w,b)=>{const T=(.32+.68*Math.pow(1-w,.7))*(1+.45*Math.exp(-((w/.05)**2)))*Ct(Math.min(w,.5),.03,.6)*(1-.7*Ha(.86,1,w))*E(w),S=o===2?.9:1.2,v=s[0]*ce*1.25*T,R=s[0]*ce**3.6*T*S;return b==="B"?[v*1.18,R*.92]:[v,R]}}))}const p={F:a,axis:r,radius:l,a0:n.az0+.3,a1:n.az0+pe-.3,y:null,closed:!1,virtual:!0};return{geos:x,ring:p,axis:r,sockets:m,label:"spiralWellArm"}}function Uy(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=tn(L(t,.35,.95),L(t,0,pe),L(t,-.25,.25)),o=new ne(0,1,0).transformDirection(r),l=[],c=[],u=t()<.35?3:2,h=n.az0+L(t,-.4,.4);for(let x=0;x<u;x++){const m=L(t,.35,.95)*(x%2?-1:1)+L(t,-.2,.2),p=h+x*(pe/u)*L(t,.55,.85)+L(t,-.35,.35),_=L(t,-.35,.35),y=tn(m,p,_),M=e*L(t,.12,.32)*(x===0?.35:1),E=p+L(t,-.6,.6),w=e*L(t,-.22,.28)*(x===0?.4:1),b=new ne(Math.cos(E)*M,w,Math.sin(E)*M).applyMatrix4(r),T=y.clone().setPosition(b),S=e*(x===0?L(t,.95,1.12):x===1?L(t,.72,.95):L(t,.55,.78)),v=L(t,1,1.6),R=pe-v,N=h+x*1.1+L(t,-.4,.4),I=xn(t,S*.06,[2,3]),U=Ht(t,.14),{geos:k,ring:D}=Jt(i,{F:T,radius:S,gap:R,phase:N,y:I,roll:as(t,.2),...i.lang.major,modules:x===0?5:3,joint:.01,section:(B,G,X)=>{const K=wt(B,.14,.1)*U(B),$=x===0?1.35:1.05;return Lt(X,e/ce**(3.4+x*.35)*K*$,s[Math.min(x,2)]*1.45*K)}});l.push(...k),c.push(D)}const d=t()<.55?2:1,f=c[0],g=c[Math.min(1,c.length-1)];for(let x=0;x<d;x++){const m=(x+.5)/d,p=f.a0+(f.a1-f.a0)*(.2+.6*m)+L(t,-.06,.06),_=g.a0+(g.a1-g.a0)*(.25+.5*((m+.35)%1))+L(t,-.06,.06);if(!Mt(p,f,.05)||!Mt(_,g,.05))continue;const y=dt(f,p),M=dt(g,_),w=y.clone().add(M).multiplyScalar(.5).clone().normalize(),b=new ne().crossVectors(f.axis,w).normalize(),T=y.distanceTo(M),S=w.multiplyScalar(T*L(t,.22,.4)).addScaledVector(b,T*L(t,-.28,.28)).addScaledVector(o,T*L(t,-.12,.12)),v=[];for(let N=0;N<=20;N++){const I=N/20;v.push(y.clone().lerp(M,I).addScaledVector(S,Math.sin(Math.PI*I)))}const R=()=>b;l.push(...Nn(i,v,{modules:1,segs:a?14:28,up:R,profile:"oct",section:N=>{const I=wt(N,.16,.12)*(.6+.4*Math.sin(Math.PI*N));return[s[0]*.85*I,s[1]*ce*I]}}))}if(t()<.8){qa[i.lang.family].edge;const x=o.clone().applyAxisAngle(xi(o),L(t,.55,1.1)).normalize(),m=L(t,.6,.82),p=h+L(t,.4,1.8);l.push(...Oi({R:e*L(t,.88,1.02),c:x,outline:_=>m*(.55+.45*Math.pow(Math.max(0,Math.cos(_-p)),1.25)),s0:.08,s1:.9,psi0:p-.95,psiSpan:L(t,1.5,2.15),lift:_=>.07*Math.sin(Math.PI*_),thick:_=>s[0]*(.35+.75*Math.sin(Math.PI*_)),segS:a?6:10,segP:a?14:24}))}return{geos:l,ring:c[0],rings:c,axis:o,label:"hyperboloidLantern",sleeveRisk:!1}}function Oy(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.6,1.2),L(t,0,pe),L(t,-.2,.2)),r=t()<.7?.5:1,o=L(t,0,Math.PI),l=xn(t,e*.055,[2,3]),c=xn(t,.028,[3]),u=Ht(t,.14),{geos:h,ring:d}=Jt(i,{F:a,radius:e*1.04,gap:L(t,.65,1.05),phase:n.az0,y:l,r:f=>1+c(f),roll:f=>o+pe*r*(f+.06*Math.sin(pe*f)),...i.lang.major,modules:5,joint:.01,section:(f,g,x)=>{const m=wt(f,.16,.06)*u(f);return Lt(x,e/ce**3.5*m*(.65+.35*Math.cos(pe*f*r)),s[0]*1.5*m)}});return{geos:h,ring:d,axis:d.axis,label:"mobiusBand"}}function ky(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.4,1.1),L(t,0,pe),L(t,-.2,.2)),r=L(t,.22,.34),o=e*1.05*(1-r*r)/(1-r*.2),l=xn(t,e*.06,[2,3]),c=Ht(t,.12),{geos:u,ring:h}=Jt(i,{F:a,radius:e,gap:L(t,.55,.95),phase:n.az0+Math.PI,r:d=>o/(1+r*Math.cos(d-n.az0))/e,y:d=>l(d)*(.5-.5*Math.cos(d-n.az0)),roll:as(t,.18),...i.lang.major,modules:5,joint:.01,section:(d,f,g)=>{const x=wt(d,.18,.06)*c(d),m=.55+.45*Math.pow(.5+.5*Math.cos(f-n.az0),1.5);return Lt(g,e/ce**3.15*m*x,s[0]*(1.35+.65*m)*x)}});return h.ecc=!0,{geos:u,ring:h,axis:h.axis,label:"eccentricOrbit"}}function By(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=tn(L(t,.28,.85),L(t,0,pe),L(t,-.3,.3)),o=new ne(0,1,0).transformDirection(r);qa[i.lang.family].edge;const l=t()<.5?1:-1,c=L(t,.18,.5)*l,u=[],h=[],d=Math.max(4,Math.min(n.fold-1,6)),f=2,g=[];let x=d,m=n.az0+L(t,-.25,.25);for(let T=0;T<f;T++){const S=T===0?L(t,.55,.7):1,v=T===f-1?x:Math.max(2,Math.min(x-2,Math.round(x*S)));x-=v;const R=L(t,1.05,1.55)*(.6+.45*(v/d)),N=L(t,.22,.48);g.push({n:v,az0:m,span:R,sc:T===0?1:1/Math.sqrt(ce),elev:T===0?L(t,-.05,.06):L(t,.06,.16),a0:T===0?L(t,-1.05,-.88):L(t,-1,-.85),a1:T===0?L(t,.22,.4):L(t,.28,.48),thI:T===0?0:1,curl:T===0?L(t,.08,.16):L(t,.05,.12),cup:T===0?L(t,.04,.09):L(t,.05,.1),wid:T===0?L(t,1.05,1.28):L(t,.95,1.18)}),m+=R+N}const p=(T,S,v={})=>{const R=(S+.5)/T.n,N=S*(ce-1)%1,I=pi(R*.55+N*.45+L(t,-.04,.04),.04,.96),U=T.az0+I*T.span+(v.dAz||0),k=L(t,.92,1.1)*(v.scMul||1),D=L(t,-.08,.08)+(v.tilt||0),B=T.wid*L(t,.9,1.15)*(v.widMul||1),G=T.curl*L(t,.8,1.15),X=T.cup*L(t,.85,1.15),K=T.a0+T.elev+D*.25+(v.da0||0),$=T.a1+T.elev*.35+D*.55+(v.da1||0),re=e*T.sc*k,xe=s[T.thI]*.95*(v.thMul||1),Z=T.span/Math.max(T.n*.5,1.1)*B,ee=(oe,me)=>{const Se=2*me-1,Fe=K+($-K)*oe,He=re*(.7+.32*oe);let Qe=He*Math.cos(Fe)+G*re*Math.pow(oe,2.6),Ye=He*Math.sin(Fe)-.18*G*re*Math.pow(oe,3.2);const lt=Math.pow(Math.sin(Math.PI*Math.pow(oe,.85)),.65),j=1-.08*Math.abs(Se),Vt=Math.max(.03,Z*(.72+.35*lt)*j),Ze=U+Se*Vt+c*oe*oe*.25,$e=X*Se*Se*Math.sin(Math.PI*oe);return Qe*=1+$e,Ye+=$e*re*.35,new ne(Math.cos(Ze)*Qe,Ye,Math.sin(Ze)*Qe).applyMatrix4(r)};return u.push(...rc(ee,{segU:a?12:24,segV:a?8:14,edge:"sharp",thick:oe=>xe*(1.35-.65*oe),edges:{u0:!1,u1:!0,v0:!0,v1:!0}})),ee};g.forEach((T,S)=>{for(let v=0;v<T.n;v++){const R=p(T,v);if(S===0&&(v===0||v===T.n-1||v===T.n>>1)){const N=R(.88,.5);h.push({P:N,N:N.clone().sub(o.clone().multiplyScalar(N.dot(o))).normalize(),kind:"rim"})}}if(S===0){const v=Math.min(2,Math.max(1,Math.floor(T.n/ce)));for(let R=0;R<v;R++)p(T,R+.45,{scMul:1/ce,widMul:L(t,1.2,1.45),thMul:.85,da0:L(t,-.1,0),da1:L(t,.05,.14),dAz:L(t,-.08,.08)});t()<.55&&p(T,.7,{scMul:1/(ce*ce),widMul:L(t,1.25,1.5),thMul:.7,da0:L(t,-.12,-.02),da1:L(t,.08,.18),dAz:L(t,-.1,.1)})}});const _=g[0],y=e*.68,M=r.clone().multiply(new we().makeTranslation(0,y*Math.sin(_.a0+.08),0)),E=Ht(t,.12),w=Math.max(1.4,pe-_.span-L(t,.2,.55)),b=Jt(i,{F:M,radius:y*Math.max(.35,Math.cos(_.a0+.08))*1.02,gap:w,phase:_.az0+_.span*.5+Math.PI,...i.lang.major,modules:2,joint:.012,section:(T,S,v)=>{const R=wt(T,.12,.14)*E(T);return Lt(v,s[0]*1.1*R,s[1]*ce*R)}});u.push(...b.geos);for(const T of h){const S=T.N.clone().normalize(),v=new ne().crossVectors(o,S);v.lengthSq()<1e-6&&v.crossVectors(new ne(1,0,0),S),v.normalize();const R=new ne().crossVectors(S,v).normalize(),N=L(t,.85,1.15);u.push($s(T.P.clone().addScaledVector(S,s[1]*.35*N),v,R,e*L(t,.16,.26)*N,s[2]*L(t,.45,.7)*N,s[1]*L(t,.35,.55)*N))}return{geos:u,axis:o,sockets:h,label:"lotusShell"}}function zy(i){const{R:e,rnd:t,G:n,T:s}=i,a=tn(L(t,.3,.75),L(t,0,pe),L(t,-.2,.2)),r=new ne(0,1,0).transformDirection(a),o=n.fold>=7?4:3,l=t()<.5?1:-1,c=e*.4,u=xn(t,e*.025,[2,3]),h=[],d=[],f=[],g=Ht(t,.12),x=Jt(i,{F:a,radius:c*1.02,gap:L(t,.45,.7),phase:n.az0+Math.PI/o,y:u,...i.lang.major,modules:4,joint:.012,section:(M,E,w)=>{const b=wt(M,.12,.12)*g(M);return Lt(w,s[0]*1.4*b,s[0]*ce**2*b)}});h.push(...x.geos);const m=e*L(t,.42,.5),p=M=>[s[0]*1.35*M,s[0]*ce**3*M],_=M=>M.clone().applyMatrix4(a),y=(M,E,w,b,T,S)=>{const v=l*L(t,.35,.65)*(b?1.1:1),R=22,N=[];let I=M.x,U=M.z;const k=t()*pe;for(let Se=0;Se<=R;Se++){const Fe=Se/R,He=E+v*Fe;Se&&(I+=Math.cos(He)*(w/R),U+=Math.sin(He)*(w/R));const Qe=M.y-e*.05*((S+Fe)**1.6-S**1.6)+e*.01*Math.sin(Math.PI*Fe)*Math.sin(k);N.push(new ne(I,Qe,U))}const D=b===2,B=D?.55:1/Math.sqrt(ce),G=Ht(t,.08);h.push(...Nn(i,N.map(_),{...i.lang.major,modules:i.multi?[2,1,1][b]:[3,2,2][b],up:()=>r,segs:za(i,[48,32,22][b],8),section:(Se,Fe)=>{const He=D?(1-(1-B)*Se)*(1+.3*Math.sin(Math.PI*Ha(.3,1,Se)))*Ct(Math.max(Se,.5),.16,.14):1-(1-B)*Se,Qe=T*He*G(Se)*(1+.12*Math.exp(-((Se/.08)**2))),[Ye,lt]=p(Qe);return Fe==="B"?[Ye*1.15,lt*.92]:[Ye,lt]}}));const X=N[R],K=E+v;if(D){const Se=_(X);d.push({P:Se,N:Se.clone().sub(r.clone().multiplyScalar(Se.dot(r))).normalize(),kind:"rim"});return}const $=T*B,[re,xe]=p($),Z=new ne(Math.cos(K),0,Math.sin(K)).transformDirection(a),ee=L(t,.9,1.12);f.push(Su(i,_(X),Z,r,xe*2.7*ee,re*1.5*ee,xe*1.1*ee));const oe=L(t,.38,.55),me=X.clone().add(new ne(-Math.cos(K),0,-Math.sin(K)).multiplyScalar(xe*.55));y(me,K+l*oe*.62,w/ce,b+1,$*1.04,S+1),y(me,K-l*oe,w/ce,b+1,$*.86,S+1)};for(let M=0;M<o;M++){const E=n.az0+M/o*pe,w=new ne(Math.cos(E)*c,u(E),Math.sin(E)*c),[b,T]=p(1);f.push(Su(i,_(w),new ne(Math.cos(E),0,Math.sin(E)).transformDirection(a),r,T*2.5,b*1.5,T*1.05)),y(w,E+l*L(t,.3,.5),m,0,1,0)}return{geos:h,axis:r,sockets:d,instances:f,label:"coralDelta"}}function Hy(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=tn(L(t,.4,1.05),L(t,0,pe),L(t,-.3,.3)),o=new ne(0,1,0).transformDirection(r),l=e*L(t,.7,.92),c=L(t,.22,.55)*(t()<.5?1:-1),u=.08,h=.88,d=.34,f=xn(t,.035,[3,5]),g=D=>e*1.1*Math.pow(Math.sin(Math.PI*Math.pow(D,.72)),.8),x=D=>(D-d)*2*l,m=qa[i.lang.family].edge,p=[],_=i.story&&i.story.open>1.2?1:0,y=Math.max(3,Math.min(n.fold-2-_,5)),M=2;let E=y,w=n.az0+L(t,-.3,.3);const b=[];for(let D=0;D<M;D++){const B=D===M-1?E:Math.max(2,Math.round(E*L(t,.5,.65)));E-=B;const G=L(t,1.1,1.8)*(.55+.5*(B/y));b.push({n:B,az0:w,span:G,sc:D===0?1:1/Math.sqrt(ce),elev:D===0?L(t,-.05,.1):L(t,.1,.24),wid:D===0?L(t,1.05,1.35):L(t,.95,1.2)}),w+=G+L(t,.8,1.4)}for(const D of b)for(let B=0;B<D.n;B++){const G=(B+.5)/D.n,X=D.az0+G*D.span+L(t,-.05,.05),K=L(t,.85,1.2)*D.wid,$=(re,xe)=>{const Z=u+(h-u)*re,ee=D.span/Math.max(D.n,2)*(.6+.45*Math.pow(Math.sin(Math.PI*re),.85))*K*.6,oe=X+c*(Z-.5)*.65+(2*xe-1)*ee,me=g(Z)*D.sc*(1+f(oe)*Math.sin(Math.PI*re)),Se=x(Z)+D.elev*e*Math.sin(Math.PI*re);return new ne(Math.cos(oe)*me,Se,Math.sin(oe)*me).applyMatrix4(r)};p.push(...rc($,{segU:a?16:32,segV:a?6:10,edge:m,thick:re=>s[0]*.72*D.sc*(.75+.35*Math.cos(pe*re)),edges:{u0:!1,u1:!0,v0:!0,v1:!0}}))}const T=b[0],S=u+.12,v=r.clone().multiply(new we().makeTranslation(0,x(S),0)),R=Ht(t,.14),N=Math.min(T.span+L(t,.15,.45),2.2),I=pe-N,{geos:U,ring:k}=Jt(i,{F:v,radius:g(S)*T.sc*.98,gap:I,phase:T.az0+T.span*.5-N*.5,...i.lang.major,modules:3,joint:.012,section:(D,B,G)=>{const X=wt(D,.14,.1)*R(D);return Lt(G,s[0]*ce*X,s[1]*X)}});if(p.push(...U),t()<.5){const D=h-.08,B=L(t,.4,.9),G=r.clone().multiply(new we().makeTranslation(0,x(D),0)).multiply(new we().makeRotationX(L(t,.25,.55)*(t()<.5?1:-1))).multiply(new we().makeRotationY(B)),X=L(t,.9,1.4),K=Ht(t,.16),$=Jt(i,{F:G,radius:g(D)*L(t,.72,.92),gap:pe-X,phase:T.az0+Math.PI+L(t,-.5,.5),...i.lang.major,modules:2,joint:.012,section:(re,xe,Z)=>{const ee=wt(re,.16,.1)*K(re);return Lt(Z,s[1]*ce*1.1*ee,s[1]*ee)}});p.push(...$.geos)}return{geos:p,ring:k,rings:[k],axis:o,label:"dropletVeil",sleeveRisk:!1}}function Vy(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=tn(L(t,.35,.95),L(t,0,pe),L(t,-.3,.3)),o=new ne(0,1,0).transformDirection(r),l=t()<.5?1:-1,c=L(t,1.3,1.6),u=e*L(t,.9,1),h=e*.1,d=Math.log(u/h)/(c*pe),f=L(t,.32,.4),g=L(t,-.22,.22),x=L(t,.75,1.05),m=qa[i.lang.family].edge,p=S=>{const v=S*c*pe,R=h*Math.exp(d*v),N=n.az0+l*v;return{r:R,er:new ne(Math.cos(N),0,Math.sin(N)),c:new ne(Math.cos(N)*R,g*R,Math.sin(N)*R)}},_=(S,v)=>f*v*(1+.4*Ha(.84,1,S)),y=S=>x*(1+.55*Ha(.78,1,S)),M=(S,v,R=0)=>{const{r:N,er:I,c:U}=p(S),k=_(S,N)+R;return U.addScaledVector(I,Math.cos(v)*k).addScaledVector(new ne(0,1,0),Math.sin(v)*k)},E=(S,v)=>{const R=y(S);return M(S,-Math.PI+R+(pe-2*R)*v).applyMatrix4(r)},w=rc(E,{segU:a?70:140,segV:a?14:26,edge:m,thick:S=>s[0]*.7*(.35+.75*S),edges:{u0:!1,u1:!0,v0:!0,v1:!0}}),b=pe/n.fold*(t()<.5?2:1.5);for(let S=b*1.5;S<c*pe*.97;S+=b){const v=S/(c*pe),R=y(v),{r:N}=p(v),I=s[0]*.55*(.3+.7*v),U=[];for(let B=0;B<=16;B++)U.push(M(v,-Math.PI+R+(pe-2*R)*(B/16),I*.5).applyMatrix4(r));const k=p(v).c.applyMatrix4(r),D=Math.max(.35,Math.min(1,N/u+.25));w.push(...ki(i,Va(U,(B,G)=>G.clone().sub(k).normalize()),{...i.lang.major,modules:1,segs:22,section:B=>{const G=wt(B,.12,.2)*D;return[s[1]*.95*G,s[1]*ce*1.15*G]}}).geos)}const T=[];for(let S=0;S<6;S++){const v=E(.97,(S+.5)/6);T.push({P:v,N:v.clone().sub(o.clone().multiplyScalar(v.dot(o))).normalize(),kind:"rim"})}return{geos:w,axis:o,sockets:T,label:"nautilusShell"}}function Gy(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=tn(L(t,.2,.75),L(t,0,pe),L(t,-.25,.25)),o=new ne(0,1,0).transformDirection(r),l=qa[i.lang.family].edge,c=[],u=n.az0+L(t,-.4,.4),h=Math.max(3,Math.min(n.fold,6)),d=L(t,.08,.16),f=L(t,1.6,2.8),g=1+(t()<.55?1:0),x=e*L(t,.55,.85),m=L(t,.08,.22),p=i.story&&i.story.open>1.15?1.18:i.story&&i.story.open<.95?.92:1,_=L(t,.7,1.35)*p,y=u+Math.PI+L(t,-.3,.3),M=[],E=[];for(let I=0;I<h;I++){const U=I/Math.max(h-1,1);M.push(u+U*Math.PI*1.15*(.7+.3*(I===0?1:.4))+(I?I*.37%.5-.25:0)),E.push(d*(I===0?1.35:L(t,.35,.85)))}const w=I=>{let U=0;for(let k=0;k<h;k++){const D=Math.cos(I-M[k]);U+=E[k]*Math.pow(Math.max(0,D),f)}return U},b=I=>{const U=.72+.28*Math.pow(Math.max(0,Math.cos(I-u)),1.1);return pi(U+w(I),.35,1.55)};for(let I=0;I<g;I++){const U=1/ce**(I*.55),k=I*L(t,-.04,-.01),D=I?L(t,.15,.4)*(t()<.5?1:-1):0,B=o.clone();I&&B.applyAxisAngle(xi(o),k*4+D*.15).normalize();const G=(X,K)=>{const $=y+_/2+(pe-_)*K+D,re=(X-.15)*x*U,xe=e*U*(.55+.45*b($))*(1+m*(1-X)*(1-X)),Z=1-.12*(1-Math.pow(Math.max(0,Math.cos(h*($-u)/2)),2))*Math.sin(Math.PI*X),ee=xe*Z,oe=re+k*e+.04*e*w($)*Math.sin(Math.PI*X);return new ne(Math.cos($)*ee,oe,Math.sin($)*ee).applyMatrix4(r)};c.push(...rc(G,{segU:a?14:28,segV:a?48:96,edge:l,thick:(X,K)=>s[Math.min(I,2)]*(.55+.7*Math.pow(Math.sin(Math.PI*X),.55))*(.75+.45*w(y+_/2+(pe-_)*K))*(I?.85:1.15),edges:{u0:!0,u1:!0,v0:!0,v1:!0}}))}const T=L(t,1,1.7),S=r.clone().multiply(new we().makeTranslation(0,-x*.08,0)),v=Ht(t,.12),R=Jt(i,{F:S,radius:e*.78,gap:pe-T,phase:u-T/2,...i.lang.major,modules:3,joint:.012,section:(I,U,k)=>{const D=wt(I,.14,.1)*v(I),B=.85+.35*Math.pow(Math.max(0,Math.cos(U-u)),2);return Lt(k,s[0]*ce*1.2*D*B,s[0]*1.15*D)}});c.push(...R.geos);const N=[];for(let I=0;I<8;I++){const U=y+_/2+(pe-_)*(I+.5)/8,k=new ne(Math.cos(U)*e*b(U)*.9,x*.55,Math.sin(U)*e*b(U)*.9).applyMatrix4(r);N.push({P:k,N:k.clone().sub(o.clone().multiplyScalar(k.dot(o))).normalize(),kind:"rim"})}return{geos:c,ring:R.ring,axis:o,sockets:N,label:"ridgeCanyon",dominantAz:u}}function Wy(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=L(t,-.2,.35),o=t()*pe,l=[],c=[];let u=null;for(let h=0;h<3;h++){const d=o+h*Ph*(1.15+h*.15)+L(t,-.2,.2),f=r+(h%2?-1:1)*L(t,.22,.5)*(1+h*.15),g=new ne(Math.cos(f)*Math.cos(d),Math.sin(f),Math.cos(f)*Math.sin(d)).normalize(),x=e*.98/ce**(h*.55),m=L(t,.95,1.25)-h*.08,p=L(t,.28,.5),_=t()*pe,y=t()*pe,M=t()*pe,E=S=>pi(m*(1+p*Math.cos(S-_)+.12*Math.cos(2*(S-_)+y)+.06*Math.cos(3*S+M)+.025*Math.cos(n.fold*S)),.35,2.2),w=L(t,.2,.36),b=h===0?L(t,.5,.9):h===1?L(t,.25,.55):0,T=S=>(S-w)/(1-w);if(l.push(...Oi({R:x,c:g,outline:E,s0:w,s1:1,psi0:_+Math.PI+b/2,psiSpan:pe-b,lift:(S,v)=>{const R=T(S);return .03*Math.sin(Math.PI*R)*Math.cos(2*v+y)+.07*R*R*Math.max(0,Math.cos(v-_))-h*.025*R},thick:(S,v)=>s[0]*(.82-h*.1)*(.4+.75*Math.pow(Math.sin(Math.PI*T(S)),.55))*(b?.45+.6*Math.pow(Math.sin(Math.PI*v),.35):1),segS:a?4:7,segP:a?24:42})),h===0){u={c:g,A:m,psiLong:_};const{t1:S,t2:v}=jr(g);for(let R=0;R<10;R++){const N=_+Math.PI+b/2+(pe-b)*(R+.5)/10,I=E(N)*.95,U=g.clone().multiplyScalar(Math.cos(I)).addScaledVector(S,Math.cos(N)*Math.sin(I)).addScaledVector(v,Math.sin(N)*Math.sin(I));c.push({P:U.multiplyScalar(x),N:U.clone().normalize(),kind:"rim"})}}}return{geos:l,axis:u.c,sockets:c,label:"nestedShells"}}function Xy(i,e,t){const n=e.clone().sub(i).normalize(),s=new ne().crossVectors(n,t).normalize();return s.dot(i)<0&&s.negate(),{P:i.clone(),N:s,T:n,kind:"root"}}function jy(i,e=24){const t=[],n=new ne().setFromMatrixPosition(i.F);for(let s=0;s<e;s++){const a=i.a0+(i.a1-i.a0)*(s+.5)/e,r=dt(i,a),o=dt(i,a+.001);t.push({P:r,N:r.clone().sub(n).normalize(),T:o.sub(r).normalize(),kind:"ring"})}return t}function qy(i){const e=[...i.sockets||[]],t=i.rings||(i.ring&&!i.ring.virtual?[i.ring]:[]);for(const n of t)e.push(...jy(n));return e}function wf(i,e,t){let n=null,s=-1/0,a=null,r=-1/0;for(const o of i.sockets){const l=o.P.clone().sub(i.center),u=(l.lengthSq()>1e-8?l.normalize():e.clone()).dot(e)*.65+o.N.dot(e)*.35;u>r&&(r=u,a=o),!t.some(h=>h.distanceTo(o.P)<i.radius*.38)&&u>s&&(s=u,n=o)}return!n&&a&&r>-.15&&(n=a),(!n||s<-.05&&r<.05)&&(n={P:i.center.clone().addScaledVector(e,i.radius*.92),N:e.clone(),kind:"virtual"}),t.push(n.P.clone()),n}const ya=new Map;function Yy(i){if(i.startsWith("pod_")){const n="pod:"+i;return ya.has(n)||ya.set(n,yy(i.slice(4))),{geo:ya.get(n),kit:!1}}const e=Ho(`mod_${i}`),t=e?"kit:"+i:"proc:"+i;if(!ya.has(t)){const n=e||Mm(i.split("_")[0]in Vs?i.split("_")[0]:"band",2),s=n.geo.clone();s.translate(-n.L/2,0,0),s.scale(1/n.L,1/n.a,1/n.b),s.attributes.normal||s.computeVertexNormals(),ya.set(t,s)}return{geo:ya.get(t),kit:!!e}}function Ky(i,e,t,n,s){const a=new ne().crossVectors(t,n).normalize(),r=new ne().crossVectors(a,t).normalize(),o=new pn().setFromRotationMatrix(new we().makeBasis(t.clone().normalize(),r,a));return{module:i,P:e.clone(),q:o,s:new ne(...s)}}function Zs(i){return{...i,style:"hard"}}function oc(i){return i.lang?.major?.profile||"band"}function sn(i){if(i.ring){if(Math.abs((i.ring.a1-i.ring.a0+pe*4)%pe)>=2||i.ring.virtual)return i.ring;if(!i._attachRing){const l=i.ring,c=i.dominantAz!=null?i.dominantAz:(l.a0+l.a1)/2;i._attachRing={F:l.F,axis:l.axis,radius:l.radius||i.R*.95,a0:c-Math.PI*.85,a1:c+Math.PI*.85,y:l.y||null,closed:!1,virtual:!0,fromNarrow:!0}}return i._attachRing}const{R:e,G:t}=i,n=(i.axis||new ne(0,1,0)).clone().normalize(),s=new pn().setFromUnitVectors(new ne(0,1,0),n),a=new we().makeRotationFromQuaternion(s),r=i.dominantAz!=null?i.dominantAz:t.az0;return i.ring={F:a,axis:n,radius:e*.95,a0:r-Math.PI*.9,a1:r+Math.PI*.9,closed:!1,virtual:!0},i.ring}function lc(i,e,t,n,s,a,r=null){const o=Zs(i),l=Lh({F:e.F,radius:s,a0:t,a1:n,y:e.y||null,r:e.r||null});return ki(o,l,{profile:r||oc(i),modules:1,kit:null,segs:za(i,28,8),section:c=>a(c,l.theta(c))}).geos}function $s(i,e,t,n,s,a){const r=e.clone().normalize(),o=new ne().crossVectors(r,t).normalize();o.lengthSq()<1e-10&&o.copy(xi(r)),o.normalize();const l=new ne().crossVectors(o,r).normalize();let c=Math.max(1e-4,n),u=Math.max(1e-4,s),h=Math.max(1e-4,a);const d=Math.max(u,h);c<d*3&&(c=d*3),u=Math.min(u,c*.16),h=Math.min(h,c*.2);const f=new Xs(c,u,h);return f.applyMatrix4(new we().makeBasis(r,l,o).setPosition(i)),f}function Zy(i){const{R:e,rnd:t,G:n,T:s}=i;if(!i.ring){const g=tn(L(t,-.06,.06),L(t,0,pe)),x=xn(t,e*.03,[2,3]),m=Ht(t,.25),{geo:p,ring:_}=Dl(i,{F:g,radius:e*1.16,gap:L(t,.7,1.1),phase:n.az0,y:x,profile:Vs.oct,section:y=>{const M=wt(y,.14,.06)*m(y);return[s[2]*ce*M,s[2]*M]}});return i.ring=_,[p]}const a=i.ring,r=(a.a0+a.a1)/2+Math.PI/2,l=a.F.clone().setPosition(0,0,0).multiply(new we().makeRotationY(-r)).multiply(new we().makeRotationX((i.orbitTilt?L(t,...i.orbitTilt):L(t,.35,.65))*(t()<.5?1:-1))).multiply(new we().makeRotationY(r)),c=a.virtual?e/ce:a.radius/ce,u=xn(t,c*.04,[2,3]),h=Ht(t,.25),{geo:d,ring:f}=Dl(i,{F:l,radius:c,gap:L(t,.6,1),phase:a.a0+Math.PI,y:u,profile:Vs.oct,section:g=>{const x=wt(g,.14,.06)*h(g);return[s[2]*x,s[2]*x*1.2]}});return i.inner=f,[d]}function $y(i){const{G:e,T:t}=i,n=i.ring;if(!n||n.virtual||n.ecc)return[];const s=e.fold,a=s===5||s===6?2:3,r=zi(e,s,.5*(pe/s)),o=[];for(let l=0;l<s;l++){const c=r[l],u=r[(l+a)%s];if(!Mt(c,n)||!Mt(u,n))continue;const h=dt(n,c,n.radius*.97*(n.r?n.r(c):1)),d=dt(n,u,n.radius*.97*(n.r?n.r(u):1)),f=new ne().setFromMatrixPosition(n.F),g=h.clone().add(d).multiplyScalar(.5);o.push(Dr(h,d,t[3],{bow:f.sub(g).multiplyScalar(.28).addScaledVector(n.axis,h.distanceTo(d)*.06)}))}return o}function Jy(i){const{R:e,G:t,T:n}=i,s=i.ring;if(!s||s.virtual)return[];const a=i.inner,r=Math.min(t.fold,3),o=[],l=zi(t,Math.max(t.fold,5)).filter(c=>Mt(c,s,.22));for(let c=0;c<Math.min(r,l.length);c++){const u=l[Math.floor((c+.5)*l.length/r)%l.length],h=dt(s,u,s.radius*.98*(s.r?s.r(u):1)),d=a&&Mt(u,a,.1)?dt(a,Math.atan2(...(()=>{const x=h.clone().applyMatrix4(a.F.clone().invert());return[x.z,x.x]})()),a.radius):dt(s,u,e/(ce*ce)),f=h.distanceTo(d),g=new ne().crossVectors(s.axis,d.clone().sub(h)).normalize();o.push(Dr(h,d,n[3],{bow:s.axis.clone().multiplyScalar(f*.18).addScaledVector(g,f*(c%2?.22:-.22)),endScale:.6}))}return o}function Qy(i){const{rnd:e,G:t,T:n,perf:s}=i,a=i.ring;if(!a||a.virtual||a.ecc)return[];const r=i.ribCount||(e()<.5?2:3),o=[];let l=0;for(let c=0;c<12&&l<r;c++){const u=t.az0+Math.PI/2+c*Ph;if(!Mt(u,a,.25))continue;const h=l%2?-1:1,d=Math.PI*L(e,.42,.62),f=new ne(Math.cos(u),0,Math.sin(u)).transformDirection(a.F),g=a.axis.clone().multiplyScalar(h),x=dt(a,u).sub(f.clone().multiplyScalar(a.radius)),m=[];for(let _=0;_<=16;_++){const y=_/16*d;m.push(x.clone().addScaledVector(f,Math.cos(y)*a.radius*.985).addScaledVector(g,Math.sin(y)*a.radius*.985))}const p=new ne().crossVectors(f,g).normalize();o.push(...Nn(i,m,{modules:1,segs:s?12:22,up:()=>p,profile:"oct",section:_=>{const y=Xr(_,.1);return[n[2]*y,n[2]*ce*y]}})),l++}return o}function eS(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=i.ring;if(!r||r.virtual)return[];const o=i.armCount||1,l=r.radius*.93,c=e*.46,u=L(t,.9,1.3),h=Math.log(l/c)/(u*pe),d=i.wellArm?e*.38:0,f=[];for(let g=0;g<o;g++){const x=n.az0+Math.PI*.6+g*Math.PI,m=[];for(let p=0;p<=48;p++){const _=p/48*u*pe,y=l*Math.exp(-h*_),M=-d*Math.pow(1-(y-c)/(l-c),1.6);m.push(new ne(Math.cos(x+_)*y,M,Math.sin(x+_)*y).applyMatrix4(r.F))}f.push(...Nn(i,m,{modules:1,segs:a?28:52,up:()=>r.axis,profile:"oct",section:p=>{const _=Xr(p,.08)*Ct(p,.05,.4);return[s[3]*ce*_,s[2]*ce*_]}}))}return f}function tS(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i;if(!i.shell)return[];const r=i.shell.c.clone().negate().applyAxisAngle(xi(i.shell.c),L(t,.35,.6)).normalize(),o=i.shell.A/Math.sqrt(ce),l=L(t,0,pe),c=.08+.92/ce;return[[.08,c-.012],[c+.012,1]].flatMap(([u,h])=>Oi({R:e*.88,c:r,outline:d=>o*(1+.5*Math.cos(d-l)+.14*Math.cos(2*(d-l))+.025*Math.cos(n.fold*d)),s0:u,s1:h,lift:d=>.05*Math.sin(Math.PI*d),thick:d=>s[2]*ce*(.22+.78*Math.pow(Math.sin(Math.PI*d),.6)),segS:a?5:9,segP:a?18:32}))}function nS(i){const{R:e,rnd:t,G:n,T:s}=i,a=i.axis,r=new pn().setFromUnitVectors(new ne(0,1,0),a),o=new we().makeRotationFromQuaternion(r).multiply(new we().makeRotationX(L(t,.15,.3))),{geo:l,ring:c}=Dl(i,{F:o,radius:e*1.17,gap:L(t,1.1,1.7),phase:n.az0,profile:Vs.oct,section:u=>{const h=Ct(u,.1,.06);return[s[2]*h,s[2]*ce*h]}});return i.ring=c,[l]}function iS(i){const{rnd:e,G:t,T:n,perf:s}=i,a=sn(i);if(!a)return[];const r=Math.min(t.fold,4),o=[];let l=0;for(const c of zi(t,r,.12)){if(!Mt(c,a,.2))continue;const u=l++%2?-1:1,h=dt(a,c,a.radius*.98),d=new ne(Math.cos(c),0,Math.sin(c)).transformDirection(a.F),f=new ne().crossVectors(a.axis,d).normalize(),g=a.radius*L(e,.42,.7),x=.38+e()*.2,m=[];for(let p=0;p<=16;p++){const _=p/16,y=_<x?d.clone().multiplyScalar(-_*g*.55).addScaledVector(a.axis,_*g*.15*u):d.clone().multiplyScalar(-x*g*.55-(_-x)*g*.75).addScaledVector(a.axis,x*g*.15*u+(_-x)*g*.55*u).addScaledVector(f,(_-x)*g*.12*(l%2?1:-1));m.push(h.clone().add(y))}if(o.push(...Nn(i,m,{modules:2,segs:s?10:18,up:()=>f,profile:"oct",section:p=>{const _=Xr(p,.22)*wt(p,.08,.18);return[n[1]*.85*_,n[2]*ce*.7*_]}})),e()<.7){const p=new ne(-Math.sin(c),0,Math.cos(c)).transformDirection(a.F);o.push($s(h.clone().addScaledVector(d,-n[1]*.3),p,a.axis,a.radius*L(e,.08,.14),n[1]*1.1,n[0]*.55))}}return o}function sS(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=sn(i);if(!r)return[];const o=r.axis,{t1:l,t2:c}=jr(o),u=[],h=t()<.4?2:1,d=i.dominantAz!=null?i.dominantAz:n.az0+L(t,-.5,.5),f=i.story||null,g=f&&f.mass!=null&&f.mass>1.12;for(let x=0;x<h;x++){const m=d+(x===0?L(t,-.12,.12):Math.PI*L(t,.55,1.05)*(t()<.5?1:-1));if(!Mt(m,r,.12))continue;const p=new ne(Math.cos(m),0,Math.sin(m)).transformDirection(r.F),_=x===0,y=_?g?5:4:2+(t()<.35?1:0);for(let w=0;w<y;w++){const b=1/ce**(w*(_?.55:.75)),T=(w-(y-1)*.35)*L(t,.1,.32)*(w%2?1:-1.15)+L(t,-.1,.1),S=L(t,-.22,.28)+w*L(t,-.08,.1),v=o.clone().multiplyScalar(.08+S*.4).addScaledVector(l,Math.cos(m+T)).addScaledVector(c,Math.sin(m+T)).normalize(),R=L(t,.5,.82)*b*(_?1.15:.62),N=L(t,.85,1.7)*(_?1.1:.8)*(1.05-w*.06),I=(r.radius||e)*(.86+w*.035)*L(t,.9,1.08);u.push(...Oi({R:I,c:v,outline:U=>R*(.52+.48*Math.pow(Math.max(0,Math.cos(U)),.95+w*.1)),s0:.06+w*.025,s1:.88-w*.035,psi0:m+T-N*.5,psiSpan:N,lift:U=>(.025+.03*w)*Math.sin(Math.PI*U)-.02*w*U,thick:U=>s[Math.min(w,2)]*(.6+.75*Math.sin(Math.PI*U))*(_?1.2:.9)*(1.1-w*.1),segS:a?4:7,segP:a?10:16}))}if(!_)continue;const M=dt(r,m,r.radius*.99),E=new ne(-Math.sin(m),0,Math.cos(m)).transformDirection(r.F);if(u.push($s(M.clone().addScaledVector(p,s[0]*.4).addScaledVector(o,L(t,-.5,.5)*s[0]),E,o,r.radius*L(t,.18,.34),s[0]*L(t,1.35,2),s[1]*L(t,1.05,1.55))),t()<.55){const w=M.clone().addScaledVector(p,-r.radius*L(t,.28,.5)).addScaledVector(o,r.radius*L(t,.22,.45)*(t()<.5?1:-1));u.push(Dr(M.clone().addScaledVector(p,s[1]*.25),w,s[2]*1.2,{bow:E.clone().multiplyScalar(s[2]*L(t,.5,1.2)),endScale:.26}))}}return u}function aS(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=i.dominantAz!=null?i.dominantAz:t.az0,r=1+(e()<.4?1:0),o=[],l=Ht(e,.22);for(let c=0;c<r;c++){const u=a+(c?Math.PI*L(e,.6,1)*(e()<.5?1:-1):L(e,-.2,.2));if(!Mt(u,s,.2))continue;const h=L(e,.55,1)*(c?.75:1.15),d=u-h/2,f=u+h/2,{geo:g}=Dl(i,{F:s.F,radius:s.radius*L(e,1.03,1.12),gap:pe-(f-d),phase:d-(pe-(f-d))/2,y:s.y||null,profile:Vs.oct,section:x=>{const m=wt(x,.18,.08)*l(x)*(c?.85:1.2);return[n[1]*1.25*m,n[0]*.75*m]}});o.push(g)}return o}function rS(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=i.ring;if(!r&&!i.shell)return[];const o=i.axis||r?.axis||new ne(0,1,0),l=i.dominantAz!=null?i.dominantAz:n.az0,c=2+(t()<.45?1:0),u=[],{t1:h,t2:d}=jr(o);for(let f=0;f<c;f++){const g=l+(f-(c-1)*.35)*L(t,.45,.85)+L(t,-.12,.12),x=o.clone().multiplyScalar(.12+(f?.06:0)).addScaledVector(h,Math.cos(g)).addScaledVector(d,Math.sin(g)).normalize(),m=L(t,.55,.85)*(f===0?1.2:.78);u.push(...Oi({R:(r?r.radius:e)*(.9+f*.03),c:x,outline:p=>m*(.58+.42*Math.pow(Math.max(0,Math.cos(p)),1.05+f*.1)),s0:.08,s1:.92,psi0:g-L(t,.55,.85),psiSpan:L(t,1,1.45),lift:p=>.04*Math.sin(Math.PI*p),thick:p=>s[Math.min(f,2)]*(.55+.75*Math.sin(Math.PI*p))*(f===0?1.25:.9),segS:a?4:7,segP:a?8:14})),f===0&&t()<.7&&u.push(...Oi({R:(r?r.radius:e)*.72,c:x,outline:p=>m*.7*(.5+.5*Math.pow(Math.max(0,Math.cos(p+.25)),1.15)),s0:.12,s1:.8,psi0:g-.45,psiSpan:.95,lift:p=>.02*Math.sin(Math.PI*p)-.015*p,thick:p=>s[2]*ce*(.45+.65*Math.sin(Math.PI*p)),segS:a?4:6,segP:a?6:12}))}return u}function oS(i){const{rnd:e,G:t,T:n,perf:s}=i,a=sn(i);if(!a)return[];const r=i.dominantAz!=null?i.dominantAz:t.az0+L(e,-.5,.5),o=e()<.45?1:2,l=[];for(let c=0;c<o;c++){const u=L(e,.55,1.05),h=r+(c?Math.PI*L(e,.55,.95)*(e()<.5?1:-1):L(e,-.15,.15)),d=h-u/2,f=h+u/2;if(!Mt(d,a,.08)||!Mt(f,a,.08))continue;const g=dt(a,d,a.radius*.96),x=dt(a,f,a.radius*.96),m=g.clone().add(x).multiplyScalar(.5).normalize(),p=a.axis.clone().multiplyScalar(g.distanceTo(x)*L(e,.22,.42)*(c?.75:1.15)),_=[];for(let M=0;M<=14;M++){const E=M/14;_.push(g.clone().lerp(x,E).addScaledVector(p,Math.sin(Math.PI*E)).addScaledVector(m,g.distanceTo(x)*.08*Math.sin(Math.PI*E)))}const y=new ne().crossVectors(x.clone().sub(g),a.axis).normalize();l.push(...Nn(i,_,{modules:1,segs:s?10:20,up:()=>y,profile:"oct",section:M=>{const E=wt(M,.16,.12)*(c?.85:1.15);return[n[1]*1.1*E,n[0]*ce*.9*E]}}))}return l}function lS(i){const{rnd:e,G:t,T:n,perf:s}=i,a=sn(i);if(!a)return[];const r=t.az0+Math.PI*.7;if(!Mt(r,a,.3))return[];const o=dt(a,r,a.radius*.97),l=new ne(Math.cos(r),0,Math.sin(r)).transformDirection(a.F),c=new ne().crossVectors(a.axis,l).normalize(),u=a.radius*L(e,.5,.7),h=[];for(const d of[-1,1]){const f=[];for(let g=0;g<=20;g++){const x=g/20,m=x*Math.PI*2;f.push(o.clone().addScaledVector(l,-x*u*.7).addScaledVector(a.axis,Math.sin(m)*u*.12*d).addScaledVector(c,Math.cos(m)*u*.12*d))}h.push(...Nn(i,f,{modules:1,segs:s?12:22,up:()=>a.axis,profile:"oct",section:g=>{const x=wt(g,.15,.1)*Xr(g,.15);return[n[3]*x,n[3]*ce*x]}}))}return h}function cS(i){const{rnd:e,G:t,T:n,perf:s}=i,a=sn(i);if(!a)return[];const r=i.dominantAz!=null?i.dominantAz:t.az0,o=[],l=3+(e()<.5?1:0)+(e()<.3?1:0),c=L(e,1.4,2.2);for(let h=0;h<l;h++){const d=(h+.5)/l,f=r-c/2+d*c+L(e,-.08,.08)+h*.17%.12;if(!Mt(f,a,.12))continue;const g=(h%2?-1:1)*(e()<.7?1:-1),x=Math.PI*L(e,.35,.55)*(h===Math.floor(l/2)?1.2:.85),m=new ne(Math.cos(f),0,Math.sin(f)).transformDirection(a.F),p=a.axis.clone().multiplyScalar(g),_=dt(a,f).sub(m.clone().multiplyScalar(a.radius*.02)),y=[];for(let w=0;w<=14;w++){const b=w/14*x;y.push(_.clone().addScaledVector(m,Math.cos(b)*a.radius*.99).addScaledVector(p,Math.sin(b)*a.radius*.99))}const M=new ne().crossVectors(m,p).normalize(),E=h===Math.floor(l/2)?1.35:L(e,.7,1.05);o.push(...Nn(i,y,{modules:1,segs:s?10:18,up:()=>M,profile:"oct",section:w=>{const b=Xr(w,.12)*E;return[n[2]*1.15*b,n[1]*.85*b]}}))}const u=4+(e()<.5?2:0);for(let h=0;h<u;h++){const d=(h+L(e,.1,.9))/u,f=r-c*.45+d*c*.9+L(e,-.1,.1);if(!Mt(f,a,.1))continue;const g=dt(a,f,a.radius*L(e,1,1.06)),x=new ne(Math.cos(f),0,Math.sin(f)).transformDirection(a.F),m=new ne(-Math.sin(f),0,Math.cos(f)).transformDirection(a.F),p=1/ce**(h%3),_=L(e,-.35,.35),y=m.clone().applyAxisAngle(x,_),M=a.axis.clone().applyAxisAngle(x,L(e,-.2,.2));o.push($s(g.clone().addScaledVector(x,n[1]*L(e,.3,1)*p).addScaledVector(a.axis,L(e,-.7,.9)*n[0]),y,M,a.radius*L(e,.11,.22)*p*(h===0?1.55:1.15),n[0]*L(e,.85,1.45)*p,n[1]*L(e,.7,1.25)*p))}return o}function uS(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=i.dominantAz!=null?i.dominantAz:t.az0,r=4+(e()<.45?1:0),o=L(e,1.2,2),l=[];let c=a-o/2;for(let u=0;u<r;u++){const h=o/r*L(e,.7,1.35),d=c,f=c+h;if(c=f+L(e,.02,.08),!Mt((d+f)/2,s,.1))continue;const g=u%2?1:-1,x=s.radius*(1.02+g*L(e,.01,.035));l.push(...lc(i,s,d,f,x,m=>{const p=wt(m,.2,.12),_=1+.4*Math.abs(2*m-1);return[n[2]*ce*.9*p*_,n[1]*.75*p]},"oct"))}return l}function hS(i){const{rnd:e,G:t,T:n,perf:s}=i,a=sn(i);if(!a)return[];const r=i.dominantAz!=null?i.dominantAz:t.az0,o=2+(e()<.4?1:0)+(e()<.25?1:0),l=[];for(let c=0;c<o;c++){const u=L(e,.8,1.6),h=r+L(e,-.7,.7)+c*.35,d=a.radius*L(e,.92,1.08),f=a.radius*L(e,.75,.95),g=[],x=2+(e()<.5?1:0);for(let m=0;m<=16;m++){const p=m/16,_=h+(p-.5)*u,y=Math.floor(p*x)/x,M=d+(f-d)*y+(f-d)*.15*Math.sin(Math.PI*(p*x%1));a.axis.clone().multiplyScalar(L(e,-.08,.08)*a.radius*Math.sin(Math.PI*p));const E=Math.sin(c*2.7+m*.9)*n[2]*.8;g.push(dt(a,_,M).addScaledVector(a.axis,E))}l.push(...Nn(i,g,{modules:1,segs:s?10:18,up:()=>a.axis,profile:"oct",section:m=>{const p=wt(m,.14,.15)*(c===0?1.2:.85);return[n[3]*1.1*p,n[3]*ce*p]}}))}return l}function dS(i){const{R:e,rnd:t,G:n,T:s}=i,a=Zs(i),r=oc(i);if(!i.ring){const g=tn(L(t,-.05,.05),L(t,0,pe)),{geos:x,ring:m}=Jt(a,{F:g,radius:e*1.14,gap:L(t,.55,.9),phase:n.az0,profile:r,kit:null,modules:8,joint:.018,section:(p,_,y)=>{const M=Ct(p,.08,.2);return Lt(y,s[2]*ce*M,s[1]*.85*M)}});return i.ring=m,x}const o=i.ring,l=(o.a0+o.a1)/2+Math.PI/2,u=o.F.clone().setPosition(0,0,0).multiply(new we().makeRotationY(-l)).multiply(new we().makeRotationX((i.orbitTilt?L(t,...i.orbitTilt):L(t,.4,.7))*(t()<.5?1:-1))).multiply(new we().makeRotationY(l)),h=o.virtual?e/ce:o.radius/ce,{geos:d,ring:f}=Jt(a,{F:u,radius:h,gap:L(t,.5,.85),phase:o.a0+Math.PI,profile:r,kit:null,modules:6,joint:.02,section:(g,x,m)=>{const p=Ct(g,.08,.18);return Lt(m,s[2]*p,s[2]*ce*.7*p)}});return i.inner=f,d}function fS(i){const{R:e,rnd:t,G:n,T:s}=i,a=Zs(i),r=i.axis,o=new pn().setFromUnitVectors(new ne(0,1,0),r),l=new we().makeRotationFromQuaternion(o).multiply(new we().makeRotationX(L(t,.12,.28))),{geos:c,ring:u}=Jt(a,{F:l,radius:e*1.15,gap:L(t,1,1.6),phase:n.az0,profile:oc(i),kit:null,modules:8,joint:.016,section:(h,d,f)=>{const g=Ct(h,.07,.15);return Lt(f,s[2]*g,s[1]*.7*g)}});return i.ring=u,c}function pS(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=Math.max(6,Math.min(t.fold*2,10)),r=pe/a*L(e,.55,.85),o=[],l=[1.04,1.04/ce,1.04/(ce*ce)];return zi(t,a).forEach((c,u)=>{if(!Mt(c,s,.1))return;const h=c-r/2,d=c+r/2,f=u%l.length,g=s.radius*l[f],x=n[1]*(f===0?1.35:1/Math.sqrt(ce));if(o.push(...lc(i,s,h,d,g,m=>{const p=Ct(m,.1,.12);return[x*.85*p,n[0]*(.85+.25*(1-f/l.length))*p]})),f===0&&u%2===0){const m=dt(s,c,g*1.02),p=new ne(-Math.sin(c),0,Math.cos(c)).transformDirection(s.F),_=new ne(Math.cos(c),0,Math.sin(c)).transformDirection(s.F);o.push($s(m.clone().addScaledVector(_,n[1]*.35),p,s.axis,s.radius*r*L(e,.28,.42),n[0]*L(e,.9,1.4),n[1]*L(e,.7,1.1)))}}),o}function mS(i){const{R:e,rnd:t,G:n,T:s,perf:a}=i,r=sn(i);if(!r)return[];const o=Zs(i),l=i.inner?i.inner.radius:e/(ce*ce),c=Math.min(n.fold,4),u=[];for(const h of zi(n,c)){if(!Mt(h,r,.15))continue;const d=dt(r,h,r.radius*.99),f=dt(r,h,l),g=[d,d.clone().lerp(f,.5).addScaledVector(r.axis,(t()<.5?1:-1)*s[1]*.3),f],x=new ne().crossVectors(r.axis,f.clone().sub(d)).normalize();u.push(...Nn(o,g,{modules:2,kit:null,joint:.02,segs:a?6:12,up:()=>x,profile:oc(i),section:(m,p)=>{const _=Ct(m,.1,.25);return Lt(p,s[2]*_,s[2]*ce*.6*_)}}))}return u}function gS(i){const{G:e,T:t,perf:n}=i,s=sn(i);if(!s||s.ecc)return[];const a=Zs(i),r=e.fold,o=2,l=[],c=zi(e,r);for(let u=0;u<r;u++){const h=c[u],d=c[(u+o)%r];if(!Mt(h,s,.1)||!Mt(d,s,.1))continue;const f=dt(s,h,s.radius*.96),g=dt(s,d,s.radius*.96),x=f.clone().add(g).multiplyScalar(.5).addScaledVector(s.axis,f.distanceTo(g)*.04);for(const[m,p]of[[f,x],[x,g]]){const _=[m,m.clone().lerp(p,.5),p],y=new ne().crossVectors(p.clone().sub(m),s.axis).normalize();l.push(...Nn(a,_,{modules:1,kit:null,segs:n?5:8,up:()=>y,profile:"oct",section:M=>{const E=Ct(M,.15,.35);return[t[3]*ce*E,t[3]*E]}}))}}return l}function vS(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=t.fold*3,r=pe/a*.55,o=[];return L(e,.02,.04)*s.radius,zi(t,a).forEach((l,c)=>{if(!Mt(l,s,.08))return;const u=l-r/2,h=l+r/2,d=s.radius*(1.02+c%3*.008);o.push(...lc(i,s,u,h,d,f=>{const g=Ct(f,.2,.1),x=1+.35*Math.abs(2*f-1);return[n[3]*ce*g*x,n[2]*.9*g]}))}),o}function _S(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=[],r=Math.min(t.fold,7);for(const o of zi(t,r)){if(!Mt(o,s,.2))continue;const l=dt(s,o,s.radius*1.02),c=new ne(Math.cos(o),0,Math.sin(o)).transformDirection(s.F),u=new ne(-Math.sin(o),0,Math.cos(o)).transformDirection(s.F);a.push($s(l.clone().addScaledVector(c,n[1]*.15),u,s.axis,s.radius*L(e,.14,.22),n[2]*.45,n[1]*.55)),a.push(...lc(i,s,o-.22/2,o+.22/2,s.radius*1.035,d=>{const f=Ct(d,.25,.2);return[n[3]*f,n[2]*ce*f]},"oct"))}return a}function xS(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=[],r=Math.min(t.fold*2,10);for(let o=0;o<r;o++){const l=t.az0+o*Ph;if(!Mt(l,s,.1))continue;const c=dt(s,l,s.radius*L(e,.98,1.04)),u=new ne(Math.cos(l),0,Math.sin(l)).transformDirection(s.F),h=new ne(-Math.sin(l),0,Math.cos(l)).transformDirection(s.F);a.push($s(c.clone().addScaledVector(u,n[3]*.35),h,s.axis,s.radius*L(e,.12,.22),n[3]*L(e,.35,.55),n[2]*L(e,.28,.45)))}return a}function MS(i){const{rnd:e,G:t,T:n}=i,s=sn(i);if(!s)return[];const a=Zs(i),r=L(e,.9,1.4),{geos:o}=Jt(a,{F:s.F,radius:s.radius*L(e,1.06,1.12),gap:r,phase:t.az0+.4,y:s.y||null,profile:"blade",kit:null,modules:10,joint:.012,section:(l,c,u)=>{const h=Ct(l,.05,.3);return Lt(u,n[1]*1.1*h,n[3]*ce*h)}});return o}function yS(i){const{R:e,G:t,T:n,perf:s}=i,a=sn(i);if(!a)return[];const r=Zs(i),o=i.inner?i.inner.radius:e/(ce*Math.sqrt(ce)),l=Math.min(t.fold,5),c=[],u=zi(t,Math.max(l*2,t.fold));for(let h=0;h<l;h++){const d=u[Math.floor((h+.5)*u.length/l)%u.length];if(!Mt(d,a,.08))continue;const f=dt(a,d,a.radius*.985),g=dt(a,d,o),x=new ne(-Math.sin(d),0,Math.cos(d)).transformDirection(a.F),m=f.clone().lerp(g,.5).addScaledVector(x,(h%2?1:-1)*(a.radius-o)*.18);for(const[p,_]of[[f,m],[m,g]]){const y=[p,p.clone().lerp(_,.5),_],M=new ne().crossVectors(_.clone().sub(p),a.axis).normalize();c.push(...Nn(r,y,{modules:1,kit:null,segs:s?4:7,up:()=>M,profile:"oct",section:E=>{const w=Ct(E,.2,.4);return[n[3]*w,n[3]*1.1*w]}}))}}return c}const kt={orbitalRing:{id:"orbitalRing",label:"轨道环",set:"soft",density:"line",build:Zy},equatorRing:{id:"equatorRing",label:"赤道环",set:"soft",density:"line",build:nS},starChords:{id:"starChords",label:"星形弦索",set:"soft",density:"line",build:$y},pylons:{id:"pylons",label:"拱形塔柱",set:"soft",density:"line",build:Jy},meridianRibs:{id:"meridianRibs",label:"悬挑经肋",set:"soft",density:"line",build:Qy},spiralArm:{id:"spiralArm",label:"对数螺旋臂",set:"soft",density:"line",build:eS},counterShell:{id:"counterShell",label:"副壳叶",set:"soft",density:"surface",build:tS},softFilament:{id:"softFilament",label:"天线桁架",set:"soft",density:"line",build:iS},hullStack:{id:"hullStack",label:"叠层船体",set:"soft",density:"surface",build:sS},cuspBand:{id:"cuspBand",label:"软角装甲带",set:"soft",density:"surface",build:aS},petalFan:{id:"petalFan",label:"船体瓣块",set:"soft",density:"surface",build:rS},drapeArc:{id:"drapeArc",label:"峡谷拱肋",set:"soft",density:"surface",build:oS},braidTendril:{id:"braidTendril",label:"编织卷须",set:"soft",density:"line",build:lS},ribPanels:{id:"ribPanels",label:"脊肋镶板",set:"soft",density:"surface",build:cS},creaseBand:{id:"creaseBand",label:"折纸棱带",set:"soft",density:"surface",build:uS},traceWeb:{id:"traceWeb",label:"迹线网",set:"soft",density:"line",build:hS},hardOrbital:{id:"hardOrbital",label:"硬轨环",set:"hard",density:"line",build:dS},hardEquator:{id:"hardEquator",label:"硬赤道环",set:"hard",density:"line",build:fS},armorPlates:{id:"armorPlates",label:"层叠装甲板",set:"hard",density:"surface",build:pS},stationRibs:{id:"stationRibs",label:"环站肋",set:"hard",density:"line",build:mS},trussWeb:{id:"trussWeb",label:"桁架网",set:"hard",density:"line",build:gS},chevronBand:{id:"chevronBand",label:"人字舷带",set:"hard",density:"surface",build:vS},bevelPanels:{id:"bevelPanels",label:"斜切面板",set:"hard",density:"surface",build:_S},destroyerPlates:{id:"destroyerPlates",label:"舰体装甲片",set:"hard",density:"surface",build:xS},cycleRail:{id:"cycleRail",label:"光轮导轨",set:"hard",density:"line",build:MS},hexLattice:{id:"hexLattice",label:"六角格架",set:"hard",density:"line",build:yS}},Sm=Object.keys(kt);Sm.filter(i=>kt[i].set==="soft");Sm.filter(i=>kt[i].set==="hard");const Ir={ribbon:{id:"ribbon",label:"带式",family:"ribbon",major:{kit:"band",profile:"band"},T0:.22,joint:.85,bridges:["arch","twist","skin"],clamp:"band_B",pod:"pod_ribbon"},deck:{id:"deck",label:"甲板式",family:"deck",major:{kit:"deck",profile:"deck"},T0:.23,joint:.65,bridges:["arch","catenary","skin","truss"],clamp:"deck_B",pod:"pod_deck"},blade:{id:"blade",label:"刃式",family:"blade",major:{kit:"blade",profile:"blade"},T0:.2,joint:1.1,bridges:["twin","arch","truss","twist"],clamp:"blade_A",pod:"pod_blade"}},SS=Object.keys(Ir);function Fo(i,e,{modules:t=4}={}){const n=e.pts;if(!n||n.length<2)return[];const s=e.weight||(e.maj?"maj":"min"),a=!!(i.gesture&&String(i.gesture).startsWith("glyph")),r=a?s==="maj"?1.48:s==="sec"?1.18:.98:1,o=(s==="maj"?1:s==="sec"?1/ce:1/(ce*ce))*r,l=i.T[0]*o,c=i.T[Math.min(2,i.T.length-1)]*o,u=i.axis?i.axis.clone():new ne(0,1,0),h=!!(e.closed||e.radius!=null||n.length>=12),d=n.length<=3?1:s==="maj"?h?t+2:t+1:Math.max(2,t),f=i.perf||i.multi?n.length<=3?8:36:n.length<=3?12:h?88:64,g=Va(n,()=>u);i.style;const x=h?"deck":"band",m=(y,M)=>(E,w)=>{const b=wt(E,.08,.04),T=a&&s==="maj"?1.35*y:a&&s==="sec"?1.15*y:y,S=a?h?1.32*M:1.1*M:M,[v,R]=Lt(w,l*1.35*b*T,c*2.1*b*T*S);return[v,R]},p={profile:x,kit:null,modules:d,joint:.004,segs:f,section:m(1,1)},{geos:_}=ki(i,g,p);if(a&&h&&s==="maj"&&n.length>=8){const y=u.clone().normalize().multiplyScalar(l*1.55),M=n.map(b=>b.clone().add(y)),E=Va(M,()=>u),w=ki(i,E,{profile:x,kit:null,modules:Math.max(2,d-1),joint:.004,segs:Math.max(24,Math.floor(f*.75)),section:m(.78,.92)});_.push(...w.geos)}return _}function Ya(i,e){const t=dy(e,i.R,{az0:i.G?.az0??0,perf:!!i.perf});i.axis=t.axis;const n=[],s=t.paths.filter(g=>g.weight==="maj"||g.maj),a=t.paths.filter(g=>g.weight==="sec"),r=t.paths.filter(g=>g.weight==="min"||!g.maj&&g.weight!=="sec"&&g.weight!=="maj"),o=s.length?s:a.slice(0,Math.ceil(a.length*.55)),l=s.length?a:a.slice(o.length),c=Math.min(t.rings.length,i.multi||i.perf?4:6);for(let g=0;g<c;g++){const x=t.rings[g];n.push(...Fo(i,x,{modules:x.weight==="maj"?8:6}))}const u=i.multi||i.perf?Math.min(o.length,12):Math.min(o.length,18);for(let g=0;g<u;g++)n.push(...Fo(i,o[g],{modules:i.perf?3:6}));const h=i.multi||i.perf?Math.min(l.length,6):Math.min(l.length,10);for(let g=0;g<h;g++)n.push(...Fo(i,l[g],{modules:3}));const d=i.multi||i.perf?Math.min(r.length,2):Math.min(r.length,4);for(let g=0;g<d;g++)n.push(...Fo(i,r[g],{modules:1}));const f=[];return{geos:n,ring:t.ring,axis:t.axis,label:"glyph"+e[0].toUpperCase()+e.slice(1),glyph:e,sockets:t.sockets,instances:f}}function bS(i){return Ya(i,"orrery")}function TS(i){return Ya(i,"radiate")}function wS(i){return Ya(i,"geodesic")}function ES(i){return Ya(i,"soccer")}function AS(i){return Ya(i,"latlong")}function RS(i){return Ya(i,"cloud")}const ai={glyphOrrery:{id:"glyphOrrery",label:"glyphOrrery",build:bS,native:"ribbon",tStep:.75,w:2.4,tags:["disc","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"orrery"},glyphRadiate:{id:"glyphRadiate",label:"glyphRadiate",build:TS,native:"blade",tStep:.75,w:2.2,tags:["shell","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"radiate"},glyphGeodesic:{id:"glyphGeodesic",label:"glyphGeodesic",build:wS,native:"ribbon",tStep:.75,w:2.3,tags:["shell","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"geodesic"},glyphSoccer:{id:"glyphSoccer",label:"glyphSoccer",build:ES,native:"deck",tStep:.75,w:2.1,tags:["shell","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"soccer"},glyphLatlong:{id:"glyphLatlong",label:"glyphLatlong",build:AS,native:"ribbon",tStep:.75,w:2.2,tags:["shell","disc"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"latlong"},glyphCloud:{id:"glyphCloud",label:"glyphCloud",build:RS,native:"blade",tStep:.75,w:2,tags:["shell","disc"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"cloud"},lotusShell:{id:"lotusShell",label:"层叠壳",build:By,native:"blade",tStep:0,w:.52,tags:["shell"],core:["ribPanels"],extra:["hullStack","creaseBand","petalFan"],hardCore:["armorPlates"],hardExtra:["bevelPanels","chevronBand","destroyerPlates"]},coralDelta:{id:"coralDelta",label:"分叉盘",build:zy,native:"deck",tStep:0,w:.48,tags:["disc"],core:[],extra:["hullStack","traceWeb","drapeArc","softFilament"],hardCore:[],hardExtra:["destroyerPlates","trussWeb","armorPlates"]},dropletVeil:{id:"dropletVeil",label:"变径壳带",build:Hy,native:"ribbon",tStep:-.5,w:.46,tags:["shell"],core:[],extra:["hullStack","ribPanels","creaseBand","cuspBand"],hardCore:["bevelPanels"],hardExtra:["armorPlates","destroyerPlates"]},nautilusShell:{id:"nautilusShell",label:"对数螺壳",build:Vy,native:"ribbon",tStep:0,w:.5,tags:["shell","disc"],core:[],extra:["ribPanels","hullStack","traceWeb","spiralArm"],hardCore:["armorPlates"],hardExtra:["bevelPanels","chevronBand"]},drapeWaterfall:{id:"drapeWaterfall",label:"脊谷壳",build:Gy,native:"blade",tStep:0,w:.5,tags:["disc","shell"],core:[],extra:["ribPanels","hullStack","creaseBand","traceWeb"],hardCore:["armorPlates"],hardExtra:["bevelPanels","destroyerPlates"]},nestedShells:{id:"nestedShells",label:"嵌套壳",build:Wy,native:"ribbon",tStep:0,w:.48,tags:["shell"],core:[],extra:["hullStack","ribPanels","creaseBand","counterShell"],hardCore:["armorPlates"],hardExtra:["bevelPanels","destroyerPlates"]},saddleBand:{id:"saddleBand",label:"鞍形带",build:Py,native:"ribbon",tStep:0,w:.4,tags:["disc","cage"],core:[],extra:["hullStack","creaseBand","ribPanels","cuspBand"],hardCore:[],hardExtra:["armorPlates","chevronBand","bevelPanels"]},mountainShell:{id:"mountainShell",label:"尖脊壳",build:Dy,native:"ribbon",tStep:.5,w:.46,tags:["shell"],core:["counterShell"],extra:["hullStack","ribPanels","creaseBand"],hardCore:["armorPlates"],hardExtra:["bevelPanels","destroyerPlates"]},accretionRibbon:{id:"accretionRibbon",label:"环盘带",build:Iy,native:"deck",tStep:0,w:.38,tags:["disc"],core:[],extra:["hullStack","ribPanels","traceWeb","creaseBand"],hardCore:[],hardExtra:["destroyerPlates","chevronBand","armorPlates"]},brokenRibbon:{id:"brokenRibbon",label:"断口环带",build:Ny,native:"blade",tStep:-.5,w:.36,tags:["disc"],core:[],extra:["hullStack","creaseBand","drapeArc"],hardCore:[],hardExtra:["armorPlates","bevelPanels","destroyerPlates"],orbitTilt:[1.05,1.35],ribCount:1},crossedBands:{id:"crossedBands",label:"交叉环带",build:Ly,native:"ribbon",tStep:0,w:.36,tags:["disc","cage"],core:[],extra:["hullStack","ribPanels","creaseBand"],hardCore:[],hardExtra:["armorPlates","chevronBand","bevelPanels"]},spiralWellArm:{id:"spiralWellArm",label:"螺旋臂",build:Fy,native:"deck",tStep:0,w:.42,tags:["disc"],core:[],extra:["hullStack","traceWeb","ribPanels"],hardCore:[],hardExtra:["destroyerPlates","armorPlates","chevronBand"]},hyperboloidLantern:{id:"hyperboloidLantern",label:"双曲面壳",build:Uy,native:"ribbon",tStep:-.5,w:.44,tags:["shell","disc"],core:[],extra:["hullStack","creaseBand","ribPanels","drapeArc"],hardCore:["bevelPanels"],hardExtra:["armorPlates","destroyerPlates"]},mobiusBand:{id:"mobiusBand",label:"扭转闭环",build:Oy,native:"ribbon",tStep:0,w:.42,tags:["shell","disc"],core:[],extra:["hullStack","creaseBand","ribPanels"],hardCore:[],hardExtra:["armorPlates","chevronBand","bevelPanels"]},eccentricOrbit:{id:"eccentricOrbit",label:"偏心环",build:ky,native:"ribbon",tStep:0,w:.36,tags:["disc"],core:[],extra:["hullStack","traceWeb","creaseBand"],hardCore:[],hardExtra:["destroyerPlates","armorPlates","chevronBand"]}},Ef=Object.keys(ai),Il={free:{id:"free",label:"自由",tag:null},disc:{id:"disc",label:"盘/带",tag:"disc"},cage:{id:"cage",label:"笼/环",tag:"cage"},shell:{id:"shell",label:"壳/叶",tag:"shell"}},Mi={ruin:{id:"ruin",label:"",gestureBias:{brokenRibbon:1.35,hyperboloidLantern:1.25,eccentricOrbit:1.25,nestedShells:1.1,drapeWaterfall:1.1},preferSoft:["hullStack","creaseBand","drapeArc"],preferHard:["destroyerPlates","bevelPanels"],maxExtra:1,asym:1.35,mass:.85,open:1.3},ascending:{id:"ascending",label:"",gestureBias:{spiralWellArm:1.3,lotusShell:1.25,nautilusShell:1.2,mountainShell:1.15,accretionRibbon:1.1},preferSoft:["hullStack","ribPanels","spiralArm"],preferHard:["cycleRail","chevronBand"],maxExtra:2,asym:1.15,mass:1.15,open:.95},siege:{id:"siege",label:"",gestureBias:{crossedBands:1.3,saddleBand:1.15,mountainShell:1.2,nestedShells:1.15,mobiusBand:1.1},preferSoft:["hullStack","creaseBand","ribPanels"],preferHard:["armorPlates","trussWeb","bevelPanels"],maxExtra:2,asym:1.08,mass:1.25,open:.85},garden:{id:"garden",label:"",gestureBias:{coralDelta:1.35,lotusShell:1.25,dropletVeil:1.2,nestedShells:1.15,nautilusShell:1.1},preferSoft:["hullStack","petalFan","traceWeb","counterShell"],preferHard:["bevelPanels"],maxExtra:2,asym:1.25,mass:1,open:1.15},scar:{id:"scar",label:"",gestureBias:{brokenRibbon:1.3,drapeWaterfall:1.25,hyperboloidLantern:1.2,eccentricOrbit:1.15,accretionRibbon:1.1},preferSoft:["creaseBand","drapeArc","ribPanels"],preferHard:["destroyerPlates","trussWeb"],maxExtra:1,asym:1.42,mass:.9,open:1.35},beacon:{id:"beacon",label:"",gestureBias:{mountainShell:1.3,nautilusShell:1.2,lotusShell:1.15,hyperboloidLantern:1.15,saddleBand:1.1},preferSoft:["hullStack","ribPanels","creaseBand"],preferHard:["armorPlates","chevronBand"],maxExtra:2,asym:1.2,mass:1.2,open:.9}},CS=Object.keys(Mi);function bm(i){const e=yi((i^si("story:role")^790346972)>>>0),t=CS,n=t.map(()=>1);let s=e()*n.reduce((a,r)=>a+r,0);for(let a=0;a<t.length;a++)if(s-=n[a],s<=0)return t[a];return t[0]}const PS=[["drapeArc","braidTendril","softFilament","traceWeb"],["cuspBand","petalFan","creaseBand"],["orbitalRing","equatorRing","hardOrbital","hardEquator"],["armorPlates","destroyerPlates","bevelPanels"],["ribPanels","meridianRibs","stationRibs"]];function Tm(i){const e=[],t=new Set;for(const n of i){const s=PS.findIndex(a=>a.includes(n));s>=0&&t.has(s)||(s>=0&&t.add(s),e.push(n))}return e}function Af(i,{genre:e="free",exclude:t=[],story:n=null}={}){const s=yi((i^si("gesture:pool")^1374496523)>>>0),a=Il[e]?.tag||null,r=n&&Mi[n]?Mi[n]:null;let o=Ef.filter(h=>!t.includes(h));o.length||(o=Ef);const l=o.filter(h=>Ra(h));l.length&&s()<.88&&(o=l);const c=o.map(h=>{let d=ai[h].w*(a&&ai[h].tags.includes(a)?4:1);return r?.gestureBias?.[h]&&(d*=r.gestureBias[h]),Ra(h)&&(d*=1.35),d});let u=s()*c.reduce((h,d)=>h+d,0);for(let h=0;h<o.length;h++)if(u-=c[h],u<=0)return o[h];return o[o.length-1]}function LS(i,e){const t=yi((i^si("lang:civ")^2135587861)>>>0),n=ai[e]?.native||"ribbon";return t()<.65?n:Ba(SS,t)}const Rf=(i,e=8)=>Math.max(0,Math.round(Math.log(e/i)/Math.log(ce)));function DS(i){const e=i.attributes.normal?.array,t=i.attributes.position.array;if(!e)return!1;const n=i.index?i.index.array:null,s=n?n.length:t.length/3;if(!s)return!0;for(let a=0;a<s;a++){const r=(n?n[a]:a)*3;if(!(e[r]*e[r]+e[r+1]*e[r+1]+e[r+2]*e[r+2]>1e-8)||!Number.isFinite(t[r]+t[r+1]+t[r+2]))return!0}return!1}const bu=i=>i.filter(e=>DS(e)?(e.dispose(),!1):!0),mi={softBodyHardArmor:{id:"softBodyHardArmor",label:"软体硬甲",primaryStyle:"organic",softBias:.35,hardBias:1},hardFrameSoftSkin:{id:"hardFrameSoftSkin",label:"硬骨软肤",primaryStyle:"organic",softBias:.85,hardBias:.95,preferHardFrame:!0},softGestureHardAccent:{id:"softGestureHardAccent",label:"软势硬缀",primaryStyle:"organic",softBias:.9,hardBias:.7},hardGestureSoftAccent:{id:"hardGestureSoftAccent",label:"硬势软缀",primaryStyle:"hard",softBias:.7,hardBias:.85}},Uo=Object.keys(mi);function wm(i,e){const t=yi((i^si("mix:civ:"+(e||""))^739982445)>>>0),n=ai[e]?.tags||[],s=Uo.map(r=>{let o=1;return r==="softBodyHardArmor"&&n.includes("shell")&&(o=2.2),r==="hardFrameSoftSkin"&&n.includes("cage")&&(o=2.2),r==="softGestureHardAccent"&&n.includes("disc")&&(o=1.6),r==="hardGestureSoftAccent"&&n.includes("cage")&&(o=1.4),o});let a=t()*s.reduce((r,o)=>r+o,0);for(let r=0;r<Uo.length;r++)if(a-=s[r],a<=0)return Uo[r];return Uo[0]}const mr=new Set(["equatorRing","hardEquator","orbitalRing","hardOrbital"]),Oo=new Set(["pylons","stationRibs","hexLattice"]);function IS(i,{primaryRings:e=0,sleeveRisk:t=!1,tags:n=[]}={}){let s=i.filter((u,h,d)=>d.indexOf(u)===h);const a=s.filter(u=>mr.has(u)),r=s.filter(u=>Oo.has(u)),o=t||n.includes("cage")||e>=2;if(a.length>1){const u=a.find(h=>h==="orbitalRing"||h==="hardOrbital")||a[0];s=s.filter(h=>!mr.has(h)||h===u)}e>=1&&s.some(u=>mr.has(u))&&(e>=2||o)&&(s=s.filter(u=>!mr.has(u))),(s.some(u=>mr.has(u))||e>=1||o)&&r.length&&(s=s.filter(u=>!Oo.has(u)));const c=s.filter(u=>Oo.has(u));return c.length>1&&(s=s.filter(u=>!Oo.has(u)||u===c[0])),s}function Cf(i){const e=kt[i]?.density;return e==="surface"?2.4:e==="line"?.55:1}function NS(i){const e=i.filter(a=>kt[a]?.density==="surface"),t=i.filter(a=>kt[a]?.density==="line"),n=i.filter(a=>kt[a]&&kt[a].density!=="surface"&&kt[a].density!=="line");let s=null;return t.length&&(s=["softFilament","orbitalRing","cycleRail","spiralArm","chevronBand"].find(r=>t.includes(r))||t[0]),[...e,...s?[s]:[],...n].filter((a,r,o)=>o.indexOf(a)===r)}function FS(i,e){if(!e)return Cf(i);let t=Cf(i);return(e.preferSoft?.includes(i)||e.preferHard?.includes(i))&&(t*=1.28),t}function Pf(i,e,t,n){const s=[...i],a=[];for(;a.length<e&&s.length;){const r=s.map(c=>FS(c,n));let o=t()*r.reduce((c,u)=>c+u,0),l=0;for(;l<s.length&&(o-=r[l],!(o<=0));l++);l=Math.min(l,s.length-1),a.push(s.splice(l,1)[0])}return a}function US(i,e,t,n,s=null){const a=mi[t]||mi.softBodyHardArmor,r=s&&Mi[s]?Mi[s]:null,o=yi((e^si(i.id+":mix:"+t+":"+(s||"")))>>>0),l=[...i.core||[],...i.extra||[]].filter((m,p,_)=>kt[m]?.set==="soft"&&_.indexOf(m)===p);let c=[...i.hardCore||[],...i.hardExtra||[]].filter((m,p,_)=>kt[m]?.set==="hard"&&_.indexOf(m)===p);if(a.preferHardFrame){const m=["armorPlates","bevelPanels","destroyerPlates","hardOrbital","trussWeb"].filter(p=>c.includes(p));m.length&&(c=[...m,...c.filter(p=>!m.includes(p))])}const u=r?.maxExtra!=null?r.maxExtra:n,h=Math.max(1,Math.min(n,u)+1);let d=0,f=0;if(l.length&&c.length){d=o()<a.softBias?1:o()<.3?2:1,f=o()<a.hardBias||o()<.45?1:0;const m=i.tags||[];for((m.includes("shell")||m.includes("disc"))&&f<1&&(f=1),a.hardBias>=.95&&f<1&&(f=1),r&&(r.mass!=null&&r.mass<.95&&(d=Math.min(d,1)),r.mass!=null&&r.mass>1.15&&f<1&&c.length&&(f=1),r.open!=null&&r.open>1.2&&(f=Math.min(f,1)));d+f>h;)if(d>f&&d>1)d--;else if(f>1)f--;else if(d>1)d--;else break}else l.length?d=Math.min(l.length,o()<.5?1:Math.min(2,h)):c.length&&(f=Math.min(c.length,o()<.5?1:Math.min(2,h)));d=Math.min(d,l.length),f=Math.min(f,c.length);const g=[];for(const m of i.core||[])kt[m]&&!g.includes(m)&&g.push(m);for(const m of i.hardCore||[])kt[m]&&!g.includes(m)&&g.push(m);g.push(...Pf(l.filter(m=>!g.includes(m)),d,o,r)),g.push(...Pf(c.filter(m=>!g.includes(m)),f,o,r));let x=NS(g.filter((m,p,_)=>_.indexOf(m)===p));return x=Tm(x),{chosen:x,mix:a,nSoft:x.filter(m=>kt[m]?.set==="soft").length,nHard:x.filter(m=>kt[m]?.set==="hard").length}}function OS({gesture:i,seed:e,R:t,perf:n,multi:s=!1,lang:a,style:r="organic",mixMode:o=null,center:l=null,maxExtra:c=2,parts:u=null,story:h=null}){const d=ai[i]||ai.saddleBand,f=o&&mi[o]?o:wm(e,d.id),g=mi[f],x=h&&Mi[h]?h:bm(e^si(d.id)),m=Mi[x],p=r==="hard"?"hard":g.primaryStyle||"organic",_=yi((e^si(d.id)^si("story:"+x))>>>0),y=Cy(d.id,e),M=y.az0+(_()-.5)*1.2*(m?.asym||1.2),E=a.T0*ce**(d.tStep-Rf(t)),w={R:t,rnd:_,perf:n,multi:!!s,G:y,lang:a,style:p,gesture:d.id,T:ym(E),mix:f,armCount:y.motif==="spiral"?2:1,ribCount:d.ribCount||0,orbitTilt:d.orbitTilt||null,story:m,dominantAz:M},b=d.build(w),T=b.dominantAz!=null?b.dominantAz:M;Object.assign(w,{ring:b.ring||null,axis:b.axis,shell:b.shell||null,wellArm:!!b.wellArm,dominantAz:T}),w.ring||sn(w);let S,v={mix:g,nSoft:0,nHard:0};if(u&&u.length)S=Tm(u.filter(D=>kt[D]));else if(d.glyph||Ra(d.id))S=[],v={mix:g,nSoft:0,nHard:0,chosen:S};else{const D=m?.maxExtra!=null?Math.min(c,m.maxExtra):c;v=US(d,e,f,D,x),S=v.chosen}S=IS(S,{primaryRings:b.rings&&b.rings.length||(b.ring&&!b.ring.virtual?1:0),sleeveRisk:!!b.sleeveRisk,tags:d.tags||[]}),v={...v,chosen:S,nSoft:S.filter(D=>kt[D]?.set==="soft").length,nHard:S.filter(D=>kt[D]?.set==="hard").length};const R=bu(b.geos),N=[],I=[{id:b.label+(w.kitSource==="blender"?"·blender":""),role:"primary",count:R.length,set:p==="hard"?"hard":"soft"}];for(const D of S){const B=bu(kt[D].build(w));N.push(...B),I.push({id:D,role:"secondary",set:kt[D].set,count:B.length})}const U=qy(b),k=b.instances||[];if(l){for(const D of[...R,...N])D.translate(l.x,l.y,l.z);for(const D of U)D.P.add(l);for(const D of k)D.P.add(l)}return{baseGeos:R,partGeos:N,partConfig:I,sockets:U,instances:k,G:y,T:w.T,T0Civ:a.T0*ce**-Rf(t),kitSource:w.kitSource,label:b.label,axis:b.axis,mix:f,primStyle:p,story:x,storyLabel:"",dominantAz:T}}const Nr=["single","binary","triangle","hub","kite","chain","arc","cross","scatter","vee","ladder","twinHub"],kS=["arch","twin","twist","catenary","truss","skin"];function BS(i,e,t,n,s,a){const r=kS,o=e/Math.max(s,.001),l=t==="hub"||n==="hub"||t==="primary"||n==="primary",c=t==="hub"&&n==="hub"||t==="primary"&&n==="primary";let u;c?u=["skin","arch","twist"]:o>2.15?u=["catenary","skin","arch"]:o<1.35?u=["twin","twist","arch"]:l&&o>1.6?u=["arch","truss","twist","skin"]:u=["arch","twist","catenary","twin","skin"];const h=u.filter(d=>r.includes(d));return Ba(h.length?h:r,i)}function zS(i,e,t,n,s,a){const r=t[i].center.distanceTo(t[e].center),o=BS(n,r,t[i].role,t[e].role,s);return{a:i,b:e,span:o,dist:r}}function HS(i,e,t=null){const n=yi((i^si("layout:graph")^625341585)>>>0);let s=t;if(!s||!Nr.includes(s)){const m=n();s=m<.26?"single":m<.42?"binary":m<.54?"triangle":m<.66?"hub":m<.76?"scatter":m<.84?"kite":m<.92?"cross":m<.98?"twinHub":"chain"}if(s==="single")return{kind:s,stars:[{center:new ne,radius:e,role:"hub"}],edges:[],planeNormal:new ne(0,1,0)};const a=tn(L(n,.15,.65),L(n,0,pe),L(n,-.28,.28)),r=new ne(0,1,0).transformDirection(a),o=n()*pe,l=(m,p)=>e*(.22+.14/ce**((m-1)%3))*L(n,.88,1.12),c=()=>e*L(n,.78,.92),u=m=>m.map(([p,_])=>zS(p,_,d,n,e)),h=(m,p,_,y)=>Math.max(e*L(n,_,y),(m+p)*1.08);let d=[],f=[];if(s==="chain"){d=[{center:new ne,radius:c(),role:"anchor"}];const p=L(n,1.25,1.85)*(n()<.5?-1:1);let _=new ne,y=o;for(let M=1;M<3;M++){const E=l(M),w=h(d[M-1].radius,E,1,1.28);M>1&&(y+=p);const b=L(n,-.18,.18),T=new ne(Math.cos(y)*w,b*e*.25,Math.sin(y)*w);_=_.clone().add(T),d.push({center:_.clone().applyMatrix4(a),radius:E,role:M===2?"anchor":"satellite"})}return f=[[0,1],[1,2]],n()<.5&&f.push([0,2]),{kind:s,stars:d,edges:u(f),planeNormal:r}}if(s==="arc"){d=[{center:new ne,radius:c(),role:"anchor"}];const p=L(n,1.1,1.6);for(let _=1;_<3;_++){const y=_/2,M=o+(y-.5)*p,E=e*L(n,1,1.28),w=Math.sin(y*Math.PI)*L(n,.12,.35);d.push({center:new ne(Math.cos(M)*E,w*E,Math.sin(M)*E).applyMatrix4(a),radius:l(_),role:_===2?"anchor":"satellite"})}return f=[[0,1],[0,2]],{kind:s,stars:d,edges:u(f),planeNormal:r}}if(s==="cross"){d=[{center:new ne,radius:c(),role:"hub"}];for(let m=0;m<4;m++){const p=o+m*(pe/4)+L(n,-.2,.2),_=l(m+1),y=h(d[0].radius,_,1,1.3),M=L(n,-.28,.28);d.push({center:new ne(Math.cos(p)*Math.cos(M)*y,Math.sin(M)*y,Math.sin(p)*Math.cos(M)*y).applyMatrix4(a),radius:_,role:"satellite"})}return f=[[0,1],[0,2],[0,3],[0,4]],n()<.45&&f.push([1,3]),{kind:s,stars:d,edges:u(f),planeNormal:r}}if(s==="scatter"){const m=Ba([3,3,4],n);d=[{center:new ne,radius:c(),role:"hub"}],f=[];const p=m-1;for(let _=1;_<m;_++){const y=o+(_-1)/p*pe+L(n,-.45,.45)*(pe/p)*.5,M=l(_),E=h(d[0].radius,M,1,1.35),w=L(n,-.4,.4);if(d.push({center:new ne(Math.cos(y)*Math.cos(w)*E,Math.sin(w)*E,Math.sin(y)*Math.cos(w)*E).applyMatrix4(a),radius:M,role:"satellite"}),_===1||n()<.82)f.push([0,_]);else{let b=1,T=1/0;for(let S=1;S<_;S++){const v=d[S].center.distanceTo(d[_].center);v<T&&(T=v,b=S)}f.push([b,_])}}return m>=4&&n()<.35&&f.push([1,2]),f.length||f.push([0,1]),{kind:s,stars:d,edges:u(f),planeNormal:r}}if(s==="vee"){const m=n()<.55?3:4;d=[{center:new ne,radius:c(),role:"hub"}];const p=L(n,1.1,1.7);for(let _=1;_<m;_++){const y=_%2?1:-1,M=Math.ceil(_/2),E=o+y*p*.5*M/Math.ceil((m-1)/2),w=e*L(n,1,1.28)*(.9+.08*M),b=L(n,-.3,.3)*M;d.push({center:new ne(Math.cos(E)*w,b*e*.1,Math.sin(E)*w).applyMatrix4(a),radius:l(_),role:"satellite"})}return f=Array.from({length:m-1},(_,y)=>[0,y+1]),{kind:s,stars:d,edges:u(f),planeNormal:r}}if(s==="ladder"){d=[{center:new ne,radius:c(),role:"hub"}],f=[];const p=e*L(n,.95,1.2),_=e*L(n,.85,1.15);for(let y=0;y<2;y++){for(const w of[-1,1]){o+(w<0?0:Math.PI*L(n,.85,1.15));const b=(y+1)*p*(.9+.15*(w>0?1:0)),T=w*_*.5*L(n,.85,1.15),S=L(n,-.22,.22),v=new ne(Math.cos(o)*b+Math.cos(o+Math.PI/2)*T,S*e*.12,Math.sin(o)*b+Math.sin(o+Math.PI/2)*T).applyMatrix4(a);d.push({center:v,radius:l(d.length),role:"satellite"})}const M=1+y*2,E=M+1;f.push([M,E]),y===0?(f.push([0,M]),f.push([0,E])):(f.push([M-2,M]),f.push([E-2,E]))}return{kind:s,stars:d,edges:u(f),planeNormal:r}}if(s==="twinHub"){const m=e*L(n,1.15,1.4),p=o+Math.PI+L(n,-.25,.25),_=L(n,-.2,.2);d=[{center:new ne,radius:c(),role:"hub"},{center:new ne(Math.cos(p)*Math.cos(_)*m,Math.sin(_)*m,Math.sin(p)*Math.cos(_)*m).applyMatrix4(a),radius:e*L(n,.42,.55),role:"hub"}],f=[[0,1]];const y=n()<.55?1:2;for(let M=0;M<y;M++){const E=L(n,.25,.75),w=d[0].center.clone().lerp(d[1].center,E),b=new ne().crossVectors(d[1].center.clone().sub(d[0].center).normalize(),r).normalize(),T=e*L(n,.55,.85)*(M%2?1:-1),S=L(n,-.35,.35)*e*.2;d.push({center:w.addScaledVector(b,T).addScaledVector(r,S),radius:l(M+2)*.9,role:"satellite"}),f.push([0,d.length-1]),f.push([1,d.length-1])}return{kind:s,stars:d,edges:u(f),planeNormal:r}}const g={binary:2,triangle:3,hub:n()<.55?3:4,kite:4}[s];d=[{center:new ne,radius:c(),role:s==="hub"||s==="binary"?"hub":"primary"}];const x=s==="binary"?[0]:s==="triangle"?[0,L(n,.85,1.45)]:Array.from({length:g-1},(m,p)=>p/(g-1)*pe*L(n,.85,1.05)+L(n,-.25,.25));for(let m=1;m<g;m++){const p=o+x[(m-1)%x.length]+L(n,-.25,.25),_=l(m),y=s==="binary"?h(d[0].radius,_,1.05,1.32):h(d[0].radius,_,1,1.3),M=L(n,-.28,.28),E=new ne(Math.cos(p)*Math.cos(M)*y,Math.sin(M)*y,Math.sin(p)*Math.cos(M)*y).applyMatrix4(a);d.push({center:E,radius:_,role:"satellite"})}return f=s==="binary"?[[0,1]]:s==="triangle"?[[0,1],[1,2],[2,0]]:s==="hub"?d.slice(1).map((m,p)=>[0,p+1]):[[0,1],[0,2],[0,3],[1,2]],s==="kite"&&n()<.3&&f.splice(n()<.5?1:2,1),{kind:s,stars:d,edges:u(f),planeNormal:r}}function VS(i,e,t,n,s,{n:a=48,sway:r=0,side:o=null,bow:l=null,handle:c=.42}={}){const u=t.clone().sub(i).normalize(),h=e.clone().multiplyScalar(.92).addScaledVector(u,.08).normalize(),d=n.clone().multiplyScalar(.92).addScaledVector(u,-.08).normalize(),f=s*c,g=i.clone().addScaledVector(h,f).add(l||new ne),x=t.clone().addScaledVector(d,f).add(l||new ne),m=[];for(let p=0;p<=a;p++){const _=p/a,y=1-_,M=i.clone().multiplyScalar(y*y*y).addScaledVector(g,3*y*y*_).addScaledVector(x,3*y*_*_).addScaledVector(t,_*_*_);o&&r&&M.addScaledVector(o,r*Math.sin(Math.PI*_)*Math.sin(pe*_)),m.push(M)}return m}function GS(i,e){const t=Ht(i,e?.04:.1);return e?n=>(.58+.62*Math.pow(Math.abs(2*n-1),2.6))*t(n):n=>1.55*(.52+.72*Math.pow(Math.abs(2*n-1),4.8))*t(n)}function Lf(i,e,t,n,s,a,r){const{rnd:o,T:l}=i,c=t.center.clone().sub(e.center).normalize(),u=wf(e,c,a),h=wf(t,c.clone().negate(),r),d=Math.min(e.radius*.03,Math.max(e.radius*.01,u.P.distanceTo(e.center)*.04)),f=Math.min(t.radius*.03,Math.max(t.radius*.01,h.P.distanceTo(t.center)*.04)),g=u.P.clone().addScaledVector(u.N,-d),x=h.P.clone().addScaledVector(h.N,-f),m=Math.max(g.distanceTo(x),.001),p=new ne().crossVectors(c,s);p.lengthSq()<1e-8&&p.copy(xi(c)),p.normalize();const _=new ne().crossVectors(p,c).normalize(),y=m*L(o,.015,.045)*(o()<.5?1:-1),M=(U,k=za(i,48,12),D=1)=>VS(g,u.N,x,h.N,m,{n:k,sway:y*D,side:p,bow:U,handle:.44}),E=i.style==="hard",w=GS(o,E),b=E?i.multi||i.perf?2:3:1,T=[],S=[],v=za(i,E?110:140,i.multi?18:28),R=(U,k)=>{const D=Va(U,k.up),B=k.modules!=null?k.modules:i.perf||i.multi?Math.min(b,E?2:1):b;T.push(...ki(i,D,{segs:v,pinch:E?.018:.012,...k,modules:B}).geos),S.push({path:D,sec:k.section,up:k.up})},N=(U,k)=>{if(i.perf||U.length<4)return;const D=U.length-1,B=Math.max(5,Math.floor(D*.22));for(const[G,X]of[[U.slice(0,B+1),!1],[U.slice(D-B),!0]]){const K=X?G.slice().reverse():G;R(K,{modules:1,...i.lang.major,up:()=>_,section:$=>{const re=X?$:1-$,xe=1.02+.38*Math.pow(1-re,1.6),[Z,ee]=k(.02,"A");return[Z*xe*1.06,ee*xe*1.1]}})}};if(n==="twin"){const U=L(o,.2,.45),k=m*L(o,.1,.15),D=M(_.clone().multiplyScalar(m*.05),72);for(const B of[-1,1]){const G=D.map((K,$)=>{const re=$/(D.length-1),xe=Math.pow(Math.sin(Math.PI*re),1.25);return K.clone().addScaledVector(p,B*k*xe).addScaledVector(_,m*.03*xe*B*.3)}),X=(K,$)=>{const re=w(K)*Ct(K,.05,.5);return Lt($,l[0]*ce*re,l[0]*ce**2*re)};R(G,{...i.lang.major,up:K=>_.clone().multiplyScalar(Math.cos(B*U*Math.sin(Math.PI*K))).addScaledVector(p,Math.sin(B*U*Math.sin(Math.PI*K))),section:X}),B===1&&N(G,X)}}else if(n==="twist")if(E){const U=L(o,0,Math.PI),k=(B,G)=>{const X=w(B)*Ct(B,.045,.5);return Lt(G,l[0]*ce**2.4*X,l[0]*X)},D=M(_.clone().multiplyScalar(m*L(o,.1,.18)*(o()<.5?1:-1)));R(D,{...i.lang.major,up:B=>_.clone().multiplyScalar(Math.cos(U+Math.PI*B)).addScaledVector(p,Math.sin(U+Math.PI*B)),section:k}),N(D,k)}else{const U=M(_.clone().multiplyScalar(m*L(o,.1,.18)*(o()<.5?1:-1)),72),k=L(o,.5,.8),D=o()*pe,B=m*L(o,.05,.085);let G=!1;for(const X of[0,Math.PI]){const K=[],$=U.map((xe,Z)=>{const ee=Z/(U.length-1),oe=D+X+pe*k*ee,me=_.clone().multiplyScalar(Math.cos(oe)).addScaledVector(p,Math.sin(oe));return K.push(me),xe.clone().addScaledVector(me,B*Math.pow(Math.sin(Math.PI*ee),1.55))}),re=(xe,Z)=>{const ee=w(xe)*Ct(xe,.04,.5);return Lt(Z,l[0]*.95*ee,l[0]*ce**2.3*ee)};R($,{...i.lang.major,up:xe=>{const Z=xe*(K.length-1),ee=Math.min(K.length-2,Math.floor(Z));return K[ee].clone().lerp(K[ee+1],Z-ee)},section:re}),G||(N($,re),G=!0)}}else if(n==="catenary"){const U=(D,B)=>{const G=w(D)*Ct(D,.04,.5),X=l[0]*1.2*G,K=l[0]*ce**2.8*G*(.85+.15*Math.cos(pe*D));return B==="B"?[X*1.2,K*.92]:[X,K]},k=M(_.clone().multiplyScalar(-m*L(o,.14,.22)));R(k,{...i.lang.major,up:()=>_,section:U}),N(k,U),R(M(_.clone().multiplyScalar(m*L(o,.18,.26)),48,-.5),{modules:1,profile:"oct",up:()=>p,section:D=>{const B=.45+.8*Math.pow(Math.abs(2*D-1),3.8);return[l[2]*B,l[2]*B]}})}else if(n==="truss"){const U=m*L(o,.1,.16),k=M(_.clone().multiplyScalar(U),48,.3),D=M(_.clone().multiplyScalar(-U*.55),48,-.2),B=(X,K)=>{const $=w(X)*Ct(X,.055,.48);return Lt(K,l[0]*.9*$,l[0]*ce*$)};R(k,{...i.lang.major,up:()=>_,section:B}),R(D,{...i.lang.major,up:()=>_,section:B}),N(k,B);const G=E?4:3;for(let X=1;X<G;X++){const K=X/G,$=Math.min(1,(X+.45)/G),re=Math.min(k.length-1,Math.floor(K*(k.length-1))),xe=Math.min(D.length-1,Math.floor($*(D.length-1))),Z=Math.min(D.length-1,Math.floor(K*(D.length-1))),ee=Math.min(k.length-1,Math.floor($*(k.length-1)));T.push(Dr(k[re],D[xe],l[0]*.55,{bow:p.clone().multiplyScalar(m*.02*(X%2?1:-1)),segs:12,endScale:1.55})),T.push(Dr(D[Z],k[ee],l[0]*.5,{bow:p.clone().multiplyScalar(m*.015*(X%2?-1:1)),segs:12,endScale:1.5}))}}else if(n==="skin"){const U=-m*L(o,.09,.17),k=M(_.clone().multiplyScalar(U).addScaledVector(p,m*L(o,-.03,.03)),80,.35),D=(B,G)=>{const X=w(B)*Ct(B,.07,.4),K=1.25+.7*Math.pow(Math.sin(Math.PI*B),.65);return Lt(G,l[0]*.5*X,l[0]*ce**3.25*X*K)};if(R(k,{...i.lang.major,modules:E?5:1,profile:E?i.lang.major.profile:"deck",up:B=>_.clone().multiplyScalar(Math.cos(.12*Math.sin(Math.PI*B))).addScaledVector(p,.18*Math.sin(Math.PI*B)),section:D}),N(k,D),!E)for(const B of[-1,1]){const G=M(_.clone().multiplyScalar(U*.65).addScaledVector(p,B*m*L(o,.05,.09)),48,.55*B);R(G,{modules:1,profile:"oct",up:()=>_,section:X=>{const K=.35+.95*Math.pow(Math.abs(2*X-1),4);return[l[2]*.75*K,l[2]*1.2*K]}})}}else{const U=E?0:L(o,.28,.6)*(o()<.5?1:-1),k=M(_.clone().multiplyScalar(m*L(o,.12,.22)*(o()<.5?1:-1)).addScaledVector(p,m*L(o,-.07,.07))),D=(B,G)=>{const X=w(B)*Ct(B,.045,.5);return Lt(G,l[0]*ce*1.3*X,l[0]*ce*1.75*X)};R(k,{...i.lang.major,up:B=>_.clone().multiplyScalar(Math.cos(U*Math.sin(Math.PI*B))).addScaledVector(p,Math.sin(U*Math.sin(Math.PI*B))),section:D}),N(k,D)}return{geos:T,instances:[],sockets:[u.kind,h.kind],span:n}}const Tu={neutron:"shell",quasar:"disc",blackhole:"disc",dyson:"cage",pulsar:"free"},wu=["organic","hard"];function WS({seed:i=1,genre:e=null,gesture:t=null,layout:n=null,language:s=null,style:a="organic",mixMode:r=null,starType:o=null,parts:l=null,perf:c=!1,radius:u=8,story:h=null}={}){wu.includes(a)||(a="organic");const d=u,f=e||o&&Tu[o]||"free",g=HS(i,d,n),x=h&&Mi[h]?h:bm(i),m=t&&ai[t]?t:Af(i,{genre:f,story:x}),p=s&&Ir[s]?s:LS(i,m),_=Ir[p],y=r&&mi[r]?r:wm(i,m),M=[],E=[],w=[],b=[],T=[],S=[],v=[];let R=null,N=null,I="procedural",U="organic";g.stars.forEach((D,B)=>{const G=B===0?i:Math.imul(i^2654435769,B+1)+B*1663821227>>>0;let X;B===0||Ra(m)?X=m:X=Af(G,{genre:f,exclude:v,story:x}),v.push(X);const K=g.stars.length>1,$=OS({gesture:X,seed:G,R:D.radius,perf:c,multi:K,lang:_,style:a,mixMode:y,center:B?D.center:null,maxExtra:K?0:c?1:2,parts:B===0?l:null,story:x});M.push(...$.baseGeos),E.push(...$.partGeos),S.push(...$.instances),T.push({center:D.center,radius:D.radius,sockets:$.sockets,used:[]}),w.push(...$.partConfig.map(re=>g.stars.length>1?{...re,star:B}:re)),$.kitSource==="blender"&&(I="blender"),B===0&&(R=$.G,N=$.T,T[0].T0Civ=$.T0Civ,U=$.primStyle),b.push({center:D.center.toArray().map(re=>+re.toFixed(3)),radius:+D.radius.toFixed(3),role:D.role||(B===0?"hub":"satellite"),gesture:X,label:ai[X].label,sockets:$.sockets.length,mix:$.mix,story:$.story})});const k=[];if(g.edges.length){const D=yi((i^si("layout:bridges"))>>>0),B=a==="hard"?"hard":mi[y]?.primaryStyle||"organic",G={rnd:D,perf:c,multi:g.stars.length>1,lang:_,style:B,T:ym(T[0].T0Civ),kitSource:null},X=_.bridges;let K=g.edges;if(g.stars.length>1&&K.length>g.stars.length-1){K=[...K].sort((re,xe)=>(re.dist||0)-(xe.dist||0));const $=Math.max(g.stars.length-1,Math.ceil(K.length*(c?.45:.6)));K=K.slice(0,$)}Ra(m)&&(K=[]);for(const $ of K){let re=$.span;X.includes(re)||(re=Ba(X,D)),(c||g.stars.length>1)&&(re==="twin"||re==="twist")&&(re=X.find(oe=>oe==="arch"||oe==="skin"||oe==="catenary"||oe==="truss")||X[0]);let xe;Ra(m)&&(re=X.find(oe=>oe==="arch"||oe==="skin"||oe==="catenary"||oe==="truss")||X[0]),xe=Lf(G,T[$.a],T[$.b],re,g.planeNormal,T[$.a].used,T[$.b].used);const Z=bu(xe.geos);M.push(...Z),S.push(...xe.instances),k.push({from:$.a,to:$.b,style:re,span:re,dist:+$.dist.toFixed(3),roles:`${g.stars[$.a].role}-${g.stars[$.b].role}`,count:Z.length,sockets:xe.sockets.join("/")})}G.kitSource==="blender"&&(I="blender"),w.push({id:"bridges",role:"bridge",count:k.reduce(($,re)=>$+re.count,0)})}return{baseGeos:M,partGeos:E,instances:S,voidGeos:[],mask:null,config:{seed:i,perf:c,radius:d,genre:f,language:p,style:a,mix:y,mixLabel:mi[y]?.label||y,story:x,storyLabel:"",mood:"",primStyle:U,layout:g.kind,gesture:b[0].gesture,primary:b.map(D=>D.gesture).join("+"),graph:{nodes:b.map((D,B)=>({i:B,role:D.role,radius:D.radius,center:D.center,gesture:D.gesture})),edges:k.map(D=>({a:D.from,b:D.to,span:D.span||D.style,dist:D.dist,roles:D.roles}))},stars:b,bridges:k,grammar:{...R,az0:+R.az0.toFixed(3)},thickness:N.map(D=>+D.toFixed(3)),parts:w,softParts:w.filter(D=>D.role==="secondary"&&D.set==="soft").map(D=>D.id),hardParts:w.filter(D=>D.role==="secondary"&&D.set==="hard").map(D=>D.id),instances:S.length,members:M.length+E.length,emission:fy,kitSource:I}}}function XS(i){return Math.max(1,i?.stars?.length||i?.graph?.nodes?.length||1)}function eu(i,{pinSeed:e=1}={}){const t={uStarPos:{value:new F(0,0,0)},uRimStr:{value:1},uRimCol:{value:new De(.86,.85,.83)},uStarFallR:{value:8},uDiffAmt:{value:.15},uRimAmt:{value:.22},uPinSeed:{value:(e>>>0)*1e-6+.13}};return i.userData.starRim=t,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`),i.userData.starRimShader=n},i.customProgramCacheKey=()=>"starRimCatch:pc19",i.needsUpdate=!0,i}function jS(i={}){const e=i.radius??8;let t=i.genre&&Il[i.genre]?i.genre:i.starType&&Tu[i.starType]||"free",n=i.gesture&&ai[i.gesture]?i.gesture:null,s=i.layout&&Nr.includes(i.layout)?i.layout:null,a=i.language&&Ir[i.language]?i.language:null,r=wu.includes(i.style)?i.style:"organic",o=i.mixMode&&mi[i.mixMode]?i.mixMode:null,l=i.story&&Mi[i.story]?i.story:null,c=i.seed!=null?i.seed>>>0:Math.random()*4294967295>>>0,u=!!i.perfMode;const h=new _n;h.name="ProceduralMegastructure";const d=eu(new ns({color:0,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,depthWrite:!0,depthTest:!0,side:cn,toneMapped:!1}),{pinSeed:c}),f=eu(new ns({color:0,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,depthWrite:!0,depthTest:!0,side:cn,toneMapped:!1}),{pinSeed:(c^2779096485)>>>0});let g=null;const x=[],m=new Set,p=new _n;p.name="NearStarOrbit";function _(){for(;h.children.length;)h.remove(h.children[h.children.length-1]);for(;p.children.length;){const b=p.children[p.children.length-1];p.remove(b)}for(const b of x)try{b.dispose()}catch{}x.length=0}function y(b,T){const S=b.userData.orbit;if(!S)return;if(S.centered){b.position.set(0,0,0);const X=S.phase+T*S.speed;b.rotation.set(S.spinX,X+S.spinY,S.spinZ+T*S.spin);return}const v=S.phase+T*S.speed,R=S.radius*Math.cos(v),N=S.radius*Math.sin(v),I=Math.cos(S.incl),U=Math.sin(S.incl),k=Math.cos(S.raan),D=Math.sin(S.raan),B=-N*U,G=N*I;b.position.set(R*k-G*D,B,R*D+G*k),b.rotation.set(S.spinX+T*S.spin,S.spinY+T*S.spin*.7,S.spinZ+T*S.spin*1.3)}function M(){const b=yi((c^186099037)>>>0),T=eu(new ns({color:0,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,depthWrite:!0,depthTest:!0,side:cn,toneMapped:!1}),{pinSeed:(c^186099037)>>>0});d.userData.orbitDebrisMat=T;const S=1+(b()<.12?1:0);for(let v=0;v<S;v++){const R="ring",N=e*(.055+b()*.07),I=e*(.0026+b()*.0014),U=new nc(N,I,4,u?32:48);x.push(U);const k=new Bt(U,T);k.name=`orbit_${R}_${v}`,k.frustumCulled=!1,k.renderOrder=-1,k.layers.set(5);const D=(b()-.5)*.28,B=b()*Math.PI*2;k.userData.orbit={radius:0,incl:D,raan:B,phase:b()*Math.PI*2,speed:(.012+b()*.022)*(b()<.5?1:-1),spin:.006+b()*.012,spinX:D,spinY:0,spinZ:B,centered:!0},y(k,0),p.add(k)}h.add(p)}function E(){_();const{baseGeos:b,partGeos:T,instances:S,config:v}=WS({seed:c,genre:t,gesture:n,layout:s,language:a,style:r,mixMode:o,story:l,perf:u,radius:e});g=v;const R=new Map;for(const I of S)R.has(I.module)||R.set(I.module,[]),R.get(I.module).push(I);const N=new we;for(const[I,U]of R){const{geo:k,kit:D}=Yy(I),B=new ph(k,d,U.length);U.forEach((G,X)=>B.setMatrixAt(X,N.compose(G.P,G.q,G.s))),B.instanceMatrix.needsUpdate=!0,B.name=`Instances_${I}${D?"·blender":""}`,B.frustumCulled=!1,h.add(B)}XS(v)>1;for(const[I,U,k]of[[b,d,"Primary"],[T,f,"Secondary"]]){if(!I.length)continue;const D=gy(I);I.forEach(G=>G.dispose()),x.push(D);const B=new Bt(D,U);B.name=k,h.add(B)}M();for(const I of m)I(v)}E();const w=()=>{r==="hard"&&E()};return yu.add(w),wy(),{group:h,material:d,setPerfMode(b){u=!!b,E()},setGenre(b){t=Il[b]?b:"free",E()},setGesture(b){n=b&&ai[b]?b:null,E()},setLayout(b){s=b&&Nr.includes(b)?b:null,E()},setLanguage(b){a=b&&Ir[b]?b:null,E()},setStyle(b){r=wu.includes(b)?b:"organic",E()},setMixMode(b){o=b&&mi[b]?b:null,E()},setStory(b){l=b&&Mi[b]?b:null,E()},setStarType(b){t=Tu[b]||"free",E()},reroll(b){return c=b!=null?b>>>0:Math.random()*4294967295>>>0,E(),c},updateOrbit(b){for(const T of p.children)y(T,b)},onRebuild(b){return m.add(b),()=>m.delete(b)},getConfig(){return{...g||{seed:c,perf:u,radius:e,parts:[],stars:[]}}},dispose(){yu.delete(w),m.clear(),_(),[d,f].forEach(b=>b.dispose())}}}function qS(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function YS(i,e=24){const t=qS((i>>>0^1313165903)>>>0),n=t()*Math.PI*2,s=[];for(let a=0;a<e;a++){const r=n+a*2.399963229728653,o=-.15+.9*((a*.618033988749895+t()*.15)%1);s.push({az:r,el:o})}return s}function Df(i,e,t){const n=new i.Vector3;let s=1e9,a=-1e9,r=1e9,o=-1e9,l=!1;for(const c of t){if(n.copy(c).project(e),n.z>1){l=!0;continue}s=Math.min(s,n.x),a=Math.max(a,n.x),r=Math.min(r,n.y),o=Math.max(o,n.y)}return l||a<s?9:Math.max((a-s)/2,(o-r)/2)}function KS({THREE:i,seed:e,target:t,star:n,distance:s,fov:a=50,aspect:r=16/9,occluders:o=[],transmittance:l=null,starRadius:c=.35,hullSamples:u=null,n:h=24,fit:d=null,contentPoints:f=null}){const g=new i.Raycaster;g.layers.enableAll();const x=YS(e,h),m=new i.Vector3,p=new i.Vector3,_=new i.Vector3,y=new i.Vector3,M=new i.PerspectiveCamera(a,r,.1,2e3),E=[];for(let T=0;T<x.length;T++){const{az:S,el:v}=x[T],R=Math.cos(S)*Math.cos(v),N=Math.sin(v),I=Math.sin(S)*Math.cos(v),U=xe=>new i.Vector3(t.x+R*xe,t.y+N*xe,t.z+I*xe);let k=s,D=null;if(d&&f&&f.length){const xe=f,Z=d.minDist??6,ee=d.clearance??2.5;for(let oe=0;oe<4;oe++){if(M.position.copy(U(k)),M.lookAt(t),M.updateMatrixWorld(),M.updateProjectionMatrix(),D=Df(i,M,xe),D>=9){k=s;break}k=Math.min(s,Math.max(Z,k*D/d.cov))}for(let oe=0;oe<12&&k<s;oe++){const me=U(k);let Se=1e9;for(const Fe of u||[])Se=Math.min(Se,Fe.distanceToSquared(me));if(Math.sqrt(Se)>=ee)break;k=Math.min(s,k*1.08)}M.position.copy(U(k)),M.lookAt(t),M.updateMatrixWorld(),M.updateProjectionMatrix(),D=Df(i,M,xe)}const B=U(k),G=l?l(B):1;let X=.5;if(u&&u.length){M.position.copy(B),M.lookAt(t),M.updateMatrixWorld(),M.updateProjectionMatrix();const xe=new Set;let Z=0;for(const ee of u)m.copy(ee).project(M),!(m.z>1||Math.abs(m.x)>1||Math.abs(m.y)>1)&&(Z++,xe.add(((m.x*.5+.5)*16|0)+16*((m.y*.5+.5)*9|0)));X=Math.exp(-((xe.size/144-.42)**2)/(2*.16**2))*Math.min(1,Z/(.3*u.length))}const K=X;D!=null&&(X=Math.exp(-((Math.min(D,2)-d.cov)**2)/(2*.07**2))*(.5+.5*X));const $=Math.exp(-((v-.38)**2)/(2*.35**2)),re=Math.min(1,G/.6)*(.35+.65*X)*(.6+.4*$);E.push({i:T,az:S,el:v,T:G,frame:X,pre:re,sVis:null,score:0,position:B,dist:k,cov:D,frameLegacy:K})}const w=E.slice().sort((T,S)=>S.pre-T.pre||T.i-S.i);let b=null;for(const T of w){const S=T.position;p.copy(n).sub(S),p.normalize(),_.crossVectors(p,m.set(0,1,0)),_.lengthSq()<1e-6&&_.set(1,0,0),_.normalize(),y.crossVectors(_,p).normalize();let v=0;const R=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];for(const[N,I]of R){const k=new i.Vector3().copy(n).addScaledVector(_,N*c).addScaledVector(y,I*c).clone().sub(S),D=k.length();k.normalize(),g.set(S,k),g.far=Math.max(.01,D-.05),(o.length?g.intersectObjects(o,!0).length>0:!1)||v++}if(T.sVis=v/R.length,T.score=T.pre*(T.sVis>=1?1:.05*T.sVis),(!b||T.score>b.score)&&(b=T),T.sVis>=1)break}return{position:b.position.clone(),target:t.clone(),fov:a,score:b.score,meta:{seed:e>>>0,distance:b.dist,distanceCap:s,cov:b.cov,pick:b.i,az:b.az,el:b.el,sVis:b.sVis,T:b.T,frame:b.frame,frameLegacy:b.frameLegacy,candidates:E.map(({position:T,...S})=>S),rays:E.filter(T=>T.sVis!=null).length}}}const Dh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;function ZS(){const e=new Uint8Array(262144),t=(a,r)=>{const o=Math.sin(a*127.1+r*311.7)*43758.5453;return o-Math.floor(o)},n=(a,r)=>{let o=0,l=.5,c=1;for(let u=0;u<5;u++){const h=Math.floor(a*c),d=Math.floor(r*c);o+=l*t(h,d),l*=.5,c*=2.03}return o};for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=r/256,l=a/256;let c=0;const u=[[.22,.28,.28,.55],[.78,.72,.32,.5],[.65,.25,.22,.4],[.35,.75,.25,.45]];for(const[g,x,m,p]of u){const _=Math.hypot(o-g,l-x);c+=p*Math.max(0,1-_/m)**2}c*=n(o*3,l*3);const h=t(r*1.7,a*2.3)>.985?1:0,d=Math.min(1,.55*c+.9*h),f=(a*256+r)*4;e[f]=c*255,e[f+1]=h*255,e[f+2]=d*255,e[f+3]=255}const s=new Gr(e,256,256,en);return s.needsUpdate=!0,s.wrapS=s.wrapT=vi,s.minFilter=zn,s.magFilter=Pt,s.generateMipmaps=!0,s.colorSpace=Bn,s}let Ki=null;function $S(){return Ki||(Ki=ZS(),new Sh().load("/lens-dirt.png",e=>{e.wrapS=e.wrapT=vi,e.minFilter=zn,e.magFilter=Pt,e.colorSpace=Bn,e.needsUpdate=!0,Ki&&Ki.isDataTexture&&Ki.dispose(),Ki=e;for(const t of Em)t.uniforms?.uDirtTex&&(t.uniforms.uDirtTex.value=e)},void 0,()=>{}),Ki)}const Em=[],JS={name:"NebulaLensFlareShader",uniforms:{tDiffuse:{value:null},uDirtTex:{value:null},uStar:{value:new ve(.5,.5)},uAspect:{value:16/9},uTexel:{value:new ve(1/1280,1/720)},uOnScreen:{value:1},uFlare:{value:.55},uRays:{value:0},uOcclusion:{value:1},uStructOcc:{value:1},uDepthTex:{value:null},uHasDepth:{value:0},uHullDepthTex:{value:null},uHasHullDepth:{value:0},uVolOccTex:{value:null},uHasVolOcc:{value:0},uStarDepth:{value:.5},uStarRadPx:{value:12},uDirt:{value:.55},uHullVeil:{value:.62},uTint:{value:new De(.92,.96,1)},uFlareTLo:{value:.04},uFlareTHi:{value:.12},uFlareGamma:{value:1},uIriFlare:{value:(()=>{try{const i=parseFloat(new URLSearchParams(location.search).get("iriflare"));return Number.isFinite(i)?i:1.5}catch{return 1.5}})()}},vertexShader:Dh,fragmentShader:`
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
varying vec2 vUv;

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

  // anamorphic streak — cyan coating (clamped; was blowing a purple fringe)
  float sy = abs(d.y), sx = abs(d.x);
  float streak = exp(-sy * sy * 90000.0) * (0.45 * exp(-sx * 2.2) + 0.35 * exp(-sx * 9.0));
  streak += exp(-sy * sy * 5000.0) * 0.06 * exp(-sx * 3.5);
  f += streak * vec3(0.92, 0.94, 0.98) * 0.28; // pc12c achromatic streak (anti-yise)

  // glare core — soft presence (gated by vis×uOcclusion; no white plate)
  vec3 fCore = mix(vec3(0.55, 0.58, 0.62), vec3(0.98, 0.97, 0.95), exp(-r * 36.0)) // pc12c
       * (0.68 * exp(-r * 28.0) + 0.13 * exp(-r * 6.0));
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
`},QS={name:"NebulaFilmGrainShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.045},uVignette:{value:.28},uRes:{value:new ve(1280,720)}},vertexShader:Dh,fragmentShader:`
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
`};function eb(){const i=new ac(JS);return i.uniforms.uDirtTex.value=$S(),Em.push(i),i}function tb(){return new ac(QS)}const nb={name:"NebulaBloomMetalKillShader",uniforms:{tDiffuse:{value:null},tScene:{value:null},uHasScene:{value:0},uDepthTex:{value:null},uHasDepth:{value:0},uSpill:{value:.05},uVisAlpha:{value:1}},vertexShader:Dh,fragmentShader:`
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
`};function ib(){return new ac(nb)}function sb(i,e,t=null){if(!i?.uniforms)return;const n=i.uniforms;n.uDepthTex.value=e||null,n.uHasDepth.value=e?1:0,n.tScene.value=t||null,n.uHasScene.value=t?1:0}const Zi=new F,tu=new F,If=new F,Nf=new F;function ab(i,e,t,n,s,a={}){const r=i.uniforms;r.uAspect.value=n/s,r.uTexel.value.set(1/n,1/s),e.getWorldDirection(If),Nf.copy(t).sub(e.position);const o=Nf.dot(If)>0;Zi.copy(t).project(e);const l=Zi.x*.5+.5,c=Zi.y*.5+.5;r.uStar.value.set(l,c);const u=Math.max(Math.abs(Zi.x),Math.abs(Zi.y));if(r.uOnScreen.value=o?ws.clamp((1.05-u)/.15,0,1):0,r.uStarDepth.value=ws.clamp(Zi.z*.5+.5,0,1),r.uDepthTex){const f=a.depthTex||null;r.uDepthTex.value=f,r.uHasDepth.value=f?1:0}if(r.uHullDepthTex&&(r.uHullDepthTex.value=a.hullDepthTex||null,r.uHasHullDepth.value=a.hullDepthTex?1:0),r.uVolOccTex){const f=a.volOccTex||null;r.uVolOccTex.value=f,r.uHasVolOcc.value=f?1:0}a.volOccScalar!=null&&r.uOcclusion&&(r.uOcclusion.value=Math.min(r.uOcclusion.value,a.volOccScalar));const h=a.coreRadius??.6;tu.setFromMatrixColumn(e.matrixWorld,0).multiplyScalar(h).add(t).project(e);const d=Math.hypot((tu.x-Zi.x)*.5*n,(tu.y-Zi.y)*.5*s);r.uStarRadPx.value=ws.clamp(d,2,80)}const Am=document.getElementById("c"),Ff=document.getElementById("status"),Ih=document.getElementById("drop-zone"),rb=document.getElementById("fps"),ob=document.getElementById("tris"),lb=document.getElementById("draws"),Uf=document.getElementById("heap"),Of=document.getElementById("avg-fps");function Rn(i,e=!1){Ff.textContent=i,Ff.classList.toggle("ready",e)}const Rm=1,rt=new jp({canvas:Am,antialias:!1,powerPreference:"high-performance"});rt.setPixelRatio(Math.min(window.devicePixelRatio||1,Rm));rt.setSize(window.innerWidth,window.innerHeight);rt.setClearColor(0,1);rt.toneMapping=Bl;rt.toneMappingExposure=1.35;rt.outputColorSpace=Ut;rt.info.autoReset=!1;const At=new El;At.background=null;At.environment=null;const Dt=new ln(50,window.innerWidth/window.innerHeight,.1,2e3);Dt.position.set(2.8,1.6,20.5);Dt.layers.enable(5);const nn=new zx(Dt,Am);nn.enableDamping=!0;nn.dampingFactor=.06;nn.autoRotate=!0;nn.autoRotateSpeed=.18;nn.minDistance=6;nn.maxDistance=60;nn.target.set(0,0,0);const Ka=8;let Ve=null;async function cb(i,e){const t=await fetch(i,{cache:"no-store"});if(!t.ok)throw new Error(`volume ${t.status}`);const n=Number(t.headers.get("content-length"))||0;if(!t.body||!n||!e)return new Uint8Array(await t.arrayBuffer());const s=t.body.getReader(),a=[];let r=0;for(;;){const{done:c,value:u}=await s.read();if(c)break;a.push(u),r+=u.byteLength,e(Math.min(.95,r/n))}const o=new Uint8Array(r);let l=0;for(const c of a)o.set(c,l),l+=c.byteLength;return o}async function ub(){let i=null,e=null;try{const s=await fetch("/volumes/nebula.meta.json",{cache:"no-cache"});if(s.ok){e=await s.json();const a=e.url||`/volumes/nebula-${e.size}.bin`,r=`${a}${a.includes("?")?"&":"?"}v=${encodeURIComponent(e.bakedAt||e.bytes||Date.now())}`;Rn(`加载星云 ${e.size}³… 0%`);const o=await cb(r,l=>{Rn(`加载星云 ${e.size}³… ${Math.round(l*100)}%`)});Rn("上传星云到 GPU…"),await new Promise(l=>requestAnimationFrame(()=>requestAnimationFrame(l))),i={data:o,size:e.size}}}catch(s){console.warn("prebaked volume missing, runtime bake",s)}const t=!i,n=document.getElementById("perf-mode");return n&&(n.checked=t),Ve=iy(500,{structureRadius:e?.structureRadius??Ka,seed:e?.seed??3.1,bakeSize:i?.size,prebaked:i,perfMode:t,look:"oil",layoutSeed:dn,stars:Hi&&Fh?.stars||null,onBakeProgress:s=>{s<1?Rn(`烘焙星云… ${Math.round(s*100)}%`):Js()}}),At.add(Ve.root),Uh(),Hh(dn),i&&Rn(`星云缠绕 · ${e.size}³ prebaked · ${Za} · ${Li}/${Or}`,!0),Ve}const Nh=new hm(1712176,.28);At.add(Nh);const Nl=new ic(16771272,.28);Nl.position.set(-8,6,-4);At.add(Nl);const Fl=new ic(16767392,.22);Fl.position.set(6,3,12);At.add(Fl);const Rs=new Th(16773320,8,120,1.75);Rs.position.set(0,0,0);At.add(Rs);const Cm=.28,rs=new F(0,0,0),jn={neutron:{id:"neutron",label:"neutron",warmth:.08,sizeBias:.72,flareBias:.75,coreScale:.72,haloScale:1.12,hdrCore:2.15,hdrHalo:.72,haloOpacity:.34,lightColor:11069695,lightIntensity:68,lightDecay:1.75,nebulaColor:[.72,.92,1],starPower:1.05,coreStops:[[0,"rgba(255,255,255,1)"],[.22,"rgba(200,240,255,0.92)"],[.5,"rgba(140,210,255,0.35)"],[.78,"rgba(160,220,255,0.06)"],[1,"rgba(180,230,255,0)"]],haloStops:[[0,"rgba(230,250,255,0.75)"],[.18,"rgba(160,225,255,0.38)"],[.45,"rgba(120,190,255,0.12)"],[.75,"rgba(150,200,255,0.03)"],[1,"rgba(180,220,255,0)"]]},quasar:{id:"quasar",label:"quasar",warmth:.22,sizeBias:1.35,flareBias:.85,coreScale:.85,haloScale:1.38,hdrCore:2.25,hdrHalo:.78,haloOpacity:.38,lightColor:15923199,lightIntensity:72,lightDecay:1.5,nebulaColor:[.95,.97,1],starPower:1.2,coreStops:[[0,"rgba(255,255,255,1)"],[.25,"rgba(248,252,255,0.94)"],[.52,"rgba(210,235,255,0.36)"],[.8,"rgba(200,225,255,0.06)"],[1,"rgba(220,235,255,0)"]],haloStops:[[0,"rgba(255,255,255,0.85)"],[.15,"rgba(235,245,255,0.48)"],[.4,"rgba(190,225,255,0.14)"],[.7,"rgba(180,210,255,0.04)"],[1,"rgba(200,220,255,0)"]]},giant:{id:"giant",label:"giant",warmth:.92,sizeBias:1.55,flareBias:.55,coreScale:.95,haloScale:1.42,hdrCore:2.1,hdrHalo:.72,haloOpacity:.34,lightColor:16763e3,lightIntensity:58,lightDecay:1.4,nebulaColor:[1,.78,.52],starPower:1.05,coreStops:[[0,"rgba(255,252,240,1)"],[.22,"rgba(255,230,180,0.94)"],[.5,"rgba(255,180,100,0.38)"],[.78,"rgba(255,160,90,0.07)"],[1,"rgba(255,180,120,0)"]],haloStops:[[0,"rgba(255,245,210,0.82)"],[.18,"rgba(255,210,140,0.42)"],[.45,"rgba(255,160,80,0.12)"],[.75,"rgba(255,140,90,0.03)"],[1,"rgba(255,160,100,0)"]]},dwarf:{id:"dwarf",label:"dwarf",warmth:.28,sizeBias:.55,flareBias:.45,coreScale:.65,haloScale:1.02,hdrCore:1.9,hdrHalo:.52,haloOpacity:.22,lightColor:13162751,lightIntensity:48,lightDecay:1.9,nebulaColor:[.78,.85,1],starPower:1,coreStops:[[0,"rgba(245,248,255,1)"],[.24,"rgba(200,220,255,0.9)"],[.52,"rgba(150,185,255,0.32)"],[.8,"rgba(160,190,255,0.06)"],[1,"rgba(180,200,255,0)"]],haloStops:[[0,"rgba(220,230,255,0.75)"],[.2,"rgba(160,190,255,0.36)"],[.48,"rgba(120,155,255,0.1)"],[.78,"rgba(140,170,255,0.03)"],[1,"rgba(160,180,255,0)"]]},pulsar:{id:"pulsar",label:"pulsar",warmth:.18,sizeBias:.85,flareBias:.8,coreScale:.88,haloScale:1.22,hdrCore:2.15,hdrHalo:.58,haloOpacity:.26,lightColor:13674751,lightIntensity:62,lightDecay:1.65,nebulaColor:[.82,.7,1],starPower:1.1,coreStops:[[0,"rgba(255,255,255,1)"],[.22,"rgba(235,220,255,0.94)"],[.5,"rgba(200,150,255,0.36)"],[.78,"rgba(190,140,255,0.06)"],[1,"rgba(200,160,255,0)"]],haloStops:[[0,"rgba(245,235,255,0.78)"],[.18,"rgba(210,170,255,0.4)"],[.45,"rgba(170,120,255,0.12)"],[.75,"rgba(170,130,255,0.03)"],[1,"rgba(180,150,255,0)"]]},sun:{id:"sun",label:"sun",warmth:.7,sizeBias:1,flareBias:.65,coreScale:.8,haloScale:1.15,hdrCore:2.15,hdrHalo:.58,haloOpacity:.28,lightColor:16773320,lightIntensity:64,lightDecay:1.6,nebulaColor:[1,.95,.88],starPower:1.08,coreStops:[[0,"rgba(255,255,255,1)"],[.22,"rgba(255,252,245,0.94)"],[.5,"rgba(230,240,255,0.36)"],[.78,"rgba(200,230,255,0.06)"],[1,"rgba(210,235,255,0)"]],haloStops:[[0,"rgba(255,255,255,0.82)"],[.15,"rgba(240,250,255,0.45)"],[.4,"rgba(180,220,255,0.12)"],[.7,"rgba(170,200,255,0.03)"],[1,"rgba(190,215,255,0)"]]}},hb=Object.keys(jn);function Pm(i){let e=i>>>0||1;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Lm(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Dm(i){const e=Pm((i^Lm("star:look")^668265263)>>>0),t=hb;return t[Math.floor(e()*t.length)%t.length]}function db(i,e){const t=Pm((i^Lm("star:fx")^2246822519)>>>0);e?.id,t();const n=!1;t();const s=!0,a=(t()-.5)*.7,r=t()*Math.PI*2,o=new F(Math.sin(r)*Math.sin(a),Math.cos(a),Math.cos(r)*Math.sin(a)).normalize();return{jets:n,flare:s,axis:o,jetLen:18+t()*14,jetWidth:1.6+t()*1,jetTwist:(t()-.5)*1.2,jetAsym:.15+t()*.25}}function Im(i){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d",{colorSpace:"srgb"}),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);for(const[l,c]of i)s.addColorStop(l,c);n.fillStyle=s,n.fillRect(0,0,128,128);const a=n.getImageData(0,0,128,128),r=a.data;for(let l=0;l<r.length;l+=4){const c=r[l+3]/255,u=.2126*r[l]+.7152*r[l+1]+.0722*r[l+2],h=.5;r[l]=Math.round((u+(r[l]-u)*h)*c),r[l+1]=Math.round((u+(r[l+1]-u)*h)*c),r[l+2]=Math.round((u+(r[l+2]-u)*h)*c)}n.putImageData(a,0,0);const o=new $p(t);return o.colorSpace=Ut,o.premultiplyAlpha=!0,o}function Ga(i){return i.depthTest=!1,i.depthWrite=!1,i.blending=Xn,i.premultipliedAlpha=!0,i.transparent=!0,i.toneMapped=!1,i.userData.softDepth={uDepth:{value:null},uHasDepth:{value:0},uHullDepth:{value:null},uHasHullDepth:{value:0},uResolution:{value:new ve(1,1)},uCamNear:{value:.1},uCamFar:{value:2e3},uSoft:{value:.85},uVolOcc:{value:null},uHasVolOcc:{value:0},uVolOccScalar:{value:1}},i.onBeforeCompile=e=>{const t=i.userData.softDepth;Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("uniform float opacity;",`uniform float opacity;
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
`),i.userData.shader=e},i.customProgramCacheKey=()=>"softStarDepth:v26d",i.isSoftStarMaterial=!0,i.needsUpdate=!0,i}function Nm(i,e=1){const t=Im(i),n=Ga(new ss({map:t,blending:Xn,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}));return n.color.setScalar(e),new Al(n)}function kf(i,e,t,n=1){const s=Im(e),a=i.material,r=Ga(new ss({map:s,blending:Xn,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:n}));r.color.setScalar(t),i.material=r,a?.map&&a.map.dispose(),a?.dispose?.()}function fb(){const i=Ve?.getDepthTexture?.()||null,e=i?1:0,t=Ve?.getHullDepthTexture?.()||null,n=Ve?.getVolOccMask?.()||null,s=n?1:0,a=globalThis.__pc25LosT??Ve?.getVolOccScalar?.()??1;rt.getDrawingBufferSize(Cs);const r=Dt.near,o=Dt.far,l=Math.max(1,is*1.1),c=(u,h=!1)=>{if(!u?.isSoftStarMaterial||!u.userData?.softDepth)return;const d=u.userData.softDepth;d.uDepth.value=i,d.uHasDepth.value=e,d.uHullDepth&&(d.uHullDepth.value=t,d.uHasHullDepth.value=h&&e&&t?1:0),d.uResolution.value.copy(Cs),d.uCamNear.value=r,d.uCamFar.value=o,d.uSoft.value=l,d.uVolOcc&&(d.uVolOcc.value=n,d.uHasVolOcc.value=s,d.uVolOccScalar.value=a)};c(Pn.material,!1),c(un.material,!0),c(En.core,!1),c(En.halo,!0)}const un=Nm(jn.sun.haloStops,jn.sun.hdrHalo);un.material.opacity=jn.sun.haloOpacity;un.scale.setScalar(jn.sun.haloScale);un.position.copy(rs);un.renderOrder=10;At.add(un);const Pn=Nm(jn.sun.coreStops,jn.sun.hdrCore);Pn.scale.setScalar(jn.sun.coreScale);Pn.position.copy(rs);Pn.renderOrder=11;At.add(Pn);const gi=new _n;gi.name="StarJets";gi.visible=!1;At.add(gi);new F(0,1,0);function pb(i,e){for(;gi.children.length;){const t=gi.children.pop();t.geometry?.dispose?.(),t.material&&(t.material.map?.dispose?.(),t.material.dispose())}gi.visible=!1}let Hn=jn.sun,Ul=Hn.haloScale,is=Hn.coreScale,Eu=Hn.lightIntensity,es=!0;const qn=new kM(rt,new Yt(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight),{type:bn,samples:8}));qn.addPass(new BM(At,Dt));const Au=new GM(new Yt(1,1,{type:bn}));qn.addPass(Au);const Qt=new Oa(new ve(window.innerWidth,window.innerHeight),.16,.36,.84);Qt.bloomTintColors&&(Qt.bloomTintColors[2].setScalar(.55),Qt.bloomTintColors[3].setScalar(.12),Qt.bloomTintColors[4].setScalar(0));qn.addPass(Qt);const Ol=ib();qn.addPass(Ol);const gt=eb();qn.addPass(gt);qn.addPass(new VM);const fi=tb();qn.addPass(fi);const mb=new mm;let Ss=null,st=null,Hi=!0;const gb=Object.fromEntries(Nr.map(i=>[i,i])),Bi=new URLSearchParams(window.location.search);let Fr=Il[Bi.get("genre")]?Bi.get("genre"):"free",Ur=Nr.includes(Bi.get("layout"))?Bi.get("layout"):null,dn=Bi.get("seed")!=null?Number(Bi.get("seed"))>>>0:Math.random()*4294967295>>>0;const Bf=(Bi.get("nebula")||"").toLowerCase();let Vn=Ll.includes(Bf)?Bf:null,Li=Vn||wr(dn),Za=Dm(dn),Ni=null,Ru=null,Fh=null;const zf=(Bi.get("palette")||"").toLowerCase(),Fm=ka[zf]?zf:null;let Or=Fm||"oil";function Uh(){if(!Ve?.setLayout)return;const i=Hi&&Fh?.stars||null;Ve.setLayout(i,dn)}let Oh=.6;function kh(i=Ni,e=Hn){const t=(i?.flareMul??1)*(e?.flareBias??1);return Math.min(1.15,Math.max(.8,.7+.5*t))}let Bh=.045;function Um(i){return i?.stars?.length?i.stars.map(e=>e.gesture||"?").join(" + "):"—"}function Om(){const i=document.getElementById("model-hint"),e=document.getElementById("gesture-readout"),t=st?.getConfig?.(),n=jn[Za]||Hn,s=`${Li}/${Or}`,a=t?gb[t.layout]||t.layout:"—";if(e){const d=t?Um(t):"—",f=t?.language||"";e.textContent=`${d} · ${n.id} · ${s} · ${a}${f?" · "+f:""}`}if(!i)return;if(!t){i.textContent=`seed ${dn} · ${n.id} · ${s}${Vn?" (override)":""}`;return}const r=t.parts?.filter(d=>d.role!=="primary").map(d=>d.id).filter((d,f,g)=>g.indexOf(d)===f).join(", ")||"—",o=t.bridges?.length?` · bridge ${[...new Set(t.bridges.map(d=>d.style))].join("/")}`:"",l=t.mix||"",u=window.__starFx?" · fx flare":"",h=Ni?` · HG${Ni.hgFwd?.toFixed?.(2)??""} film${Ni.film?.toFixed?.(2)??""}`:"";i.textContent=`seed ${dn} · ${Fr}${l?" · "+l:""}${o} · parts: ${r}${u}${h}`}function Js(){const i=st?.getConfig?.();Rn(`星云缠绕 · ${Um(i)} · ${Za} · ${Li}/${Or} · seed ${dn}`,!0)}function zh(){try{const i=new URL(window.location.href);i.searchParams.set("seed",String(dn)),Vn?i.searchParams.set("nebula",Vn):i.searchParams.delete("nebula"),history.replaceState(null,"",i)}catch{}}const Er=[];let En={halo:Ga(new ss({map:un.material.map,blending:Xn,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.22})),core:Ga(new ss({map:Pn.material.map,blending:Xn,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:1}))};En.halo.color.setScalar(.8);En.core.color.setScalar(1.6);function vb(){const i=En.halo,e=En.core,t=un.material?.map,n=Pn.material?.map;En={halo:Ga(new ss({map:t,blending:Xn,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:Math.min(.35,(Hn.haloOpacity||.5)*.45)})),core:Ga(new ss({map:n,blending:Xn,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:1}))},En.halo.color.setScalar(.75),En.core.color.setScalar(Math.min(1.35,Math.max(.85,(Hn.hdrCore||2.2)*.42)));for(const s of Er)s.halo.material=En.halo,s.core.material=En.core;i?.dispose?.(),e?.dispose?.()}function km(i){for(const t of Er)At.remove(t.halo),At.remove(t.core);if(Er.length=0,!Hi||!i?.stars)return;const e=i.stars[0]?.radius||Ka;i.stars.slice(1).forEach(t=>{const n=Math.max(.22,t.radius/e*.9),s=new Al(En.halo),a=new Al(En.core);s.position.fromArray(t.center),a.position.fromArray(t.center),a.renderOrder=11,s.renderOrder=10,At.add(s),At.add(a),Er.push({halo:s,core:a,k:n})})}function Bm(i){const e=jn[i]||jn.sun;Za=e.id,Hn=e,Ul=e.haloScale,is=e.coreScale,Eu=e.lightIntensity,kf(un,e.haloStops,e.hdrHalo,e.haloOpacity),kf(Pn,e.coreStops,e.hdrCore,1),un.scale.setScalar(Ul),Pn.scale.setScalar(is),Rs.color.setHex(e.lightColor),Rs.intensity=Eu*Cm,Rs.decay=e.lightDecay;const t=e.warmth;if(Fl.color.setRGB(1,.88-.25*(1-t),.62+.3*(1-t)),Fl.intensity=1.45,Nl.color.setRGB(.35+.25*(1-t),.7,.85+.15*(1-t)),Nl.intensity=1.65,Nh.intensity=.55,Ve?.uniforms){const[n,s,a]=e.nebulaColor;Ve.uniforms.uStarColor.value.setRGB(n,s,a),Ve.uniforms.uStarPower.value=e.starPower}return gt?.uniforms?.uTint&&gt.uniforms.uTint.value.setRGB(e.nebulaColor[0],e.nebulaColor[1],e.nebulaColor[2]),vb(),e}function Hh(i=dn,{forceNebula:e=Vn}={}){const t=Bm(Dm(i));Za=t.id;const n=db(i,t);pb(),gt&&(gt.enabled=cc),window.__starFx={jets:n.jets,flare:n.flare,axis:n.axis.toArray()};let s=null;Ve?.setLookFromSeed?(s=Ve.setLookFromSeed(i,{forceLook:e,forcePalette:Fm,starLook:t}),Li=s?.look?.id||e||wr(i),Or=s?.palette?.id||Or,Ni=s?.optics||null):Ve?.setLook?(Li=e||wr(i),s=Ve.setLook(Li,{seed:i,starLook:t}),Ni=s?.optics||null):Li=e||wr(i);const a=Ni||Es[Li]||{},r=kh(a,t),o=a.grainMul??1;if(gt?.uniforms&&(gt.uniforms.uFlare.value=Oh*r,qm()||(gt.uniforms.uRays.value=0)),fi?.uniforms&&(fi.uniforms.uGrain.value=Bh*o),Ve&&Wa&&Br){const l=Ve.uniforms.uIntensity.value;Wa.value=String(l),Br.textContent=Number(l).toFixed(2)}return Rb(),Om(),{star:t,nebulaLook:Li,optics:Ni}}const qt={view:null,distance:21.84,pendingT:!1,userMoved:!1,wait:0};nn.addEventListener("start",()=>{qt.userMoved=!0});function zm(){const i=Ve?.uniforms;return i?.uStarsPos?.value?.[0]&&i?.uCenter?.value?i.uStarsPos.value[0].clone().add(i.uCenter.value):rs.clone()}function _b(){const i=[],e=st?.group;return e&&e.traverse(t=>{t.isMesh&&t.visible&&i.push(t)}),i}function xb(i=1500){const e=[],t=st?.group;if(!t)return e;const n=[];t.traverse(r=>{r.isMesh&&r.visible&&!String(r.name).startsWith("orbit_")&&n.push(r)});const s=new we,a=new F;for(const r of n){const o=r.geometry?.attributes?.position;if(!o)continue;const l=r.isInstancedMesh?r.count:1,c=Math.max(1,Math.floor(i/n.length/l)),u=Math.max(1,Math.floor(o.count/c));for(let h=0;h<l;h++){r.isInstancedMesh?(r.getMatrixAt(h,s),s.premultiply(r.matrixWorld)):s.copy(r.matrixWorld);for(let d=0;d<o.count;d+=u)e.push(a.fromBufferAttribute(o,d).applyMatrix4(s).clone())}}return e}function Vh(i={}){st?.updateOrbit?.(0),st?.group?.updateMatrixWorld?.(!0);const e=(i.seed??st?.getConfig?.()?.seed??dn)>>>0,t=Ve?.uniforms?.uBaked?.value>.5,n=xb(),s=KS({THREE:kx,seed:e,target:(i.target||nn.target).clone(),star:i.star||zm(),distance:i.distance??qt.distance,fov:i.fov??Dt.fov,aspect:Dt.aspect,occluders:_b(),transmittance:t&&Ve?.starTransmittance?a=>Ve.starTransmittance(a,0):null,starRadius:Math.max(.2,(typeof is=="number"?is:.7)*.5),hullSamples:n,fit:i.fit??qt.multiStar?{cov:.78,minDist:nn.minDistance+4,clearance:2.5}:null,contentPoints:Mb(n)});return st?.updateOrbit?.(qt.lastT||0),st?.group?.updateMatrixWorld?.(!0),s}function Mb(i){const e=i.slice(),t=Ve?.uniforms,n=t?.uStarCount?.value||0;for(let s=0;s<n;s++){const a=t.uStarsPos.value[s].clone().add(t.uCenter.value),r=Math.max(.8,(t.uR?.value||8)*(t.uStarsScale?.value?.[s]||.1)*.25);for(const o of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])e.push(a.clone().add(new F(...o).multiplyScalar(r)))}return n||e.push(zm()),e}const An={pending:!1,wait:0,cv:null,gain:null,rt:null};function Hm(){const i=Ve?.uniforms;if(!i?.uPc26Gain)return null;const e=192,t=108;An.rt||(An.rt=new Yt(e,t,{type:Cn,depthBuffer:!0}));const n={h25:i.uPc25Hue.value,h26:i.uPc26Hue.value};i.uPc25Hue.value=0,i.uPc26Hue.value=0;const s=rt.getRenderTarget(),a=new De;rt.getClearColor(a);const r=rt.getClearAlpha();rt.setRenderTarget(An.rt),rt.setClearColor(0,1),rt.clear(!0,!0,!0),rt.render(At,Dt);const o=new Float32Array(e*t*4);rt.readRenderTargetPixels(An.rt,0,0,e,t,o),rt.setRenderTarget(s),rt.setClearColor(a,r),i.uPc25Hue.value=n.h25,i.uPc26Hue.value=n.h26;const l=rt.toneMappingExposure;let c=0,u=0,h=0;for(let g=0;g<e*t;g++){const x=S=>Math.pow(Math.min(1,Math.max(0,S*l)),.45454545454545453),m=x(o[g*4]),p=x(o[g*4+1]),_=x(o[g*4+2]),y=Math.max(m,p,_),M=Math.min(m,p,_),E=y>0?(y-M)/y:0;if(y<.08||E<.15)continue;const w=y-M;let b=y===m?(p-_)/w%6:y===p?(_-m)/w+2:(m-p)/w+4;b*=Math.PI/3;const T=E*y;c+=T*Math.cos(b),u+=T*Math.sin(b),h+=T}const d=h>0?1-Math.hypot(c,u)/h:0,f=1-Math.min(1,Math.max(0,(d-.05)/.25));return i.uPc26Gain.value=f,An.cv=d,An.gain=f,{cv:d,gain:f}}function yb(){An.pending&&Ve?.uniforms?.uBaked?.value>.5&&(qt.pendingT&&!qt.userMoved||An.wait-- >0||(An.pending=!1,Hm()))}function Sb(){if(!qt.pendingT||qt.userMoved||!(Ve?.uniforms?.uBaked?.value>.5)||qt.wait-- >0)return;qt.pendingT=!1;const i=Vh();qt.view=i,Dt.position.copy(i.position),Dt.lookAt(nn.target),nn.update?.()}function bb(i,e=!1){if(!i||!e&&i.layout===Ru)return;Ru=i.layout;let t=Ka*1.4;for(const r of i.stars||[]){const o=r.center||[0,0,0];t=Math.max(t,Math.hypot(o[0]||0,o[1]||0,o[2]||0)+(r.radius||0)*1.35)}const n=(i.stars||[]).length>1,s=n?Math.max(22,t*1.9):Math.max(20,t*1.95);qt.distance=s,qt.multiStar=n,qt.userMoved=!1;const a=Vh({distance:s});Dt.position.copy(a.position),Dt.lookAt(nn.target),qt.view=a,An.pending=!0,An.wait=12,qt.pendingT=!0,qt.wait=8,nn.update?.()}function Hf(i){Fh=i||null,st&&(st._specMatsDirty=!0),km(i),Uh(),bb(i,!0),Om()}function Tb(i,e=Ka){const t=new Dn().setFromObject(i),n=t.getSize(new F),s=t.getCenter(new F),a=Math.max(n.x,n.y,n.z)||1,r=e*2/a;i.position.sub(s),i.scale.setScalar(r);const o=new _n;o.name="MegastructureRoot",o.add(i);const c=new Dn().setFromObject(o).getCenter(new F);return o.position.sub(c),o}function wb(i){i.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t){for(const s of Object.keys(n)){const a=n[s];a&&a.isTexture&&a.dispose()}n.dispose()}}})}function Vm(){Ss&&(At.remove(Ss),wb(Ss),Ss=null),st&&(At.remove(st.group),st.dispose(),st=null)}function Gs(){Vm(),Hi=!0;const i=document.getElementById("perf-mode")?.checked??!1;st=jS({radius:Ka,perfMode:i,genre:Fr,layout:Ur,seed:dn,style:Bi.get("style")==="hard"?"hard":"organic"}),At.add(st.group),st.onRebuild(Hf),Hf(st.getConfig()),Js(),Gh()}function Gh(){document.querySelectorAll("[data-genre]").forEach(i=>i.classList.toggle("active",i.dataset.genre===Fr)),document.querySelectorAll("[data-layout]").forEach(i=>i.classList.toggle("active",(i.dataset.layout||null)===(Ur||"")||!Ur&&i.dataset.layout==="auto"))}async function Wh(i){Rn(`加载模型… ${i.split("/").pop()}`),Vm(),Hi=!1,km(null),Uh(),Ru=null;try{const t=(await mb.loadAsync(i)).scene;t.traverse(n=>{if(!n.isMesh)return;n.castShadow=!1,n.receiveShadow=!1;const a=(Array.isArray(n.material)?n.material:[n.material]).map(r=>{if(!r)return r;if(r.isMeshStandardMaterial)return r.color?.setHex?.(0),r.metalness=0,r.roughness=1,r.emissive?.setHex?.(0),r.map=null,r.envMap=null,r.envMapIntensity=0,r.side=Wn,r.toneMapped=!1,r;const o=new ns({color:0,map:null,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,side:Wn,depthWrite:!0,depthTest:!0,transparent:!!r.transparent,opacity:r.opacity??1,toneMapped:!1});return r.dispose?.(),o});n.material=Array.isArray(n.material)?a:a[0]}),Ss=Tb(t,Ka),At.add(Ss),Rn(`已加载: ${i.split("/").pop()}`,!0),document.getElementById("model-hint").textContent=`当前: ${i.length>60?i.slice(0,57)+"…":i}`}catch(e){console.error(e),Rn(`加载失败，回退程序化: ${e.message||e}`),Gs()}}function Eb(){return new URLSearchParams(window.location.search).get("model")}document.getElementById("auto-rotate").addEventListener("change",i=>{nn.autoRotate=i.target.checked});const Vf=document.getElementById("exposure"),Ab=document.getElementById("exposure-val");Vf.addEventListener("input",()=>{const i=parseFloat(Vf.value);rt.toneMappingExposure=i,Ab.textContent=i.toFixed(2)});const Gm=document.getElementById("bloom-enabled"),kr=document.getElementById("bloom"),Wm=document.getElementById("bloom-val");function Xm(){es=Gm.checked,Qt.enabled=es,Qt.strength=parseFloat(kr.value),Wm.textContent=Qt.strength.toFixed(2),kr.disabled=!es}Gm.addEventListener("change",Xm);kr.addEventListener("input",()=>{Qt.strength=parseFloat(kr.value),Wm.textContent=Qt.strength.toFixed(2)});Xm();function jm(i,e,t,n){const s=document.getElementById(i),a=document.getElementById(e),r=document.getElementById(t),o=()=>{const l=s?s.checked:!0,c=a?parseFloat(a.value):1;a&&(a.disabled=!l),r&&(r.textContent=c.toFixed(2)),n(l,c)};s?.addEventListener("change",o),a?.addEventListener("input",o),o()}let cc=!0,Xh=!0;const qm=()=>document.getElementById("perf-mode")?.checked??!1,Ym=()=>{kh(),gt.uniforms.uRays.value=0};jm("flare-enabled","flare","flare-val",(i,e)=>{cc=i,gt.enabled=i,Oh=e;const t=kh();gt.uniforms.uFlare.value=e*t,Ym()});jm("grain-enabled","grain","grain-val",(i,e)=>{Xh=i,fi.enabled=i,Bh=e;const t=Ni?.grainMul??1;fi.uniforms.uGrain.value=e*t});const Wa=document.getElementById("nebula"),Br=document.getElementById("nebula-val");Wa.addEventListener("input",()=>{const i=parseFloat(Wa.value);Ve?.setIntensity(i),Br.textContent=i.toFixed(2)});function Rb(){if(document.querySelectorAll("#nebula-look-row [data-nebula]").forEach(e=>{const t=e.dataset.nebula,n=t==="auto"?!Vn:Vn===t;e.classList.toggle("active",n)}),!Ve||!Wa||!Br)return;const i=Ve.uniforms.uIntensity.value;Wa.value=String(i),Br.textContent=Number(i).toFixed(2)}function Cb(i,{pushUrl:e=!0}={}){i==="auto"?Vn=null:Ll.includes(i)?Vn=i:Vn=null,Hh(dn,{forceNebula:Vn}),e&&zh(),Js()}document.getElementById("nebula-look-row")?.addEventListener("click",i=>{const e=i.target.closest("[data-nebula]");e&&Cb(e.dataset.nebula)});const uc=document.getElementById("perf-mode");function Km(){const i=uc?.checked?4:8;for(const e of[qn.renderTarget1,qn.renderTarget2])e&&e.samples!==i&&(e.samples=i,e.dispose())}Km();function Zm(){if(Km(),!Ve)return;const i=uc.checked;Ve.setQuality(i),st&&st.setPerfMode(i),Ym()}uc.addEventListener("change",Zm);document.getElementById("use-procedural")?.addEventListener("click",()=>{Gs()});document.getElementById("genre-row")?.addEventListener("click",i=>{const e=i.target.closest("[data-genre]");e&&(Fr=e.dataset.genre,Gh(),Hi&&st?.setGenre?(st.setGenre(Fr),Js()):Gs())});document.getElementById("layout-row")?.addEventListener("click",i=>{const e=i.target.closest("[data-layout]");e&&(Ur=e.dataset.layout==="auto"?null:e.dataset.layout,Gh(),Hi&&st?.setLayout?(st.setLayout(Ur),Js()):Gs())});document.getElementById("reroll-kitbash")?.addEventListener("click",()=>{dn=Math.random()*4294967295>>>0,Vn=null,Hi&&st?.reroll?st.reroll(dn):Gs(),Hh(dn,{forceNebula:null}),zh(),Js()});const Cu=document.getElementById("model-file");document.getElementById("pick-model").addEventListener("click",()=>Cu.click());Cu.addEventListener("change",()=>{const i=Cu.files?.[0];if(!i)return;const e=URL.createObjectURL(i);Wh(e)});let Ar=0;window.addEventListener("dragenter",i=>{i.preventDefault(),Ar++,Ih.classList.remove("hidden")});window.addEventListener("dragleave",i=>{i.preventDefault(),Ar=Math.max(0,Ar-1),Ar===0&&Ih.classList.add("hidden")});window.addEventListener("dragover",i=>i.preventDefault());window.addEventListener("drop",i=>{i.preventDefault(),Ar=0,Ih.classList.add("hidden");const e=i.dataTransfer?.files?.[0];if(!e)return;if(!/\.(glb|gltf)$/i.test(e.name)&&!e.type.includes("gltf")){Rn("请拖入 .glb / .gltf 文件");return}const t=URL.createObjectURL(e);Wh(t)});function $m(){const i=window.innerWidth,e=window.innerHeight;Dt.aspect=i/e,Dt.updateProjectionMatrix(),rt.setPixelRatio(Math.min(window.devicePixelRatio||1,Rm)),rt.setSize(i,e),qn.setSize(i,e),Qt.setSize(i,e),rt.getDrawingBufferSize(Cs),fi.uniforms.uRes.value.copy(Cs)}const Cs=new ve;window.addEventListener("resize",$m);$m();let nu=0,Gf=performance.now(),ko=[],Wf=!1,Pu=0,Lu=0;const Pb=new wh;function Lb(i){nu++;const e=i-Gf;if(e>=500){const t=nu*1e3/e;if(nu=0,Gf=i,rb.textContent=t.toFixed(1),ob.textContent=Pu.toLocaleString(),lb.textContent=String(Lu),performance.memory?Uf.textContent=`${(performance.memory.usedJSHeapSize/(1024*1024)).toFixed(1)} MB`:Uf.textContent="n/a",!Wf)if(ko.push(t),i>=5e3){const n=ko.reduce((s,a)=>s+a,0)/ko.length;Of.textContent=n.toFixed(1),console.log(`[nebula-tripo-demo] Average FPS after 5s idle orbit: ${n.toFixed(2)} (${ko.length} samples, tris=${Pu}, draws=${Lu}, bloom=${es}, flare=${cc}, grain=${Xh}, perfMode=${uc.checked}, procedural=${Hi})`),Wf=!0}else Of.textContent="…"}}let Xf=[],jf=999;const qf=new De;function Db(){if(++jf>30){jf=0;const e=new Set;(st?.group||Ss)?.traverse?.(t=>{const n=t.material?.userData?.starRim;n&&e.add(n)}),Xf=[...e]}qf.copy(Rs.color).lerp(new De(1,1,1),.55);const i=Math.max(.35,Math.min(1,typeof Di=="number"?Di:1));for(const e of Xf)e.uStarPos.value.copy(rs),e.uRimCol.value.copy(qf),e.uRimStr.value=i}let Di=1,Yf=1,Kf=0,Jm=1,iu=0;function Qm(){requestAnimationFrame(Qm);const i=Pb.getElapsedTime(),e=performance.now();rt.info.reset(),Ve?.update(i,Dt),st?.updateOrbit?.(i),qt.lastT=i,Sb(),yb(),iu++;const t=(st?.getConfig?.()?.stars?.length||1)>1,n=1+.036*Math.sin(i*1.7);(!t||iu%4===0)&&(Yf=Ve?.starTransmittance?Ve.starTransmittance(Dt.position,0):1);{let b=(e-Kf)/1e3;Kf=e,b>0||(b=1/60),b=Math.min(b,.1);const T=typeof window.__pc25LosTau=="number"?window.__pc25LosTau:.32,S=T>0?1-Math.exp(-b/T):1;Di+=(Yf-Di)*S,globalThis.__pc25LosT=Di}Jm=1;const s=Di,a=2.4*(1-Math.exp(-(Hn.hdrCore||2)/2)),r=1.15*(1-Math.exp(-(Hn.hdrHalo||.95)/1)),l=(Ve?.uniforms?.uDensScale?.value||1)>1.6,c=Di,u=Math.max(0,Math.min(1,c)),h=Math.pow(Math.max(u,l?.14:.2),l?.62:.34);Ve?.uniforms?.uStructGlow&&(Ve.uniforms.uStructGlow.value=h),Ve?.uniforms?.uStarVis&&(Ve.uniforms.uStarVis.value=u);const d=gt?.uniforms?.uFlareTLo?.value??.04,f=gt?.uniforms?.uFlareTHi?.value??.12,g=Math.min(1,Math.max(0,(c-d)/Math.max(f-d,1e-4))),x=g*g*(3-2*g),m=Math.pow(l?.14:.2,l?.62:.34),p=m+(1-m)*x,_=p;Pn.material.color.setScalar(a*Math.max(.18,_)),un.material.color.setScalar(r*Math.max(.22,_)*1.35);const y=1.28+1.05*p;if(un.material.opacity=Math.min(.95,(Hn.haloOpacity||.28)*y*Math.max(.28,_)),Pn.visible=_>.004,un.visible=_>.012&&un.material.opacity>.006,gt?.uniforms?.uOcclusion&&(gt.uniforms.uOcclusion.value=c,gt.uniforms.uStructOcc.value=1),gt?.uniforms&&(gt.uniforms.uRays.value=0,qm()&&gt.uniforms.uDirt&&(gt.uniforms.uDirt.value=0),t&&(gt.uniforms.uDirt&&(gt.uniforms.uDirt.value=Math.min(gt.uniforms.uDirt.value,.25)),gt.uniforms.uFlare&&(gt.uniforms.uFlare.value=Math.min(gt.uniforms.uFlare.value,Oh*.75)))),es){const b=t?.28:1;Qt.strength=parseFloat(kr.value)*(.5+1.35*h)*b,Qt.threshold!=null&&(Qt.threshold=.78-.28*h),Qt.radius!=null&&(Qt.radius=(t?.16:.24)+.08*h)}fi?.uniforms&&t&&(fi.uniforms.uGrain.value=Math.min(fi.uniforms.uGrain.value,Bh*.35)),Pn.scale.setScalar(is*n);const M=Math.min(Math.max(Ul*(1.12+.58*p),.95),1.72);un.scale.setScalar(M*(1+.004*Math.sin(i*1.7)));const E=l?.97:1,w=Math.max(.08,(.2+.5*Math.max(u,.05))*E);if(Rs.intensity=Eu*Cm*n*w,Nh.intensity=(.18+.22*Math.max(u,.15))*E,!t||iu%2===0)for(const b of Er)b.core.scale.setScalar(is*b.k*n),b.halo.scale.setScalar(Ul*b.k*(1+.03*Math.sin(i*1.7+1))),b.core.material&&(b.core.material.opacity=_),b.halo.material&&(b.halo.material.opacity=Math.min(.4,(Hn.haloOpacity||.5)*.52)*Math.max(.06,_)),b.core.visible=_>.015,b.halo.visible=_>.06;if(gi.visible=!1,gi.visible){const T=(.88+.12*Math.sin(i*2.1))*(.5+.45*s);for(const S of gi.userData.mats||[])S.opacity=(S._baseOpacity??.85)*T}if(nn.update(),Ve?.ensureVolOccMask?.(rt,Dt),Ve?.ensureDepth?.(rt,At,Dt),fb(),es||cc||Xh){rt.getDrawingBufferSize(Cs);const b=Ve?.getDepthTexture?.()||null;sb(Ol,b,Au.renderTarget.texture),Ol.enabled=es,Au.enabled=es,Db(),ab(gt,Dt,rs,Cs.x,Cs.y,{depthTex:b,volOccTex:Ve?.getVolOccMask?.()||null,hullDepthTex:Ve?.getHullDepthTexture?.()||null,volOccScalar:Di,coreRadius:is*.5}),fi.uniforms.uTime.value=i,qn.render()}else rt.render(At,Dt);Pu=rt.info.render.triangles,Lu=rt.info.render.calls,Lb(e)}Rn("初始化…");Bm(Za);zh();const Zf=Eb();try{Zf?Wh(Zf).catch(i=>{console.error(i);try{Gs()}catch(e){console.error(e)}}):Gs()}catch(i){console.error(i),Rn(`巨构创建失败: ${i.message||i}`)}Qm();window.__nebulaDemo={camera:Dt,controls:nn,scene:At,starHalo:un,starCore:Pn,jetGroup:gi,bloomPass:Qt,bloomMetalKillPass:Ol,flarePass:gt,renderer:rt,composer:qn,starPos:rs,getStarOcc:()=>Di,getStructOcc:()=>Jm,getConfig:()=>st?.getConfig?.(),getHeroView:i=>Vh(i),getHeroMeta:()=>qt.view?.meta||null,getHueMeas:()=>({cv:An.cv,gain:An.gain}),measureBaseHueSpread:()=>Hm(),getNebula:()=>Ve,getStarFx:()=>window.__starFx};requestAnimationFrame(()=>{setTimeout(()=>{ub().then(()=>{Ve&&Ve.uniforms.uStarPos.value.copy(rs),st?.group&&st.group.traverse(i=>{const e=i.material?.userData?.starRim;e?.uStarPos&&e.uStarPos.value.copy(rs)}),Zm(),Js()}).catch(i=>{console.error(i),Rn(`星云加载失败: ${i.message||i}`)})},0)});
