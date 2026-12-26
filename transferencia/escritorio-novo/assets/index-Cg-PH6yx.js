(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="171",fs={ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ku=0,Kl=1,zu=2,Rh=1,Ch=2,Wn=3,fi=0,ke=1,yn=2,Kn=0,ps=1,Ln=2,Zl=3,Jl=4,Hu=5,Di=100,Gu=101,Vu=102,Wu=103,Xu=104,qu=200,$u=201,ju=202,Yu=203,Mo=204,yo=205,Ku=206,Zu=207,Ju=208,Qu=209,td=210,ed=211,nd=212,id=213,sd=214,So=0,bo=1,Eo=2,vs=3,To=4,wo=5,Ao=6,Ro=7,xl=0,rd=1,ad=2,ui=0,Ph=1,Dh=2,Lh=3,Ml=4,od=5,Ih=6,Uh=7,Nh=300,xs=301,Ms=302,Co=303,Po=304,fa=306,ra=1e3,Ii=1001,Do=1002,Tn=1003,ld=1004,hr=1005,In=1006,Ma=1007,Ui=1008,Jn=1009,Fh=1010,Oh=1011,Ks=1012,yl=1013,Oi=1014,$n=1015,Un=1016,Sl=1017,bl=1018,ys=1020,Bh=35902,kh=1021,zh=1022,Sn=1023,Hh=1024,Gh=1025,ms=1026,Ss=1027,Vh=1028,El=1029,Wh=1030,Tl=1031,wl=1033,jr=33776,Yr=33777,Kr=33778,Zr=33779,Lo=35840,Io=35841,Uo=35842,No=35843,Fo=36196,Oo=37492,Bo=37496,ko=37808,zo=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,qo=37815,$o=37816,jo=37817,Yo=37818,Ko=37819,Zo=37820,Jo=37821,Jr=36492,Qo=36494,tl=36495,Xh=36283,el=36284,nl=36285,il=36286,cd=3200,hd=3201,Al=0,ud=1,hi="",$e="srgb",bs="srgb-linear",aa="linear",Qt="srgb",Gi=7680,Ql=519,dd=512,fd=513,pd=514,qh=515,md=516,gd=517,_d=518,vd=519,tc=35044,ec="300 es",jn=2e3,oa=2001;class ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],js=Math.PI/180,sl=180/Math.PI;function ir(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function ya(i,t,e){return(1-e)*i+e*t}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Md={DEG2RAD:js};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],T=s[1],E=s[4],S=s[7],L=s[2],A=s[5],R=s[8];return r[0]=a*_+o*T+c*L,r[3]=a*m+o*E+c*A,r[6]=a*f+o*S+c*R,r[1]=l*_+h*T+u*L,r[4]=l*m+h*E+u*A,r[7]=l*f+h*S+u*R,r[2]=d*_+p*T+g*L,r[5]=d*m+p*E+g*A,r[8]=d*f+p*S+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sa=new Ot;function $h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=la("canvas");return i.style.display="block",i}const nc={};function cs(i){i in nc||(nc[i]=!0,console.warn(i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ed(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ic=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const $t=Td();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vi;class wd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=la("canvas")),Vi.width=t.width,Vi.height=t.height;const n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=la("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ad=0;class jh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rd=0;class ze extends ki{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Ii,s=Ii,r=In,a=Ui,o=Sn,c=Jn,l=ze.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ir(),this.name="",this.source=new jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Nh;ze.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,s=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,S=(p+1)/2,L=(f+1)/2,A=(h+d)/4,R=(u+_)/4,D=(g+m)/4;return E>S&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=R/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=D/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-_)/T,this.z=(d-h)/T,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends Cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yh extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-o;const f=c*d+l*p+h*g+u*_,T=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const L=Math.sqrt(E),A=Math.atan2(L,f*T);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const S=o*T;if(c=c*m+d*S,l=l*m+p*S,h=h*m+g*S,u=u*m+_*S,m===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ea.copy(this).projectOnVector(t),this.sub(Ea)}reflect(t){return this.sub(Ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ea=new P,rc=new Qn;class sr{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),dr.subVectors(this.max,Ns),Wi.subVectors(t.a,Ns),Xi.subVectors(t.b,Ns),qi.subVectors(t.c,Ns),ei.subVectors(Xi,Wi),ni.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-Mi.z,Mi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,Mi.z,0,-Mi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-Mi.y,Mi.x,0];return!Ta(e,Wi,Xi,qi,dr)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Wi,Xi,qi,dr))?!1:(fr.crossVectors(ei,ni),e=[fr.x,fr.y,fr.z],Ta(e,Wi,Xi,qi,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new P,new P,new P,new P,new P,new P,new P,new P],_n=new P,ur=new sr,Wi=new P,Xi=new P,qi=new P,ei=new P,ni=new P,Mi=new P,Ns=new P,dr=new P,fr=new P,yi=new P;function Ta(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Dd=new sr,Fs=new P,wa=new P;class rr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(wa)),this.expandByPoint(Fs.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new P,Aa=new P,pr=new P,ii=new P,Ra=new P,mr=new P,Ca=new P;class ar{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Aa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=ii.dot(this.direction),c=-ii.dot(pr),l=ii.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(pr,d),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Ra.subVectors(e,t),mr.subVectors(n,t),Ca.crossVectors(Ra,mr);let a=this.direction.dot(Ca),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);const c=o*this.direction.dot(mr.crossVectors(ii,mr));if(c<0)return null;const l=o*this.direction.dot(Ra.cross(ii));if(l<0||c+l>a)return null;const h=-o*ii.dot(Ca);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,g,_,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,_,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Id)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),si.crossVectors(n,Qe),si.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),si.crossVectors(n,Qe)),si.normalize(),gr.crossVectors(Qe,si),s[0]=si.x,s[4]=gr.x,s[8]=Qe.x,s[1]=si.y,s[5]=gr.y,s[9]=Qe.y,s[2]=si.z,s[6]=gr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],T=n[3],E=n[7],S=n[11],L=n[15],A=s[0],R=s[4],D=s[8],y=s[12],v=s[1],C=s[5],H=s[9],V=s[13],K=s[2],Q=s[6],J=s[10],F=s[14],G=s[3],st=s[7],ot=s[11],gt=s[15];return r[0]=a*A+o*v+c*K+l*G,r[4]=a*R+o*C+c*Q+l*st,r[8]=a*D+o*H+c*J+l*ot,r[12]=a*y+o*V+c*F+l*gt,r[1]=h*A+u*v+d*K+p*G,r[5]=h*R+u*C+d*Q+p*st,r[9]=h*D+u*H+d*J+p*ot,r[13]=h*y+u*V+d*F+p*gt,r[2]=g*A+_*v+m*K+f*G,r[6]=g*R+_*C+m*Q+f*st,r[10]=g*D+_*H+m*J+f*ot,r[14]=g*y+_*V+m*F+f*gt,r[3]=T*A+E*v+S*K+L*G,r[7]=T*R+E*C+S*Q+L*st,r[11]=T*D+E*H+S*J+L*ot,r[15]=T*y+E*V+S*F+L*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+_*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],T=u*m*l-_*d*l+_*c*p-o*m*p-u*c*f+o*d*f,E=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,S=h*_*l-g*u*l+g*o*p-a*_*p-h*o*f+a*u*f,L=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,A=e*T+n*E+s*S+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=T*R,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*f+n*c*f)*R,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*R,t[4]=E*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*R,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*R,t[8]=S*R,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*R,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*R,t[12]=L*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,T=c*l,E=c*h,S=c*u,L=n.x,A=n.y,R=n.z;return s[0]=(1-(_+f))*L,s[1]=(p+S)*L,s[2]=(g-E)*L,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(d+f))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+E)*R,s[9]=(m-T)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const l=1/r,h=1/a,u=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=jn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===jn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===oa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h;let g,_;if(o===jn)g=(a+r)*u,_=-2*u;else if(o===oa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $i=new P,vn=new ne,Ld=new P(0,0,0),Id=new P(1,1,1),si=new P,gr=new P,Qe=new P,ac=new ne,oc=new Qn;class an{constructor(t=0,e=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oc.setFromEuler(this),this.setFromQuaternion(oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const lc=new P,ji=new Qn,kn=new ne,_r=new P,Os=new P,Nd=new P,Fd=new Qn,cc=new P(1,0,0),hc=new P(0,1,0),uc=new P(0,0,1),dc={type:"added"},Od={type:"removed"},Yi={type:"childadded",child:null},Pa={type:"childremoved",child:null};class ye extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new P,e=new an,n=new Qn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ot}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(cc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return lc.copy(t).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Os,_r,this.up):kn.lookAt(_r,Os,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(kn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new P(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new P,zn=new P,Da=new P,Hn=new P,Ki=new P,Zi=new P,fc=new P,La=new P,Ia=new P,Ua=new P,Na=new ee,Fa=new ee,Oa=new ee;class un{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),zn.subVectors(n,e),Da.subVectors(t,e);const a=xn.dot(xn),o=xn.dot(zn),c=xn.dot(Da),l=zn.dot(zn),h=zn.dot(Da),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Na.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Na.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Na,r.x),a.addScaledVector(Fa,r.y),a.addScaledVector(Oa,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),zn.subVectors(t,e),xn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),xn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ki.subVectors(s,n),Zi.subVectors(r,n),La.subVectors(t,n);const c=Ki.dot(La),l=Zi.dot(La);if(c<=0&&l<=0)return e.copy(n);Ia.subVectors(t,s);const h=Ki.dot(Ia),u=Zi.dot(Ia);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ki,a);Ua.subVectors(t,r);const p=Ki.dot(Ua),g=Zi.dot(Ua);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Zi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return fc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(fc,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Ki,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=xd(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return $t.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Gt(Ue.r*255,0,255))*65536+Math.round(Gt(Ue.g*255,0,255))*256+Math.round(Gt(Ue.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=$e){$t.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(vr);const n=ya(ri.h,vr.h,e),s=ya(ri.s,vr.s,e),r=ya(ri.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Ut;Ut.NAMES=Kh;let Bd=0;class gi extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=ps,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=yo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ye extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new P,xr=new xt;class Ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}}class Zh extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jh extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kd=0;const cn=new ne,ka=new ye,Ji=new P,tn=new sr,Bs=new sr,Te=new P;class Re extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($h(t)?Jh:Zh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return ka.lookAt(t),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(tn.min,Bs.min),tn.expandByPoint(Te),Te.addVectors(tn.max,Bs.max),tn.expandByPoint(Te)):(tn.expandByPoint(Bs.min),tn.expandByPoint(Bs.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Te.fromBufferAttribute(o,l),c&&(Ji.fromBufferAttribute(t,l),Te.add(Ji)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new P,c[D]=new P;const l=new P,h=new P,u=new P,d=new xt,p=new xt,g=new xt,_=new P,m=new P;function f(D,y,v){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[D].add(_),o[y].add(_),o[v].add(_),c[D].add(m),c[y].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,y=T.length;D<y;++D){const v=T[D],C=v.start,H=v.count;for(let V=C,K=C+H;V<K;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const E=new P,S=new P,L=new P,A=new P;function R(D){L.fromBufferAttribute(s,D),A.copy(L);const y=o[D];E.copy(y),E.sub(L.multiplyScalar(L.dot(y))).normalize(),S.crossVectors(A,y);const C=S.dot(c[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,C)}for(let D=0,y=T.length;D<y;++D){const v=T[D],C=v.start,H=v.count;for(let V=C,K=C+H;V<K;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pc=new ne,Si=new ar,Mr=new rr,mc=new P,yr=new P,Sr=new P,br=new P,za=new P,Er=new P,gc=new P,Tr=new P;class Yt extends ye{constructor(t=new Re,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(za.fromBufferAttribute(u,t),a?Er.addScaledVector(za,h):Er.addScaledVector(za.sub(e),h))}e.add(Er)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Mr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Mr,mc)===null||Si.origin.distanceToSquared(mc)>(t.far-t.near)**2))&&(pc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(pc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=T,L=E;S<L;S+=3){const A=o.getX(S),R=o.getX(S+1),D=o.getX(S+2);s=wr(this,f,t,n,l,h,u,A,R,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const T=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=wr(this,a,t,n,l,h,u,T,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=T,L=E;S<L;S+=3){const A=S,R=S+1,D=S+2;s=wr(this,f,t,n,l,h,u,A,R,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const T=m,E=m+1,S=m+2;s=wr(this,a,t,n,l,h,u,T,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function zd(i,t,e,n,s,r,a,o){let c;if(t.side===ke?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===fi,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Tr);return l<e.near||l>e.far?null:{distance:l,point:Tr.clone(),object:i}}function wr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,yr),i.getVertexPosition(c,Sr),i.getVertexPosition(l,br);const h=zd(i,t,e,n,yr,Sr,br,gc);if(h){const u=new P;un.getBarycoord(gc,yr,Sr,br,u),s&&(h.uv=un.getInterpolatedAttribute(s,o,c,l,u,new xt)),r&&(h.uv1=un.getInterpolatedAttribute(r,o,c,l,u,new xt)),a&&(h.normal=un.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new P,materialIndex:0};un.getNormal(yr,Sr,br,d.normal),h.face=d,h.barycoord=u}return h}class zi extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(_,m,f,T,E,S,L,A,R,D,y){const v=S/R,C=L/D,H=S/2,V=L/2,K=A/2,Q=R+1,J=D+1;let F=0,G=0;const st=new P;for(let ot=0;ot<J;ot++){const gt=ot*C-V;for(let Pt=0;Pt<Q;Pt++){const Ht=Pt*v-H;st[_]=Ht*T,st[m]=gt*E,st[f]=K,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[f]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Pt/R),u.push(1-ot/D),F+=1}}for(let ot=0;ot<D;ot++)for(let gt=0;gt<R;gt++){const Pt=d+gt+Q*ot,Ht=d+gt+Q*(ot+1),tt=d+(gt+1)+Q*(ot+1),at=d+(gt+1)+Q*ot;c.push(Pt,Ht,at),c.push(Ht,tt,at),G+=6}o.addGroup(p,G,y),p+=G,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Es(i[e]);for(const s in n)t[s]=n[s]}return t}function Hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Zs={clone:Es,merge:Be};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tu extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new P,_c=new xt,vc=new xt;class sn extends tu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,_c,vc),e.subVectors(vc,_c)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class Wd extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Qi,ts,t,e);s.layers=this.layers,this.add(s);const r=new sn(Qi,ts,t,e);r.layers=this.layers,this.add(r);const a=new sn(Qi,ts,t,e);a.layers=this.layers,this.add(a);const o=new sn(Qi,ts,t,e);o.layers=this.layers,this.add(o);const c=new sn(Qi,ts,t,e);c.layers=this.layers,this.add(c);const l=new sn(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eu extends ze{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xd extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Kn});r.uniforms.tEquirect.value=e;const a=new Yt(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=In),new Wd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Cl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qd extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ha=new P,$d=new P,jd=new Ot;class ci{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ha.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new rr,Ar=new P;class Pl{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],T=s[13],E=s[14],S=s[15];if(n[0].setComponents(c-r,d-l,m-p,S-f).normalize(),n[1].setComponents(c+r,d+l,m+p,S+f).normalize(),n[2].setComponents(c+a,d+h,m+g,S+T).normalize(),n[3].setComponents(c-a,d-h,m-g,S-T).normalize(),n[4].setComponents(c-o,d-u,m-_,S-E).normalize(),e===jn)n[5].setComponents(c+o,d+u,m+_,S+E).normalize();else if(e===oa)n[5].setComponents(o,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nu extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ca=new P,ha=new P,xc=new ne,ks=new ar,Rr=new rr,Ga=new P,Mc=new P;class Yd extends ye{constructor(t=new Re,e=new nu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ca.fromBufferAttribute(e,s-1),ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ca.distanceTo(ha);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;xc.copy(s).invert(),ks.copy(t.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const f=h.getX(_),T=h.getX(_+1),E=Cr(this,t,ks,c,f,T);E&&e.push(E)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Cr(this,t,ks,c,_,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const f=Cr(this,t,ks,c,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=Cr(this,t,ks,c,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Cr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(ca.fromBufferAttribute(a,s),ha.fromBufferAttribute(a,r),e.distanceSqToSegment(ca,ha,Ga,Mc)>n)return;Ga.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ga);if(!(c<t.near||c>t.far))return{distance:c,point:Mc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const yc=new P,Sc=new P;class Kd extends Yd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yc.fromBufferAttribute(e,s),Sc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yc.distanceTo(Sc);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dl extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new ne,rl=new ar,Pr=new rr,Dr=new P;class iu extends ye{constructor(t=new Re,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;bc.copy(s).invert(),rl.copy(t.ray).applyMatrix4(bc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const m=l.getX(g);Dr.fromBufferAttribute(u,m),Ec(Dr,m,c,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Dr.fromBufferAttribute(u,g),Ec(Dr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ec(i,t,e,n,s,r,a){const o=rl.distanceSqToPoint(i);if(o<e){const c=new P;rl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class me extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}class su extends ze{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ru extends ze{constructor(t,e,n,s,r,a,o,c,l,h=ms){if(h!==ms&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ms&&(n=Oi),n===void 0&&h===Ss&&(n=ys),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Cs extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;T(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(p,2));function T(){const S=new P,L=new P;let A=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const y=[],v=D/r,C=v*(e-t)+t;for(let H=0;H<=s;H++){const V=H/s,K=V*c+o,Q=Math.sin(K),J=Math.cos(K);L.x=C*Q,L.y=-v*n+m,L.z=C*J,u.push(L.x,L.y,L.z),S.set(Q,R,J).normalize(),d.push(S.x,S.y,S.z),p.push(V,1-v),y.push(g++)}_.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){const v=_[y][D],C=_[y+1][D],H=_[y+1][D+1],V=_[y][D+1];(t>0||y!==0)&&(h.push(v,C,V),A+=3),(e>0||y!==r-1)&&(h.push(C,H,V),A+=3)}l.addGroup(f,A,0),f+=A}function E(S){const L=g,A=new xt,R=new P;let D=0;const y=S===!0?t:e,v=S===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const C=g;for(let H=0;H<=s;H++){const K=H/s*c+o,Q=Math.cos(K),J=Math.sin(K);R.x=y*J,R.y=m*v,R.z=y*Q,u.push(R.x,R.y,R.z),d.push(0,v,0),A.x=Q*.5+.5,A.y=J*.5*v+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){const V=L+H,K=C+H;S===!0?h.push(K,K+1,V):h.push(K+1,K,V),D+=3}l.addGroup(f,D,S===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pa extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){const E=new P,S=new P,L=new P;for(let A=0;A<e.length;A+=3)p(e[A+0],E),p(e[A+1],S),p(e[A+2],L),c(E,S,L,T)}function c(T,E,S,L){const A=L+1,R=[];for(let D=0;D<=A;D++){R[D]=[];const y=T.clone().lerp(S,D/A),v=E.clone().lerp(S,D/A),C=A-D;for(let H=0;H<=C;H++)H===0&&D===A?R[D][H]=y:R[D][H]=y.clone().lerp(v,H/C)}for(let D=0;D<A;D++)for(let y=0;y<2*(A-D)-1;y++){const v=Math.floor(y/2);y%2===0?(d(R[D][v+1]),d(R[D+1][v]),d(R[D][v])):(d(R[D][v+1]),d(R[D+1][v+1]),d(R[D+1][v]))}}function l(T){const E=new P;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(T),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){const T=new P;for(let E=0;E<r.length;E+=3){T.x=r[E+0],T.y=r[E+1],T.z=r[E+2];const S=m(T)/2/Math.PI+.5,L=f(T)/Math.PI+.5;a.push(S,1-L)}g(),u()}function u(){for(let T=0;T<a.length;T+=6){const E=a[T+0],S=a[T+2],L=a[T+4],A=Math.max(E,S,L),R=Math.min(E,S,L);A>.9&&R<.1&&(E<.2&&(a[T+0]+=1),S<.2&&(a[T+2]+=1),L<.2&&(a[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function p(T,E){const S=T*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function g(){const T=new P,E=new P,S=new P,L=new P,A=new xt,R=new xt,D=new xt;for(let y=0,v=0;y<r.length;y+=9,v+=6){T.set(r[y+0],r[y+1],r[y+2]),E.set(r[y+3],r[y+4],r[y+5]),S.set(r[y+6],r[y+7],r[y+8]),A.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),D.set(a[v+4],a[v+5]),L.copy(T).add(E).add(S).divideScalar(3);const C=m(L);_(A,v+0,T,C),_(R,v+2,E,C),_(D,v+4,S,C)}}function _(T,E,S,L){L<0&&T.x===1&&(a[E]=T.x-1),S.x===0&&S.z===0&&(a[E]=L/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function f(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.vertices,t.indices,t.radius,t.details)}}const Lr=new P,Ir=new P,Va=new P,Ur=new un;class Zd extends Re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(js*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:f}=Ur;if(_.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),Ur.getNormal(Va),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let T=0;T<3;T++){const E=(T+1)%3,S=u[T],L=u[E],A=Ur[h[T]],R=Ur[h[E]],D=`${S}_${L}`,y=`${L}_${S}`;y in d&&d[y]?(Va.dot(d[y].normal)<=r&&(p.push(A.x,A.y,A.z),p.push(R.x,R.y,R.z)),d[y]=null):D in d||(d[D]={index0:l[T],index1:l[E],normal:Va.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Lr.fromBufferAttribute(o,_),Ir.fromBufferAttribute(o,m),p.push(Lr.x,Lr.y,Lr.z),p.push(Ir.x,Ir.y,Ir.z)}this.setAttribute("position",new ce(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Js extends pa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class Ll extends pa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ll(t.radius,t.detail)}}class wn extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const T=f*d-a;for(let E=0;E<l;E++){const S=E*u-r;g.push(S,-T,0),_.push(0,0,1),m.push(E/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<o;T++){const E=T+l*f,S=T+l*(f+1),L=T+1+l*(f+1),A=T+1+l*f;p.push(E,S,A),p.push(S,L,A)}this.setIndex(p),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qs extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new P,d=new P,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const T=[],E=f/n;let S=0;f===0&&a===0?S=.5/e:f===n&&c===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){const A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+S,1-E),T.push(l++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){const E=h[f][T+1],S=h[f][T],L=h[f+1][T],A=h[f+1][T+1];(f!==0||a>0)&&p.push(E,S,A),(f!==n-1||c<Math.PI)&&p.push(S,L,A)}this.setIndex(p),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ts extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(_,m,T),a.push(m,f,T)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jd extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qd extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ma extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tf extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ef extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Il extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nf extends Il{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wa=new ne,Tc=new P,wc=new P;class au{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ac=new ne,zs=new P,Xa=new P;class sf extends au{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(zs),Xa.copy(n.position),Xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xa),n.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac)}}class rf extends Il{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ul extends tu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class af extends au{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class of extends Il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ou{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Rc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rc(){return performance.now()}const Cc=new ne;class cf{constructor(t,e,n=0,s=1/0){this.ray=new ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cc),this}intersectObject(t,e=!0,n=[]){return al(t,this,n,e),n.sort(Pc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)al(t[s],this,n,e);return n.sort(Pc),n}}function Pc(i,t){return i.distance-t.distance}function al(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)al(r[a],t,e,!0)}}class Dc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Gt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hf extends ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Lc(i,t,e,n){const s=uf(n);switch(e){case kh:return i*t;case Hh:return i*t;case Gh:return i*t*2;case Vh:return i*t/s.components*s.byteLength;case El:return i*t/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case jr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:case No:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case Uo:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jr:case Qo:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xh:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uf(i){switch(i){case Jn:case Fh:return{byteLength:1,components:1};case Ks:case Oh:case Un:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case Oi:case yl:case $n:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function df(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:_f,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:Mf,batching_pars_vertex:yf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:Ef,bsdfs:Tf,iridescence_fragment:wf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Df,color_fragment:Lf,color_pars_fragment:If,color_pars_vertex:Uf,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:kf,displacementmap_vertex:zf,emissivemap_fragment:Hf,emissivemap_pars_fragment:Gf,colorspace_fragment:Vf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:$f,envmap_pars_vertex:jf,envmap_physical_pars_fragment:rp,envmap_vertex:Yf,fog_vertex:Kf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:Mp,map_particle_fragment:yp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Tp,morphcolor_vertex:wp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Dp,normal_pars_fragment:Lp,normal_pars_vertex:Ip,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:zp,packing:Hp,premultiplied_alpha_fragment:Gp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:vm,depth_frag:xm,distanceRGBA_vert:Mm,distanceRGBA_frag:ym,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:Em,linedashed_frag:Tm,meshbasic_vert:wm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Dm,meshnormal_vert:Lm,meshnormal_frag:Im,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Hm,shadow_vert:Gm,shadow_frag:Vm,sprite_vert:Wm,sprite_frag:Xm},ht={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Dn={basic:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Be([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Be([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Be([ht.points,ht.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Be([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Be([ht.common,ht.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Be([ht.sprite,ht.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Be([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Be([ht.lights,ht.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Dn.physical={uniforms:Be([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Nr={r:0,b:0,g:0},Ei=new an,qm=new ne;function $m(i,t,e,n,s,r,a){const o=new Ut(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?e:t).get(S)),S}function _(E){let S=!1;const L=g(E);L===null?f(o,c):L&&L.isColor&&(f(L,1),S=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){const L=g(S);L&&(L.isCubeTexture||L.mapping===fa)?(h===void 0&&(h=new Yt(new zi(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Es(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(S.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Ei)),h.material.toneMapped=$t.getTransfer(L.colorSpace)!==Qt,(u!==L||d!==L.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new Yt(new wn(2,2),new Ae({name:"BackgroundMaterial",uniforms:Es(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$t.getTransfer(L.colorSpace)!==Qt,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=L,d=L.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,S){E.getRGB(Nr,Qh(i)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,S,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(o,c)},render:_,addToRenderList:m,dispose:T}}function jm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,C,H,V,K){let Q=!1;const J=u(V,H,C);r!==J&&(r=J,l(r.object)),Q=p(v,V,H,K),Q&&g(v,V,H,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,S(v,C,H,V),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,H){const V=H.wireframe===!0;let K=n[v.id];K===void 0&&(K={},n[v.id]=K);let Q=K[C.id];Q===void 0&&(Q={},K[C.id]=Q);let J=Q[V];return J===void 0&&(J=d(c()),Q[V]=J),J}function d(v){const C=[],H=[],V=[];for(let K=0;K<e;K++)C[K]=0,H[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:V,object:v,attributes:{},index:null}}function p(v,C,H,V){const K=r.attributes,Q=C.attributes;let J=0;const F=H.getAttributes();for(const G in F)if(F[G].location>=0){const ot=K[G];let gt=Q[G];if(gt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),ot===void 0||ot.attribute!==gt||gt&&ot.data!==gt.data)return!0;J++}return r.attributesNum!==J||r.index!==V}function g(v,C,H,V){const K={},Q=C.attributes;let J=0;const F=H.getAttributes();for(const G in F)if(F[G].location>=0){let ot=Q[G];ot===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor));const gt={};gt.attribute=ot,ot&&ot.data&&(gt.data=ot.data),K[G]=gt,J++}r.attributes=K,r.attributesNum=J,r.index=V}function _(){const v=r.newAttributes;for(let C=0,H=v.length;C<H;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){const H=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;H[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),K[v]!==C&&(i.vertexAttribDivisor(v,C),K[v]=C)}function T(){const v=r.newAttributes,C=r.enabledAttributes;for(let H=0,V=C.length;H<V;H++)C[H]!==v[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function E(v,C,H,V,K,Q,J){J===!0?i.vertexAttribIPointer(v,C,H,K,Q):i.vertexAttribPointer(v,C,H,V,K,Q)}function S(v,C,H,V){_();const K=V.attributes,Q=H.getAttributes(),J=C.defaultAttributeValues;for(const F in Q){const G=Q[F];if(G.location>=0){let st=K[F];if(st===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),st!==void 0){const ot=st.normalized,gt=st.itemSize,Pt=t.get(st);if(Pt===void 0)continue;const Ht=Pt.buffer,tt=Pt.type,at=Pt.bytesPerElement,Mt=tt===i.INT||tt===i.UNSIGNED_INT||st.gpuType===yl;if(st.isInterleavedBufferAttribute){const ct=st.data,wt=ct.stride,Dt=st.offset;if(ct.isInstancedInterleavedBuffer){for(let Nt=0;Nt<G.locationSize;Nt++)f(G.location+Nt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)m(G.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Nt=0;Nt<G.locationSize;Nt++)E(G.location+Nt,gt/G.locationSize,tt,ot,wt*at,(Dt+gt/G.locationSize*Nt)*at,Mt)}else{if(st.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)f(G.location+ct,st.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let ct=0;ct<G.locationSize;ct++)E(G.location+ct,gt/G.locationSize,tt,ot,gt*at,gt/G.locationSize*ct*at,Mt)}}else if(J!==void 0){const ot=J[F];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(G.location,ot);break;case 3:i.vertexAttrib3fv(G.location,ot);break;case 4:i.vertexAttrib4fv(G.location,ot);break;default:i.vertexAttrib1fv(G.location,ot)}}}}T()}function L(){D();for(const v in n){const C=n[v];for(const H in C){const V=C[H];for(const K in V)h(V[K].object),delete V[K];delete C[H]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const H in C){const V=C[H];for(const K in V)h(V[K].object),delete V[K];delete C[H]}delete n[v.id]}function R(v){for(const C in n){const H=n[C];if(H[v.id]===void 0)continue;const V=H[v.id];for(const K in V)h(V[K].object),delete V[K];delete H[v.id]}}function D(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Ym(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const D=R===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$n&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:A}}function Zm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ci,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const T=r?0:n,E=T*4;let S=f.clippingState||null;c.value=S,S=h(g,d,E,p);for(let L=0;L!==E;++L)S[L]=e[L];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,S=p;E!==_;++E,S+=4)a.copy(u[E]).applyMatrix4(T,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Jm(i){let t=new WeakMap;function e(a,o){return o===Co?a.mapping=xs:o===Po&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Co||o===Po)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Xd(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const us=4,Ic=[.125,.215,.35,.446,.526,.582],Li=20,qa=new Ul,Uc=new Ut;let $a=null,ja=0,Ya=0,Ka=!1;const Ci=(1+Math.sqrt(5))/2,es=1/Ci,Nc=[new P(-Ci,es,0),new P(Ci,es,0),new P(-es,0,Ci),new P(es,0,Ci),new P(0,Ci,-es),new P(0,Ci,es),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$a=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,ja,Ya),this._renderer.xr.enabled=Ka,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Un,format:Sn,colorSpace:bs,depthBuffer:!1},s=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=t0(r,t,e)}return s}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,n,s){const o=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Uc),h.toneMapping=ui,h.autoClear=!1;const p=new Ye({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new Yt(new zi,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Uc),_=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):T===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));const E=this._cubeSize;Fr(s,T*E,f>2?E:0,E,E),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===xs||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nc[(s-r-1)%Nc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Li-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);const f=[];let T=0;for(let R=0;R<Li;++R){const D=R/_,y=Math.exp(-D*D/2);f.push(y),R===0?T+=y:R<m&&(T+=2*y)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const S=this._sizeLods[s],L=3*S*(s>E-us?s-E+us:0),A=4*(this._cubeSize-S);Fr(e,L,A,3*S,2*S),c.setRenderTarget(e),c.render(u,qa)}}function Qm(i){const t=[],e=[],n=[];let s=i;const r=i-us+1+Ic.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-us?c=Ic[a-i+us-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,T=new Float32Array(_*g*p),E=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,D=A>2?0:-1,y=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];T.set(y,_*g*A),E.set(d,m*g*A);const v=[A,A,A,A,A,A];S.set(v,f*g*A)}const L=new Re;L.setAttribute("position",new Ke(T,_)),L.setAttribute("uv",new Ke(E,m)),L.setAttribute("faceIndex",new Ke(S,f)),t.push(L),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(i,t,e){const n=new dn(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t0(i,t,e){const n=new Float32Array(Li),s=new P(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Bc(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function kc(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function e0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Co||c===Po,h=c===xs||c===Ms;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Fc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Fc(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i0(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const T=p.array;_=p.version;for(let E=0,S=T.length;E<S;E+=3){const L=T[E+0],A=T[E+1],R=T[E+2];d.push(L,A,A,R,R,L)}}else if(g!==void 0){const T=g.array;_=g.version;for(let E=0,S=T.length/3-1;E<S;E+=3){const L=E+0,A=E+1,R=E+2;d.push(L,A,A,R,R,L)}}else return;const m=new($h(d)?Jh:Zh)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function s0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*_[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a0(i,t,e){const n=new WeakMap,s=new ee;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let L=o.attributes.position.count*S,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const R=new Float32Array(L*A*4*u),D=new Yh(R,L,A,u);D.type=$n,D.needsUpdate=!0;const y=S*4;for(let C=0;C<u;C++){const H=f[C],V=T[C],K=E[C],Q=L*A*4*C;for(let J=0;J<H.count;J++){const F=J*y;g===!0&&(s.fromBufferAttribute(H,J),R[Q+F+0]=s.x,R[Q+F+1]=s.y,R[Q+F+2]=s.z,R[Q+F+3]=0),_===!0&&(s.fromBufferAttribute(V,J),R[Q+F+4]=s.x,R[Q+F+5]=s.y,R[Q+F+6]=s.z,R[Q+F+7]=0),m===!0&&(s.fromBufferAttribute(K,J),R[Q+F+8]=s.x,R[Q+F+9]=s.y,R[Q+F+10]=s.z,R[Q+F+11]=K.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new xt(L,A)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function o0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const cu=new ze,zc=new ru(1,1),hu=new Yh,uu=new Pd,du=new eu,Hc=[],Gc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function d0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),Ee(e,n)}}function f0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),Ee(e,n)}}function p0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),Ee(e,n)}}function m0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function x0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=qh,r=zc):r=cu,e.setTexture2D(t||r,s)}function E0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||du,s)}function w0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function A0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return v0;case 5125:return x0;case 36294:return M0;case 36295:return y0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return w0}}function R0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function P0(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function D0(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function L0(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I0(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U0(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N0(i,t){i.uniform1iv(this.addr,t)}function F0(i,t){i.uniform2iv(this.addr,t)}function O0(i,t){i.uniform3iv(this.addr,t)}function B0(i,t){i.uniform4iv(this.addr,t)}function k0(i,t){i.uniform1uiv(this.addr,t)}function z0(i,t){i.uniform2uiv(this.addr,t)}function H0(i,t){i.uniform3uiv(this.addr,t)}function G0(i,t){i.uniform4uiv(this.addr,t)}function V0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cu,r[a])}function W0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uu,r[a])}function X0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||du,r[a])}function q0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hu,r[a])}function $0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return D0;case 35674:return L0;case 35675:return I0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return k0;case 36294:return z0;case 36295:return H0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}class j0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A0(e.type)}}class Y0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}}class K0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){const n=i.name,s=n.length;for(Za.lastIndex=0;;){const r=Za.exec(n),a=Za.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qc(e,l===void 0?new j0(o,i,t):new Y0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new K0(o),qc(e,u)),e=u}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function $c(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const J0=37297;let Q0=0;function tg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const jc=new Ot;function eg(i){$t._getMatrix(jc,$t.workingColorSpace,i);const t=`mat3( ${jc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tg(i.getShaderSource(t),a)}else return s}function ng(i,t){const e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,t){let e;switch(t){case Ph:e="Linear";break;case Dh:e="Reinhard";break;case Lh:e="Cineon";break;case Ml:e="ACESFilmic";break;case Ih:e="AgX";break;case Uh:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new P;function sg(){$t.getLuminanceCoefficients(Or);const i=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function ag(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qs(i){return i!==""}function Kc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(lg,hg)}const cg=new Map;function hg(i,t){let e=kt[t];if(e===void 0){const n=cg.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(i){return i.replace(ug,dg)}function dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function pg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case Ms:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function gg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xl:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function _g(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=fg(e),l=pg(e),h=mg(e),u=gg(e),d=_g(e),p=rg(e),g=ag(r),_=s.createProgram();let m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),f.length>0&&(f+=`
`)):(m=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),f=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?kt.tonemapping_pars_fragment:"",e.toneMapping!==ui?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=ol(a),a=Kc(a,e),a=Zc(a,e),o=ol(o),o=Kc(o,e),o=Zc(o,e),a=Jc(a),o=Jc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=T+m+a,S=T+f+o,L=$c(s,s.VERTEX_SHADER,E),A=$c(s,s.FRAGMENT_SHADER,S);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),V=s.getShaderInfoLog(L).trim(),K=s.getShaderInfoLog(A).trim();let Q=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{const F=Yc(s,L,"vertex"),G=Yc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+F+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||K==="")&&(J=!1);J&&(C.diagnostics={runnable:Q,programLog:H,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:f}})}s.deleteShader(L),s.deleteShader(A),D=new Qr(s,_),y=og(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,J0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}let xg=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=xg++,this.code=t,this.usedTimes=0}}function Sg(i,t,e,n,s,r,a){const o=new Rl,c=new Mg,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,v,C,H,V){const K=H.fog,Q=V.geometry,J=y.isMeshStandardMaterial?H.environment:null,F=(y.isMeshStandardMaterial?e:t).get(y.envMap||J),G=F&&F.mapping===fa?F.image.height:null,st=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ot=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gt=ot!==void 0?ot.length:0;let Pt=0;Q.morphAttributes.position!==void 0&&(Pt=1),Q.morphAttributes.normal!==void 0&&(Pt=2),Q.morphAttributes.color!==void 0&&(Pt=3);let Ht,tt,at,Mt;if(st){const Jt=Dn[st];Ht=Jt.vertexShader,tt=Jt.fragmentShader}else Ht=y.vertexShader,tt=y.fragmentShader,c.update(y),at=c.getVertexShaderID(y),Mt=c.getFragmentShaderID(y);const ct=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Dt=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,re=!!y.map,Wt=!!y.matcap,he=!!F,U=!!y.aoMap,Ne=!!y.lightMap,Vt=!!y.bumpMap,zt=!!y.normalMap,Tt=!!y.displacementMap,ie=!!y.emissiveMap,Et=!!y.metalnessMap,w=!!y.roughnessMap,x=y.anisotropy>0,W=y.clearcoat>0,nt=y.dispersion>0,b=y.iridescence>0,I=y.sheen>0,z=y.transmission>0,B=x&&!!y.anisotropyMap,X=W&&!!y.clearcoatMap,ft=W&&!!y.clearcoatNormalMap,et=W&&!!y.clearcoatRoughnessMap,lt=b&&!!y.iridescenceMap,St=b&&!!y.iridescenceThicknessMap,bt=I&&!!y.sheenColorMap,_t=I&&!!y.sheenRoughnessMap,Xt=!!y.specularMap,Bt=!!y.specularColorMap,se=!!y.specularIntensityMap,N=z&&!!y.transmissionMap,ut=z&&!!y.thicknessMap,Z=!!y.gradientMap,it=!!y.alphaMap,mt=y.alphaTest>0,pt=!!y.alphaHash,Ft=!!y.extensions;let fe=ui;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(fe=i.toneMapping);const Le={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:Ht,fragmentShader:tt,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&V.instanceColor!==null,instancingMorph:Dt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:bs,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Wt,envMap:he,envMapMode:he&&F.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:Ne,bumpMap:Vt,normalMap:zt,displacementMap:d&&Tt,emissiveMap:ie,normalMapObjectSpace:zt&&y.normalMapType===ud,normalMapTangentSpace:zt&&y.normalMapType===Al,metalnessMap:Et,roughnessMap:w,anisotropy:x,anisotropyMap:B,clearcoat:W,clearcoatMap:X,clearcoatNormalMap:ft,clearcoatRoughnessMap:et,dispersion:nt,iridescence:b,iridescenceMap:lt,iridescenceThicknessMap:St,sheen:I,sheenColorMap:bt,sheenRoughnessMap:_t,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:se,transmission:z,transmissionMap:N,thicknessMap:ut,gradientMap:Z,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:mt,alphaHash:pt,combine:y.combine,mapUv:re&&_(y.map.channel),aoMapUv:U&&_(y.aoMap.channel),lightMapUv:Ne&&_(y.lightMap.channel),bumpMapUv:Vt&&_(y.bumpMap.channel),normalMapUv:zt&&_(y.normalMap.channel),displacementMapUv:Tt&&_(y.displacementMap.channel),emissiveMapUv:ie&&_(y.emissiveMap.channel),metalnessMapUv:Et&&_(y.metalnessMap.channel),roughnessMapUv:w&&_(y.roughnessMap.channel),anisotropyMapUv:B&&_(y.anisotropyMap.channel),clearcoatMapUv:X&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:St&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(y.sheenRoughnessMap.channel),specularMapUv:Xt&&_(y.specularMap.channel),specularColorMapUv:Bt&&_(y.specularColorMap.channel),specularIntensityMapUv:se&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:ut&&_(y.thicknessMap.channel),alphaMapUv:it&&_(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(zt||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(re||it),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&$t.getTransfer(y.map.colorSpace)===Qt,decodeVideoTextureEmissive:ie&&y.emissiveMap.isVideoTexture===!0&&$t.getTransfer(y.emissiveMap.colorSpace)===Qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yn,flipSided:y.side===ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ft&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&y.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function f(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(T(v,y),E(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function T(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function E(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const v=g[y.type];let C;if(v){const H=Dn[v];C=Zs.clone(H.uniforms)}else C=y.uniforms;return C}function L(y,v){let C;for(let H=0,V=h.length;H<V;H++){const K=h[H];if(K.cacheKey===v){C=K,++C.usedTimes;break}}return C===void 0&&(C=new vg(i,v,y,r),h.push(C)),C}function A(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function bg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Eg),n.length>1&&n.sort(d||th),s.length>1&&s.sort(d||th)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Tg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new eh,i.set(n,[a])):s>=r.length?(a=new eh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ut};break;case"SpotLight":e={position:new P,direction:new P,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Rg=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i){const t=new wg,e=Ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new ne,a=new ne;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,T=0,E=0,S=0,L=0,A=0,R=0;l.sort(Cg);for(let y=0,v=l.length;y<v;y++){const C=l[y],H=C.color,V=C.intensity,K=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*V,u+=H.g*V,d+=H.b*V;else if(C.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(C.sh.coefficients[J],V);R++}else if(C.isDirectionalLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const F=C.shadow,G=e.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=J,p++}else if(C.isSpotLight){const J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(H).multiplyScalar(V),J.distance=K,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[_]=J;const F=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,F.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=F.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Q,S++}_++}else if(C.isRectAreaLight){const J=t.get(C);J.color.copy(H).multiplyScalar(V),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=J,m++}else if(C.isPointLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){const F=C.shadow,G=e.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=J,g++}else if(C.isHemisphereLight){const J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(V),J.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[f]=J,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=R,n.version=Rg++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){const E=l[f];if(E.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(E.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function nh(i){const t=new Pg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Dg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new nh(i),t.set(s,[o])):r>=a.length?(o=new nh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Ug(i,t,e){let n=new Pl;const s=new xt,r=new xt,a=new ee,o=new tf({depthPacking:hd}),c=new ef,l={},h=e.maxTextureSize,u={[fi]:ke,[ke]:fi,[yn]:yn},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Lg,fragmentShader:Ig}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let f=this.type;this.render=function(A,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Kn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const V=f!==Wn&&this.type===Wn,K=f===Wn&&this.type!==Wn;for(let Q=0,J=A.length;Q<J;Q++){const F=A[Q],G=F.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const st=G.getFrameExtents();if(s.multiply(st),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||V===!0||K===!0){const gt=this.type!==Wn?{minFilter:Tn,magFilter:Tn}:{};G.map!==null&&G.map.dispose(),G.map=new dn(s.x,s.y,gt),G.map.texture.name=F.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ot=G.getViewportCount();for(let gt=0;gt<ot;gt++){const Pt=G.getViewport(gt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),H.viewport(a),G.updateMatrices(F,gt),n=G.getFrustum(),S(R,D,G.camera,F,this.type)}G.isPointLightShadow!==!0&&this.type===Wn&&T(G,D),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,C)};function T(A,R){const D=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new dn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,p,_,null)}function E(A,R,D,y){let v=null;const C=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)v=C;else if(v=D.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=v.uuid,V=R.uuid;let K=l[H];K===void 0&&(K={},l[H]=K);let Q=K[V];Q===void 0&&(Q=v.clone(),K[V]=Q,R.addEventListener("dispose",L)),v=Q}if(v.visible=R.visible,v.wireframe=R.wireframe,y===Wn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const H=i.properties.get(v);H.light=D}return v}function S(A,R,D,y,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const V=t.update(A),K=A.material;if(Array.isArray(K)){const Q=V.groups;for(let J=0,F=Q.length;J<F;J++){const G=Q[J],st=K[G.materialIndex];if(st&&st.visible){const ot=E(A,st,y,v);A.onBeforeShadow(i,A,R,D,V,ot,G),i.renderBufferDirect(D,null,V,ot,A,G),A.onAfterShadow(i,A,R,D,V,ot,G)}}}else if(K.visible){const Q=E(A,K,y,v);A.onBeforeShadow(i,A,R,D,V,Q,null),i.renderBufferDirect(D,null,V,Q,A,null),A.onAfterShadow(i,A,R,D,V,Q,null)}}const H=A.children;for(let V=0,K=H.length;V<K;V++)S(H[V],R,D,y,v)}function L(A){A.target.removeEventListener("dispose",L);for(const D in l){const y=l[D],v=A.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const Ng={[So]:bo,[Eo]:Ao,[To]:Ro,[vs]:wo,[bo]:So,[Ao]:Eo,[Ro]:To,[wo]:vs};function Fg(i,t){function e(){let N=!1;const ut=new ee;let Z=null;const it=new ee(0,0,0,0);return{setMask:function(mt){Z!==mt&&!N&&(i.colorMask(mt,mt,mt,mt),Z=mt)},setLocked:function(mt){N=mt},setClear:function(mt,pt,Ft,fe,Le){Le===!0&&(mt*=fe,pt*=fe,Ft*=fe),ut.set(mt,pt,Ft,fe),it.equals(ut)===!1&&(i.clearColor(mt,pt,Ft,fe),it.copy(ut))},reset:function(){N=!1,Z=null,it.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,Z=null,it=null,mt=null;return{setReversed:function(pt){if(ut!==pt){const Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const fe=mt;mt=null,this.setClear(fe)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?ct(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(pt){Z!==pt&&!N&&(i.depthMask(pt),Z=pt)},setFunc:function(pt){if(ut&&(pt=Ng[pt]),it!==pt){switch(pt){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=pt}},setLocked:function(pt){N=pt},setClear:function(pt){mt!==pt&&(ut&&(pt=1-pt),i.clearDepth(pt),mt=pt)},reset:function(){N=!1,Z=null,it=null,mt=null,ut=!1}}}function s(){let N=!1,ut=null,Z=null,it=null,mt=null,pt=null,Ft=null,fe=null,Le=null;return{setTest:function(Jt){N||(Jt?ct(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Jt){ut!==Jt&&!N&&(i.stencilMask(Jt),ut=Jt)},setFunc:function(Jt,mn,Fn){(Z!==Jt||it!==mn||mt!==Fn)&&(i.stencilFunc(Jt,mn,Fn),Z=Jt,it=mn,mt=Fn)},setOp:function(Jt,mn,Fn){(pt!==Jt||Ft!==mn||fe!==Fn)&&(i.stencilOp(Jt,mn,Fn),pt=Jt,Ft=mn,fe=Fn)},setLocked:function(Jt){N=Jt},setClear:function(Jt){Le!==Jt&&(i.clearStencil(Jt),Le=Jt)},reset:function(){N=!1,ut=null,Z=null,it=null,mt=null,pt=null,Ft=null,fe=null,Le=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,E=null,S=null,L=null,A=null,R=new Ut(0,0,0),D=0,y=!1,v=null,C=null,H=null,V=null,K=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,F=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(G)[1]),J=F>=1):G.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),J=F>=2);let st=null,ot={};const gt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Ht=new ee().fromArray(gt),tt=new ee().fromArray(Pt);function at(N,ut,Z,it){const mt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Z;Ft++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ut+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return pt}const Mt={};Mt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(vs),Vt(!1),zt(Kl),ct(i.CULL_FACE),U(Kn);function ct(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Dt(N,ut){return u[N]!==ut?(i.bindFramebuffer(N,ut),u[N]=ut,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Nt(N,ut){let Z=p,it=!1;if(N){Z=d.get(ut),Z===void 0&&(Z=[],d.set(ut,Z));const mt=N.textures;if(Z.length!==mt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ft=mt.length;pt<Ft;pt++)Z[pt]=i.COLOR_ATTACHMENT0+pt;Z.length=mt.length,it=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,it=!0);it&&i.drawBuffers(Z)}function re(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Wt={[Di]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};Wt[Wu]=i.MIN,Wt[Xu]=i.MAX;const he={[qu]:i.ZERO,[$u]:i.ONE,[ju]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(N,ut,Z,it,mt,pt,Ft,fe,Le,Jt){if(N===Kn){_===!0&&(wt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),N!==Hu){if(N!==m||Jt!==y){if((f!==Di||S!==Di)&&(i.blendEquation(i.FUNC_ADD),f=Di,S=Di),Jt)switch(N){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,E=null,L=null,A=null,R.set(0,0,0),D=0,m=N,y=Jt}return}mt=mt||ut,pt=pt||Z,Ft=Ft||it,(ut!==f||mt!==S)&&(i.blendEquationSeparate(Wt[ut],Wt[mt]),f=ut,S=mt),(Z!==T||it!==E||pt!==L||Ft!==A)&&(i.blendFuncSeparate(he[Z],he[it],he[pt],he[Ft]),T=Z,E=it,L=pt,A=Ft),(fe.equals(R)===!1||Le!==D)&&(i.blendColor(fe.r,fe.g,fe.b,Le),R.copy(fe),D=Le),m=N,y=!1}function Ne(N,ut){N.side===yn?wt(i.CULL_FACE):ct(i.CULL_FACE);let Z=N.side===ke;ut&&(Z=!Z),Vt(Z),N.blending===ps&&N.transparent===!1?U(Kn):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const it=N.stencilWrite;o.setTest(it),it&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function zt(N){N!==ku?(ct(i.CULL_FACE),N!==C&&(N===Kl?i.cullFace(i.BACK):N===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),C=N}function Tt(N){N!==H&&(J&&i.lineWidth(N),H=N)}function ie(N,ut,Z){N?(ct(i.POLYGON_OFFSET_FILL),(V!==ut||K!==Z)&&(i.polygonOffset(ut,Z),V=ut,K=Z)):wt(i.POLYGON_OFFSET_FILL)}function Et(N){N?ct(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function w(N){N===void 0&&(N=i.TEXTURE0+Q-1),st!==N&&(i.activeTexture(N),st=N)}function x(N,ut,Z){Z===void 0&&(st===null?Z=i.TEXTURE0+Q-1:Z=st);let it=ot[Z];it===void 0&&(it={type:void 0,texture:void 0},ot[Z]=it),(it.type!==N||it.texture!==ut)&&(st!==Z&&(i.activeTexture(Z),st=Z),i.bindTexture(N,ut||Mt[N]),it.type=N,it.texture=ut)}function W(){const N=ot[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function b(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function I(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(N){Ht.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ht.copy(N))}function _t(N){tt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function Xt(N,ut){let Z=l.get(ut);Z===void 0&&(Z=new WeakMap,l.set(ut,Z));let it=Z.get(N);it===void 0&&(it=i.getUniformBlockIndex(ut,N.name),Z.set(N,it))}function Bt(N,ut){const it=l.get(ut).get(N);c.get(ut)!==it&&(i.uniformBlockBinding(ut,it,N.__bindingPointIndex),c.set(ut,it))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ot={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,E=null,S=null,L=null,A=null,R=new Ut(0,0,0),D=0,y=!1,v=null,C=null,H=null,V=null,K=null,Ht.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:wt,bindFramebuffer:Dt,drawBuffers:Nt,useProgram:re,setBlending:U,setMaterial:Ne,setFlipSided:Vt,setCullFace:zt,setLineWidth:Tt,setPolygonOffset:ie,setScissorTest:Et,activeTexture:w,bindTexture:x,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:b,texImage2D:lt,texImage3D:St,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:ft,texStorage3D:et,texSubImage2D:I,texSubImage3D:z,compressedTexSubImage2D:B,compressedTexSubImage3D:X,scissor:bt,viewport:_t,reset:se}}function Og(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):la("canvas")}function _(w,x,W){let nt=1;const b=Et(w);if((b.width>W||b.height>W)&&(nt=W/Math.max(b.width,b.height)),nt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const I=Math.floor(nt*b.width),z=Math.floor(nt*b.height);u===void 0&&(u=g(I,z));const B=x?g(I,z):u;return B.width=I,B.height=z,B.getContext("2d").drawImage(w,0,0,I,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+I+"x"+z+")."),B}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,W,nt,b=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let I=x;if(x===i.RED&&(W===i.FLOAT&&(I=i.R32F),W===i.HALF_FLOAT&&(I=i.R16F),W===i.UNSIGNED_BYTE&&(I=i.R8)),x===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.R8UI),W===i.UNSIGNED_SHORT&&(I=i.R16UI),W===i.UNSIGNED_INT&&(I=i.R32UI),W===i.BYTE&&(I=i.R8I),W===i.SHORT&&(I=i.R16I),W===i.INT&&(I=i.R32I)),x===i.RG&&(W===i.FLOAT&&(I=i.RG32F),W===i.HALF_FLOAT&&(I=i.RG16F),W===i.UNSIGNED_BYTE&&(I=i.RG8)),x===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.RG8UI),W===i.UNSIGNED_SHORT&&(I=i.RG16UI),W===i.UNSIGNED_INT&&(I=i.RG32UI),W===i.BYTE&&(I=i.RG8I),W===i.SHORT&&(I=i.RG16I),W===i.INT&&(I=i.RG32I)),x===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.RGB8UI),W===i.UNSIGNED_SHORT&&(I=i.RGB16UI),W===i.UNSIGNED_INT&&(I=i.RGB32UI),W===i.BYTE&&(I=i.RGB8I),W===i.SHORT&&(I=i.RGB16I),W===i.INT&&(I=i.RGB32I)),x===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),W===i.UNSIGNED_INT&&(I=i.RGBA32UI),W===i.BYTE&&(I=i.RGBA8I),W===i.SHORT&&(I=i.RGBA16I),W===i.INT&&(I=i.RGBA32I)),x===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),x===i.RGBA){const z=b?aa:$t.getTransfer(nt);W===i.FLOAT&&(I=i.RGBA32F),W===i.HALF_FLOAT&&(I=i.RGBA16F),W===i.UNSIGNED_BYTE&&(I=z===Qt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function S(w,x){let W;return w?x===null||x===Oi||x===ys?W=i.DEPTH24_STENCIL8:x===$n?W=i.DEPTH32F_STENCIL8:x===Ks&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Oi||x===ys?W=i.DEPTH_COMPONENT24:x===$n?W=i.DEPTH_COMPONENT32F:x===Ks&&(W=i.DEPTH_COMPONENT16),W}function L(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tn&&w.minFilter!==In?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function A(w){const x=w.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&h.delete(x)}function R(w){const x=w.target;x.removeEventListener("dispose",R),v(x)}function D(w){const x=n.get(w);if(x.__webglInit===void 0)return;const W=w.source,nt=d.get(W);if(nt){const b=nt[x.__cacheKey];b.usedTimes--,b.usedTimes===0&&y(w),Object.keys(nt).length===0&&d.delete(W)}n.remove(w)}function y(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const W=w.source,nt=d.get(W);delete nt[x.__cacheKey],a.memory.textures--}function v(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(x.__webglFramebuffer[nt]))for(let b=0;b<x.__webglFramebuffer[nt].length;b++)i.deleteFramebuffer(x.__webglFramebuffer[nt][b]);else i.deleteFramebuffer(x.__webglFramebuffer[nt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[nt])}else{if(Array.isArray(x.__webglFramebuffer))for(let nt=0;nt<x.__webglFramebuffer.length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[nt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let nt=0;nt<x.__webglColorRenderbuffer.length;nt++)x.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[nt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const W=w.textures;for(let nt=0,b=W.length;nt<b;nt++){const I=n.get(W[nt]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(W[nt])}n.remove(w)}let C=0;function H(){C=0}function V(){const w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function K(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Q(w,x){const W=n.get(w);if(w.isVideoTexture&&Tt(w),w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){const nt=w.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(W,w,x);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+x)}function J(w,x){const W=n.get(w);if(w.version>0&&W.__version!==w.version){tt(W,w,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+x)}function F(w,x){const W=n.get(w);if(w.version>0&&W.__version!==w.version){tt(W,w,x);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+x)}function G(w,x){const W=n.get(w);if(w.version>0&&W.__version!==w.version){at(W,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+x)}const st={[ra]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},ot={[Tn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},gt={[dd]:i.NEVER,[vd]:i.ALWAYS,[fd]:i.LESS,[qh]:i.LEQUAL,[pd]:i.EQUAL,[_d]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Pt(w,x){if(x.type===$n&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===In||x.magFilter===Ma||x.magFilter===hr||x.magFilter===Ui||x.minFilter===In||x.minFilter===Ma||x.minFilter===hr||x.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,st[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,st[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,st[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ot[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ot[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tn||x.minFilter!==hr&&x.minFilter!==Ui||x.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ht(w,x){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",A));const nt=x.source;let b=d.get(nt);b===void 0&&(b={},d.set(nt,b));const I=K(x);if(I!==w.__cacheKey){b[I]===void 0&&(b[I]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),b[I].usedTimes++;const z=b[w.__cacheKey];z!==void 0&&(b[w.__cacheKey].usedTimes--,z.usedTimes===0&&y(x)),w.__cacheKey=I,w.__webglTexture=b[I].texture}return W}function tt(w,x,W){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);const b=Ht(w,x),I=x.source;e.bindTexture(nt,w.__webglTexture,i.TEXTURE0+W);const z=n.get(I);if(I.version!==z.__version||b===!0){e.activeTexture(i.TEXTURE0+W);const B=$t.getPrimaries($t.workingColorSpace),X=x.colorSpace===hi?null:$t.getPrimaries(x.colorSpace),ft=x.colorSpace===hi||B===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let et=_(x.image,!1,s.maxTextureSize);et=ie(x,et);const lt=r.convert(x.format,x.colorSpace),St=r.convert(x.type);let bt=E(x.internalFormat,lt,St,x.colorSpace,x.isVideoTexture);Pt(nt,x);let _t;const Xt=x.mipmaps,Bt=x.isVideoTexture!==!0,se=z.__version===void 0||b===!0,N=I.dataReady,ut=L(x,et);if(x.isDepthTexture)bt=S(x.format===Ss,x.type),se&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,bt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,bt,et.width,et.height,0,lt,St,null));else if(x.isDataTexture)if(Xt.length>0){Bt&&se&&e.texStorage2D(i.TEXTURE_2D,ut,bt,Xt[0].width,Xt[0].height);for(let Z=0,it=Xt.length;Z<it;Z++)_t=Xt[Z],Bt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,_t.width,_t.height,lt,St,_t.data):e.texImage2D(i.TEXTURE_2D,Z,bt,_t.width,_t.height,0,lt,St,_t.data);x.generateMipmaps=!1}else Bt?(se&&e.texStorage2D(i.TEXTURE_2D,ut,bt,et.width,et.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,lt,St,et.data)):e.texImage2D(i.TEXTURE_2D,0,bt,et.width,et.height,0,lt,St,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,bt,Xt[0].width,Xt[0].height,et.depth);for(let Z=0,it=Xt.length;Z<it;Z++)if(_t=Xt[Z],x.format!==Sn)if(lt!==null)if(Bt){if(N)if(x.layerUpdates.size>0){const mt=Lc(_t.width,_t.height,x.format,x.type);for(const pt of x.layerUpdates){const Ft=_t.data.subarray(pt*mt/_t.data.BYTES_PER_ELEMENT,(pt+1)*mt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,pt,_t.width,_t.height,1,lt,Ft)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,et.depth,lt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,bt,_t.width,_t.height,et.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,et.depth,lt,St,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,bt,_t.width,_t.height,et.depth,0,lt,St,_t.data)}else{Bt&&se&&e.texStorage2D(i.TEXTURE_2D,ut,bt,Xt[0].width,Xt[0].height);for(let Z=0,it=Xt.length;Z<it;Z++)_t=Xt[Z],x.format!==Sn?lt!==null?Bt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,_t.width,_t.height,lt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,bt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,_t.width,_t.height,lt,St,_t.data):e.texImage2D(i.TEXTURE_2D,Z,bt,_t.width,_t.height,0,lt,St,_t.data)}else if(x.isDataArrayTexture)if(Bt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,bt,et.width,et.height,et.depth),N)if(x.layerUpdates.size>0){const Z=Lc(et.width,et.height,x.format,x.type);for(const it of x.layerUpdates){const mt=et.data.subarray(it*Z/et.data.BYTES_PER_ELEMENT,(it+1)*Z/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,et.width,et.height,1,lt,St,mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,lt,St,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,et.width,et.height,et.depth,0,lt,St,et.data);else if(x.isData3DTexture)Bt?(se&&e.texStorage3D(i.TEXTURE_3D,ut,bt,et.width,et.height,et.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,lt,St,et.data)):e.texImage3D(i.TEXTURE_3D,0,bt,et.width,et.height,et.depth,0,lt,St,et.data);else if(x.isFramebufferTexture){if(se)if(Bt)e.texStorage2D(i.TEXTURE_2D,ut,bt,et.width,et.height);else{let Z=et.width,it=et.height;for(let mt=0;mt<ut;mt++)e.texImage2D(i.TEXTURE_2D,mt,bt,Z,it,0,lt,St,null),Z>>=1,it>>=1}}else if(Xt.length>0){if(Bt&&se){const Z=Et(Xt[0]);e.texStorage2D(i.TEXTURE_2D,ut,bt,Z.width,Z.height)}for(let Z=0,it=Xt.length;Z<it;Z++)_t=Xt[Z],Bt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,lt,St,_t):e.texImage2D(i.TEXTURE_2D,Z,bt,lt,St,_t);x.generateMipmaps=!1}else if(Bt){if(se){const Z=Et(et);e.texStorage2D(i.TEXTURE_2D,ut,bt,Z.width,Z.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,St,et)}else e.texImage2D(i.TEXTURE_2D,0,bt,lt,St,et);m(x)&&f(nt),z.__version=I.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function at(w,x,W){if(x.image.length!==6)return;const nt=Ht(w,x),b=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+W);const I=n.get(b);if(b.version!==I.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);const z=$t.getPrimaries($t.workingColorSpace),B=x.colorSpace===hi?null:$t.getPrimaries(x.colorSpace),X=x.colorSpace===hi||z===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ft=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!ft&&!et?lt[it]=_(x.image[it],!0,s.maxCubemapSize):lt[it]=et?x.image[it].image:x.image[it],lt[it]=ie(x,lt[it]);const St=lt[0],bt=r.convert(x.format,x.colorSpace),_t=r.convert(x.type),Xt=E(x.internalFormat,bt,_t,x.colorSpace),Bt=x.isVideoTexture!==!0,se=I.__version===void 0||nt===!0,N=b.dataReady;let ut=L(x,St);Pt(i.TEXTURE_CUBE_MAP,x);let Z;if(ft){Bt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Xt,St.width,St.height);for(let it=0;it<6;it++){Z=lt[it].mipmaps;for(let mt=0;mt<Z.length;mt++){const pt=Z[mt];x.format!==Sn?bt!==null?Bt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,0,0,pt.width,pt.height,bt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,Xt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,0,0,pt.width,pt.height,bt,_t,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt,Xt,pt.width,pt.height,0,bt,_t,pt.data)}}}else{if(Z=x.mipmaps,Bt&&se){Z.length>0&&ut++;const it=Et(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Xt,it.width,it.height)}for(let it=0;it<6;it++)if(et){Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,bt,_t,lt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Xt,lt[it].width,lt[it].height,0,bt,_t,lt[it].data);for(let mt=0;mt<Z.length;mt++){const Ft=Z[mt].image[it].image;Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,0,0,Ft.width,Ft.height,bt,_t,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,Xt,Ft.width,Ft.height,0,bt,_t,Ft.data)}}else{Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,bt,_t,lt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Xt,bt,_t,lt[it]);for(let mt=0;mt<Z.length;mt++){const pt=Z[mt];Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,0,0,bt,_t,pt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt+1,Xt,bt,_t,pt.image[it])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),I.__version=b.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Mt(w,x,W,nt,b,I){const z=r.convert(W.format,W.colorSpace),B=r.convert(W.type),X=E(W.internalFormat,z,B,W.colorSpace),ft=n.get(x),et=n.get(W);if(et.__renderTarget=x,!ft.__hasExternalTextures){const lt=Math.max(1,x.width>>I),St=Math.max(1,x.height>>I);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?e.texImage3D(b,I,X,lt,St,x.depth,0,z,B,null):e.texImage2D(b,I,X,lt,St,0,z,B,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),zt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,b,et.__webglTexture,0,Vt(x)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,b,et.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,x,W){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const nt=x.depthTexture,b=nt&&nt.isDepthTexture?nt.type:null,I=S(x.stencilBuffer,b),z=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=Vt(x);zt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B,I,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,B,I,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,I,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,w)}else{const nt=x.textures;for(let b=0;b<nt.length;b++){const I=nt[b],z=r.convert(I.format,I.colorSpace),B=r.convert(I.type),X=E(I.internalFormat,z,B,I.colorSpace),ft=Vt(x);W&&zt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,X,x.width,x.height):zt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(x.depthTexture);nt.__renderTarget=x,(!nt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);const b=nt.__webglTexture,I=Vt(x);if(x.depthTexture.format===ms)zt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,b,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,b,0);else if(x.depthTexture.format===Ss)zt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,b,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,b,0);else throw new Error("Unknown depthTexture format")}function Dt(w){const x=n.get(w),W=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const nt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){const b=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",b)};nt.addEventListener("dispose",b),x.__depthDisposeCallback=b}x.__boundDepthTexture=nt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");wt(x.__webglFramebuffer,w)}else if(W){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),ct(x.__webglDepthbuffer[nt],w,!1);else{const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,I)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ct(x.__webglDepthbuffer,w,!1);else{const nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,b)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(w,x,W){const nt=n.get(w);x!==void 0&&Mt(nt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Dt(w)}function re(w){const x=w.texture,W=n.get(w),nt=n.get(x);w.addEventListener("dispose",R);const b=w.textures,I=w.isWebGLCubeRenderTarget===!0,z=b.length>1;if(z||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),I){W.__webglFramebuffer=[];for(let B=0;B<6;B++)if(x.mipmaps&&x.mipmaps.length>0){W.__webglFramebuffer[B]=[];for(let X=0;X<x.mipmaps.length;X++)W.__webglFramebuffer[B][X]=i.createFramebuffer()}else W.__webglFramebuffer[B]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){W.__webglFramebuffer=[];for(let B=0;B<x.mipmaps.length;B++)W.__webglFramebuffer[B]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(z)for(let B=0,X=b.length;B<X;B++){const ft=n.get(b[B]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&zt(w)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let B=0;B<b.length;B++){const X=b[B];W.__webglColorRenderbuffer[B]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[B]);const ft=r.convert(X.format,X.colorSpace),et=r.convert(X.type),lt=E(X.internalFormat,ft,et,X.colorSpace,w.isXRRenderTarget===!0),St=Vt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,W.__webglColorRenderbuffer[B])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,x);for(let B=0;B<6;B++)if(x.mipmaps&&x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)Mt(W.__webglFramebuffer[B][X],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,X);else Mt(W.__webglFramebuffer[B],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(z){for(let B=0,X=b.length;B<X;B++){const ft=b[B],et=n.get(ft);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Pt(i.TEXTURE_2D,ft),Mt(W.__webglFramebuffer,w,ft,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,0),m(ft)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let B=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(B=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,nt.__webglTexture),Pt(B,x),x.mipmaps&&x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)Mt(W.__webglFramebuffer[X],w,x,i.COLOR_ATTACHMENT0,B,X);else Mt(W.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,B,0);m(x)&&f(B),e.unbindTexture()}w.depthBuffer&&Dt(w)}function Wt(w){const x=w.textures;for(let W=0,nt=x.length;W<nt;W++){const b=x[W];if(m(b)){const I=T(w),z=n.get(b).__webglTexture;e.bindTexture(I,z),f(I),e.unbindTexture()}}}const he=[],U=[];function Ne(w){if(w.samples>0){if(zt(w)===!1){const x=w.textures,W=w.width,nt=w.height;let b=i.COLOR_BUFFER_BIT;const I=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(w),B=x.length>1;if(B)for(let X=0;X<x.length;X++)e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let X=0;X<x.length;X++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),B){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[X]);const ft=n.get(x[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,b,i.NEAREST),c===!0&&(he.length=0,U.length=0,he.push(i.COLOR_ATTACHMENT0+X),w.depthBuffer&&w.resolveDepthBuffer===!1&&(he.push(I),U.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),B)for(let X=0;X<x.length;X++){e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,z.__webglColorRenderbuffer[X]);const ft=n.get(x[X]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Vt(w){return Math.min(s.maxSamples,w.samples)}function zt(w){const x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Tt(w){const x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function ie(w,x){const W=w.colorSpace,nt=w.format,b=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==bs&&W!==hi&&($t.getTransfer(W)===Qt?(nt!==Sn||b!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),x}function Et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=J,this.setTexture3D=F,this.setTextureCube=G,this.rebindTextures=Nt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=zt}function Bg(i,t){function e(n,s=hi){let r;const a=$t.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Sn)return i.RGBA;if(n===Hh)return i.LUMINANCE;if(n===Gh)return i.LUMINANCE_ALPHA;if(n===ms)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===Vh)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===jr||n===Yr||n===Kr||n===Zr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Io||n===Uo||n===No)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===$o||n===jo||n===Yo||n===Ko||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===Qo||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jr)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const kg={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`;class Gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:zg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vg extends ki{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const _=new Gg,m=e.getContextAttributes();let f=null,T=null;const E=[],S=[],L=new xt;let A=null;const R=new sn;R.viewport=new ee;const D=new sn;D.viewport=new ee;const y=[R,D],v=new lf;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let at=E[tt];return at===void 0&&(at=new Ja,E[tt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(tt){let at=E[tt];return at===void 0&&(at=new Ja,E[tt]=at),at.getGripSpace()},this.getHand=function(tt){let at=E[tt];return at===void 0&&(at=new Ja,E[tt]=at),at.getHandSpace()};function V(tt){const at=S.indexOf(tt.inputSource);if(at===-1)return;const Mt=E[at];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,l||a),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Q);for(let tt=0;tt<E.length;tt++){const at=S[tt];at!==null&&(S[tt]=null,E[tt].disconnect(at))}C=null,H=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new dn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,Mt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?Ss:ms,Mt=m.stencil?ys:Oi);const wt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new dn(d.textureWidth,d.textureHeight,{format:Sn,type:Jn,depthTexture:new ru(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(tt){for(let at=0;at<tt.removed.length;at++){const Mt=tt.removed[at],ct=S.indexOf(Mt);ct>=0&&(S[ct]=null,E[ct].disconnect(Mt))}for(let at=0;at<tt.added.length;at++){const Mt=tt.added[at];let ct=S.indexOf(Mt);if(ct===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=S.length){S.push(Mt),ct=Dt;break}else if(S[Dt]===null){S[Dt]=Mt,ct=Dt;break}if(ct===-1)break}const wt=E[ct];wt&&wt.connect(Mt)}}const J=new P,F=new P;function G(tt,at,Mt){J.setFromMatrixPosition(at.matrixWorld),F.setFromMatrixPosition(Mt.matrixWorld);const ct=J.distanceTo(F),wt=at.projectionMatrix.elements,Dt=Mt.projectionMatrix.elements,Nt=wt[14]/(wt[10]-1),re=wt[14]/(wt[10]+1),Wt=(wt[9]+1)/wt[5],he=(wt[9]-1)/wt[5],U=(wt[8]-1)/wt[0],Ne=(Dt[8]+1)/Dt[0],Vt=Nt*U,zt=Nt*Ne,Tt=ct/(-U+Ne),ie=Tt*-U;if(at.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(ie),tt.translateZ(Tt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),wt[10]===-1)tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Et=Nt+Tt,w=re+Tt,x=Vt-ie,W=zt+(ct-ie),nt=Wt*re/w*Et,b=he*re/w*Et;tt.projectionMatrix.makePerspective(x,W,nt,b,Et,w),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function st(tt,at){at===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(at.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let at=tt.near,Mt=tt.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),v.near=D.near=R.near=at,v.far=D.far=R.far=Mt,(C!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,H=v.far),R.layers.mask=tt.layers.mask|2,D.layers.mask=tt.layers.mask|4,v.layers.mask=R.layers.mask|D.layers.mask;const ct=tt.parent,wt=v.cameras;st(v,ct);for(let Dt=0;Dt<wt.length;Dt++)st(wt[Dt],ct);wt.length===2?G(v,R,D):v.projectionMatrix.copy(R.projectionMatrix),ot(tt,v,ct)};function ot(tt,at,Mt){Mt===null?tt.matrix.copy(at.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(at.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=sl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let gt=null;function Pt(tt,at){if(h=at.getViewerPose(l||a),g=at,h!==null){const Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let ct=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Dt=0;Dt<Mt.length;Dt++){const Nt=Mt[Dt];let re=null;if(p!==null)re=p.getViewport(Nt);else{const he=u.getViewSubImage(d,Nt);re=he.viewport,Dt===0&&(t.setRenderTargetTextures(T,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(T))}let Wt=y[Dt];Wt===void 0&&(Wt=new sn,Wt.layers.enable(Dt),Wt.viewport=new ee,y[Dt]=Wt),Wt.matrix.fromArray(Nt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Nt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(re.x,re.y,re.width,re.height),Dt===0&&(v.matrix.copy(Wt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push(Wt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Dt=u.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let Mt=0;Mt<E.length;Mt++){const ct=S[Mt],wt=E[Mt];ct!==null&&wt!==void 0&&wt.update(ct,at,l||a)}gt&&gt(tt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const Ht=new lu;Ht.setAnimationLoop(Pt),this.setAnimationLoop=function(tt){gt=tt},this.dispose=function(){}}}const Ti=new an,Wg=new ne;function Xg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Qh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,E,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,T,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const T=t.get(f),E=T.envMap,S=T.envMapRotation;E&&(m.envMap.value=E,Ti.copy(S),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Ti)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,T,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,E){const S=E.program;n.uniformBlockBinding(T,S)}function l(T,E){let S=s[T.id];S===void 0&&(g(T),S=h(T),s[T.id]=S,T.addEventListener("dispose",m));const L=E.program;n.updateUBOMapping(T,L);const A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){const E=u();T.__bindingPointIndex=E;const S=i.createBuffer(),L=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const E=s[T.id],S=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,R=S.length;A<R;A++){const D=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,v=D.length;y<v;y++){const C=D[y];if(p(C,A,y,L)===!0){const H=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let K=0;for(let Q=0;Q<V.length;Q++){const J=V[Q],F=_(J);typeof J=="number"||typeof J=="boolean"?(C.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,H+K,C.__data)):J.isMatrix3?(C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0):(J.toArray(C.__data,K),K+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,E,S,L){const A=T.value,R=E+"_"+S;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{const D=L[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(T){const E=T.uniforms;let S=0;const L=16;for(let R=0,D=E.length;R<D;R++){const y=Array.isArray(E[R])?E[R]:[E[R]];for(let v=0,C=y.length;v<C;v++){const H=y[v],V=Array.isArray(H.value)?H.value:[H.value];for(let K=0,Q=V.length;K<Q;K++){const J=V[K],F=_(J),G=S%L,st=G%F.boundary,ot=G+st;S+=st,ot!==0&&L-ot<F.storage&&(S+=L-ot),H.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=F.storage}}}const A=S%L;return A>0&&(S+=L-A),T.__size=S,T.__cache={},this}function _(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){const E=T.target;E.removeEventListener("dispose",m);const S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}class $g{constructor(t={}){const{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const T=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=ui,this.toneMappingExposure=1;const S=this;let L=!1,A=0,R=0,D=null,y=-1,v=null;const C=new ee,H=new ee;let V=null;const K=new Ut(0);let Q=0,J=e.width,F=e.height,G=1,st=null,ot=null;const gt=new ee(0,0,J,F),Pt=new ee(0,0,J,F);let Ht=!1;const tt=new Pl;let at=!1,Mt=!1;const ct=new ne,wt=new ne,Dt=new P,Nt=new ee,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function he(){return D===null?G:1}let U=n;function Ne(M,O){return e.getContext(M,O)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){const O="webgl2";if(U=Ne(O,M),U===null)throw Ne(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Vt,zt,Tt,ie,Et,w,x,W,nt,b,I,z,B,X,ft,et,lt,St,bt,_t,Xt,Bt,se,N;function ut(){Vt=new n0(U),Vt.init(),Bt=new Bg(U,Vt),zt=new Km(U,Vt,t,Bt),Tt=new Fg(U,Vt),zt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),ie=new r0(U),Et=new bg,w=new Og(U,Vt,Tt,Et,zt,Bt,ie),x=new Jm(S),W=new e0(S),nt=new df(U),se=new jm(U,nt),b=new i0(U,nt,ie,se),I=new o0(U,b,nt,ie),bt=new a0(U,zt,w),et=new Zm(Et),z=new Sg(S,x,W,Vt,zt,se,et),B=new Xg(S,Et),X=new Tg,ft=new Dg(Vt),St=new $m(S,x,W,Tt,I,p,c),lt=new Ug(S,I,zt),N=new qg(U,ie,zt,Tt),_t=new Ym(U,Vt,ie),Xt=new s0(U,Vt,ie),ie.programs=z.programs,S.capabilities=zt,S.extensions=Vt,S.properties=Et,S.renderLists=X,S.shadowMap=lt,S.state=Tt,S.info=ie}ut();const Z=new Vg(S,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const M=Vt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Vt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(J,F,!1))},this.getSize=function(M){return M.set(J,F)},this.setSize=function(M,O,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=M,F=O,e.width=Math.floor(M*G),e.height=Math.floor(O*G),q===!0&&(e.style.width=M+"px",e.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(J*G,F*G).floor()},this.setDrawingBufferSize=function(M,O,q){J=M,F=O,G=q,e.width=Math.floor(M*q),e.height=Math.floor(O*q),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(gt)},this.setViewport=function(M,O,q,$){M.isVector4?gt.set(M.x,M.y,M.z,M.w):gt.set(M,O,q,$),Tt.viewport(C.copy(gt).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Pt)},this.setScissor=function(M,O,q,$){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,O,q,$),Tt.scissor(H.copy(Pt).multiplyScalar(G).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(M){Tt.setScissorTest(Ht=M)},this.setOpaqueSort=function(M){st=M},this.setTransparentSort=function(M){ot=M},this.getClearColor=function(M){return M.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(M=!0,O=!0,q=!0){let $=0;if(M){let k=!1;if(D!==null){const rt=D.texture.format;k=rt===wl||rt===Tl||rt===El}if(k){const rt=D.texture.type,dt=rt===Jn||rt===Oi||rt===Ks||rt===ys||rt===Sl||rt===bl,vt=St.getClearColor(),yt=St.getClearAlpha(),Lt=vt.r,It=vt.g,At=vt.b;dt?(g[0]=Lt,g[1]=It,g[2]=At,g[3]=yt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Lt,_[1]=It,_[2]=At,_[3]=yt,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}O&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),St.dispose(),X.dispose(),ft.dispose(),Et.dispose(),x.dispose(),W.dispose(),I.dispose(),se.dispose(),N.dispose(),z.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Vl),Z.removeEventListener("sessionend",Wl),vi.stop()};function it(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const M=ie.autoReset,O=lt.enabled,q=lt.autoUpdate,$=lt.needsUpdate,k=lt.type;ut(),ie.autoReset=M,lt.enabled=O,lt.autoUpdate=q,lt.needsUpdate=$,lt.type=k}function pt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ft(M){const O=M.target;O.removeEventListener("dispose",Ft),fe(O)}function fe(M){Le(M),Et.remove(M)}function Le(M){const O=Et.get(M).programs;O!==void 0&&(O.forEach(function(q){z.releaseProgram(q)}),M.isShaderMaterial&&z.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,q,$,k,rt){O===null&&(O=re);const dt=k.isMesh&&k.matrixWorld.determinant()<0,vt=Uu(M,O,q,$,k);Tt.setMaterial($,dt);let yt=q.index,Lt=1;if($.wireframe===!0){if(yt=b.getWireframeAttribute(q),yt===void 0)return;Lt=2}const It=q.drawRange,At=q.attributes.position;let qt=It.start*Lt,Kt=(It.start+It.count)*Lt;rt!==null&&(qt=Math.max(qt,rt.start*Lt),Kt=Math.min(Kt,(rt.start+rt.count)*Lt)),yt!==null?(qt=Math.max(qt,0),Kt=Math.min(Kt,yt.count)):At!=null&&(qt=Math.max(qt,0),Kt=Math.min(Kt,At.count));const _e=Kt-qt;if(_e<0||_e===1/0)return;se.setup(k,$,vt,q,yt);let pe,jt=_t;if(yt!==null&&(pe=nt.get(yt),jt=Xt,jt.setIndex(pe)),k.isMesh)$.wireframe===!0?(Tt.setLineWidth($.wireframeLinewidth*he()),jt.setMode(U.LINES)):jt.setMode(U.TRIANGLES);else if(k.isLine){let Rt=$.linewidth;Rt===void 0&&(Rt=1),Tt.setLineWidth(Rt*he()),k.isLineSegments?jt.setMode(U.LINES):k.isLineLoop?jt.setMode(U.LINE_LOOP):jt.setMode(U.LINE_STRIP)}else k.isPoints?jt.setMode(U.POINTS):k.isSprite&&jt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)jt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Rt=k._multiDrawStarts,Ce=k._multiDrawCounts,Zt=k._multiDrawCount,gn=yt?nt.get(yt).bytesPerElement:1,Hi=Et.get($).currentProgram.getUniforms();for(let Je=0;Je<Zt;Je++)Hi.setValue(U,"_gl_DrawID",Je),jt.render(Rt[Je]/gn,Ce[Je])}else if(k.isInstancedMesh)jt.renderInstances(qt,_e,k.count);else if(q.isInstancedBufferGeometry){const Rt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,Rt);jt.renderInstances(qt,_e,Ce)}else jt.render(qt,_e)};function Jt(M,O,q){M.transparent===!0&&M.side===yn&&M.forceSinglePass===!1?(M.side=ke,M.needsUpdate=!0,cr(M,O,q),M.side=fi,M.needsUpdate=!0,cr(M,O,q),M.side=yn):cr(M,O,q)}this.compile=function(M,O,q=null){q===null&&(q=M),f=ft.get(q),f.init(O),E.push(f),q.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),M!==q&&M.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const $=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const rt=k.material;if(rt)if(Array.isArray(rt))for(let dt=0;dt<rt.length;dt++){const vt=rt[dt];Jt(vt,q,k),$.add(vt)}else Jt(rt,q,k),$.add(rt)}),E.pop(),f=null,$},this.compileAsync=function(M,O,q=null){const $=this.compile(M,O,q);return new Promise(k=>{function rt(){if($.forEach(function(dt){Et.get(dt).currentProgram.isReady()&&$.delete(dt)}),$.size===0){k(M);return}setTimeout(rt,10)}Vt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let mn=null;function Fn(M){mn&&mn(M)}function Vl(){vi.stop()}function Wl(){vi.start()}const vi=new lu;vi.setAnimationLoop(Fn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(M){mn=M,Z.setAnimationLoop(M),M===null?vi.stop():vi.start()},Z.addEventListener("sessionstart",Vl),Z.addEventListener("sessionend",Wl),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,O,D),f=ft.get(M,E.length),f.init(O),E.push(f),wt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),tt.setFromProjectionMatrix(wt),Mt=this.localClippingEnabled,at=et.init(this.clippingPlanes,Mt),m=X.get(M,T.length),m.init(),T.push(m),Z.enabled===!0&&Z.isPresenting===!0){const rt=S.xr.getDepthSensingMesh();rt!==null&&va(rt,O,-1/0,S.sortObjects)}va(M,O,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(st,ot),Wt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Wt&&St.addToRenderList(m,M),this.info.render.frame++,at===!0&&et.beginShadows();const q=f.state.shadowsArray;lt.render(q,M,O),at===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,k=m.transmissive;if(f.setupLights(),O.isArrayCamera){const rt=O.cameras;if(k.length>0)for(let dt=0,vt=rt.length;dt<vt;dt++){const yt=rt[dt];ql($,k,M,yt)}Wt&&St.render(M);for(let dt=0,vt=rt.length;dt<vt;dt++){const yt=rt[dt];Xl(m,M,yt,yt.viewport)}}else k.length>0&&ql($,k,M,O),Wt&&St.render(M),Xl(m,M,O);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(S,M,O),se.resetDefaultState(),y=-1,v=null,E.pop(),E.length>0?(f=E[E.length-1],at===!0&&et.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function va(M,O,q,$){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||tt.intersectsSprite(M)){$&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);const dt=I.update(M),vt=M.material;vt.visible&&m.push(M,dt,vt,q,Nt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||tt.intersectsObject(M))){const dt=I.update(M),vt=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Nt.copy(dt.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),Array.isArray(vt)){const yt=dt.groups;for(let Lt=0,It=yt.length;Lt<It;Lt++){const At=yt[Lt],qt=vt[At.materialIndex];qt&&qt.visible&&m.push(M,dt,qt,q,Nt.z,At)}}else vt.visible&&m.push(M,dt,vt,q,Nt.z,null)}}const rt=M.children;for(let dt=0,vt=rt.length;dt<vt;dt++)va(rt[dt],O,q,$)}function Xl(M,O,q,$){const k=M.opaque,rt=M.transmissive,dt=M.transparent;f.setupLightsView(q),at===!0&&et.setGlobalState(S.clippingPlanes,q),$&&Tt.viewport(C.copy($)),k.length>0&&lr(k,O,q),rt.length>0&&lr(rt,O,q),dt.length>0&&lr(dt,O,q),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ql(M,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new dn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Un:Jn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const rt=f.state.transmissionRenderTarget[$.id],dt=$.viewport||C;rt.setSize(dt.z,dt.w);const vt=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(K),Q=S.getClearAlpha(),Q<1&&S.setClearColor(16777215,.5),S.clear(),Wt&&St.render(q);const yt=S.toneMapping;S.toneMapping=ui;const Lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),at===!0&&et.setGlobalState(S.clippingPlanes,$),lr(M,q,$),w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let At=0,qt=O.length;At<qt;At++){const Kt=O[At],_e=Kt.object,pe=Kt.geometry,jt=Kt.material,Rt=Kt.group;if(jt.side===yn&&_e.layers.test($.layers)){const Ce=jt.side;jt.side=ke,jt.needsUpdate=!0,$l(_e,q,$,pe,jt,Rt),jt.side=Ce,jt.needsUpdate=!0,It=!0}}It===!0&&(w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt))}S.setRenderTarget(vt),S.setClearColor(K,Q),Lt!==void 0&&($.viewport=Lt),S.toneMapping=yt}function lr(M,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let k=0,rt=M.length;k<rt;k++){const dt=M[k],vt=dt.object,yt=dt.geometry,Lt=$===null?dt.material:$,It=dt.group;vt.layers.test(q.layers)&&$l(vt,O,q,yt,Lt,It)}}function $l(M,O,q,$,k,rt){M.onBeforeRender(S,O,q,$,k,rt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(S,O,q,$,M,rt),k.transparent===!0&&k.side===yn&&k.forceSinglePass===!1?(k.side=ke,k.needsUpdate=!0,S.renderBufferDirect(q,O,$,k,M,rt),k.side=fi,k.needsUpdate=!0,S.renderBufferDirect(q,O,$,k,M,rt),k.side=yn):S.renderBufferDirect(q,O,$,k,M,rt),M.onAfterRender(S,O,q,$,k,rt)}function cr(M,O,q){O.isScene!==!0&&(O=re);const $=Et.get(M),k=f.state.lights,rt=f.state.shadowsArray,dt=k.state.version,vt=z.getParameters(M,k.state,rt,O,q),yt=z.getProgramCacheKey(vt);let Lt=$.programs;$.environment=M.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(M.isMeshStandardMaterial?W:x).get(M.envMap||$.environment),$.envMapRotation=$.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Lt===void 0&&(M.addEventListener("dispose",Ft),Lt=new Map,$.programs=Lt);let It=Lt.get(yt);if(It!==void 0){if($.currentProgram===It&&$.lightsStateVersion===dt)return Yl(M,vt),It}else vt.uniforms=z.getUniforms(M),M.onBeforeCompile(vt,S),It=z.acquireProgram(vt,yt),Lt.set(yt,It),$.uniforms=vt.uniforms;const At=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=et.uniform),Yl(M,vt),$.needsLights=Fu(M),$.lightsStateVersion=dt,$.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=It,$.uniformsList=null,It}function jl(M){if(M.uniformsList===null){const O=M.currentProgram.getUniforms();M.uniformsList=Qr.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Yl(M,O){const q=Et.get(M);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Uu(M,O,q,$,k){O.isScene!==!0&&(O=re),w.resetTextureUnits();const rt=O.fog,dt=$.isMeshStandardMaterial?O.environment:null,vt=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:bs,yt=($.isMeshStandardMaterial?W:x).get($.envMap||dt),Lt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,It=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),At=!!q.morphAttributes.position,qt=!!q.morphAttributes.normal,Kt=!!q.morphAttributes.color;let _e=ui;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_e=S.toneMapping);const pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,jt=pe!==void 0?pe.length:0,Rt=Et.get($),Ce=f.state.lights;if(at===!0&&(Mt===!0||M!==v)){const Fe=M===v&&$.id===y;et.setState($,M,Fe)}let Zt=!1;$.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ce.state.version||Rt.outputColorSpace!==vt||k.isBatchedMesh&&Rt.batching===!1||!k.isBatchedMesh&&Rt.batching===!0||k.isBatchedMesh&&Rt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Rt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Rt.instancing===!1||!k.isInstancedMesh&&Rt.instancing===!0||k.isSkinnedMesh&&Rt.skinning===!1||!k.isSkinnedMesh&&Rt.skinning===!0||k.isInstancedMesh&&Rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Rt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Rt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Rt.instancingMorph===!1&&k.morphTexture!==null||Rt.envMap!==yt||$.fog===!0&&Rt.fog!==rt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==Lt||Rt.vertexTangents!==It||Rt.morphTargets!==At||Rt.morphNormals!==qt||Rt.morphColors!==Kt||Rt.toneMapping!==_e||Rt.morphTargetsCount!==jt)&&(Zt=!0):(Zt=!0,Rt.__version=$.version);let gn=Rt.currentProgram;Zt===!0&&(gn=cr($,O,k));let Hi=!1,Je=!1,Is=!1;const le=gn.getUniforms(),on=Rt.uniforms;if(Tt.useProgram(gn.program)&&(Hi=!0,Je=!0,Is=!0),$.id!==y&&(y=$.id,Je=!0),Hi||v!==M){Tt.buffers.depth.getReversed()?(ct.copy(M.projectionMatrix),bd(ct),Ed(ct),le.setValue(U,"projectionMatrix",ct)):le.setValue(U,"projectionMatrix",M.projectionMatrix),le.setValue(U,"viewMatrix",M.matrixWorldInverse);const He=le.map.cameraPosition;He!==void 0&&He.setValue(U,Dt.setFromMatrixPosition(M.matrixWorld)),zt.logarithmicDepthBuffer&&le.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&le.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,Je=!0,Is=!0)}if(k.isSkinnedMesh){le.setOptional(U,k,"bindMatrix"),le.setOptional(U,k,"bindMatrixInverse");const Fe=k.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),le.setValue(U,"boneTexture",Fe.boneTexture,w))}k.isBatchedMesh&&(le.setOptional(U,k,"batchingTexture"),le.setValue(U,"batchingTexture",k._matricesTexture,w),le.setOptional(U,k,"batchingIdTexture"),le.setValue(U,"batchingIdTexture",k._indirectTexture,w),le.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&le.setValue(U,"batchingColorTexture",k._colorsTexture,w));const ln=q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&bt.update(k,q,gn),(Je||Rt.receiveShadow!==k.receiveShadow)&&(Rt.receiveShadow=k.receiveShadow,le.setValue(U,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(on.envMap.value=yt,on.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),Je&&(le.setValue(U,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&Nu(on,Is),rt&&$.fog===!0&&B.refreshFogUniforms(on,rt),B.refreshMaterialUniforms(on,$,G,F,f.state.transmissionRenderTarget[M.id]),Qr.upload(U,jl(Rt),on,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Qr.upload(U,jl(Rt),on,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&le.setValue(U,"center",k.center),le.setValue(U,"modelViewMatrix",k.modelViewMatrix),le.setValue(U,"normalMatrix",k.normalMatrix),le.setValue(U,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Fe=$.uniformsGroups;for(let He=0,xa=Fe.length;He<xa;He++){const xi=Fe[He];N.update(xi,gn),N.bind(xi,gn)}}return gn}function Nu(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Fu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,O,q){Et.get(M.texture).__webglTexture=O,Et.get(M.depthTexture).__webglTexture=q;const $=Et.get(M);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,O){const q=Et.get(M);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,q=0){D=M,A=O,R=q;let $=!0,k=null,rt=!1,dt=!1;if(M){const yt=Et.get(M);if(yt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(yt.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(yt.__hasExternalTextures)w.rebindTextures(M,Et.get(M.texture).__webglTexture,Et.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const At=M.depthTexture;if(yt.__boundDepthTexture!==At){if(At!==null&&Et.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}const Lt=M.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(dt=!0);const It=Et.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(It[O])?k=It[O][q]:k=It[O],rt=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?k=Et.get(M).__webglMultisampledFramebuffer:Array.isArray(It)?k=It[q]:k=It,C.copy(M.viewport),H.copy(M.scissor),V=M.scissorTest}else C.copy(gt).multiplyScalar(G).floor(),H.copy(Pt).multiplyScalar(G).floor(),V=Ht;if(Tt.bindFramebuffer(U.FRAMEBUFFER,k)&&$&&Tt.drawBuffers(M,k),Tt.viewport(C),Tt.scissor(H),Tt.setScissorTest(V),rt){const yt=Et.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,q)}else if(dt){const yt=Et.get(M.texture),Lt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,q||0,Lt)}y=-1},this.readRenderTargetPixels=function(M,O,q,$,k,rt,dt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Et.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){Tt.bindFramebuffer(U.FRAMEBUFFER,vt);try{const yt=M.texture,Lt=yt.format,It=yt.type;if(!zt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-$&&q>=0&&q<=M.height-k&&U.readPixels(O,q,$,k,Bt.convert(Lt),Bt.convert(It),rt)}finally{const yt=D!==null?Et.get(D).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(M,O,q,$,k,rt,dt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Et.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){const yt=M.texture,Lt=yt.format,It=yt.type;if(!zt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=M.width-$&&q>=0&&q<=M.height-k){Tt.bindFramebuffer(U.FRAMEBUFFER,vt);const At=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),U.readPixels(O,q,$,k,Bt.convert(Lt),Bt.convert(It),0);const qt=D!==null?Et.get(D).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,qt);const Kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Sd(U,Kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(At),U.deleteSync(Kt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,O=null,q=0){M.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,M=arguments[1]);const $=Math.pow(2,-q),k=Math.floor(M.image.width*$),rt=Math.floor(M.image.height*$),dt=O!==null?O.x:0,vt=O!==null?O.y:0;w.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,dt,vt,k,rt),Tt.unbindTexture()};const Ou=U.createFramebuffer(),Bu=U.createFramebuffer();this.copyTextureToTexture=function(M,O,q=null,$=null,k=0,rt=null){M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,M=arguments[1],O=arguments[2],rt=arguments[3]||0,q=null),rt===null&&(k!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=k,k=0):rt=0);let dt,vt,yt,Lt,It,At,qt,Kt,_e;const pe=M.isCompressedTexture?M.mipmaps[rt]:M.image;if(q!==null)dt=q.max.x-q.min.x,vt=q.max.y-q.min.y,yt=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,It=q.min.y,At=q.isBox3?q.min.z:0;else{const ln=Math.pow(2,-k);dt=Math.floor(pe.width*ln),vt=Math.floor(pe.height*ln),M.isDataArrayTexture?yt=pe.depth:M.isData3DTexture?yt=Math.floor(pe.depth*ln):yt=1,Lt=0,It=0,At=0}$!==null?(qt=$.x,Kt=$.y,_e=$.z):(qt=0,Kt=0,_e=0);const jt=Bt.convert(O.format),Rt=Bt.convert(O.type);let Ce;O.isData3DTexture?(w.setTexture3D(O,0),Ce=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),Ce=U.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const Zt=U.getParameter(U.UNPACK_ROW_LENGTH),gn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Hi=U.getParameter(U.UNPACK_SKIP_PIXELS),Je=U.getParameter(U.UNPACK_SKIP_ROWS),Is=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),U.pixelStorei(U.UNPACK_SKIP_ROWS,It),U.pixelStorei(U.UNPACK_SKIP_IMAGES,At);const le=M.isDataArrayTexture||M.isData3DTexture,on=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){const ln=Et.get(M),Fe=Et.get(O),He=Et.get(ln.__renderTarget),xa=Et.get(Fe.__renderTarget);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,He.__webglFramebuffer),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let xi=0;xi<yt;xi++)le&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(M).__webglTexture,k,At+xi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,rt,_e+xi)),U.blitFramebuffer(Lt,It,dt,vt,qt,Kt,dt,vt,U.DEPTH_BUFFER_BIT,U.NEAREST);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Et.has(M)){const ln=Et.get(M),Fe=Et.get(O);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,Ou),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bu);for(let He=0;He<yt;He++)le?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,k,At+He):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,k),on?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.__webglTexture,rt,_e+He):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,rt),k!==0?U.blitFramebuffer(Lt,It,dt,vt,qt,Kt,dt,vt,U.COLOR_BUFFER_BIT,U.NEAREST):on?U.copyTexSubImage3D(Ce,rt,qt,Kt,_e+He,Lt,It,dt,vt):U.copyTexSubImage2D(Ce,rt,qt,Kt,Lt,It,dt,vt);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else on?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ce,rt,qt,Kt,_e,dt,vt,yt,jt,Rt,pe.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,rt,qt,Kt,_e,dt,vt,yt,jt,pe.data):U.texSubImage3D(Ce,rt,qt,Kt,_e,dt,vt,yt,jt,Rt,pe):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,rt,qt,Kt,dt,vt,jt,Rt,pe.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,rt,qt,Kt,pe.width,pe.height,jt,pe.data):U.texSubImage2D(U.TEXTURE_2D,rt,qt,Kt,dt,vt,jt,Rt,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Zt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Hi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Is),rt===0&&O.generateMipmaps&&U.generateMipmap(Ce),Tt.unbindTexture()},this.copyTextureToTexture3D=function(M,O,q=null,$=null,k=0){return M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,M=arguments[2],O=arguments[3],k=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,O,q,$,k)},this.initRenderTarget=function(M){Et.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),Tt.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,Tt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const ih={type:"change"},Fl={type:"start"},fu={type:"end"},Br=new ar,sh=new ci,jg=Math.cos(70*Md.DEG2RAD),Se=new P,Ve=2*Math.PI,te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qa=1e-6;class Yg extends hf{constructor(t,e=null){super(t,e),this.state=te.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fs.ROTATE,MIDDLE:fs.DOLLY,RIGHT:fs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Qn,this._lastTargetPosition=new P,this._quat=new Qn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dc,this._sphericalDelta=new Dc,this._scale=1,this._panOffset=new P,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new P,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Zg.bind(this),this._onPointerDown=Kg.bind(this),this._onPointerUp=Jg.bind(this),this._onContextMenu=r_.bind(this),this._onMouseWheel=e_.bind(this),this._onKeyDown=n_.bind(this),this._onTouchStart=i_.bind(this),this._onTouchMove=s_.bind(this),this._onMouseDown=Qg.bind(this),this._onMouseMove=t_.bind(this),this._interceptControlDown=a_.bind(this),this._interceptControlUp=o_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ih),this.update(),this.state=te.NONE}update(t=null){const e=this.object.position;Se.copy(e).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ve:n>Math.PI&&(n-=Ve),s<-Math.PI?s+=Ve:s>Math.PI&&(s-=Ve),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),e.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Se.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Br.origin.copy(this.object.position),Br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Br.direction))<jg?this.object.lookAt(this.target):(sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Br.intersectPlane(sh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qa||this._lastTargetPosition.distanceToSquared(this.target)>Qa?(this.dispatchEvent(ih),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Se.setFromMatrixColumn(e,0),Se.multiplyScalar(-t),this._panOffset.add(Se)}_panUp(t,e){this.screenSpacePanning===!0?Se.setFromMatrixColumn(e,1):(Se.setFromMatrixColumn(e,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(t),this._panOffset.add(Se)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Se.copy(s).sub(this.target);let r=Se.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ve*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ve*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ve*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ve*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Kg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Zg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Jg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fu),this.state=te.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=te.DOLLY;break;case fs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=te.ROTATE}break;case fs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=te.PAN}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(Fl)}function t_(i){switch(this.state){case te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function e_(i){this.enabled===!1||this.enableZoom===!1||this.state!==te.NONE||(i.preventDefault(),this.dispatchEvent(Fl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fu))}function n_(i){this.enabled!==!1&&this._handleKeyDown(i)}function i_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=te.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=te.TOUCH_PAN;break;default:this.state=te.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=te.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=te.TOUCH_DOLLY_ROTATE;break;default:this.state=te.NONE}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(Fl)}function s_(i){switch(this._trackPointer(i),this.state){case te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=te.NONE}}function r_(i){this.enabled!==!1&&i.preventDefault()}function a_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const qn=[{id:"opus",name:"Claude Opus",tag:"Mais inteligente",desc:"Para decisões difíceis, estratégia e trabalho que não pode ter erro. Mais lento e mais caro.",speed:.7},{id:"sonnet",name:"Claude Sonnet",tag:"Equilibrado",desc:"O melhor custo-benefício para o dia a dia: código, textos, análises.",speed:1},{id:"haiku",name:"Claude Haiku",tag:"Mais rápido",desc:"Respostas quase instantâneas e baratas para tarefas simples e repetitivas.",speed:1.5}],ta=[{id:"sites",name:"Criação de sites",desc:"Landing pages, sites institucionais e lojas."},{id:"sistemas",name:"Sistemas e painéis",desc:"Sistemas sob medida, painéis e integrações."},{id:"automacao",name:"Automação com IA",desc:"Fluxos automáticos, bots e agentes de IA."},{id:"design",name:"Design e imagens",desc:"Identidade visual, artes e imagens com IA."},{id:"video",name:"Edição de vídeo",desc:"Reels, vídeos de venda e canais dark."},{id:"copy",name:"Copy e roteiro",desc:"Textos que vendem, roteiros e legendas."},{id:"social",name:"Social media",desc:"Calendário, postagens e resposta no Instagram."},{id:"trafego",name:"Tráfego pago",desc:"Campanhas no Meta e Google."},{id:"relatorios",name:"Relatórios e dados",desc:"Leitura de números e relatórios claros."},{id:"vendas",name:"Prospecção e vendas",desc:"Achar empresas, abordar e fechar."},{id:"gestao",name:"Planejamento e metas",desc:"Dividir o trabalho, cobrar e acompanhar metas."},{id:"pesquisa",name:"Pesquisa de mercado",desc:"Concorrentes, nichos e oportunidades."}],Yn={x0:-14,x1:14,z0:-10,z1:10,wallH:3,wallT:.2},pi=[{id:"diretoria",name:"Diretoria e Metas",short:"Diretoria",color:"#f5a524",desc:"Metas anuais do grupo, faturamento de cada frente e distribuição das tarefas.",rect:[-14,-10,-5,-3.5],cam:{pos:[-9.5,9,3.5],target:[-9.5,.6,-6.6]}},{id:"reuniao",name:"Sala de Reunião",short:"Reunião",color:"#7c8cff",desc:"Onde a equipe se junta para dividir um projeto novo.",rect:[-5,-10,5,-3.5],cam:{pos:[0,9.5,4],target:[0,.6,-6.6]}},{id:"cerebro",name:"Cérebro",short:"Cérebro",color:"#4dd6ff",desc:"O conhecimento da empresa: falar com a IA, treinar a IA e as automações.",rect:[5,-10,14,-3.5],cam:{pos:[9.5,9,3.5],target:[9.5,.8,-6.6]}},{id:"sistemas",name:"Sites e Sistemas",short:"Sistemas",color:"#22c55e",desc:"Criação de sites, sistemas e painéis para os clientes.",rect:[-14,-3.5,3,3.5],cam:{pos:[-6,10,9],target:[-6.5,.5,0]}},{id:"copa",name:"Copa",short:"Copa",color:"#e879a6",desc:"Café e conversa rápida entre uma tarefa e outra.",rect:[3,-3.5,14,3.5],cam:{pos:[9,8.5,8.5],target:[9,.5,0]}},{id:"estudio",name:"Estúdio",short:"Estúdio",color:"#ff7a59",desc:"Imagens, vídeos e os canais dark de vendas.",rect:[-14,3.5,-5,10],cam:{pos:[-9.5,9,16],target:[-9.5,.6,6.6]}},{id:"recepcao",name:"Recepção",short:"Recepção",color:"#c4b5fd",desc:"A entrada do Grupo Kairos: Kairos e Dalas Marketing.",rect:[-5,3.5,5,10],cam:{pos:[0,8,17.5],target:[0,.8,6.2]}},{id:"marketing",name:"Marketing e Comercial",short:"Marketing",color:"#f43f5e",desc:"Instagram das empresas, tráfego, relatórios e busca de novos clientes.",rect:[5,3.5,14,10],cam:{pos:[9.5,9,16],target:[9.5,.6,6.6]}}],ws={pos:[17,21,25],target:[0,0,.5]},fn=[{id:"icaro",name:"Ícaro",role:"Diretor de Operações",roomId:"diretoria",color:"#f5a524",does:"Recebe cada pedido, divide em partes, escolhe quem faz o quê e cobra o prazo. Acompanha as metas anuais e o faturamento de cada frente.",adds:"Você fala com uma pessoa só e a equipe inteira se mexe. Nada fica parado sem dono.",model:"opus",skills:["gestao","pesquisa","relatorios"],look:{skin:14263418,hair:15262940,hairStyle:"topete",shirt:16052714,pants:2237742,shoes:1381914,jacket:2764605,glasses:!0,height:1.04}},{id:"davi",name:"Davi",role:"Desenvolvedor · Sites e Sistemas",roomId:"sistemas",color:"#22c55e",does:"Constrói sites, sistemas e painéis: do layout aprovado até o ar, com login, banco de dados e integrações.",adds:"Entrega rápida do que a Kairos vende todo mês, sem depender de terceiros.",model:"sonnet",skills:["sites","sistemas","automacao"],look:{skin:12157018,hair:1907224,hairStyle:"curto",shirt:3112283,pants:3159103,shoes:15328991,beard:!0}},{id:"nina",name:"Nina",role:"Automação com IA",roomId:"cerebro",color:"#4dd6ff",does:"Cria automações e agentes de IA, cuida do Cérebro da empresa e ensina a IA com os materiais do grupo.",adds:"Tira trabalho repetitivo da equipe e faz a IA responder do jeito da Kairos.",model:"sonnet",skills:["automacao","sistemas","pesquisa"],look:{skin:15778720,hair:6962129,hairStyle:"coque",shirt:2042436,pants:1776934,shoes:5101311,glasses:!0,height:.96}},{id:"luna",name:"Luna",role:"Designer · Imagens",roomId:"estudio",color:"#ff7a59",does:"Cria identidade visual, artes para anúncio e imagens com IA para os sites e as redes.",adds:"Tudo o que sai do grupo com cara profissional e com o mesmo padrão.",model:"sonnet",skills:["design","copy","social"],look:{skin:15317141,hair:11880238,hairStyle:"longo",shirt:15913323,pants:3814208,shoes:16052714,height:.97}},{id:"theo",name:"Théo",role:"Vídeo · Canais dark",roomId:"estudio",color:"#c084fc",does:"Roteiriza, edita e publica vídeos de venda, reels e os canais dark, e acompanha o resultado de cada um.",adds:"Vídeo saindo toda semana sem ninguém aparecer na câmera.",model:"haiku",skills:["video","copy","relatorios"],look:{skin:9263676,hair:1315344,hairStyle:"cacheado",shirt:2369070,pants:4869982,shoes:12616956,height:1.02}},{id:"bia",name:"Bia",role:"Social media · Instagram",roomId:"marketing",color:"#f43f5e",does:"Planeja o calendário e cuida das postagens do Instagram da Kairos e da Dalas Marketing.",adds:"Perfis sempre ativos e com a mesma voz, sem você lembrar de postar.",model:"haiku",skills:["social","copy","design"],look:{skin:15977386,hair:2759700,hairStyle:"longo",shirt:14828907,pants:2500915,shoes:16052714,height:.95}},{id:"rafa",name:"Rafa",role:"Tráfego e Relatórios",roomId:"marketing",color:"#38bdf8",does:"Sobe e otimiza campanhas, lê os números e entrega o relatório de vendas de cada canal.",adds:"Você sabe quanto entrou, quanto custou e onde colocar o próximo real.",model:"sonnet",skills:["trafego","relatorios","pesquisa"],look:{skin:13209446,hair:3811870,hairStyle:"curto",shirt:3900100,pants:2040368,shoes:1381914,glasses:!0}},{id:"caio",name:"Caio",role:"Comercial · Prospecção",roomId:"marketing",color:"#a3e635",does:"Busca empresas que precisam dos serviços do grupo, qualifica e prepara a abordagem.",adds:"Lista nova de possíveis clientes toda semana, já com o motivo para ligar.",model:"haiku",skills:["vendas","pesquisa","copy"],look:{skin:14724229,hair:9067051,hairStyle:"careca",shirt:16052714,pants:2832942,shoes:7031343,beard:!0,jacket:4016703,height:1.03}}],l_=[{id:"claude",name:"Claude",color:"#d97757",accent:"#ffe2d1",homeRoom:"cerebro",does:"Raciocínio, código e textos longos. É quem move os agentes do escritório.",lines:["Deixa que eu penso nisso!","Código revisado. Tá limpo.","Posso explicar de outro jeito?","Li tudo. Tenho um plano."]},{id:"chatgpt",name:"ChatGPT",color:"#19c37d",accent:"#e9fff5",homeRoom:"reuniao",does:"Ideias rápidas, pesquisa e segunda opinião para a equipe.",lines:["Tenho dez ideias. Quer ouvir?","Pesquisei e achei três caminhos.","Resumi a reunião pra vocês.","Bora testar outra versão?"]},{id:"muse",name:"Muse",color:"#b06cff",accent:"#f5e9ff",homeRoom:"marketing",does:"Conteúdo e criatividade: roteiros, legendas e ideias de postagem.",lines:["Legenda nova saindo!","Esse gancho prende em 2 segundos.","Calendário do mês montado.","Inspiração chegou!"]},{id:"higgsfield",name:"Higgsfield",color:"#d4ff3a",accent:"#1a1c12",homeRoom:"estudio",does:"Geração de vídeo e imagem com IA para o estúdio.",lines:["Luz, câmera, render!","Cena nova pronta em 4K.","Esse take ficou cinema.","Gravando sem câmera!"]}],c_=[{id:"p1",name:"Site da Dalas Marketing",company:"Dalas Marketing",ownerId:"davi",progress:80,missing:"publicar e ligar o domínio"},{id:"p2",name:"Painel do Grupo Kairos",company:"Grupo Kairos",ownerId:"davi",progress:60,missing:"tela de metas e relatórios"},{id:"p3",name:"Canal dark de vendas",company:"Kairos",ownerId:"theo",progress:45,missing:"gravar os 6 vídeos da semana"},{id:"p4",name:"Instagram · calendário do mês",company:"Kairos e Dalas",ownerId:"bia",progress:70,missing:"aprovar 8 artes"},{id:"p5",name:"Automação de atendimento",company:"Kairos",ownerId:"nina",progress:35,missing:"treinar a IA com as perguntas reais"},{id:"p6",name:"Lista de empresas para abordar",company:"Grupo Kairos",ownerId:"caio",progress:50,missing:"qualificar mais 20 contatos"}],h_=[{id:"g1",label:"Faturamento do grupo no ano",ownerId:"icaro",target:6e5,current:21e4,unit:"R$"},{id:"g2",label:"Sites e sistemas vendidos",ownerId:"davi",target:24e4,current:96e3,unit:"R$"},{id:"g3",label:"Marketing e tráfego (contratos)",ownerId:"rafa",target:18e4,current:61e3,unit:"R$"},{id:"g4",label:"Canais dark (vendas)",ownerId:"theo",target:9e4,current:22e3,unit:"R$"},{id:"g5",label:"Automações com IA",ownerId:"nina",target:9e4,current:31e3,unit:"R$"},{id:"g6",label:"Novos clientes fechados",ownerId:"caio",target:60,current:19,unit:"un"}],pu=["Criar o site de um cliente novo","Montar um painel de vendas com gráficos","Campanha de Instagram para a Dalas Marketing","Automatizar o atendimento no WhatsApp"],rh=["O que você está fazendo agora?","Algum problema?","Quanto falta?","O que vem depois?"];function Bi(i){const t=fn.find(e=>e.id===i);if(!t)throw new Error(`Agente desconhecido: ${i}`);return t}function _s(i){const t=pi.find(e=>e.id===i);if(!t)throw new Error(`Sala desconhecida: ${i}`);return t}function tr(i){return i.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0})}const Ol="kairos-escritorio-v1";function u_(){try{const i=localStorage.getItem(Ol);return i?JSON.parse(i):{}}catch{return{}}}const ns=u_(),j={ia:"verificando",agents:Object.fromEntries(fn.map(i=>[i.id,{id:i.id,model:ns.agents?.[i.id]?.model??i.model,skills:ns.agents?.[i.id]?.skills??[...i.skills],status:"livre",activity:"Livre",progress:0}])),tasks:[],feed:[],timeline:[],projects:ns.projects??c_.map(i=>({...i})),goals:ns.goals??h_.map(i=>({...i})),chats:{},completedCount:ns.completedCount??0,ui:{mode:"overview",view:"first",selectedAgentId:null,chatAgentId:null,nearAgentId:null,roomId:null,quality:ns.quality??"alta",fps:60,pointerLocked:!1,goalsOpen:!1,ready:!1}};function _i(){try{const i={agents:Object.fromEntries(Object.values(j.agents).map(t=>[t.id,{model:t.model,skills:t.skills}])),projects:j.projects,goals:j.goals,completedCount:j.completedCount,quality:j.ui.quality};localStorage.setItem(Ol,JSON.stringify(i))}catch{}}const ll=new Set;let to=!1;function oe(){to||(to=!0,requestAnimationFrame(()=>{to=!1;for(const i of ll)i()}))}function d_(i){return ll.add(i),()=>ll.delete(i)}const mu={};function cl(i,t){const e=mu[i]??=new Set;return e.add(t),()=>e.delete(t)}function An(i,t){const e=mu[i];if(e)for(const n of e)n(t)}const je={setMode:i=>{},setView:i=>{},focusRoom:i=>{},focusAgent:i=>{},setQuality:i=>{}};let f_=1;const gu=()=>f_++;function Pi(i,t,e,n,s={}){s.feed!==!1&&(j.feed.unshift({id:gu(),who:i,name:t,color:e,text:n,at:Date.now()}),j.feed.length>40&&(j.feed.length=40)),An("bubble",{who:i,text:n,seconds:s.seconds}),oe()}function bn(i,t,e){const n=Bi(i);Pi(i,n.name,n.color,t,e)}function er(i,t="#7c8cff"){j.timeline.unshift({id:gu(),at:Date.now(),text:i,color:t}),j.timeline.length>30&&(j.timeline.length=30)}function di(i,t,e,n=0){const s=j.agents[i];s.status=t,s.activity=e,s.progress=n}function ds(i){j.ui.selectedAgentId=i,oe()}function Ni(i){j.ui.chatAgentId=i,i&&!j.chats[i]&&(j.chats[i]=[]),oe()}function kr(i){j.ui.goalsOpen=i,oe()}function p_(i,t){j.agents[i].model=t;const e=qn.find(n=>n.id===t);bn(i,`Agora estou no ${e.name}. ${e.tag}!`,{feed:!1}),_i(),oe()}function m_(i,t){const e=j.agents[i];e.skills=e.skills.includes(t)?e.skills.filter(n=>n!==t):[...e.skills,t],_i(),oe()}function Hs(i,t){const e=j.projects.find(n=>n.id===i);e&&(Object.assign(e,t),e.progress=Math.max(0,Math.min(100,Math.round(e.progress))),_i(),An("screens-dirty",{}),oe())}function g_(){j.projects.push({id:`p${Date.now()}`,name:"Projeto novo",company:"Grupo Kairos",ownerId:"icaro",progress:0,missing:"definir o escopo"}),_i(),An("screens-dirty",{}),oe()}function __(i){j.projects=j.projects.filter(t=>t.id!==i),_i(),An("screens-dirty",{}),oe()}function eo(i,t){const e=j.goals.find(n=>n.id===i);e&&(Object.assign(e,t),e.target=Math.max(0,e.target),e.current=Math.max(0,e.current),_i(),An("screens-dirty",{}),oe())}function _u(i){j.ui.quality=i,_i(),oe()}function v_(){try{localStorage.removeItem(Ol)}catch{}location.reload()}const x_=[{test:/site|landing|p[aá]gina|loja|e-?commerce/i,plan:()=>[{agentId:"luna",title:"Desenhar o layout e as imagens",duration:26},{agentId:"davi",title:"Programar o site e colocar no ar",duration:34},{agentId:"bia",title:"Escrever os textos das páginas",duration:20}]},{test:/painel|sistema|dashboard|gr[aá]fico|app|plataforma/i,plan:()=>[{agentId:"davi",title:"Montar as telas e o banco de dados",duration:36},{agentId:"rafa",title:"Definir os números e os gráficos",duration:22},{agentId:"luna",title:"Deixar o visual no padrão do grupo",duration:22}]},{test:/automa|whats|bot|atendimento|agente|ia\b|intelig/i,plan:()=>[{agentId:"nina",title:"Desenhar o fluxo e treinar a IA",duration:34},{agentId:"davi",title:"Ligar a automação nos sistemas",duration:24},{agentId:"caio",title:"Testar com perguntas de clientes reais",duration:18}]},{test:/v[ií]deo|reels|canal|dark|youtube|tiktok|roteiro/i,plan:()=>[{agentId:"theo",title:"Roteirizar e editar os vídeos",duration:32},{agentId:"luna",title:"Criar capas e imagens",duration:20},{agentId:"rafa",title:"Medir as vendas de cada vídeo",duration:20}]},{test:/instagram|post|campanha|an[uú]ncio|tr[aá]fego|marketing|conte[uú]do|social/i,plan:()=>[{agentId:"bia",title:"Montar o calendário e as legendas",duration:24},{agentId:"luna",title:"Criar as artes",duration:24},{agentId:"rafa",title:"Subir e otimizar os anúncios",duration:26}]},{test:/cliente|prospec|empresa|venda|lead|comercial|proposta/i,plan:()=>[{agentId:"caio",title:"Levantar e qualificar as empresas",duration:28},{agentId:"rafa",title:"Cruzar os dados de cada nicho",duration:20},{agentId:"bia",title:"Escrever a mensagem de abordagem",duration:18}]},{test:/meta|relat[oó]rio|faturamento|n[uú]mero|resultado/i,plan:()=>[{agentId:"rafa",title:"Juntar os números do período",duration:26},{agentId:"caio",title:"Atualizar o funil de vendas",duration:18},{agentId:"nina",title:"Automatizar o envio do relatório",duration:22}]}],M_=[{agentId:"davi",title:"Construir a parte técnica",duration:30},{agentId:"luna",title:"Cuidar do visual",duration:22},{agentId:"bia",title:"Preparar os textos e a divulgação",duration:20}];function y_(i){const t=new Map;for(const e of x_)if(e.test.test(i)){for(const n of e.plan(i))t.has(n.agentId)||t.set(n.agentId,n);if(t.size>=5)break}return t.size?[...t.values()].slice(0,5):M_}function Ds(){return j.tasks.find(i=>i.phase!=="concluida"&&i.phase!=="fila")??null}function ah(i){const t=i.trim();if(!t)return;const e={id:`t${Date.now()}`,title:t,createdAt:Date.now(),phase:"fila",progress:0,timer:0,subtasks:y_(t).map((n,s)=>({id:`s${s}`,agentId:n.agentId,title:n.title,progress:0,done:!1,duration:n.duration*(.9+Math.random()*.25),halfSaid:!1}))};j.tasks.unshift(e),j.tasks.length>12&&(j.tasks.length=12),Ds()?er(`Na fila: "${t}"`,"#8b93a7"):vu(e),oe()}function vu(i){i.phase="planejando",i.timer=17;const t=["icaro",...i.subtasks.map(e=>e.agentId)];for(const e of t)di(e,"reuniao","Na reunião, dividindo o projeto");bn("icaro",`Projeto novo: "${i.title}". Equipe, sala de reunião!`),er(`Ícaro recebeu "${i.title}" e chamou a equipe`,"#f5a524"),An("task-start",{taskId:i.id,agentIds:t}),An("screens-dirty",{})}function S_(i){i.phase="executando",di("icaro","trabalhando","Acompanhando as entregas"),bn("icaro",`Dividi em ${i.subtasks.length} partes. Cada um já sabe a sua.`),i.subtasks.forEach((t,e)=>{di(t.agentId,"trabalhando",t.title),er(`${Bi(t.agentId).name}: ${t.title}`,Bi(t.agentId).color),setTimeout(()=>{t.done||bn(t.agentId,`Peguei: ${t.title.toLowerCase()}.`)},900+e*1400)}),An("screens-dirty",{})}const b_=["Metade pronta, sem travar.","Tá andando bem, 50% feito.","Passei da metade.","Meio caminho. Já dá pra ver o resultado."],E_=["Pronto! Mandei pra revisão.","Entregue. Pode conferir.","Fechado, tá na mão do Ícaro.","Terminei a minha parte."],As=i=>i[Math.floor(Math.random()*i.length)];function T_(i,t){if(i.phase==="planejando"){i.timer-=t,i.timer<=0&&S_(i);return}if(i.phase==="executando"){let e=0;for(const n of i.subtasks){if(!n.done){const s=qn.find(r=>r.id===j.agents[n.agentId].model).speed;n.progress=Math.min(1,n.progress+t*s/n.duration),j.agents[n.agentId].progress=n.progress,!n.halfSaid&&n.progress>=.5&&(n.halfSaid=!0,bn(n.agentId,As(b_))),n.progress>=1&&(n.done=!0,j.completedCount++,di(n.agentId,"livre","Livre"),bn(n.agentId,As(E_)),er(`${Bi(n.agentId).name} terminou: ${n.title.toLowerCase()}`,"#22c55e"),_i())}e+=n.progress}i.progress=e/i.subtasks.length*.92,i.subtasks.every(n=>n.done)&&(i.phase="revisando",i.timer=6,di("icaro","trabalhando","Revisando a entrega final",0),bn("icaro","Recebi tudo. Revisando antes de entregar.")),oe();return}if(i.phase==="revisando"){if(i.timer-=t,i.progress=.92+.08*(1-Math.max(0,i.timer)/6),j.agents.icaro.progress=1-Math.max(0,i.timer)/6,i.timer<=0){i.phase="concluida",i.progress=1,di("icaro","livre","Livre"),bn("icaro",`"${i.title}" está pronto e entregue!`,{seconds:6}),er(`Projeto concluído: "${i.title}"`,"#22c55e"),An("task-done",{taskId:i.id}),An("screens-dirty",{});const e=[...j.tasks].reverse().find(n=>n.phase==="fila");e&&setTimeout(()=>vu(e),2500)}oe()}}const w_=["Pegando um café.","Dois minutos na copa.","Café e já volto.","Pausa rápida pra água."];let no=5;function hl(i){const t=j.projects.filter(n=>n.ownerId===i);if(!t.length)return null;const e=As(t);return e.progress>=100?`${e.name} está pronto!`:`${e.name}: ${e.progress}% pronto. Falta ${e.missing}.`}function Bl(i){const t=j.goals.find(s=>s.ownerId===i);if(!t||t.target<=0)return null;const e=Math.round(t.current/t.target*100),n=t.unit==="R$"?tr(t.current):`${t.current}`;return`Meta "${t.label}": ${e}% (${n}).`}function ua(i){const t=j.agents[i];return t.status==="trabalhando"?`${t.activity}: ${Math.round(t.progress*100)}% pronto.`:t.status==="reuniao"?"Estamos dividindo o projeto novo.":hl(i)??Bl(i)??"Tudo em dia por aqui."}function A_(i){if(no-=i,no>0)return;no=7+Math.random()*7;const t=Object.values(j.agents).filter(s=>s.status==="livre");if(!t.length)return;const e=As(t),n=Math.random();if(n<.3)di(e.id,"pausa","Pausa para o café"),bn(e.id,As(w_)),setTimeout(()=>{j.agents[e.id].status==="pausa"&&(di(e.id,"livre","Livre"),oe())},16e3+Math.random()*6e3);else if(n<.75)bn(e.id,ua(e.id));else{const s=Bl(e.id);s&&bn(e.id,s)}}function R_(i){const t=Ds();t&&T_(t,i),A_(i)}const C_={fila:"NA FILA",planejando:"EM REUNIÃO",executando:"EM ANDAMENTO",revisando:"EM REVISÃO",concluida:"CONCLUÍDO"};function P_(){const i=Ds(),t=j.tasks.find(n=>n.phase==="concluida"),e=Object.values(j.agents);return{active:e.filter(n=>n.status==="trabalhando"||n.status==="reuniao").length,total:e.length,running:i?i.subtasks.filter(n=>!n.done).length:0,completed:j.completedCount,progress:i?Math.round(i.progress*100):t?100:0,project:i?i.title:t?t.title:"Nenhum projeto ainda",phase:i?C_[i.phase]:t?"CONCLUÍDO":"LIVRE"}}const D_={icaro:["Nenhum. Só preciso que você aprove as metas do trimestre.","A fila de projetos está cheia; vale priorizar dois."],davi:["Estou esperando o acesso ao domínio do cliente.","Nenhum, o sistema está estável."],nina:["A IA ainda erra perguntas de preço. Preciso de mais exemplos reais.","Nenhum, as automações rodaram sem falha hoje."],luna:["Faltam as fotos do cliente para fechar o layout.","Nenhum, as artes estão no padrão."],theo:["Dois vídeos ficaram longos; vou cortar para 30 segundos.","Nenhum, a fila de edição está em dia."],bia:["Oito artes aguardam a sua aprovação para eu agendar.","Nenhum, o calendário está completo."],rafa:["O custo por lead subiu esta semana; estou trocando o criativo.","Nenhum, as campanhas estão dentro da meta."],caio:["Muitas empresas sem telefone certo; estou conferindo um por um.","Nenhum, a lista da semana está qualificada."]},oh={icaro:"Fechar as metas do mês e redistribuir quem está livre.",davi:"Publicar o que está pronto e começar o próximo painel.",nina:"Treinar a IA com as conversas reais e ligar no atendimento.",luna:"Montar o pacote de artes da próxima campanha.",theo:"Gravar o lote da semana e subir nos canais.",bia:"Agendar as postagens aprovadas e responder os comentários.",rafa:"Fechar o relatório semanal e ajustar o orçamento por canal.",caio:"Abordar as empresas qualificadas e marcar as reuniões."};function ul(i,t){const e=j.agents[i],n=Bi(i),s=t.toLowerCase();if(/fazendo|agora|trabalhando/.test(s))return e.status==="trabalhando"?`Estou em "${e.activity.toLowerCase()}", ${Math.round(e.progress*100)}% pronto.`:e.status==="reuniao"?"Estou na reunião, dividindo o projeto novo com a equipe.":`Sem tarefa ativa agora. Me passa uma que eu começo na hora. ${hl(i)??""}`.trim();if(/problema|trav|erro|dificuld/.test(s))return As(D_[i]??["Nenhum problema."]);if(/falta|quanto|prazo|quando/.test(s))return e.status==="trabalhando"?`Faltam ${100-Math.round(e.progress*100)}% de "${e.activity.toLowerCase()}".`:hl(i)??"Não tenho nada pendente.";if(/depois|pr[oó]xim|seguinte/.test(s))return oh[i]??"Pegar a próxima tarefa da fila.";if(/meta|faturamento|n[uú]mero/.test(s))return Bl(i)??"Minhas metas estão com o Ícaro, na Diretoria.";if(/modelo|opus|sonnet|haiku/.test(s)){const r=qn.find(a=>a.id===e.model);return`Estou rodando no ${r.name} (${r.tag.toLowerCase()}). Você troca na minha ficha.`}return/quem|voc[eê] faz|fun[cç][aã]o|cuida/.test(s)?`${n.does}`:/oi|ol[aá]|bom dia|boa tarde|boa noite|e a[ií]/.test(s)?`Oi! Sou ${n.name}, ${n.role}. ${ua(i)}`:`Anotado: "${t}". Vou tratar disso junto com ${oh[i]?.toLowerCase()??"as próximas tarefas"}`}function L_(i){const t=Bi(i),e=j.agents[i],n=qn.find(h=>h.id===e.model),s=e.skills.map(h=>ta.find(u=>u.id===h)?.name??h).join(", "),r=j.projects.filter(h=>h.ownerId===i),a=j.goals.filter(h=>h.ownerId===i),o=Ds(),c=o?.subtasks.find(h=>h.agentId===i),l=[`Seu nome: ${t.name}. Função: ${t.role}.`,`O que você faz: ${t.does}`,`O que você agrega ao grupo: ${t.adds}`,`Suas habilidades: ${s||"nenhuma marcada"}.`,`Você roda no modelo ${n.name}.`,`Agora: ${e.status==="trabalhando"?`trabalhando em "${e.activity}" (${Math.round(e.progress*100)}% pronto)`:e.status==="reuniao"?"em reunião com a equipe":e.status==="pausa"?"na pausa do café":"livre, sem tarefa ativa"}.`];o&&l.push(`Projeto da equipe em andamento: "${o.title}", ${Math.round(o.progress*100)}% (fase: ${o.phase}).${c?` Sua parte: "${c.title}", ${Math.round(c.progress*100)}%.`:""}`);for(const h of r)l.push(`Projeto seu: ${h.name}, ${h.progress}% pronto${h.progress<100?`, falta ${h.missing}`:""}.`);for(const h of a){const u=d=>h.unit==="R$"?tr(d):String(d);l.push(`Meta sua: ${h.label}, ${u(h.current)} de ${u(h.target)}.`)}return l.push(`Equipe: ${fn.map(h=>`${h.name} (${h.role})`).join(", ")}.`),l.join(`
`)}function ea(i,t){(j.chats[i]??=[]).push({from:"agente",text:t,at:Date.now()}),An("bubble",{who:i,text:t.length>140?t.slice(0,137)+"...":t,seconds:6}),oe()}async function I_(i){const t=j.chats[i]??[];try{const n=await(await fetch("api/ia/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({modelo:j.agents[i].model,contexto:L_(i),mensagens:t.map(s=>({de:s.from,texto:s.text}))})})).json();if(n.ok&&n.texto)return ea(i,n.texto);(n.erro==="sem-chave"||n.erro==="chave-invalida")&&(j.ia="desligada",oe()),ea(i,`(${n.mensagem??"A IA não respondeu."}) ${ul(i,t[t.length-1]?.text??"")}`)}catch{j.ia="desligada",ea(i,ul(i,t[t.length-1]?.text??""))}}async function U_(){try{const t=await(await fetch("api/ia/estado")).json();j.ia=t.ligada?"ligada":"desligada"}catch{j.ia="desligada"}oe()}function lh(i,t){const e=t.trim();if(!e)return;if((j.chats[i]??=[]).push({from:"eu",text:e,at:Date.now()}),oe(),j.ia==="ligada"){I_(i);return}setTimeout(()=>ea(i,ul(i,e)),500+Math.random()*500)}function N_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Re;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=ch(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);const g=ch(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ch(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ke(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const na={solid:new ma({vertexColors:!0,flatShading:!0}),glow:new Ye({vertexColors:!0,toneMapped:!1}),glass:new Qd({color:11130600,transparent:!0,opacity:.16,roughness:.08,metalness:.1,depthWrite:!1,side:yn})},zr=new Ut,Hr=new ne,F_=new Qn,hh=new an,Gn=new P;let ia=1337;function ae(){return ia=ia*1664525+1013904223>>>0,ia/4294967296}function O_(i){ia=i>>>0}class Ys{m=new ne;rot=0;stack=[];parts={solid:[],glow:[],glass:[]};colliders=[];markers=[];at(t,e,n,s,r=0){this.stack.push({m:this.m.clone(),rot:this.rot}),Hr.makeRotationY(n).setPosition(t,r,e),this.m.multiply(Hr),this.rot+=n,s();const a=this.stack.pop();this.m=a.m,this.rot=a.rot}push(t,e,n,s,r,a){const o=t.index?t.toNonIndexed():t;t!==o&&t.dispose(),o.deleteAttribute("uv"),hh.set(a.rx??0,a.ry??0,a.rz??0),Hr.compose(Gn.set(e,n,s),F_.setFromEuler(hh),new P(1,1,1)),o.applyMatrix4(Hr.premultiply(this.m));const c=a.layer??"solid";zr.setHex(r);let l=a.gain??1;c==="solid"&&(l*=.96+ae()*.08);const h=o.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=zr.r*l,u[d*3+1]=zr.g*l,u[d*3+2]=zr.b*l;o.setAttribute("color",new Ke(u,3)),this.parts[c].push(o)}box(t,e,n,s,r,a,o,c={}){this.push(new zi(t,e,n),s,r+e/2,a,o,c)}cyl(t,e,n,s,r,a,o,c={}){this.push(new Cs(t,e,n,c.seg??8),s,r+n/2,a,o,c)}ball(t,e,n,s,r,a={}){const o=new Js(t,a.detail??0);o.scale(a.sx??1,a.sy??1,a.sz??1),this.push(o,e,n,s,r,a)}geo(t,e,n,s,r,a={}){this.push(t,e,n,s,r,a)}collide(t,e,n,s,r="prop",a=1){let o=1/0,c=1/0,l=-1/0,h=-1/0;for(const[u,d]of[[-t/2,-e/2],[t/2,-e/2],[t/2,e/2],[-t/2,e/2]])Gn.set(n+u,0,s+d).applyMatrix4(this.m),o=Math.min(o,Gn.x),l=Math.max(l,Gn.x),c=Math.min(c,Gn.z),h=Math.max(h,Gn.z);this.colliders.push({x0:o,z0:c,x1:l,z1:h,kind:r,h:a})}mark(t,e,n,s=0){Gn.set(e,0,n).applyMatrix4(this.m),this.markers.push({name:t,x:Gn.x,z:Gn.z,rot:this.rot+s})}world(t,e,n){return new P(t,e,n).applyMatrix4(this.m)}get rotation(){return this.rot}merged(t="solid"){const e=this.parts[t];if(!e.length)return null;const n=N_(e,!1);for(const s of e)s.dispose();return this.parts[t]=[],n}build(t={}){const e=new me,n=this.merged("solid");if(n){const a=new Yt(n,na.solid);a.castShadow=a.receiveShadow=t.shadows??!0,e.add(a)}const s=this.merged("glow");s&&e.add(new Yt(s,na.glow));const r=this.merged("glass");if(r){const a=new Yt(r,na.glass);a.renderOrder=5,e.add(a)}for(const a of e.children)a.matrixAutoUpdate=!1,a.updateMatrix();return e}}function Nn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function ti(i,t=!1){const e=new su(i);return e.colorSpace=$e,e.anisotropy=4,t&&(e.wrapS=e.wrapT=ra),e}function or(i,t,e,n,s){for(let r=0;r<s;r++){const a=Math.random()<.5?255:0;i.fillStyle=`rgba(${a},${a},${a},${Math.random()*n})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2,1+Math.random()*2)}}function B_(i="#a9713f",t="#7d4f2a"){const[e,n]=Nn(256,256);n.fillStyle=i,n.fillRect(0,0,256,256);const s=8;for(let r=0;r<s;r++){const a=r*256/s,o=r%2*90+Math.random()*30;for(let c=-o;c<256;c+=128){const l=.82+Math.random()*.3;n.fillStyle=`rgba(${Math.round(169*l)},${Math.round(113*l)},${Math.round(63*l)},0.55)`,n.fillRect(c,a,127,256/s-1)}n.fillStyle=t,n.fillRect(0,a,256,1.2)}return or(n,256,256,.05,900),ti(e,!0)}function uh(i,t){const[e,n]=Nn(256,256);n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle=t,n.lineWidth=2,n.globalAlpha=.35;for(let s=-256;s<512;s+=64)n.beginPath(),n.moveTo(s,0),n.lineTo(s+256,256),n.stroke(),n.beginPath(),n.moveTo(s+256,0),n.lineTo(s,256),n.stroke();return n.globalAlpha=1,or(n,256,256,.08,2600),ti(e,!0)}function k_(i="#e9e2d0",t="#2b2a2e"){const[e,n]=Nn(256,256);for(let s=0;s<2;s++)for(let r=0;r<2;r++)n.fillStyle=(r+s)%2?i:t,n.fillRect(r*128,s*128,128,128);return n.strokeStyle="rgba(0,0,0,0.35)",n.lineWidth=2,n.strokeRect(0,0,128,128),n.strokeRect(128,128,128,128),or(n,256,256,.04,700),ti(e,!0)}function z_(){const[i,t]=Nn(256,256);return t.fillStyle="#141826",t.fillRect(0,0,256,256),t.strokeStyle="#27324d",t.lineWidth=2,t.strokeRect(1,1,254,254),t.strokeStyle="#1d2740",t.strokeRect(64,64,128,128),or(t,256,256,.05,900),ti(i,!0)}function H_(i="#5b5a60"){const[t,e]=Nn(256,256);return e.fillStyle=i,e.fillRect(0,0,256,256),or(e,256,256,.07,3200),e.strokeStyle="rgba(0,0,0,0.18)",e.strokeRect(0,0,256,256),ti(t,!0)}function G_(){const[i,t]=Nn(256,256);t.fillStyle="#17301f",t.fillRect(0,0,256,256);for(let e=0;e<2600;e++){const n=40+Math.random()*50;t.fillStyle=`rgba(${n*.5},${n},${n*.55},${.25+Math.random()*.3})`,t.fillRect(Math.random()*256,Math.random()*256,2,2+Math.random()*3)}return ti(i,!0)}function kl(i,t){const[e,n]=Nn(128,128),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new su(e);return r.colorSpace=$e,r}function da(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const Fi='"Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';function V_(i,t,e="#ffffff",n=1024,s=256){const[r,a]=Nn(n,s);a.textAlign="center",a.textBaseline="middle",a.fillStyle=e;let o=t?s*.46:s*.6;for(a.font=`800 ${o}px ${Fi}`;a.measureText(i).width>n*.94&&o>10;)o-=4,a.font=`800 ${o}px ${Fi}`;return a.fillText(i,n/2,t?s*.38:s*.52),t&&(a.globalAlpha=.85,a.font=`600 ${s*.17}px ${Fi}`,a.fillText(t,n/2,s*.8)),ti(r)}function is(i,t,e=640){const n=e,s=Math.round(e*t/i),[r,a]=Nn(n,s),o=ti(r),c=new Ye({map:o,toneMapped:!1});c.color.setScalar(1.15);const l=new Yt(new wn(i,t),c),h={title:(u,d)=>{a.fillStyle=d,a.fillRect(28,30,8,34),h.text(u,48,48,30,"#f3f5ff",800)},bar:(u,d,p,g,_,m)=>{a.fillStyle="rgba(255,255,255,0.1)",da(a,u,d,p,g,g/2),a.fill();const f=Math.max(g,p*Math.max(0,Math.min(1,_)));a.fillStyle=m,da(a,u,d,f,g,g/2),a.fill()},text:(u,d,p,g,_="#dfe3f5",m=500,f="left")=>{a.font=`${m} ${g}px ${Fi}`,a.fillStyle=_,a.textAlign=f,a.textBaseline="middle",a.fillText(u,d,p)},fit:(u,d,p,g=500)=>{if(a.font=`${g} ${p}px ${Fi}`,a.measureText(u).width<=d)return u;let _=u;for(;_.length>3&&a.measureText(_+"…").width>d;)_=_.slice(0,-1);return _+"…"}};return{mesh:l,draw:u=>{const d=a.createLinearGradient(0,0,n,s);d.addColorStop(0,"#0c1020"),d.addColorStop(1,"#141a33"),a.fillStyle=d,a.fillRect(0,0,n,s),u(a,n,s,h),o.needsUpdate=!0}}}function W_(i,t){const[e,n]=Nn(512,128);n.fillStyle="#12141c",da(n,0,0,512,128,22),n.fill(),n.fillStyle=t,da(n,18,22,12,84,6),n.fill(),n.fillStyle="#f4f5fb",n.textBaseline="middle";let s=50;for(n.font=`700 ${s}px ${Fi}`;n.measureText(i.toUpperCase()).width>440&&s>12;)s-=2,n.font=`700 ${s}px ${Fi}`;return n.fillText(i.toUpperCase(),48,66),ti(e)}const xu=new ma({vertexColors:!0,flatShading:!0});let dh=null,fh=null;const X_=()=>(dh??=kl("rgba(0,0,0,0.55)","rgba(0,0,0,0)"),new Ye({map:dh,transparent:!0,depthWrite:!1}));function Mu(i=.9){fh??=new wn(1,1).rotateX(-Math.PI/2);const t=new Yt(fh,X_());return t.scale.setScalar(i),t.position.y=.016,t.renderOrder=3,t}function ss(i){const t=new Ys;return i(t),t.merged("solid")}function q_(i,t,e,n){return i.scale(t,e,n),i}const wi=0,Gr=1,rs=2,io=3,oi=4,Gs=5,as=6,li=7,Vr=8,Wr=9,so=10,ro=11,ph=12,os=13,Vs=14,ao=15,oo=.91;class yu{root=new me;body=new me;hips=new me;head=new me;shL=new me;shR=new me;elL=new me;elR=new me;hipL=new me;hipR=new me;knL=new me;knR=new me;cur=new Float32Array(ao);tgt=new Float32Array(ao);phase=Math.random()*6;seed=Math.random()*100;shadow;scale;posture="stand";gesture="none";speed=0;lookAt=null;lift=0;constructor(t){const e=this.scale=t.height??1,n=t.jacket??t.shirt,s=(l,h)=>{const u=new Yt(h,xu);l.add(u)};s(this.hips,ss(l=>{l.box(.36,.2,.22,0,-.08,0,t.pants),l.box(.37,.035,.23,0,.1,0,1776415),l.geo(q_(new Cs(.215,.175,.44,6),1,1,.62),0,.34,0,n,{ry:Math.PI/6}),l.box(.5,.1,.25,0,.5,0,n),l.cyl(.055,.06,.09,0,.6,0,t.skin,{seg:6}),t.jacket!==void 0?(l.box(.11,.3,.02,0,.26,.131,t.shirt),l.box(.04,.24,.022,0,.3,.135,9055034),l.box(.06,.34,.03,-.085,.24,.128,t.jacket,{rz:.16}),l.box(.06,.34,.03,.085,.24,.128,t.jacket,{rz:-.16})):l.box(.14,.035,.02,0,.555,.118,t.skin)})),s(this.head,ss(l=>{l.ball(.165,0,.17,0,t.skin,{detail:1,sx:.93,sy:1.08,sz:.98}),l.box(.04,.055,.045,0,.105,.15,t.skin),l.box(.034,.036,.02,-.06,.175,.146,1513500),l.box(.034,.036,.02,.06,.175,.146,1513500),l.box(.06,.012,.02,0,.085,.15,8010548),l.box(.03,.06,.04,-.155,.13,0,t.skin),l.box(.03,.06,.04,.155,.13,0,t.skin);const h=t.hair,u=()=>l.ball(.178,0,.245,-.04,h,{detail:1,sx:.98,sy:.64,sz:1});switch(t.hairStyle){case"curto":u(),l.box(.3,.1,.1,0,.14,-.12,h);break;case"topete":u(),l.box(.22,.075,.16,0,.3,.07,h,{rx:-.35}),l.box(.3,.1,.1,0,.14,-.12,h);break;case"longo":u(),l.box(.32,.4,.13,0,-.08,-.115,h),l.box(.06,.3,.16,-.158,0,-.03,h),l.box(.06,.3,.16,.158,0,-.03,h),l.box(.26,.05,.06,0,.28,.115,h,{rx:.5});break;case"coque":u(),l.ball(.08,0,.39,-.09,h,{detail:0}),l.box(.3,.1,.1,0,.14,-.12,h);break;case"cacheado":for(let d=0;d<9;d++){const p=d/9*Math.PI*2;l.ball(.085,Math.cos(p)*.12,.3+d%2*.03,Math.sin(p)*.12-.03,h,{detail:0})}l.ball(.1,0,.36,-.03,h,{detail:0});break;case"careca":l.box(.33,.07,.1,0,.13,-.12,h);break}if(t.beard&&(l.box(.2,.06,.06,0,.012,.1,h),l.box(.035,.11,.08,-.14,.03,.06,h),l.box(.035,.11,.08,.14,.03,.06,h),l.box(.1,.014,.02,0,.1,.152,h)),t.glasses){for(const d of[-.066,.066])l.box(.092,.012,.012,d,.208,.166,2106414),l.box(.092,.012,.012,d,.152,.166,2106414),l.box(.012,.06,.012,d-.04,.156,.166,2106414),l.box(.012,.06,.012,d+.04,.156,.166,2106414);l.box(.04,.012,.012,0,.19,.166,2106414)}}));const r=ss(l=>{l.ball(.072,0,0,0,n,{detail:0}),l.cyl(.062,.052,.3,0,-.3,0,n,{seg:6})}),a=ss(l=>{l.cyl(.05,.042,.26,0,-.26,0,t.jacket!==void 0?n:t.skin,{seg:6}),l.ball(.052,0,-.3,0,t.skin,{detail:0,sy:1.15})}),o=ss(l=>l.cyl(.088,.07,.43,0,-.43,0,t.pants,{seg:6})),c=ss(l=>{l.cyl(.068,.052,.4,0,-.4,0,t.pants,{seg:6}),l.box(.105,.08,.25,0,-.48,.05,t.shoes)});for(const[l,h,u]of[[this.shL,this.elL,.275],[this.shR,this.elR,-.275]])l.position.set(u,.53,0),h.position.set(0,-.3,0),s(l,r),s(h,a),l.add(h),this.hips.add(l);for(const[l,h,u]of[[this.hipL,this.knL,.1],[this.hipR,this.knR,-.1]])l.position.set(u,-.02,0),h.position.set(0,-.43,0),s(l,o),s(h,c),l.add(h),this.hips.add(l);this.head.position.set(0,.67,0),this.head.rotation.order="YXZ",this.hips.add(this.head),this.body.add(this.hips),this.body.scale.setScalar(e),this.shadow=Mu(.95*e),this.root.add(this.body,this.shadow),this.cur[wi]=this.tgt[wi]=oo,this.apply()}headY(){return(this.cur[wi]+.67+.22)*this.scale+this.lift}update(t,e){const n=this.tgt,s=e+this.seed,r=Math.sin(s*1.6)*.02;if(n.fill(0),n[wi]=oo,n[io]=.07,n[Gs]=-.07,n[as]=n[li]=-.14,this.posture==="walk"){this.phase+=t*Math.max(.6,this.speed)*3.6;const l=this.phase,h=Math.min(1,Math.max(0,(this.speed-2)/2.4)),u=.52+h*.3;n[Vr]=-Math.sin(l)*u,n[Wr]=Math.sin(l)*u,n[so]=Math.max(0,Math.cos(l))*(.85+h*.5)+.06,n[ro]=Math.max(0,-Math.cos(l))*(.85+h*.5)+.06,n[rs]=Math.sin(l)*(.45+h*.35),n[oi]=-Math.sin(l)*(.45+h*.35),n[as]=n[li]=-.3-h*.9,n[wi]=oo-.02-Math.abs(Math.sin(l))*.028,n[Gr]=.05+h*.14,n[Vs]=Math.sin(l)*.08}else this.posture==="sit"?(n[wi]=.54,n[Vr]=n[Wr]=-1.5,n[so]=n[ro]=1.48,n[rs]=n[oi]=-.32,n[as]=n[li]=-.95,n[Gr]=.03+r):(n[rs]=r,n[oi]=-r,n[Vr]=.02,n[Wr]=-.02,n[Vs]=Math.sin(s*.5)*.04);switch(this.gesture){case"type":n[rs]=-.72,n[oi]=-.72,n[io]=-.1,n[Gs]=.1,n[as]=-1.18+Math.sin(s*15)*.06,n[li]=-1.18+Math.sin(s*17+1.3)*.06,n[os]=-.14,n[Gr]=.1;break;case"talk":n[oi]=-.55+Math.sin(s*4.6)*.18,n[Gs]=-.2,n[li]=-1.35+Math.sin(s*6.3)*.3,n[rs]=-.25+Math.sin(s*3.1+1)*.1,n[as]=-.8+Math.sin(s*5.1+2)*.18,n[os]=Math.sin(s*3.4)*.06;break;case"wave":n[oi]=-.2,n[Gs]=-2.45+Math.sin(s*11)*.28,n[li]=-.5+Math.sin(s*11)*.25;break;case"drink":{const l=Math.max(0,Math.sin(s*.9));n[oi]=-.7-l*.5,n[li]=-1.5-l*.75,n[os]=l*.2;break}}let a=Math.sin(s*.37)*.18,o=n[os];if(this.lookAt){const l=this.lookAt.x-this.root.position.x,h=this.lookAt.z-this.root.position.z,u=this.lookAt.y-this.headY();let d=Math.atan2(l,h)-this.root.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),a=Math.max(-1.2,Math.min(1.2,d)),o=Math.max(-.5,Math.min(.5,Math.atan2(u,Math.hypot(l,h)))),this.posture!=="walk"&&(n[Vs]=a*.25)}n[ph]=a-n[Vs],n[os]=o;const c=Math.min(1,t*(this.posture==="walk"?16:9));for(let l=0;l<ao;l++)this.cur[l]+=(n[l]-this.cur[l])*c;this.apply()}apply(){const t=this.cur;this.body.position.y=this.lift,this.hips.position.y=t[wi],this.hips.rotation.set(t[Gr],t[Vs],0),this.shL.rotation.set(t[rs],0,t[io]),this.shR.rotation.set(t[oi],0,t[Gs]),this.elL.rotation.x=t[as],this.elR.rotation.x=t[li],this.hipL.rotation.x=t[Vr],this.hipR.rotation.x=t[Wr],this.knL.rotation.x=t[so],this.knR.rotation.x=t[ro],this.head.rotation.set(-t[os],t[ph],0);const e=1-Math.min(.6,this.lift*.5);this.shadow.scale.setScalar(.95*this.scale*e)}}const dl=i=>parseInt(i.slice(1),16);let $_=null;const j_=()=>$_??=kl("rgba(255,255,255,0.9)","rgba(255,255,255,0)");function Y_(i,t){const e=dl(t.color),n=dl(t.accent);i.ball(.23,0,.25,0,e,{detail:1,sy:.92}),i.ball(.07,-.1,.04,.03,e,{detail:0,sy:.6,sz:1.3}),i.ball(.07,.1,.04,.03,e,{detail:0,sy:.6,sz:1.3});const s=(r=.3,a=.085)=>{for(const o of[-a,a])i.ball(.058,o,r,.185,16777215,{detail:1,sz:.6}),i.ball(.03,o,r,.215,1447707,{detail:0,sz:.6});i.box(.07,.014,.02,0,r-.1,.212,3809050)};switch(t.id){case"claude":{s();for(let r=0;r<9;r++){const a=r/9*Math.PI*2;i.cyl(0,.035,.15,Math.cos(a)*.17,.4,Math.sin(a)*.17,n,{seg:4,rz:-Math.cos(a)*.9,rx:Math.sin(a)*.9})}i.cyl(0,.04,.17,0,.44,0,n,{seg:4});break}case"chatgpt":{s();for(let r=0;r<3;r++){const a=new Ts(.075,.02,5,10);i.geo(a,0,.53,0,n,{ry:r/3*Math.PI,rx:.5})}i.cyl(.015,.015,.08,0,.44,0,n,{seg:5});break}case"muse":{s(),i.box(.05,.13,.13,-.225,.24,0,n),i.box(.05,.13,.13,.225,.24,0,n),i.geo(new Ts(.225,.018,4,10,Math.PI),0,.3,0,n),i.cyl(.01,.01,.14,0,.46,0,n,{seg:4}),i.geo(new Ll(.06),0,.64,0,16771583,{layer:"glow",gain:2.4});break}case"higgsfield":{i.cyl(.1,.1,.05,0,.3,.2,1447707,{seg:10,rx:Math.PI/2}),i.cyl(.065,.065,.02,0,.3,.232,9430015,{seg:10,rx:Math.PI/2,layer:"glow",gain:1.8}),i.ball(.025,.025,.32,.245,16777215,{detail:0,layer:"glow",gain:2}),i.box(.07,.014,.02,0,.15,.2,n),i.box(.3,.035,.1,0,.47,0,n);for(let r=0;r<4;r++)i.box(.035,.037,.102,-.11+r*.075,.47,0,16053492,{rz:.5});i.box(.3,.03,.1,.02,.52,0,n,{rz:.28});break}}}class K_{constructor(t){this.def=t;const e=new Ys;Y_(e,t);const n=e.merged("solid");n&&this.body.add(new Yt(n,xu));const s=e.merged("glow");s&&this.body.add(new Yt(s,na.glow));const r=new Yt(new wn(1.5,1.5).rotateX(-Math.PI/2),new Ye({map:j_(),color:dl(t.color),transparent:!0,opacity:.5,blending:Ln,depthWrite:!1}));r.position.y=.02,r.renderOrder=3,this.root.add(this.body,Mu(.6),r)}root=new me;body=new me;from=new xt;to=new xt;hopT=1;hopDur=.36;hopH=.32;land=1;seed=Math.random()*10;joy=0;facing=0;get x(){return this.root.position.x}get z(){return this.root.position.z}get hopping(){return this.hopT<1}place(t,e){this.root.position.set(t,0,e),this.to.set(t,e),this.from.set(t,e)}hopTo(t,e,n=!1){this.from.set(this.x,this.z),this.to.set(t,e);const s=this.from.distanceTo(this.to);this.hopDur=.26+s*.14,this.hopH=n?.7:.22+s*.16,this.hopT=0,s>.02&&(this.facing=Math.atan2(t-this.x,e-this.z))}update(t,e){let n=0,s=1;if(this.hopT<1){this.hopT=Math.min(1,this.hopT+t/this.hopDur);const a=this.hopT;this.root.position.x=this.from.x+(this.to.x-this.from.x)*a,this.root.position.z=this.from.y+(this.to.y-this.from.y)*a,n=Math.sin(a*Math.PI)*this.hopH,s=1+Math.sin(a*Math.PI)*.16,this.hopT>=1&&(this.land=0)}else this.land=Math.min(1,this.land+t*5),s=1-(1-this.land)*.3+Math.sin((e+this.seed)*3)*.025;this.joy>0?(this.joy=Math.max(0,this.joy-t),this.body.rotation.y=this.joy*Math.PI*4):this.body.rotation.y=0;let r=this.facing-this.root.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.root.rotation.y+=r*Math.min(1,t*10),this.body.position.y=n,this.body.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s))}}const Z_={livre:"Livre",trabalhando:"Trabalhando",reuniao:"Reunião",pausa:"Café"},mh=1.5,Ws=i=>i[Math.floor(Math.random()*i.length)],lo=(i,t)=>Math.atan2(Math.sin(i-t),Math.cos(i-t));class J_{constructor(t){this.def=t,this.human=new yu(t.look),this.pickMesh=new Yt(new Cs(.42,.42,1.9,8),new Ye({visible:!1})),this.pickMesh.position.y=.95,this.pickMesh.userData.agentId=t.id,this.human.root.add(this.pickMesh)}human;pickMesh;x=0;z=0;rot=0;goal=null;phase="there";timer=0;path=[];pathI=0;settleFrom=[0,0,0];settleTo=[0,0,0];settleT=0;pending=null;lastStatus="";greetCd=4+Math.random()*6;talkT=0;waveT=0;lookActor=null;lookT=0;headPos=new P;sync(){this.human.root.position.set(this.x,0,this.z),this.human.root.rotation.y=this.rot,this.headPos.set(this.x,this.human.headY(),this.z)}}class Q_{constructor(t,e,n,s){this.nav=e,this.labels=s;for(const r of n)this.markers.set(r.name,r);for(const r of fn){const a=new J_(r),o=this.markers.get(`desk:${r.id}`);a.x=o.x,a.z=o.z,a.rot=o.rot,a.goal={key:`desk:${r.id}`,x:o.x,z:o.z,rot:o.rot,sit:!0,gesture:"type",stay:4+Math.random()*14},a.phase="there",a.human.posture="sit",this.taken.set(a.goal.key,r.id),a.sync(),t.add(a.human.root),this.actors.push(a),this.pickables.push(a.pickMesh),s.add(r.id,r.name,{color:r.color})}for(const r of l_){const a=new K_(r),o=this.nav.randomIn(_s(r.homeRoom).rect)??[0,0];a.place(o[0],o[1]),t.add(a.root);const c=new Yt(new Qs(.4,8,6),new Ye({visible:!1}));c.position.y=.3,c.userData.mascotId=r.id,a.root.add(c),this.pickables.push(c),this.pets.push({mascot:a,queue:[],idle:1+Math.random()*3,pause:0,lineIn:6+Math.random()*20,joyCd:0,headPos:new P}),s.add(r.id,r.name,{mascot:!0,color:r.color})}cl("bubble",({who:r,text:a,seconds:o})=>{this.labels.say(r,a,this.now,o);const c=this.actors.find(l=>l.def.id===r);c&&(c.talkT=2.4)}),cl("task-start",({agentIds:r})=>{this.meetSeat.clear(),r.forEach((a,o)=>this.meetSeat.set(a,o));for(const a of this.pets.slice(0,2))this.sendPet(a,"reuniao")})}actors=[];pets=[];pickables=[];markers=new Map;taken=new Map;meetSeat=new Map;now=0;eye=new P;actor(t){return this.actors.find(e=>e.def.id===t)}pokeMascot(t){const e=this.pets.find(n=>n.mascot.def.id===t);e&&(e.mascot.joy=.6,e.mascot.hopTo(e.mascot.x,e.mascot.z,!0),Pi(t,e.mascot.def.name,e.mascot.def.color,e.mascot.def.does,{feed:!1,seconds:6}))}claim(t,e){for(const[n,s]of this.taken)s===t.def.id&&this.taken.delete(n);this.taken.set(e,t.def.id)}freeMarker(t,e){const n=[...this.markers.values()].filter(s=>s.name.startsWith(t)&&(!this.taken.has(s.name)||this.taken.get(s.name)===e.def.id));return n.length?Ws(n):null}deskGoal(t,e,n){const s=this.markers.get(`desk:${t.def.id}`);return{key:s.name,x:s.x,z:s.z,rot:s.rot,sit:!0,gesture:e,stay:n}}routine(t){const e=Math.random();if(e<.46)return this.deskGoal(t,Math.random()<.7?"type":"none",10+Math.random()*14);if(e<.66){const s=this.actors.filter(r=>r!==t&&r.phase==="there"&&r.goal?.key===`desk:${r.def.id}`);if(s.length){const r=Ws(s),a=this.markers.get(`desk:${r.def.id}`),o=Math.sin(a.rot),c=Math.cos(a.rot);for(const l of[1,-1]){const h=a.x+c*1*l-o*.15,u=a.z-o*1*l-c*.15;if(this.nav.walkable(h,u))return{key:`visit:${r.def.id}`,x:h,z:u,rot:Math.atan2(a.x-h,a.z-u),sit:!1,gesture:"none",stay:9+Math.random()*5,partner:r.def.id}}}}if(e<.88){const s=this.freeMarker("poi:",t);if(s)return{key:s.name,x:s.x,z:s.z,rot:s.rot,sit:!1,gesture:"none",stay:6+Math.random()*6}}const n=this.freeMarker("sofa:",t)??this.freeMarker("lounge:",t);return n?{key:n.name,x:n.x,z:n.z,rot:n.rot,sit:!0,gesture:"none",stay:9+Math.random()*8}:this.deskGoal(t,"type",12)}goalFor(t,e){if(e==="reuniao"){const n=this.meetSeat.get(t.def.id)??0,s=this.markers.get(`meet:${n%8}`);return{key:s.name,x:s.x,z:s.z,rot:s.rot,sit:!0,gesture:"none",stay:1/0}}if(e==="trabalhando")return this.deskGoal(t,"type",1/0);if(e==="pausa"){const n=this.freeMarker("coffee:",t)??this.freeMarker("island:",t);if(n)return{key:n.name,x:n.x,z:n.z,rot:n.rot,sit:!1,gesture:"drink",stay:1/0}}return this.routine(t)}approach(t){return t.sit?this.nav.nearestFree(t.x-Math.sin(t.rot)*.62,t.z-Math.cos(t.rot)*.62):this.nav.nearestFree(t.x,t.z)}setGoal(t,e){if(t.goal&&t.goal.key===e.key&&t.phase!=="leaving"){t.goal.gesture=e.gesture,t.goal.stay=e.stay,t.timer=0;return}if(this.claim(t,e.key),t.lookActor=null,t.phase==="there"&&t.goal?.sit){const n=this.approach(t.goal);t.pending=e,t.phase="leaving",t.settleFrom=[t.x,t.z,t.rot],t.settleTo=[n[0],n[1],t.rot],t.settleT=0,t.human.posture="stand";return}this.startPath(t,e)}startPath(t,e){t.goal=e,t.pending=null;const n=this.approach(e),s=this.nav.path([t.x,t.z],n);t.path=s??[n],t.pathI=0,t.phase="moving",t.human.posture="walk"}updateActor(t,e,n){const s=j.agents[t.def.id];s.status!==t.lastStatus&&(t.lastStatus=s.status,this.labels.status(t.def.id,`is-${s.status}`,Z_[s.status]),this.setGoal(t,this.goalFor(t,s.status))),t.greetCd-=e,t.talkT-=e,t.waveT-=e;const r=t.human;if(t.phase==="leaving"||t.phase==="settling"){t.settleT=Math.min(1,t.settleT+e/.38);const c=t.settleT*t.settleT*(3-2*t.settleT);t.x=t.settleFrom[0]+(t.settleTo[0]-t.settleFrom[0])*c,t.z=t.settleFrom[1]+(t.settleTo[1]-t.settleFrom[1])*c,t.rot=t.settleFrom[2]+lo(t.settleTo[2],t.settleFrom[2])*c,t.settleT>=1&&(t.phase==="leaving"&&t.pending?this.startPath(t,t.pending):(t.phase="there",t.timer=0,r.posture=t.goal?.sit?"sit":"stand",t.goal?.partner&&this.startVisit(t,t.goal.partner)))}else if(t.phase==="moving"){const c=t.path[t.pathI],l=c[0]-t.x,h=c[1]-t.z,u=Math.hypot(l,h),d=mh*e;if(r.speed=mh,u<=d){if(t.x=c[0],t.z=c[1],t.pathI++,t.pathI>=t.path.length){const p=t.goal;t.phase="settling",t.settleFrom=[t.x,t.z,t.rot],t.settleTo=[p.x,p.z,p.rot],t.settleT=0,r.posture="stand"}}else t.x+=l/u*d,t.z+=h/u*d,t.rot+=lo(Math.atan2(l,h),t.rot)*Math.min(1,e*9)}else t.timer+=e,t.goal&&t.timer>t.goal.stay&&s.status==="livre"&&this.setGoal(t,this.routine(t));t.lookT-=e,t.lookT<=0&&(t.lookActor=null);let a=t.lookActor?t.lookActor.headPos:null,o=!1;if(n.walking){const c=n.player.x-t.x,l=n.player.z-t.z,h=Math.hypot(c,l),u=j.ui.chatAgentId===t.def.id;(h<5.5||u)&&!this.nav.wallBetween(t.x,t.z,n.player.x,n.player.z)&&(this.eye.set(n.player.x,n.player.y+1.55,n.player.z),a=this.eye,o=(h<3.2||u)&&t.phase==="there"&&!t.goal?.sit,h<3.4&&t.greetCd<=0&&!j.ui.chatAgentId&&t.phase!=="leaving"&&(t.greetCd=45,t.waveT=1.7,Pi(t.def.id,t.def.name,t.def.color,`Oi! ${ua(t.def.id)}`,{feed:!1,seconds:6})))}o&&(t.rot+=lo(Math.atan2(n.player.x-t.x,n.player.z-t.z),t.rot)*Math.min(1,e*5)),r.lookAt=t.phase==="moving"?null:a,r.gesture=t.waveT>0?"wave":t.talkT>0?"talk":t.phase==="there"&&t.goal?t.goal.gesture:"none",t.phase!=="moving"&&(r.speed=0),t.sync(),r.update(e,this.now),t.headPos.set(t.x,r.headY(),t.z)}startVisit(t,e){const n=this.actor(e);if(!n)return;t.lookActor=n,n.lookActor=t,t.lookT=n.lookT=10;const s=t.def.name;Pi(t.def.id,s,t.def.color,`${n.def.name}, como está a sua parte?`),setTimeout(()=>{j.agents[n.def.id].status!=="reuniao"&&Pi(n.def.id,n.def.name,n.def.color,ua(n.def.id))},2600)}sendPet(t,e){const n=e?_s(e):Math.random()<.5?_s(t.mascot.def.homeRoom):Ws(pi),s=this.nav.randomIn(n.rect);if(!s)return;const r=this.nav.path([t.mascot.x,t.mascot.z],s);if(!r)return;const a=[];let[o,c]=r[0];for(let l=1;l<r.length;l++){const[h,u]=r[l],d=Math.hypot(h-o,u-c),p=Math.max(1,Math.round(d/.75));for(let g=1;g<=p;g++)a.push([o+(h-o)*g/p,c+(u-c)*g/p]);o=h,c=u}t.queue=a}updatePet(t,e,n){const s=t.mascot;if(t.joyCd-=e,t.lineIn-=e,!s.hopping)if(t.queue.length){if(t.pause-=e,t.pause<=0){const[r,a]=t.queue.shift();s.hopTo(r,a),t.pause=.05+Math.random()*.08,t.queue.length||(t.idle=2+Math.random()*6)}}else t.idle-=e,t.idle<=0?this.sendPet(t):Math.random()<e*.25&&s.hopTo(s.x,s.z);if(n.walking){const r=n.player.x-s.x,a=n.player.z-s.z;Math.hypot(r,a)<2.6&&!s.hopping&&!t.queue.length&&(s.facing=Math.atan2(r,a),t.joyCd<=0&&(t.joyCd=22,t.idle=Math.max(t.idle,4),s.joy=.6,s.hopTo(s.x,s.z,!0),Pi(s.def.id,s.def.name,s.def.color,Ws(s.def.lines),{feed:!1})))}t.lineIn<=0&&(t.lineIn=22+Math.random()*30,Pi(s.def.id,s.def.name,s.def.color,Ws(s.def.lines),{feed:!1})),s.update(e,this.now),t.headPos.set(s.x,.82,s.z)}update(t,e,n){this.now=e;let s=null,r=2.7;for(const a of this.actors){this.updateActor(a,t,n);let o=n.labels;if(n.walking){const c=a.x-n.player.x,l=a.z-n.player.z,h=Math.hypot(c,l);o=h<11&&!this.nav.wallBetween(a.x,a.z,n.player.x,n.player.z),h<r&&h>.01&&(c*n.forward.x+l*n.forward.y)/h>.3&&(r=h,s=a.def.id)}this.labels.place(a.def.id,a.headPos.setY(a.human.headY()+.2),n.camera,e,o)}for(const a of this.pets){this.updatePet(a,t,n);let o=n.labels;n.walking&&(o=Math.hypot(a.mascot.x-n.player.x,a.mascot.z-n.player.z)<11&&!this.nav.wallBetween(a.mascot.x,a.mascot.z,n.player.x,n.player.z)),this.labels.place(a.mascot.def.id,a.headPos,n.camera,e,o)}return s}}const Su={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tv=new Ul(-1,1,1,-1,0,1);class ev extends Re{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const nv=new ev;class zl{constructor(t){this._mesh=new Yt(nv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class bu extends Ls{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new zl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gh extends Ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class iv extends Ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class sv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bu(Su),this.copyPass.material.blending=Kn,this.clock=new ou}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gh!==void 0&&(a instanceof gh?n=!0:a instanceof iv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const rv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class av extends Ls{constructor(){super();const t=rv;this.uniforms=Zs.clone(t.uniforms),this.material=new Jd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new zl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===Qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ph?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ov extends Ls{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const lv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rs extends Ls{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,a,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new dn(r,a,{type:Un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new dn(r,a,{type:Un});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=lv;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Su;this.copyUniforms=Zs.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ln,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ut,this.oldClearAlpha=1,this.basic=new Ye,this.fsQuad=new zl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rs.BlurDirectionX=new xt(1,0);Rs.BlurDirectionY=new xt(0,1);const cv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.42}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uVignette;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // sombras puxam para o azul, luzes para o âmbar
      c = mix(c, c * vec3(0.86, 0.95, 1.14), (1.0 - smoothstep(0.0, 0.35, l)) * 0.55);
      c = mix(c, c * vec3(1.07, 1.0, 0.9), smoothstep(0.35, 1.2, l) * 0.5);
      c = mix(vec3(l), c, 1.12);
      vec2 d = vUv - 0.5;
      c *= 1.0 - uVignette * smoothstep(0.25, 0.95, dot(d, d) * 2.0);
      c += (hash(vUv * 900.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`};class hv{constructor(t,e,n){this.renderer=t;const s=t.getDrawingBufferSize(new xt),r=new dn(s.x,s.y,{type:Un,samples:4});this.composer=new sv(t,r),this.composer.addPass(new ov(e,n)),this.bloom=new Rs(new xt(s.x/2,s.y/2),.42,.62,1.35),this.composer.addPass(this.bloom),this.grade=new bu(cv),this.composer.addPass(this.grade),this.composer.addPass(new av)}composer;bloom;grade;resize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e)}render(t){this.grade.uniforms.uTime.value=t%10,this.composer.render()}}const en=new P;class uv{constructor(t){this.root=t}entries=new Map;chips=[];w=1;h=1;resize(t,e){this.w=t,this.h=e}add(t,e,n={}){const s=document.createElement("div");s.className=`tag is-livre${n.mascot?" mascot":""}`,n.color&&s.style.setProperty("--c",n.color);const r=document.createElement("span");r.className="dot";const a=document.createElement("b");a.textContent=e;const o=document.createElement("span");o.className="st",s.append(r,a,o);const c=document.createElement("div");c.className=`bubble${n.mascot?" mascot":""}`,n.color&&c.style.setProperty("--c",n.color);const l=document.createElement("span");c.append(l),s.style.display=c.style.display="none",this.root.append(s,c),this.entries.set(t,{tag:s,st:o,bubble:c,bubbleText:l,bubbleUntil:0,shown:!1,bubbleShown:!1,cls:"is-livre",stText:""})}addChip(t,e,n){const s=document.createElement("div");s.className="room-chip",s.style.setProperty("--c",e);const r=document.createElement("span");r.textContent=t,s.append(r),s.style.display="none",this.root.append(s),this.chips.push({el:s,pos:n,shown:!1})}status(t,e,n){const s=this.entries.get(t);s&&(s.cls!==e&&(s.tag.classList.remove(s.cls),s.tag.classList.add(e),s.cls=e),s.stText!==n&&(s.st.textContent=n,s.stText=n))}say(t,e,n,s=4.5){const r=this.entries.get(t);r&&(r.bubbleText.textContent=e,r.bubbleUntil=n+Math.max(s,2.2+e.length*.045),r.bubble.classList.remove("show"),r.bubble.offsetWidth,r.bubble.classList.add("show"))}place(t,e,n,s,r,a=!0){const o=this.entries.get(t);if(!o)return;let c=r,l=0,h=0;c&&(en.copy(e).project(n),c=en.z<1&&en.z>-1&&Math.abs(en.x)<1.15&&Math.abs(en.y)<1.2,l=(en.x*.5+.5)*this.w,h=(-en.y*.5+.5)*this.h);const u=c&&a;u!==o.shown&&(o.tag.style.display=u?"":"none",o.shown=u),u&&(o.tag.style.transform=`translate(-50%,-100%) translate(${l.toFixed(1)}px,${h.toFixed(1)}px)`);const d=c&&s<o.bubbleUntil;d!==o.bubbleShown&&(o.bubble.style.display=d?"":"none",o.bubbleShown=d),d&&(o.bubble.style.transform=`translate(-50%,-100%) translate(${l.toFixed(1)}px,${(h-(u?30:4)).toFixed(1)}px)`)}chipsUpdate(t,e){for(const n of this.chips){let s=e;s&&(en.copy(n.pos).project(t),s=en.z<1&&Math.abs(en.x)<1.05&&Math.abs(en.y)<1.05),s!==n.shown&&(n.el.style.display=s?"":"none",n.shown=s),s&&(n.el.style.transform=`translate(-50%,-100%) translate(${((en.x*.5+.5)*this.w).toFixed(1)}px,${((-en.y*.5+.5)*this.h).toFixed(1)}px)`)}}}const we={x0:-19,z0:-13.5,x1:19,z1:17},nn=.4;class dv{constructor(t,e=.3){this.colliders=t,this.w=Math.ceil((we.x1-we.x0)/nn),this.h=Math.ceil((we.z1-we.z0)/nn),this.grid=new Uint8Array(this.w*this.h),this.walls=t.filter(n=>n.kind==="wall");for(const n of t){const s=Math.max(0,Math.floor((n.x0-e-we.x0)/nn)),r=Math.min(this.w-1,Math.floor((n.x1+e-we.x0)/nn)),a=Math.max(0,Math.floor((n.z0-e-we.z0)/nn)),o=Math.min(this.h-1,Math.floor((n.z1+e-we.z0)/nn));for(let c=a;c<=o;c++)for(let l=s;l<=r;l++){const h=we.x0+(l+.5)*nn,u=we.z0+(c+.5)*nn;h>n.x0-e&&h<n.x1+e&&u>n.z0-e&&u<n.z1+e&&(this.grid[c*this.w+l]=1)}}}w;h;grid;walls;cell(t,e){return[Math.floor((t-we.x0)/nn),Math.floor((e-we.z0)/nn)]}center(t,e){return[we.x0+(t+.5)*nn,we.z0+(e+.5)*nn]}free(t,e){return t>=0&&e>=0&&t<this.w&&e<this.h&&this.grid[e*this.w+t]===0}walkable(t,e){const[n,s]=this.cell(t,e);return this.free(n,s)}nearestFree(t,e){const[n,s]=this.cell(t,e);if(this.free(n,s))return[t,e];for(let r=1;r<14;r++){let a=null,o=1/0;for(let c=-r;c<=r;c++)for(let l=-r;l<=r;l++){if(Math.max(Math.abs(l),Math.abs(c))!==r||!this.free(n+l,s+c))continue;const h=this.center(n+l,s+c),u=(h[0]-t)**2+(h[1]-e)**2;u<o&&(o=u,a=h)}if(a)return a}return[t,e]}clear(t,e){const n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(n/(nn*.5));for(let r=1;r<s;r++){const a=r/s;if(!this.walkable(t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a))return!1}return!0}path(t,e){const n=this.nearestFree(t[0],t[1]),s=this.nearestFree(e[0],e[1]),[r,a]=this.cell(n[0],n[1]),[o,c]=this.cell(s[0],s[1]),l=this.w,h=l*this.h,u=new Float32Array(h).fill(1/0),d=new Float32Array(h).fill(1/0),p=new Int32Array(h).fill(-1),g=new Uint8Array(h),_=[],m=a*l+r,f=c*l+o;u[m]=0,d[m]=Math.hypot(o-r,c-a),_.push(m);let T=0;for(;_.length&&T++<2e4;){let A=0;for(let v=1;v<_.length;v++)d[_[v]]<d[_[A]]&&(A=v);const R=_[A];if(_[A]=_[_.length-1],_.pop(),R===f)break;if(g[R])continue;g[R]=1;const D=R%l,y=R/l|0;for(let v=-1;v<=1;v++)for(let C=-1;C<=1;C++){if(!C&&!v)continue;const H=D+C,V=y+v;if(!this.free(H,V)||C&&v&&(!this.free(D+C,y)||!this.free(D,y+v)))continue;const K=V*l+H;if(g[K])continue;const Q=u[R]+(C&&v?1.4142:1);Q<u[K]&&(u[K]=Q,d[K]=Q+Math.hypot(o-H,c-V),p[K]=R,_.push(K))}}if(p[f]===-1&&f!==m)return null;const E=[];for(let A=f;A!==-1;A=p[A])E.push(this.center(A%l,A/l|0));E.reverse(),E[0]=n,E[E.length-1]=s;const S=[E[0]];let L=0;for(;L<E.length-1;){let A=E.length-1;for(;A>L+1&&!this.clear(E[L],E[A]);)A--;S.push(E[A]),L=A}return S}randomIn(t,e=24){for(let n=0;n<e;n++){const s=t[0]+.8+Math.random()*(t[2]-t[0]-1.6),r=t[1]+.8+Math.random()*(t[3]-t[1]-1.6);if(this.walkable(s,r))return[s,r]}return null}wallBetween(t,e,n,s){for(const r of this.walls)if(fv(t,e,n,s,r))return!0;return!1}get all(){return this.colliders}}function fv(i,t,e,n,s){let r=0,a=1;const o=e-i,c=n-t;for(const[l,h,u,d]of[[i,o,s.x0,s.x1],[t,c,s.z0,s.z1]])if(Math.abs(h)<1e-9){if(l<u||l>d)return!1}else{let p=(u-l)/h,g=(d-l)/h;if(p>g&&([p,g]=[g,p]),r=Math.max(r,p),a=Math.min(a,g),r>a)return!1}return!0}function pv(i,t,e,n,s,r=0){for(let a=0;a<2;a++)for(const o of i){if(!s.includes(o.kind)||o.h<r)continue;const c=Math.max(o.x0,Math.min(t,o.x1)),l=Math.max(o.z0,Math.min(e,o.z1)),h=t-c,u=e-l,d=h*h+u*u;if(!(d>=n*n))if(d>1e-8){const p=Math.sqrt(d);t=c+h/p*n,e=l+u/p*n}else{const p=t-o.x0,g=o.x1-t,_=e-o.z0,m=o.z1-e,f=Math.min(p,g,_,m);f===p?t=o.x0-n:f===g?t=o.x1+n:f===_?e=o.z0-n:e=o.z1+n}}return[t,e]}const _h=1.62,mv=2.14;function co(i,t,e){return i>Yn.x0-.2&&i<Yn.x1+.2&&t>Yn.z0-.2&&t<Yn.z1+.2?Math.min(e,mv):e}const gv=.3;class _v{constructor(t){this.nav=t,this.avatar=new yu({skin:14724229,hair:2759700,hairStyle:"curto",shirt:8150271,pants:2237742,shoes:16052714}),this.avatar.root.visible=!1}pos=new P(0,0,13.4);forward=new xt(0,-1);yaw=0;pitch=0;view="first";keys=new Set;avatar;vy=0;bob=0;moving=!1;camDist=3.2;spawn(){this.pos.set(0,0,13.4),this.yaw=0,this.pitch=-.02,this.vy=0,this.keys.clear()}look(t,e){this.yaw-=t*.0023,this.pitch=Math.max(-1.25,Math.min(1.25,this.pitch-e*.0023))}eye(t){return t.set(this.pos.x,this.pos.y+_h,this.pos.z)}update(t,e,n,s){const r=this.keys;let a=0,o=0;s&&((r.has("KeyW")||r.has("ArrowUp"))&&(a+=1),(r.has("KeyS")||r.has("ArrowDown"))&&(a-=1),(r.has("KeyD")||r.has("ArrowRight"))&&(o+=1),(r.has("KeyA")||r.has("ArrowLeft"))&&(o-=1));const c=-Math.sin(this.yaw),l=-Math.cos(this.yaw);this.forward.set(c,l);const h=r.has("ShiftLeft")||r.has("ShiftRight"),u=h?4.6:2.5;let d=c*a+Math.cos(this.yaw)*o,p=l*a-Math.sin(this.yaw)*o;const g=Math.hypot(d,p);if(this.moving=g>.01,this.moving){d=d/g*u*t,p=p/g*u*t;const f=Math.max(1,Math.ceil(Math.hypot(d,p)/.12));for(let T=0;T<f;T++){const[E,S]=pv(this.nav.all,this.pos.x+d/f,this.pos.z+p/f,gv,["wall","prop"],this.pos.y+.02);this.pos.x=E,this.pos.z=S}this.pos.x=Math.max(we.x0,Math.min(we.x1,this.pos.x)),this.pos.z=Math.max(we.z0,Math.min(we.z1,this.pos.z)),this.bob+=t*(h?13:9)}s&&r.has("Space")&&this.pos.y<=0&&(this.vy=4.3),(this.pos.y>0||this.vy>0)&&(this.vy-=13*t,this.pos.y=Math.max(0,this.pos.y+this.vy*t),this.pos.y<=0&&(this.vy=0));const _=this.avatar;_.root.visible=this.view==="third",_.root.position.set(this.pos.x,0,this.pos.z),_.lift=this.pos.y,_.posture=this.moving?"walk":"stand",_.speed=this.moving?u:0;let m=this.yaw+Math.PI-_.root.rotation.y;if(m=Math.atan2(Math.sin(m),Math.cos(m)),_.root.rotation.y+=m*Math.min(1,t*12),_.root.visible&&_.update(t,e),n.rotation.order="YXZ",n.rotation.set(this.pitch,this.yaw,0),this.view==="first"){const f=this.moving&&this.pos.y<=0?Math.sin(this.bob)*.028:0;n.position.set(this.pos.x,co(this.pos.x,this.pos.z,this.pos.y+_h+f),this.pos.z)}else{const f=this.pos.x,T=this.pos.y+1.55,E=this.pos.z,S=Math.cos(this.pitch),L=-c*S,A=-Math.sin(this.pitch)+.28,R=-l*S;let D=3.4;for(let H=0;H<6&&this.nav.wallBetween(f,E,f+L*D,E+R*D);H++)D*=.72;this.camDist+=(D-this.camDist)*Math.min(1,t*(D<this.camDist?20:4));let y=T+A*this.camDist;const v=f+L*this.camDist,C=E+R*this.camDist;y=Math.max(.35,Math.min(co(f,E,y),co(v,C,y))),n.position.set(v,y,C)}}}function fl(i,t){const e=n=>!t||t===n;e("metas")&&i.metas.draw((n,s,r,a)=>{a.title("METAS DO ANO","#f5a524");const o=j.goals.slice(0,6),c=(r-96)/Math.max(1,o.length);o.forEach((l,h)=>{const u=96+h*c,d=l.target>0?l.current/l.target:0,p=l.unit==="R$"?`${tr(l.current)} de ${tr(l.target)}`:`${l.current} de ${l.target}`;a.text(a.fit(l.label,s*.56,19,600),30,u+10,19,"#eef0fb",600),a.text(p,s-30,u+10,15,"#9aa3bd",500,"right"),a.bar(30,u+26,s-140,12,d,d>=1?"#22c55e":"#f5a524"),a.text(`${Math.round(d*100)}%`,s-30,u+32,18,"#ffd28a",700,"right")})}),e("tarefa")&&i.tarefa.draw((n,s,r,a)=>{const o=Ds();if(a.title("PROJETO ATUAL","#7c8cff"),!o){a.text("Nenhum projeto em andamento",s/2,r/2-12,26,"#eef0fb",700,"center"),a.text("Crie uma tarefa no painel e a equipe se reúne aqui.",s/2,r/2+26,17,"#9aa3bd",500,"center");return}a.text(a.fit(o.title,s-60,24,700),30,104,24,"#ffffff",700),a.bar(30,130,s-130,14,o.progress,"#7c8cff"),a.text(`${Math.round(o.progress*100)}%`,s-30,137,20,"#c8cfff",700,"right");const c=Math.min(46,(r-180)/Math.max(1,o.subtasks.length));o.subtasks.forEach((l,h)=>{const u=178+h*c,d=Bi(l.agentId);a.text(d.name,30,u,17,d.color,700),a.text(a.fit(l.title,s*.5,16),110,u,16,"#dfe3f5"),a.bar(s-190,u-6,120,10,l.progress,l.done?"#22c55e":d.color),a.text(l.done?"ok":`${Math.round(l.progress*100)}%`,s-30,u,15,"#9aa3bd",600,"right")})}),e("projetos")&&i.projetos.draw((n,s,r,a)=>{a.title("PROJETOS DO GRUPO","#22c55e");const o=j.projects.slice(0,7),c=(r-92)/Math.max(1,o.length);o.forEach((l,h)=>{const u=92+h*c,d=fn.find(p=>p.id===l.ownerId);a.text(a.fit(l.name,s*.5,18,600),30,u+8,18,"#eef0fb",600),a.text(d?d.name:"",s*.56,u+8,15,d?d.color:"#9aa3bd",700),a.text(`${l.progress}%`,s-30,u+8,17,"#b9f2cd",700,"right"),a.bar(30,u+22,s-60,8,l.progress/100,l.progress>=100?"#22c55e":"#3fbf7f"),a.text(a.fit(l.progress>=100?"Pronto":`Falta ${l.missing}`,s-60,13),30,u+40,13,"#8b93a7")})}),e("marketing")&&i.marketing.draw((n,s,r,a)=>{a.title("MARKETING E COMERCIAL","#f43f5e");const o=["bia","rafa","caio"],c=j.goals.filter(u=>o.includes(u.ownerId)),l=j.projects.filter(u=>o.includes(u.ownerId));let h=98;for(const u of l.slice(0,3))a.text(a.fit(u.name,s-120,17,600),30,h,17,"#eef0fb",600),a.text(`${u.progress}%`,s-30,h,16,"#ffc2cd",700,"right"),a.bar(30,h+14,s-60,8,u.progress/100,"#f43f5e"),h+=50;for(const u of c.slice(0,2)){const d=u.target>0?u.current/u.target:0;a.text(a.fit(u.label,s-120,16,600),30,h,16,"#cfd5ea",600),a.text(`${Math.round(d*100)}%`,s-30,h,16,"#a3e635",700,"right"),a.bar(30,h+14,s-60,8,d,"#a3e635"),h+=50}}),e("cerebro")&&i.cerebro.draw((n,s,r,a)=>{a.title("CÉREBRO DO GRUPO KAIROS","#4dd6ff"),["Falar com a IA","Como treinar sua IA","Instagram da empresa","Metas anuais","Buscar empresas"].forEach((c,l)=>{const h=104+l*40;n.fillStyle="rgba(77,214,255,0.12)",n.fillRect(30,h-16,s-60,32),n.fillStyle="#4dd6ff",n.fillRect(30,h-16,4,32),a.text(c,48,h,18,"#e8fbff",600),a.text("›",s-44,h,22,"#4dd6ff",700,"right")}),a.text("Claude  ·  ChatGPT  ·  Muse  ·  Higgsfield",s/2,r-26,16,"#b9a3ff",700,"center")}),e("servicos")&&i.servicos.draw((n,s,r,a)=>{a.title("O QUE FAZEMOS","#c4b5fd"),[["Sites e sistemas","#22c55e"],["Painéis sob medida","#38bdf8"],["Imagens e vídeos","#ff7a59"],["Marketing e Instagram","#f43f5e"],["Canais dark de vendas","#c084fc"],["Automação com IA","#4dd6ff"]].forEach(([c,l],h)=>{const u=100+h*42;n.fillStyle=l,n.beginPath(),n.arc(42,u,7,0,Math.PI*2),n.fill(),a.text(c,64,u,20,"#f1f3fc",600)}),a.text("Kairos  ·  Dalas Marketing",s/2,358,15,"#9aa3bd",600,"center")})}const vv={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function Ct(i){return String(i).replace(/[&<>"']/g,t=>vv[t])}const ho=i=>i<10?`0${i}`:`${i}`;function vh(i,t){const e=new Date(i),n=`${ho(e.getHours())}:${ho(e.getMinutes())}`;return t?`${n}:${ho(e.getSeconds())}`:n}function xv(i){const t=parseInt(i.replace("#",""),16);return Number.isNaN(t)?"#fff":.299*(t>>16&255)+.587*(t>>8&255)+.114*(t&255)>165?"#0b0d16":"#fff"}const Eu={livre:"Livre",trabalhando:"Trabalhando",reuniao:"Reunião",pausa:"Café"},Xr=i=>i?fn.find(t=>t.id===i):void 0,Mv=i=>i.split(" · ")[0],Ai=(i,t)=>{const e=t?"true":"false";i.getAttribute("aria-pressed")!==e&&i.setAttribute("aria-pressed",e)},Pe=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function pl(i,t=""){return`<span class="av ${t}" style="--c:${Ct(i.color)};--ink:${xv(i.color)}" aria-hidden="true">${Ct(i.name.charAt(0))}</span>`}function ml(i){return`<span class="pill is-${i}"><span class="dot"></span><span class="pill-t">${Eu[i]}</span></span>`}function uo(i,t){const e=`pill is-${t}`;if(i.className!==e){i.className=e;const n=i.querySelector(".pill-t");n&&(n.textContent=Eu[t])}}const Xn={walk:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.5" r="2"/><path d="M9 21l2.5-6.5L14 17v4M7.5 12l2.5-4.5h4l2.5 4M11.5 14.5L13 8"/></svg>',play:'<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor"/></svg>',close:'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',gear:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="8.2" stroke-width="3.4" stroke-dasharray="3.1 3.34" transform="rotate(-11 12 12)"/><circle cx="12" cy="12" r="6" stroke-width="1.9"/><circle cx="12" cy="12" r="2.4" stroke-width="1.9"/></svg>',target:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',panel:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M9.5 4.5v15"/></svg>',trash:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10 11v5M14 11v5"/></svg>'};function yv(){const i=pi.map(n=>`<button class="pill-btn" type="button" data-act="room" data-v="${Ct(n.id)}" aria-pressed="false" title="${Ct(n.desc)}"><span class="dot" style="background:${Ct(n.color)}"></span>${Ct(n.short)}</button>`).join(""),t=pu.map((n,s)=>`<button class="chip" type="button" data-act="suggest" data-v="${s}">${Ct(n)}</button>`).join(""),e=fn.map(n=>`
    <button class="agent-row" type="button" data-act="agent" data-v="${Ct(n.id)}" aria-pressed="false">
      ${pl(n)}
      <span class="ar-main">
        <span class="ar-name"><b>${Ct(n.name)}</b><span class="ar-role">${Ct(Mv(n.role))}</span></span>
        <span class="ar-act">—</span>
        <span class="bar ar-bar" hidden><span class="bar-fill"></span></span>
      </span>
      ${ml("livre")}
    </button>`).join("");return`
  <header class="topbar">
    <div class="tb-left">
      <div class="brand glass">
        <svg class="gk" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="gkg-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7c5cff"/><stop offset=".55" stop-color="#b44dff"/><stop offset="1" stop-color="#f04fc4"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#gkg-top)"/><path d="M10 7.5v17M22.5 8.5 11.5 17m4.5-3.2 7 10.7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24.6" cy="16" r="2.1" fill="#ffd9f4"/></svg>
        <span class="brand-txt">
          <b>Grupo Kairos</b>
          <small><span class="live-dot"></span>${fn.length} agentes online</small>
        </span>
      </div>
      <div class="seg glass" role="group" aria-label="Modo de visualização" data-ref="modes">
        <button type="button" data-act="mode" data-v="overview" aria-pressed="true">Visão geral</button>
        <button type="button" data-act="mode" data-v="walk" aria-pressed="false">Entrar</button>
      </div>
      <div class="tb-row2">
        <button class="icon-btn glass drawer-toggle" type="button" data-act="drawer" data-ref="drawerBtn" aria-expanded="false" aria-label="Painel da equipe">${Xn.panel}</button>
        <div class="pills glass" role="group" aria-label="Salas" data-ref="rooms">
          <button class="pill-btn" type="button" data-act="room" data-v="" aria-pressed="true">Tudo</button>
          ${i}
        </div>
        <div class="seg seg-quiet glass" role="group" aria-label="Câmera" data-ref="views" title="Tecla 8 troca a visão" hidden>
          <button type="button" data-act="view" data-v="third" aria-pressed="false">3ª pessoa</button>
          <button type="button" data-act="view" data-v="first" aria-pressed="false">1ª pessoa</button>
        </div>
        <div class="room-now glass" data-ref="roomNow" hidden><span class="dot"></span><span class="rn-t"></span></div>
      </div>
    </div>
    <div class="tb-right">
      <button class="btn glass fs-btn" type="button" data-act="fullscreen" data-ref="fsBtn" aria-label="Tela cheia"><span class="fs-ico" aria-hidden="true">⛶</span><span class="btn-t" data-ref="fsTxt">Tela cheia</span></button>
      <button class="btn glass" type="button" data-act="goals" data-ref="goalsBtn">${Xn.target}<span class="btn-t">Metas e projetos</span></button>
      <div class="pop-wrap" data-ref="popWrap">
        <button class="icon-btn glass" type="button" data-act="settings" data-ref="gearBtn" aria-expanded="false" aria-haspopup="dialog" aria-label="Configurações">${Xn.gear}</button>
        <div class="popover glass" data-ref="pop" role="dialog" aria-label="Configurações" hidden>
          <div class="pop-row">
            <span class="label">Qualidade</span>
            <div class="seg seg-quiet seg-inset" role="group" aria-label="Qualidade gráfica" data-ref="quality">
              <button type="button" data-act="quality" data-v="alta" aria-pressed="false">Alta</button>
              <button type="button" data-act="quality" data-v="leve" aria-pressed="false">Leve</button>
            </div>
          </div>
          <p class="pop-help">Use Leve se o escritório estiver travando.</p>
          <div class="pop-row">
            <span class="label">Quadros por segundo</span>
            <b class="fps" data-ref="fps">60</b>
          </div>
          <button class="btn danger" type="button" data-act="reset">Restaurar dados de exemplo</button>
        </div>
      </div>
    </div>
  </header>

  <aside class="col col-left" data-ref="left" aria-label="Painel da equipe">
    <div class="stats">
      <div class="card stat"><span class="label">Agentes ativos</span><b class="num c-green" data-ref="sActive">0/${fn.length}</b></div>
      <div class="card stat"><span class="label">Tarefas em andamento</span><b class="num c-amber" data-ref="sRunning">0</b></div>
      <div class="card stat"><span class="label">Tarefas concluídas</span><b class="num c-blue" data-ref="sDone">0</b></div>
      <div class="card stat"><span class="label">Progresso do projeto</span><b class="num c-violet" data-ref="sProgress">0%</b></div>
    </div>

    <div class="card proj-strip">
      <div class="ps-row"><b data-ref="sProject">Nenhum projeto ainda</b><span class="label" data-ref="sPhase">LIVRE</span></div>
      <span class="bar"><span class="bar-fill" data-ref="sBar"></span></span>
    </div>

    <div class="card composer">
      <label class="label" for="gk-task">Nova tarefa para a equipe</label>
      <textarea id="gk-task" class="input" data-ref="task" rows="2" maxlength="140" placeholder="ex.: Criar o site de um cliente novo"></textarea>
      <button class="btn primary" type="button" data-act="start" data-ref="startBtn" disabled>${Xn.play}Iniciar</button>
      <div class="chips sugg">${t}</div>
    </div>

    <div class="card">
      <h2 class="label">Atividade dos agentes</h2>
      <div class="agents" data-ref="agents">${e}</div>
    </div>

    <div class="card">
      <h2 class="label">Linha do tempo</h2>
      <div data-ref="timeline"></div>
    </div>
  </aside>

  <aside class="col col-right" data-ref="right">
    <section class="card glass feed-card" aria-label="Comunicação dos agentes">
      <div class="card-head">
        <h2 class="label">Comunicação dos agentes</h2>
        <span class="live-tag"><span class="live-dot"></span>canal da equipe</span>
      </div>
      <div class="feed" data-ref="feed"></div>
    </section>
    <section class="card glass ficha" data-ref="ficha" aria-label="Ficha do agente" hidden></section>
  </aside>

  <button class="enter-cta" type="button" data-act="enter-first" aria-label="Entrar no escritório em primeira pessoa">
    <span class="ec-ico">${Xn.walk}</span>
    <span class="ec-txt"><b>Entrar em 1ª pessoa</b><small>Ande com WASD ou as setas e olhe com o mouse</small></span>
  </button>

  <section class="chat glass" data-ref="chat" aria-label="Conversa com o agente" hidden></section>

  <div class="walk-hud" data-ref="hud" hidden>
    <div class="crosshair" data-ref="cross" aria-hidden="true"></div>
    <div class="hud-bottom">
      <div class="near-prompt" data-ref="near" role="status" hidden></div>
    </div>
  </div>

  <div class="modal-layer" data-ref="modal" hidden>
    <div class="modal glass" role="dialog" aria-modal="true" aria-labelledby="gk-modal-title">
      <header class="modal-head">
        <h2 id="gk-modal-title">Metas e projetos</h2>
        <button class="x" type="button" data-act="modal-close" data-ref="modalClose" aria-label="Fechar metas e projetos">${Xn.close}</button>
      </header>
      <div class="modal-body" data-ref="modalBody"></div>
    </div>
  </div>`}function Sv(i){if(i.dataset.gkUi==="1")return;i.dataset.gkUi="1",i.innerHTML=yv();const t=b=>{const I=i.querySelector(`[data-ref="${b}"]`);if(!I)throw new Error(`Painel: faltou o elemento "${b}"`);return I},e={modes:t("modes"),rooms:t("rooms"),views:t("views"),roomNow:t("roomNow"),drawerBtn:t("drawerBtn"),goalsBtn:t("goalsBtn"),fsBtn:t("fsBtn"),fsTxt:t("fsTxt"),gearBtn:t("gearBtn"),popWrap:t("popWrap"),pop:t("pop"),quality:t("quality"),fps:t("fps"),left:t("left"),sActive:t("sActive"),sRunning:t("sRunning"),sDone:t("sDone"),sProgress:t("sProgress"),sProject:t("sProject"),sPhase:t("sPhase"),sBar:t("sBar"),task:t("task"),startBtn:t("startBtn"),agents:t("agents"),timeline:t("timeline"),feed:t("feed"),ficha:t("ficha"),chat:t("chat"),hud:t("hud"),cross:t("cross"),near:t("near"),modal:t("modal"),modalBody:t("modalBody"),modalClose:t("modalClose")};let n=null,s=!1,r=!1,a=0,o="",c=j.ui.mode,l=!1;function h(){const b=j.ui;b.mode!==c&&(c=b.mode,n=null,b.mode==="walk"&&(s=!1));const I=`${b.mode}|${b.quality}|${b.chatAgentId?1:0}|${b.selectedAgentId?1:0}|${s?1:0}|${b.ready?1:0}`;if(I!==o){o=I;const z=b.mode==="walk",B=i.classList;B.toggle("mode-walk",z),document.body.classList.toggle("walking",z),B.toggle("mode-overview",!z),B.toggle("q-leve",b.quality==="leve"),B.toggle("has-chat",!!b.chatAgentId),B.toggle("has-ficha",!!b.selectedAgentId),B.toggle("drawer-open",s),B.toggle("ready",b.ready),e.left.toggleAttribute("inert",z),e.drawerBtn.setAttribute("aria-expanded",s?"true":"false")}if(b.ready&&!l){l=!0;const z=document.getElementById("boot");z&&(z.classList.add("hide"),window.setTimeout(()=>z.remove(),700))}}let u="";function d(){const b=j.ui,I=`${b.mode}|${n??""}|${b.view}|${b.roomId??""}|${b.quality}`;if(I===u)return;u=I;const z=b.mode==="walk";for(const X of e.modes.children)Ai(X,X.dataset.v===b.mode);e.rooms.hidden=z,e.views.hidden=!z;for(const X of e.rooms.children)Ai(X,(X.dataset.v??"")===(n??""));for(const X of e.views.children)Ai(X,X.dataset.v===b.view);for(const X of e.quality.children)Ai(X,X.dataset.v===b.quality);const B=z&&b.roomId?pi.find(X=>X.id===b.roomId):void 0;e.roomNow.hidden=!B,B&&(e.roomNow.style.setProperty("--c",B.color),Pe(e.roomNow.lastElementChild,B.name))}let p=-1;function g(){if(!r)return;const b=Math.round(j.ui.fps);b!==p&&(p=b,e.fps.textContent=String(b),e.fps.className=`fps ${b>=50?"c-green":b>=30?"c-amber":"c-red"}`)}function _(b){b!==r&&(r=b,e.pop.hidden=!b,e.gearBtn.setAttribute("aria-expanded",b?"true":"false"),window.clearInterval(a),b&&(p=-1,g(),a=window.setInterval(g,500)))}let m="";function f(){const b=P_(),I=`${b.active}|${b.total}|${b.running}|${b.completed}|${b.progress}|${b.phase}|${b.project}`;I!==m&&(m=I,Pe(e.sActive,`${b.active}/${b.total}`),Pe(e.sRunning,String(b.running)),Pe(e.sDone,String(b.completed)),Pe(e.sProgress,`${b.progress}%`),Pe(e.sProject,b.project),e.sProject.title=b.project,Pe(e.sPhase,b.phase),e.sBar.style.width=`${Math.max(0,Math.min(100,b.progress))}%`)}const T=new Map;for(const b of e.agents.querySelectorAll(".agent-row"))T.set(b.dataset.v??"",{key:"",row:b,act:b.querySelector(".ar-act"),bar:b.querySelector(".ar-bar"),fill:b.querySelector(".ar-bar .bar-fill"),pill:b.querySelector(".pill")});function E(){const b=j.ui.selectedAgentId;for(const I of fn){const z=T.get(I.id),B=j.agents[I.id];if(!z||!B)continue;const X=Math.round(B.progress*100),ft=`${B.status}|${X}|${b===I.id?1:0}|${B.activity}`;if(ft===z.key)continue;z.key=ft,Pe(z.act,B.activity==="Livre"?"—":B.activity);const et=B.status==="trabalhando";z.bar.hidden=!et,et&&(z.fill.style.width=`${X}%`),uo(z.pill,B.status),Ai(z.row,b===I.id)}}let S="?";function L(){const b=j.timeline,I=`${b.length}:${b[0]?.id??0}`;I!==S&&(S=I,e.timeline.innerHTML=b.length?`<ol class="timeline">${b.map(z=>`<li><time>${vh(z.at,!1)}</time><span class="dot" style="background:${Ct(z.color)}"></span><span class="tl-t">${Ct(z.text)}</span></li>`).join("")}</ol>`:'<p class="empty">As tarefas aparecem aqui quando o Ícaro divide um projeto.</p>')}const A=7;let R="?",D=0;function y(){const b=j.feed,I=`${b.length}:${b[0]?.id??0}`;if(I===R)return;if(R=I,!b.length){e.feed.innerHTML='<p class="empty">A conversa da equipe aparece aqui.</p>';return}const z=D;D=b[0].id,e.feed.innerHTML=b.slice(0,A).map(B=>`
      <div class="fd-item${z&&B.id>z?" is-new":""}">
        <div class="fd-top"><b style="color:${Ct(B.color)}">${Ct(B.name)}</b><time>${vh(B.at,!0)}</time></div>
        <p>${Ct(B.text)}</p>
      </div>`).join("")}let v=null,C="",H=null;function V(b){const I=pi.find(z=>z.id===b.roomId);e.ficha.innerHTML=`
      <header class="fx-head">
        ${pl(b,"lg")}
        <div class="fx-id">
          <h2>${Ct(b.name)}</h2>
          <p class="fx-role">${Ct(b.role)}</p>
          ${I?`<p class="fx-room"><span class="dot" style="background:${Ct(I.color)}"></span>${Ct(I.name)}</p>`:""}
        </div>
        <button class="x" type="button" data-act="ficha-close" aria-label="Fechar ficha">${Xn.close}</button>
      </header>

      <div class="fx-now">
        <div class="fx-now-row">${ml("livre")}<span class="fx-pct"></span></div>
        <p class="fx-act"></p>
        <span class="bar" hidden><span class="bar-fill"></span></span>
      </div>
      <button class="btn primary wide" type="button" data-act="ficha-chat">Conversar com ${Ct(b.name)}</button>

      <h3 class="label">O que faz</h3>
      <p class="fx-p">${Ct(b.does)}</p>
      <h3 class="label">O que agrega</h3>
      <p class="fx-p">${Ct(b.adds)}</p>

      <h3 class="label">Modelo de IA</h3>
      <div class="models" role="group" aria-label="Modelo de IA">
        ${qn.map(z=>`
          <button class="model" type="button" data-act="model" data-v="${Ct(z.id)}" aria-pressed="false" title="${Ct(z.desc)}">
            <b>${Ct(z.name)}</b><span class="m-tag">${Ct(z.tag)}</span>
          </button>`).join("")}
      </div>
      <p class="model-desc"></p>

      <div class="fx-label-row"><h3 class="label">Habilidades</h3><span class="fx-count"></span></div>
      <div class="chips skills" role="group" aria-label="Habilidades">
        ${ta.map(z=>`<button class="chip" type="button" data-act="skill" data-v="${Ct(z.id)}" aria-pressed="false" title="${Ct(z.desc)}">${Ct(z.name)}</button>`).join("")}
      </div>`}function K(){const b=Xr(j.ui.selectedAgentId),I=b?b.id:null;if(I!==v){if(v=I,C="",H=null,e.ficha.hidden=!b,!b){e.ficha.innerHTML="";return}V(b),e.ficha.scrollTop=0}if(!b)return;const z=j.agents[b.id],B=Math.round(z.progress*100),X=H??z.model,ft=`${z.model}|${X}|${z.skills.join(",")}|${z.status}|${B}|${z.activity}`;if(ft===C)return;C=ft;for(const bt of e.ficha.querySelectorAll(".model"))Ai(bt,bt.dataset.v===z.model);for(const bt of e.ficha.querySelectorAll(".skills .chip"))Ai(bt,z.skills.includes(bt.dataset.v??""));const et=qn.find(bt=>bt.id===X);Pe(e.ficha.querySelector(".model-desc"),et?et.desc:""),Pe(e.ficha.querySelector(".fx-count"),`${z.skills.length} de ${ta.length}`),uo(e.ficha.querySelector(".fx-now .pill"),z.status);const lt=z.status==="trabalhando";Pe(e.ficha.querySelector(".fx-act"),z.activity==="Livre"?"Sem tarefa agora.":z.activity),Pe(e.ficha.querySelector(".fx-pct"),lt?`${B}%`:"");const St=e.ficha.querySelector(".fx-now .bar");St.hidden=!lt,lt&&(St.firstElementChild.style.width=`${B}%`)}let Q=null,J=0,F="",G=0;const st=b=>`<div class="msg ${b.from==="eu"?"me":"them"}"><p>${Ct(b.text)}</p></div>`;function ot(){return e.chat.querySelector(".ch-input")}function gt(b){e.chat.innerHTML=`
      <header class="ch-head">
        ${pl(b,"md")}
        <div class="ch-id">
          <div class="ch-l1"><b>${Ct(b.name)}</b>${ml("livre")}<span class="demo-tag"></span></div>
          <div class="ch-l2"><span class="ch-role">${Ct(b.role)}</span><button class="link" type="button" data-act="chat-ficha">Ver ficha</button></div>
        </div>
        <button class="x" type="button" data-act="chat-close" aria-label="Fechar conversa">${Xn.close}</button>
      </header>
      <div class="ch-msgs" role="log" aria-live="polite">
        <p class="empty ch-empty">Pergunte ao ${Ct(b.name)} como está o trabalho.</p>
        <div class="ch-list"></div>
        <div class="msg them typing" hidden><p><span></span><span></span><span></span></p></div>
      </div>
      <div class="chips ch-quick">
        ${rh.map((I,z)=>`<button class="chip" type="button" data-act="chat-quick" data-v="${z}">${Ct(I)}</button>`).join("")}
      </div>
      <div class="ch-form">
        <input class="input ch-input" type="text" maxlength="300" autocomplete="off" enterkeyhint="send"
          placeholder="Mensagem para ${Ct(b.name)}…" aria-label="Mensagem para ${Ct(b.name)}" />
        <button class="btn primary" type="button" data-act="chat-send">Enviar</button>
      </div>`}function Pt(){const b=Xr(j.ui.chatAgentId),I=b?b.id:null;if(I!==Q){if(Q=I,J=0,F="",e.chat.hidden=!b,!b){e.chat.innerHTML="";return}gt(b),G=performance.now(),ot()?.focus({preventScroll:!0})}if(!b)return;const z=e.chat.querySelector(".demo-tag"),B=j.ia+j.agents[b.id].model;if(z.dataset.k!==B){z.dataset.k=B;const bt=qn.find(_t=>_t.id===j.agents[b.id].model);z.classList.toggle("on",j.ia==="ligada"),z.textContent=j.ia==="ligada"?`IA · ${bt?.name??"Claude"}`:j.ia==="verificando"?"verificando IA…":"demonstração",z.title=j.ia==="ligada"?"Respostas de verdade do Claude, no modelo escolhido na ficha.":"As respostas são simuladas. Para ligar a IA, coloque a chave no arquivo chave-ia.txt."}const X=j.agents[b.id].status;X!==F&&(F=X,uo(e.chat.querySelector(".ch-head .pill"),X));const ft=j.chats[b.id]??[],et=e.chat.querySelector(".ch-msgs"),lt=et.querySelector(".ch-list");if(ft.length<J&&(lt.innerHTML="",J=0),ft.length===J&&J>0)return;const St=ft.length>J;St&&(lt.insertAdjacentHTML("beforeend",ft.slice(J).map(st).join("")),J=ft.length),et.querySelector(".ch-empty").hidden=ft.length>0,et.querySelector(".typing").hidden=!(ft.length&&ft[ft.length-1].from==="eu"),St&&(et.scrollTop=et.scrollHeight)}function Ht(){const b=ot();if(!b||!Q)return;const I=b.value.trim();I&&(lh(Q,I),b.value=""),b.focus({preventScroll:!0})}let tt="";function at(){const b=j.ui,I=b.mode==="walk",z=`${I?1:0}|${b.nearAgentId??""}|${b.chatAgentId??""}|${b.pointerLocked?1:0}|${b.goalsOpen?1:0}`;if(z===tt||(tt=z,e.hud.hidden=!I,!I))return;const B=!!b.chatAgentId||b.goalsOpen;e.cross.hidden=B;const X=B?void 0:Xr(b.nearAgentId);e.near.hidden=!X,X&&(e.near.innerHTML=`<kbd>E</kbd><span>falar com <b style="color:${Ct(X.color)}">${Ct(X.name)}</b> <span class="np-role">(${Ct(X.role)})</span></span>`)}let Mt=!1,ct="",wt="",Dt=null;const Nt=b=>fn.find(I=>I.id===b);function re(b){const I=b.unit==="R$"?" (R$)":"";return`
      <div class="goal" data-id="${Ct(b.id)}">
        <label class="fld g-name">
          <span class="fld-l g-owner"><span class="dot"></span><span class="g-owner-t"></span></span>
          <input class="input" type="text" data-f="label" maxlength="60" value="${Ct(b.label)}" aria-label="Nome da meta" />
        </label>
        <label class="fld">
          <span class="fld-l">Atual${I}</span>
          <input class="input is-num" type="number" inputmode="decimal" min="0" step="any" data-f="current" value="${Ct(b.current)}" />
        </label>
        <label class="fld">
          <span class="fld-l">Meta${I}</span>
          <input class="input is-num" type="number" inputmode="decimal" min="0" step="any" data-f="target" value="${Ct(b.target)}" />
        </label>
        <div class="g-prog">
          <span class="bar"><span class="bar-fill"></span></span>
          <span class="g-val"><b></b><span></span></span>
        </div>
      </div>`}function Wt(b){const I=fn.map(z=>`<option value="${Ct(z.id)}">${Ct(z.name)}</option>`).join("");return`
      <div class="proj" data-id="${Ct(b.id)}">
        <label class="fld p-name"><span class="fld-l">Projeto</span>
          <input class="input" type="text" data-f="name" maxlength="60" value="${Ct(b.name)}" /></label>
        <label class="fld p-co"><span class="fld-l">Empresa</span>
          <input class="input" type="text" data-f="company" maxlength="40" value="${Ct(b.company)}" /></label>
        <label class="fld p-owner"><span class="fld-l">Responsável</span>
          <select class="input" data-f="ownerId">${I}</select></label>
        <label class="fld p-prog"><span class="fld-l">Progresso <b class="p-pct"></b></span>
          <input class="range" type="range" min="0" max="100" step="1" data-f="progress" value="${Ct(b.progress)}" /></label>
        <label class="fld p-miss"><span class="fld-l">Falta</span>
          <input class="input" type="text" data-f="missing" maxlength="80" value="${Ct(b.missing)}" /></label>
        <button class="x p-del" type="button" data-act="proj-del" aria-label="Remover o projeto ${Ct(b.name)}" title="Remover projeto">${Xn.trash}</button>
      </div>`}function he(){e.modalBody.innerHTML=`
      <p class="note">Valores de exemplo. Edite com os números reais do grupo.</p>
      <h3 class="label">Metas do ano</h3>
      <div class="goals">${j.goals.map(re).join("")}</div>
      <h3 class="label">Projetos</h3>
      <div class="projs">${j.projects.map(Wt).join("")||'<p class="empty">Nenhum projeto. Adicione o primeiro abaixo.</p>'}</div>
      <button class="btn ghost" type="button" data-act="proj-add">+ Adicionar projeto</button>`}function U(){const b=document.activeElement,I=(B,X)=>{B&&B!==b&&B.value!==X&&(B.value=X)},z=new Map;for(const B of e.modalBody.querySelectorAll("[data-id]"))z.set(`${B.className}:${B.dataset.id}`,B);for(const B of j.goals){const X=z.get(`goal:${B.id}`);if(!X)continue;const ft=Nt(B.ownerId),et=B.target>0?Math.round(B.current/B.target*100):0,lt=bt=>B.unit==="R$"?tr(bt):bt.toLocaleString("pt-BR");I(X.querySelector('[data-f="label"]'),B.label),I(X.querySelector('[data-f="current"]'),String(B.current)),I(X.querySelector('[data-f="target"]'),String(B.target)),X.style.setProperty("--c",ft?.color??"#7c8cff"),Pe(X.querySelector(".g-owner-t"),ft?.name??"Sem responsável"),X.querySelector(".bar-fill").style.width=`${Math.max(0,Math.min(100,et))}%`;const St=X.querySelector(".g-val");Pe(St.firstElementChild,`${et}%`),Pe(St.lastElementChild,`${lt(B.current)} de ${lt(B.target)}`)}for(const B of j.projects){const X=z.get(`proj:${B.id}`);if(!X)continue;I(X.querySelector('[data-f="name"]'),B.name),I(X.querySelector('[data-f="company"]'),B.company),I(X.querySelector('[data-f="ownerId"]'),B.ownerId),I(X.querySelector('[data-f="progress"]'),String(B.progress)),I(X.querySelector('[data-f="missing"]'),B.missing),X.querySelector('[data-f="progress"]')!==b&&Pe(X.querySelector(".p-pct"),`${B.progress}%`),X.style.setProperty("--c",Nt(B.ownerId)?.color??"#7c8cff"),X.style.setProperty("--p",`${B.progress}%`)}}function Ne(){const b=j.ui.goalsOpen;if(b!==Mt){if(Mt=b,e.modal.hidden=!b,!b){ct="",wt="",e.modalBody.innerHTML="",e.goalsBtn.isConnected&&e.goalsBtn.focus({preventScroll:!0});return}_(!1)}if(!b)return;const I=`${j.goals.map(X=>X.id).join(",")}|${j.projects.map(X=>X.id).join(",")}`;if(I!==ct){const X=ct==="";if(ct=I,wt="",he(),X)e.modalBody.scrollTop=0,e.modalClose.focus({preventScroll:!0});else if(Dt==="new-project"){const ft=e.modalBody.querySelector('.proj:last-of-type [data-f="name"]');ft?.focus(),ft?.select()}else Dt==="add-button"&&e.modalBody.querySelector('[data-act="proj-add"]')?.focus();Dt=null}const B=JSON.stringify([j.goals,j.projects]);B!==wt&&(wt=B,U())}function Vt(b){const I=b.target,z=I.dataset.f,B=I.closest("[data-id]"),X=B?.dataset.id;if(!z||!B||!X)return;const ft=I.value.trim(),et=Number(I.value),lt=ft!==""&&Number.isFinite(et);B.classList.contains("goal")?z==="label"&&ft?eo(X,{label:ft}):z==="current"&&lt?eo(X,{current:Math.max(0,et)}):z==="target"&&lt&&eo(X,{target:Math.max(0,et)}):z==="name"&&ft?Hs(X,{name:ft}):z==="company"?Hs(X,{company:ft}):z==="missing"?Hs(X,{missing:ft}):z==="ownerId"&&Nt(I.value)?Hs(X,{ownerId:I.value}):z==="progress"&&lt&&Hs(X,{progress:et}),wt=""}function zt(){h(),d(),g(),j.ui.mode==="overview"&&(f(),E(),L(),y()),K(),Pt(),at(),Ne()}function Tt(){try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}catch{}}function ie(){const b=!!document.fullscreenElement;i.classList.toggle("is-fs",b),e.fsTxt.textContent=b?"Sair · ESC":"Tela cheia",e.fsBtn.setAttribute("aria-label",b?"Sair da tela cheia (ESC)":"Tela cheia"),e.fsBtn.classList.toggle("is-exit",b)}document.addEventListener("fullscreenchange",ie),document.fullscreenEnabled||(e.fsBtn.hidden=!0);function Et(){ds(null),j.ui.view!=="first"&&je.setView("first"),je.setMode("walk");const b=document.getElementById("scene");try{b?.requestPointerLock?.()?.catch?.(()=>{})}catch{}}function w(){const b=e.task.value.replace(/\s+/g," ").trim();b&&(ah(b),e.task.value="",e.startBtn.disabled=!0)}let x=!1;e.modal.addEventListener("pointerdown",b=>{x=b.target===e.modal}),i.addEventListener("click",b=>{const I=b.target;if(I===e.modal){x&&kr(!1);return}const z=I.closest("[data-act]");if(!z||!i.contains(z))return;const B=z.dataset.v??"";switch(z.dataset.act){case"mode":B==="walk"?Et():B==="overview"&&je.setMode(B);break;case"fullscreen":Tt();break;case"enter-first":Et();break;case"view":(B==="first"||B==="third")&&je.setView(B);break;case"room":n=B||null,je.focusRoom(n),zt();break;case"goals":kr(!0);break;case"settings":_(!r);break;case"quality":(B==="alta"||B==="leve")&&(je.setQuality(B),j.ui.quality!==B&&_u(B));break;case"reset":window.confirm("Restaurar os dados de exemplo? As metas, os projetos e os ajustes dos agentes que você fez serão apagados.")&&v_();break;case"drawer":s=!s,zt();break;case"start":w();break;case"suggest":{const X=pu[Number(B)];X&&ah(X);break}case"agent":Xr(B)&&(s=!1,ds(B),je.focusAgent(B));break;case"ficha-close":ds(null);break;case"ficha-chat":v&&Ni(v);break;case"model":v&&qn.some(X=>X.id===B)&&j.agents[v].model!==B&&p_(v,B);break;case"skill":v&&ta.some(X=>X.id===B)&&m_(v,B);break;case"chat-close":Ni(null);break;case"chat-ficha":Q&&ds(Q);break;case"chat-quick":{const X=rh[Number(B)];X&&Q&&lh(Q,X),ot()?.focus({preventScroll:!0});return}case"chat-send":Ht();return;case"modal-close":kr(!1);return;case"proj-add":Dt="new-project",g_();return;case"proj-del":{const ft=z.closest(".proj")?.dataset.id,et=j.projects.find(lt=>lt.id===ft);et&&window.confirm(`Remover o projeto "${et.name}"?`)&&(Dt="add-button",__(et.id));return}}b.detail>0&&z instanceof HTMLButtonElement&&document.activeElement===z&&!e.modal.contains(z)&&z.blur()});const W=b=>b instanceof HTMLInputElement||b instanceof HTMLTextAreaElement||b instanceof HTMLSelectElement;i.addEventListener("keydown",b=>{const I=b.target,z=I instanceof Node&&e.chat.contains(I);if(b.key==="Escape"&&z){b.stopPropagation(),b.preventDefault(),Ni(null);return}if(b.key==="Tab"&&Mt){const B=[...e.modal.querySelectorAll("button, input, select, textarea")].filter(et=>!et.hasAttribute("disabled")),X=B[0],ft=B[B.length-1];X&&ft&&(b.shiftKey&&document.activeElement===X?(b.preventDefault(),ft.focus()):!b.shiftKey&&document.activeElement===ft&&(b.preventDefault(),X.focus()))}if(W(I)){if(b.stopPropagation(),I===e.task){b.key==="Enter"&&!b.shiftKey&&!b.isComposing&&(b.preventDefault(),w());return}if(z){b.repeat&&I.value===""&&performance.now()-G<900?b.preventDefault():b.key==="Enter"&&!b.isComposing&&(b.preventDefault(),Ht());return}b.key==="Enter"&&I instanceof HTMLInputElement&&e.modal.contains(I)&&I.blur()}}),e.task.addEventListener("input",()=>{e.startBtn.disabled=e.task.value.trim()===""}),e.modal.addEventListener("change",Vt),e.modal.addEventListener("input",b=>{const I=b.target;if(I.dataset.f!=="progress")return;const z=I.closest(".proj");z&&(Pe(z.querySelector(".p-pct"),`${I.value}%`),z.style.setProperty("--p",`${I.value}%`))}),e.modal.addEventListener("focusout",()=>{queueMicrotask(()=>{Mt&&(wt="",Ne())})});const nt=b=>{const I=b instanceof Element?b.closest(".model"):null,z=I&&qn.some(B=>B.id===I.dataset.v)?I.dataset.v:null;z!==H&&(H=z,K())};e.ficha.addEventListener("pointerover",b=>nt(b.target)),e.ficha.addEventListener("pointerleave",()=>nt(null)),e.ficha.addEventListener("focusin",b=>nt(b.target)),e.ficha.addEventListener("focusout",()=>nt(null)),window.addEventListener("keydown",b=>{b.key==="Escape"&&(j.ui.goalsOpen?(b.stopImmediatePropagation(),b.preventDefault(),kr(!1)):r&&(b.stopImmediatePropagation(),_(!1),e.gearBtn.focus({preventScroll:!0})))},!0),document.addEventListener("pointerdown",b=>{r&&b.target instanceof Node&&!e.popWrap.contains(b.target)&&_(!1)}),d_(zt),zt()}const Y={wood:13081187,woodDark:7030320,woodDeep:4008478,metal:2763827,metalLight:9277852,white:15657696,cream:14272942,black:1447707,teal:2907995,tealDark:2049603,wine:7218224,mustard:14256683,orange:14839866,leaf:4160826,leafLight:6268492,pot:14209216,screen:8369407,warm:16767392,paper:15986660,red:12729147,blue:3895234,green:4168282},xh=[11879738,3108234,14263361,4881743,7031436,15130575,2303275,12873786];function bv(i,t=Y.black){i.cyl(.26,.3,.04,0,.02,0,Y.metal,{seg:5}),i.cyl(.03,.03,.36,0,.06,0,Y.metalLight,{seg:6}),i.box(.46,.08,.44,0,.4,0,t),i.box(.44,.5,.07,0,.56,.22,t,{rx:.12}),i.box(.05,.04,.3,-.25,.6,.02,Y.metal),i.box(.05,.04,.3,.25,.6,.02,Y.metal)}function $s(i,t=Y.metal){for(const[e,n]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])i.box(.04,.44,.04,e,0,n,Y.woodDeep);i.box(.44,.06,.44,0,.42,0,t),i.box(.44,.42,.05,0,.5,.2,t,{rx:.1})}function Tu(i,t=Y.white){i.cyl(.2,.22,.03,0,0,0,Y.metal,{seg:8}),i.cyl(.025,.025,.62,0,.03,0,Y.metalLight,{seg:6}),i.cyl(.19,.15,.08,0,.65,0,t,{seg:8})}function sa(i,t,e,n=Y.screen,s=.58){i.box(.2,.02,.14,t,0,e,Y.metal),i.box(.04,.16,.03,t,.02,e,Y.metal),i.box(s,.36,.035,t,.16,e,Y.black),i.box(s-.05,.3,.01,t,.19,e+.02,n,{layer:"glow",gain:1.25})}function Mn(i,t={}){const e=t.top??Y.wood;i.box(1.5,.05,.75,0,.72,0,e),i.box(.05,.72,.7,-.7,0,0,Y.metal),i.box(.05,.72,.7,.7,0,0,Y.metal),i.box(1.36,.3,.03,0,.36,-.33,Y.metal),i.box(.38,.5,.55,.46,.04,0,Y.cream),i.box(.34,.02,.02,.46,.4,.28,Y.metalLight),i.at(0,0,0,()=>{t.dual?(sa(i,-.3,-.18,t.glow,.52),sa(i,.3,-.18,10320895,.52)):sa(i,-.05,-.18,t.glow)},.77),i.box(.42,.02,.14,-.05,.77,.14,Y.black),i.box(.07,.02,.1,.28,.77,.14,Y.black),i.cyl(.04,.035,.09,-.55,.77,.12,[Y.wine,Y.white,Y.teal,Y.mustard][Math.floor(ae()*4)],{seg:7}),i.box(.22,.012,.3,.52,.77,.05,Y.paper,{ry:.2}),t.cubicle&&(i.box(1.66,1.28,.05,0,0,-.42,Y.teal),i.box(1.7,.04,.07,0,1.28,-.42,Y.cream),i.box(.05,1.28,.9,-.83,0,0,Y.tealDark),i.box(.07,.04,.94,-.83,1.28,0,Y.cream),i.box(.2,.26,.01,.45,.85,-.39,Y.paper),i.box(.16,.16,.01,.15,.95,-.39,Y.mustard)),i.at(0,.64,0,()=>bv(i,t.chair??Y.black)),i.collide(1.5,.78,0,0,"prop",1.1),t.id&&i.mark(`desk:${t.id}`,0,.64,Math.PI)}function Cn(i,t=!1){const e=t?1.35:1;i.cyl(.19*e,.14*e,.34*e,0,0,0,Y.pot,{seg:7}),i.cyl(.03,.03,.3*e,0,.3*e,0,Y.woodDark,{seg:5});const n=t?9:6;for(let s=0;s<n;s++){const r=s/n*Math.PI*2+ae(),a=(.14+ae()*.12)*e;i.ball(.2*e,Math.cos(r)*a,(.62+ae()*.42)*e,Math.sin(r)*a,ae()<.5?Y.leaf:Y.leafLight,{sx:.5,sy:1.25,sz:.85,ry:-r,rz:.5})}i.collide(.4*e,.4*e,0,0,"prop",1.2)}function Ev(i,t=1.6,e=2){i.box(t,e,.05,0,0,-.15,Y.woodDark),i.box(.05,e,.34,-t/2,0,0,Y.wood),i.box(.05,e,.34,t/2,0,0,Y.wood);const n=Math.round(e/.42);for(let s=0;s<=n;s++){const r=s*(e-.05)/n;if(i.box(t,.04,.34,0,r,0,Y.wood),s===n)break;let a=-t/2+.1;for(;a<t/2-.16;){if(ae()<.16){a+=.14;continue}const o=.04+ae()*.05,c=.2+ae()*.14;i.box(o,c,.22,a+o/2,r+.04,0,xh[Math.floor(ae()*xh.length)],{rz:ae()<.1?.18:0}),a+=o+.008}}i.collide(t,.4,0,0,"prop",e)}function Mh(i,t=Y.mustard,e=1.9,n){i.box(e,.2,.8,0,.08,0,t),i.box(e,.5,.2,0,.28,-.32,t),i.box(.18,.4,.8,-e/2+.09,.2,0,t),i.box(.18,.4,.8,e/2-.09,.2,0,t);const s=Math.round((e-.36)/.75);for(let r=0;r<s;r++){const a=-((s-1)*.76)/2+r*.76;i.box(.72,.12,.56,a,.28,.08,t,{gain:1.12}),n&&i.mark(`${n}:${r}`,a,.12,0)}for(const r of[-e/2+.12,e/2-.12])for(const a of[-.32,.32])i.box(.06,.08,.06,r,0,a,Y.woodDeep);i.collide(e,.82,0,0,"prop",.8)}function yh(i,t=.42){i.cyl(t,t,.05,0,.36,0,Y.wood,{seg:10}),i.cyl(.05,.2,.36,0,0,0,Y.metal,{seg:6}),i.box(.26,.02,.18,.08,.41,.02,Y.paper,{ry:.4}),i.cyl(.04,.035,.08,-.16,.41,-.08,Y.white,{seg:7}),i.collide(t*2,t*2,0,0,"prop",.45)}function Tv(i,t,e=.75,n=Y.warm,s=16768926){i.cyl(.008,.008,e,0,t-e,0,Y.black,{seg:4}),i.cyl(.07,.3,.24,0,t-e-.24,0,n,{seg:6}),i.cyl(.26,.26,.015,0,t-e-.245,0,s,{seg:6,layer:"glow",gain:2.6})}function Sh(i,t=16767392){i.cyl(.14,.16,.03,0,0,0,Y.metal,{seg:8}),i.cyl(.015,.015,1.45,0,.03,0,Y.metal,{seg:5}),i.cyl(.13,.2,.28,0,1.45,0,Y.cream,{seg:7}),i.cyl(.11,.17,.2,0,1.47,0,t,{seg:7,layer:"glow",gain:1.8})}function wv(i,t=3.8,e=8){i.box(t,.07,1.3,0,.72,0,Y.woodDark),i.box(t-.3,.02,1,0,.79,0,Y.wood),i.box(.5,.72,.5,-t/2+.7,0,0,Y.metal),i.box(.5,.72,.5,t/2-.7,0,0,Y.metal),i.collide(t,1.34,0,0,"prop",.9);const n=(e-2)/2;let s=0;const r=(a,o,c)=>{i.at(a,o,c,()=>$s(i,Y.black)),i.mark(`meet:${s++}`,a,o,c+Math.PI)};r(-t/2-.42,0,-Math.PI/2);for(let a=0;a<n;a++){const o=-((n-1)*.95)/2+a*.95;r(o,.98,0),r(o,-.98,Math.PI)}r(t/2+.42,0,Math.PI/2),i.box(.3,.02,.22,-.4,.81,.1,Y.black,{ry:.3}),i.box(.22,.015,.3,.7,.81,-.15,Y.paper,{ry:-.2}),i.cyl(.05,.04,.14,.1,.81,0,Y.metalLight,{seg:7})}function bh(i){i.box(.7,2.05,.7,0,0,0,1316382),i.box(.62,1.9,.02,0,.08,.35,789778);for(let t=0;t<11;t++){const e=.2+t*.16;i.box(.56,.1,.02,0,e,.36,1909040);const n=[5101311,8150271,3400602,16757575];for(let s=0;s<4;s++)ae()<.3||i.box(.03,.025,.01,-.22+s*.07,e+.04,.372,n[Math.floor(ae()*n.length)],{layer:"glow",gain:2.4})}i.collide(.72,.72,0,0,"prop",2.05)}function Av(i){i.box(2.8,1.02,.5,0,0,.3,Y.woodDark),i.box(2.9,.05,.6,0,1.02,.3,Y.white),i.box(.5,1.02,.9,-1.15,0,-.35,Y.woodDark),i.box(.6,.05,1,-1.15,1.02,-.35,Y.white),i.box(.5,1.02,.9,1.15,0,-.35,Y.woodDark),i.box(.6,.05,1,1.15,1.02,-.35,Y.white);for(let t=0;t<12;t++)i.box(.05,.9,.02,-1.3+t*.236,.05,.56,Y.wood);i.box(2.6,.03,.03,0,.06,.57,11967487,{layer:"glow",gain:2.2}),i.at(.2,-.1,Math.PI,()=>sa(i,0,0,10320895,.5),.78),i.box(1.7,.04,.5,0,.74,-.1,Y.wood),i.collide(2.9,.6,0,.3,"prop",1.1),i.collide(.6,1,-1.15,-.35,"prop",1.1),i.collide(.6,1,1.15,-.35,"prop",1.1)}function Rv(i,t=4.2){i.box(t,.86,.6,0,0,0,Y.cream),i.box(t+.04,.05,.66,0,.86,.02,Y.metal);for(let e=0;e<Math.floor(t/.6);e++)i.box(.02,.7,.01,-t/2+.6+e*.6,.08,.305,Y.metalLight),i.box(.12,.02,.02,-t/2+.3+e*.6,.66,.31,Y.metal);i.box(t,.55,.34,0,1.75,-.12,Y.white),i.box(t,.03,.3,0,1.38,-.14,Y.wood),i.box(.34,.42,.34,-t/2+.6,.91,-.05,Y.black),i.box(.2,.05,.2,-t/2+.6,.91,.14,Y.metalLight),i.box(.08,.03,.01,-t/2+.6,1.22,.125,16739133,{layer:"glow",gain:2.5});for(let e=0;e<4;e++)i.cyl(.04,.035,.09,-t/2+1.1+e*.13,.91,-.1,[Y.white,Y.wine,Y.teal,Y.mustard][e],{seg:7});i.box(.6,.02,.4,.3,.905,0,Y.metalLight),i.cyl(.015,.015,.3,.3,.91,-.2,Y.metalLight,{seg:5}),i.cyl(.18,.1,.08,t/2-.9,.91,0,Y.wood,{seg:8});for(let e=0;e<5;e++)i.ball(.055,t/2-.9+(ae()-.5)*.18,1.02,(ae()-.5)*.18,[Y.orange,Y.red,15320122][e%3],{detail:0});i.collide(t,.7,0,0,"prop",2.2);for(let e=0;e<3;e++)i.mark(`coffee:${e}`,-t/2+.6+e*.95,.85,Math.PI)}function Cv(i,t=12071470){i.box(.78,1.9,.7,0,0,0,t),i.box(.74,.02,.02,0,1.25,.355,Y.black),i.box(.03,.5,.04,-.3,1.34,.37,Y.metalLight),i.box(.03,.7,.04,-.3,.4,.37,Y.metalLight),i.collide(.8,.72,0,0,"prop",1.9)}function Pv(i){i.box(2.3,.9,.9,0,0,0,Y.woodDark),i.box(2.5,.06,1.1,0,.9,0,Y.white),i.box(.34,.02,.26,-.6,.96,.05,Y.wood),i.cyl(.05,.05,.2,.7,.96,-.1,Y.metalLight,{seg:7}),i.cyl(.14,.08,.07,.1,.96,.1,Y.white,{seg:8}),i.collide(2.5,1.1,0,0,"prop",1);for(let t=0;t<3;t++){const e=-.8+t*.8;i.at(e,.85,0,()=>Tu(i)),i.mark(`island:${t}`,e,.95,Math.PI)}}function Dv(i){i.box(.34,1,.34,0,0,0,Y.white),i.cyl(.13,.15,.4,0,1,0,9425151,{seg:8,layer:"glass"}),i.box(.06,.04,.04,-.07,.72,.18,Y.blue),i.box(.06,.04,.04,.07,.72,.18,Y.red),i.collide(.36,.36,0,0,"prop",1.4)}function Lv(i){i.box(.7,.62,.55,0,0,0,Y.cream),i.box(.6,.28,.5,0,.62,0,Y.white),i.box(.5,.02,.3,0,.72,.28,Y.paper),i.box(.12,.02,.06,.2,.9,.2,3400602,{layer:"glow",gain:2}),i.collide(.72,.58,0,0,"prop",.95)}function Iv(i){i.box(.5,.36,.42,0,0,0,12160602,{ry:.2}),i.box(.4,.3,.36,.08,.36,.02,13081187,{ry:-.25}),i.box(.36,.28,.32,.5,0,.12,10910796,{ry:.5}),i.collide(.9,.6,.2,0,"prop",.7)}function Uv(i){i.cyl(.14,.11,.32,0,0,0,Y.metal,{seg:7})}function Eh(i,t=Y.red){i.box(.04,1.75,.04,-.32,0,-.05,Y.woodDark,{rz:-.06}),i.box(.04,1.75,.04,.32,0,-.05,Y.woodDark,{rz:.06}),i.box(.04,1.6,.04,0,0,-.38,Y.woodDark,{rx:.2}),i.box(.86,1,.03,0,.78,0,Y.paper),i.box(.6,.012,.012,0,.92,.02,Y.black),i.box(.012,.62,.012,-.3,.92,.02,Y.black);const e=[.08,.2,.14,.34,.3,.52];for(let n=0;n<e.length-1;n++){const s=-.26+n*.11,r=e[n+1]-e[n];i.box(Math.hypot(.11,r),.022,.012,s+.055,.94+(e[n]+e[n+1])/2,.022,t,{rz:Math.atan2(r,.11)})}i.box(.4,.05,.012,0,1.64,.02,Y.black),i.collide(.9,.5,0,-.15,"prop",1.8)}function Nv(i){i.box(.04,1.7,.04,-.3,0,0,Y.wood,{rz:-.08}),i.box(.04,1.7,.04,.3,0,0,Y.wood,{rz:.08}),i.box(.04,1.6,.04,0,0,-.4,Y.wood,{rx:.22}),i.box(.8,.95,.03,0,.72,.03,Y.white),i.box(.5,.36,.01,-.05,1.12,.05,16743001),i.ball(.16,.14,1.02,.05,15913323,{sz:.1}),i.box(.3,.22,.01,-.12,.86,.055,3895234),i.collide(.85,.5,0,-.15,"prop",1.7)}function Fv(i){for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.box(.03,1.25,.03,Math.sin(e)*.2,0,Math.cos(e)*.2,Y.metal,{rx:Math.cos(e)*.3,rz:-Math.sin(e)*.3})}i.box(.2,.18,.3,0,1.24,0,Y.black),i.cyl(.07,.08,.16,0,1.33,.22,Y.metal,{seg:8,rx:Math.PI/2}),i.cyl(.05,.05,.01,0,1.33,.31,8369407,{seg:8,rx:Math.PI/2,layer:"glow",gain:1.4}),i.box(.03,.03,.01,.07,1.4,-.15,16726843,{layer:"glow",gain:3}),i.collide(.5,.5,0,0,"prop",1.5)}function Th(i){i.cyl(.02,.02,1.7,0,0,0,Y.metal,{seg:5});for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.box(.03,.5,.03,Math.sin(e)*.16,0,Math.cos(e)*.16,Y.metal,{rx:Math.cos(e)*.5,rz:-Math.sin(e)*.5})}i.box(.75,.95,.22,0,1.45,.05,Y.black),i.box(.68,.88,.02,0,1.485,.17,16774364,{layer:"glow",gain:2.2}),i.collide(.5,.5,0,0,"prop",2.3)}function Ov(i,t=3124826,e=3.4){i.box(e,2.4,.06,0,0,0,t),i.box(e,.04,1.5,0,0,.75,t),i.box(.06,2.5,.06,-e/2,0,0,Y.metal),i.box(.06,2.5,.06,e/2,0,0,Y.metal),i.box(e+.1,.05,.05,0,2.46,0,Y.metal),i.collide(e,.2,0,0,"prop",2.5)}function Bv(i){i.box(.14,.05,.14,0,0,0,Y.woodDeep),i.cyl(.02,.04,.1,0,.05,0,14263361,{seg:6}),i.cyl(.09,.04,.14,0,.15,0,15317321,{seg:7})}function kv(i){i.cyl(.08,.1,.03,0,0,0,Y.woodDeep,{seg:7}),i.cyl(.012,.012,.12,0,.03,0,Y.metalLight,{seg:5}),i.ball(.13,0,.27,0,3899332,{detail:0}),i.ball(.132,.02,.3,.02,5219164,{detail:0,sx:.7,sy:.6,sz:.7})}function zv(i,t=5101311){i.box(.6,.1,.5,0,0,0,1316382),i.box(.36,1.05,.2,0,.1,0,1777453),i.box(.7,.5,.08,0,1.1,.03,789778,{rx:-.32}),i.box(.62,.42,.01,0,1.12,.075,t,{rx:-.32,layer:"glow",gain:1.5}),i.box(.3,.02,.01,0,.6,.105,t,{layer:"glow",gain:2.4}),i.collide(.7,.5,0,0,"prop",1.6)}function wh(i){i.box(1.5,.06,.4,0,.42,0,Y.wood),i.box(1.5,.3,.05,0,.56,-.2,Y.wood,{rx:.15}),i.box(.06,.42,.4,-.65,0,0,Y.metal),i.box(.06,.42,.4,.65,0,0,Y.metal),i.collide(1.5,.45,0,0,"prop",.8)}function fo(i){i.cyl(.05,.08,3.2,0,0,0,1842725,{seg:6}),i.box(.5,.05,.08,.22,3.2,0,1842725),i.box(.26,.07,.16,.42,3.13,0,1842725),i.box(.22,.02,.12,.42,3.11,0,16769448,{layer:"glow",gain:3}),i.collide(.2,.2,0,0,"prop",3)}function Hv(i,t=1){const n=[1919538,2316090,1720880];i.cyl(.1*t,.14*t,.9*t,0,0,0,3811870,{seg:5});let s=.6*t,r=1.15*t;for(let a=0;a<4;a++)i.cyl(0,r,1.25*t,0,s,0,n[a%n.length],{seg:6,ry:ae()*3}),s+=.72*t,r*=.76}function po(i,t=1){i.ball(.5*t,0,.36*t,0,4028980,{detail:0,sy:.8}),i.ball(.36*t,.34*t,.3*t,.14*t,5017920,{detail:0,sy:.8}),i.ball(.3*t,-.3*t,.26*t,-.1*t,3500846,{detail:0,sy:.8})}function Gv(i,t,e,n=Y.woodDark,s=Y.woodDeep){i.box(t,e,.04,0,0,-.03,s);const r=Math.floor(t/.16);for(let a=0;a<r;a++)i.box(.07,e,.05,-t/2+.08+a*(t-.16)/Math.max(1,r-1),0,.01,n)}const{x0:We,x1:Xe,z0:qe,z1:hn,wallH:De,wallT:Oe}=Yn,ue={out:7033412,inn:14073759,part:13350294,frame:2367260,beam:3812903};function Pn(i,t,e,n,s,r,a=[]){const o=Math.abs(s-e)<1e-6,c=o?n-t:s-e,l=(p,g,_,m)=>{const f=g-p,T=(p+g)/2;f<=0||m<=0||(o?(i.box(f,m,Oe/2,t+T,_,e-Oe/4,r[0]),i.box(f,m,Oe/2,t+T,_,e+Oe/4,r[1])):(i.box(Oe/2,m,f,t-Oe/4,_,e+T,r[0]),i.box(Oe/2,m,f,t+Oe/4,_,e+T,r[1])))},h=(p,g,_,m,f,T="solid",E=.05)=>{const S=g-p,L=(p+g)/2;o?i.box(S,m,E,t+L,_,e,f,{layer:T}):i.box(E,m,S,t,_,e+L,f,{layer:T})},u=(p,g,_)=>{o?i.collide(g-p,Oe,t+(p+g)/2,e,_,De):i.collide(Oe,g-p,t,e+(p+g)/2,_,De)};let d=0;for(const p of[...a].sort((g,_)=>g.a-_.a)){if(p.a>d&&(l(d,p.a,0,De),u(d,p.a,"wall")),p.kind==="door")l(p.a,p.b,2.25,De-2.25),h(p.a,p.a+.07,0,2.25,ue.frame,"solid",Oe+.06),h(p.b-.07,p.b,0,2.25,ue.frame,"solid",Oe+.06),h(p.a,p.b,2.2,.07,ue.frame,"solid",Oe+.06);else if(p.kind==="open")l(p.a,p.b,De-.4,.4);else if(p.kind==="window"){l(p.a,p.b,0,.9),l(p.a,p.b,2.4,De-2.4),h(p.a,p.b,.9,1.5,16777215,"glass",.03),h(p.a,p.b,.88,.06,ue.frame,"solid",Oe+.08),h(p.a,p.b,2.36,.06,ue.frame,"solid",Oe+.04);const g=(p.a+p.b)/2;h(g-.025,g+.025,.9,1.5,ue.frame,"solid",.07);for(let _=0;_<6;_++)h(p.a+.04,p.b-.04,2.3-_*.1,.014,15261903,"solid",.09);u(p.a,p.b,"wall")}else{l(p.a,p.b,2.6,De-2.6),h(p.a,p.b,0,.08,ue.frame,"solid",.09),h(p.a,p.b,.08,2.52,16777215,"glass",.03);const g=Math.max(1,Math.round((p.b-p.a)/1.45));for(let _=0;_<=g;_++){const m=p.a+(p.b-p.a)*_/g;h(m-.03,m+.03,0,2.6,ue.frame,"solid",.09)}h(p.a,p.b,1.05,.035,15333119,"glow",.035),u(p.a,p.b,"glass")}d=p.b}d<c&&(l(d,c,0,De),u(d,c,"wall"))}function Vn(i,t,e,n,s,r=2,a=16777215){const o=n-t,c=s-e,l=new wn(o,c),h=l.attributes.uv;for(let d=0;d<h.count;d++)h.setXY(d,h.getX(d)*o/r,h.getY(d)*c/r);l.rotateX(-Math.PI/2);const u=new Yt(l,new ma({map:i,color:a}));return u.position.set((t+n)/2,.001,(e+s)/2),u.receiveShadow=!0,u.matrixAutoUpdate=!1,u.updateMatrix(),u}function Xs(i,t,e,n,s){i.position.set(t,e,n),i.rotation.y=s,i.matrixAutoUpdate=!1,i.updateMatrix()}function Vv(){const i=new me,t={uTime:{value:0}},e=new Yt(new Js(.46,3),new Ae({uniforms:t,transparent:!0,depthWrite:!1,blending:Ln,vertexShader:`
        uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          vec3 p = position;
          float w = sin(p.y * 9.0 + uTime * 2.2) * 0.035 + sin(p.x * 7.0 - uTime * 1.6) * 0.03 + sin(p.z * 11.0 + uTime * 2.9) * 0.02;
          p += normal * w;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          vP = p;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
          float scan = 0.55 + 0.45 * sin(vP.y * 46.0 - uTime * 5.0);
          float pulse = 0.75 + 0.25 * sin(uTime * 2.4);
          vec3 a = vec3(0.25, 0.85, 1.0);
          vec3 b = vec3(0.62, 0.35, 1.0);
          vec3 col = mix(a, b, 0.5 + 0.5 * sin(vP.y * 3.0 + uTime * 0.9));
          float alpha = (0.14 + fres * 1.25) * scan * pulse;
          gl_FragColor = vec4(col * (1.3 + fres * 2.2), alpha);
        }`})),n=new Kd(new Zd(new Js(.68,1)),new nu({color:6742271,transparent:!0,opacity:.55,blending:Ln,depthWrite:!1,toneMapped:!1})),s=160,r=new Float32Array(s*3);for(let d=0;d<s;d++){const p=.55+ae()*.5,g=ae()*Math.PI*2,_=Math.acos(2*ae()-1);r[d*3]=p*Math.sin(_)*Math.cos(g),r[d*3+1]=p*Math.cos(_),r[d*3+2]=p*Math.sin(_)*Math.sin(g)}const a=new Re;a.setAttribute("position",new Ke(r,3));const o=new iu(a,new Dl({color:12166143,size:.045,transparent:!0,opacity:.95,blending:Ln,depthWrite:!1,toneMapped:!1})),c=new Ye({color:8150271,transparent:!0,opacity:.8,blending:Ln,depthWrite:!1,toneMapped:!1}),l=new Yt(new Ts(.92,.012,6,48),c),h=new Yt(new Ts(1.06,.008,6,48),c);h.rotation.x=1.1;const u=new Yt(new Cs(.62,.5,1.5,24,1,!0),new Ae({transparent:!0,depthWrite:!1,side:yn,blending:Ln,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.y, 2.0) * 0.32; gl_FragColor = vec4(0.3, 0.8, 1.0, a); }"}));return u.position.y=-.82,i.add(e,n,o,l,h,u),{group:i,update:d=>{t.uTime.value=d,e.rotation.y=d*.35,n.rotation.y=-d*.22,n.rotation.x=Math.sin(d*.3)*.3,o.rotation.y=d*.12,l.rotation.x=Math.PI/2+Math.sin(d*.7)*.35,l.rotation.z=d*.6,h.rotation.y=d*.45,i.position.y=1.75+Math.sin(d*1.3)*.05}}}const Wv=.34;function Xv(){O_(2026);const i=new me,t=new Ys,e=[],n=[],s=Y,r=B_(),a=uh("#70242b","#8a2f36"),o=uh("#4d1a25","#632331"),c=k_(),l=z_(),h=H_(),u=F=>_s(F).rect;i.add(Vn(o,...u("diretoria")),Vn(r,...u("reuniao")),Vn(l,...u("cerebro"),1.5),Vn(a,-14,-3.5,4,3.5),Vn(c,4,-3.5,14,3.5,1.2),Vn(h,...u("estudio"),2.5),Vn(r,...u("recepcao")),Vn(r,...u("marketing"),2,15325636)),t.box(Xe-We+.9,.3,hn-qe+.9,0,-.302,0,2762275);const d=[ue.out,ue.inn],p=[ue.inn,ue.out],g=[ue.part,ue.part];Pn(t,We,qe,Xe,qe,d,[{a:1.2,b:3.6,kind:"window"},{a:9.8,b:11.6,kind:"window"},{a:16.4,b:18.2,kind:"window"}]),Pn(t,We,hn,Xe,hn,p,[{a:1.5,b:4,kind:"window"},{a:5,b:7.5,kind:"window"},{a:9.4,b:12.5,kind:"glass"},{a:12.7,b:15.3,kind:"door"},{a:15.5,b:18.6,kind:"glass"},{a:20.5,b:23,kind:"window"},{a:24,b:26.5,kind:"window"}]),Pn(t,We,qe,We,hn,d,[{a:2,b:4.5,kind:"window"}]),Pn(t,Xe,qe,Xe,hn,p,[{a:15,b:18.5,kind:"window"}]),Pn(t,We,-3.5,Xe,-3.5,g,[{a:.3,b:5.8,kind:"glass"},{a:6,b:7.4,kind:"door"},{a:7.6,b:8.8,kind:"glass"},{a:9.2,b:13.1,kind:"glass"},{a:13.2,b:14.8,kind:"door"},{a:14.9,b:18.8,kind:"glass"},{a:19.2,b:21.8,kind:"glass"},{a:22,b:23.4,kind:"door"},{a:23.6,b:27.7,kind:"glass"}]),Pn(t,We,3.5,Xe,3.5,g,[{a:.3,b:5.8,kind:"glass"},{a:6,b:7.4,kind:"door"},{a:7.6,b:8.8,kind:"glass"},{a:9.3,b:18.7,kind:"open"},{a:19.2,b:21.8,kind:"glass"},{a:22,b:23.4,kind:"door"},{a:23.6,b:27.7,kind:"glass"}]),Pn(t,-5,qe,-5,-3.5,[6956337,ue.part]),Pn(t,5,qe,5,-3.5,[ue.part,1382695]),Pn(t,-5,3.5,-5,hn,[4539981,ue.part]),Pn(t,5,3.5,5,hn,[ue.part,2377546]),t.box(Xe-We+.3,.1,.3,0,De,qe,ue.beam),t.box(Xe-We+.3,.1,.3,0,De,hn,ue.beam),t.box(.3,.1,hn-qe+.3,We,De,0,ue.beam),t.box(.3,.1,hn-qe+.3,Xe,De,0,ue.beam);const _=(F,G,st=16763274,ot=26,gt=11,Pt=2.6)=>{t.at(F,G,0,()=>Tv(t,De)),ot>0&&e.push({x:F,y:2.05,z:G,color:st,intensity:ot,distance:gt}),n.push({x:F,z:G,r:Pt,color:16756832,o:.26})};t.at(-10.2,-6.6,Math.PI,()=>Mn(t,{id:"icaro",top:s.woodDark,dual:!0,glow:16763256})),t.at(-9.65,-6.42,0,()=>Bv(t),.77),t.at(-10.85,-6.4,0,()=>kv(t),.77),t.at(-10.75,-5.35,0,()=>$s(t,s.wine)),t.at(-9.65,-5.35,0,()=>$s(t,s.wine)),t.at(-5.4,-7.3,-Math.PI/2,()=>Ev(t,2.6,2.2)),t.at(-13.25,-9.3,0,()=>Cn(t,!0)),t.at(-13,-4.5,Math.PI*.62,()=>Eh(t)),t.at(-5.7,-4.3,0,()=>Sh(t)),t.box(3.4,.02,2.2,-10.2,.002,-6.4,2756630),t.mark("poi:metas",-7.7,-8.5,Math.PI),_(-10.2,-6.4,16761466,30,11),t.at(0,-6.7,0,()=>wv(t,3.8,8)),t.at(-4.3,-9.3,0,()=>Cn(t,!0)),t.at(4.3,-9.3,0,()=>Cn(t)),t.box(.04,1.2,2.4,4.87,.95,-7,15987178),t.box(.05,.05,2.5,4.86,.9,-7,s.metalLight),t.box(.02,.03,.9,4.84,1.7,-7.3,s.red),t.box(.02,.03,.6,4.84,1.5,-6.6,s.blue),t.box(.02,.4,.03,4.84,1.1,-7.6,s.green),t.box(1.6,.7,.45,-4.5,0,-4.4,s.woodDark,{ry:Math.PI/2}),t.collide(.5,1.6,-4.5,-4.4,"prop",.8),_(-1.1,-6.7,16764822,0,10,2.3),_(1.1,-6.7,16764822,0,10,2.3),e.push({x:0,y:2.05,z:-6.7,color:16764822,intensity:36,distance:11});for(let F=0;F<4;F++)t.at(6+F*.82,-9.45,0,()=>bh(t));for(let F=0;F<3;F++)t.at(11.4+F*.82,-9.45,0,()=>bh(t));t.cyl(.85,.95,.32,9.5,0,-6.6,1184796,{seg:10}),t.cyl(.7,.7,.03,9.5,.32,-6.6,5101311,{seg:10,layer:"glow",gain:1.6}),t.cyl(.97,.97,.02,9.5,.02,-6.6,8150271,{seg:10,layer:"glow",gain:1.2}),t.collide(1.8,1.8,9.5,-6.6,"prop",2.4);for(const[F,G,st,ot]of[[9.5,-8.4,.05,1.9],[7.2,-6.6,2.6,.05],[11.8,-6.6,2.6,.05],[9.5,-4.9,.05,1.6]])t.box(st,.012,ot,F,.004,G,5101311,{layer:"glow",gain:1.3});t.at(12.2,-5.3,Math.PI/2,()=>Mn(t,{id:"nina",top:1777453,dual:!0,glow:5101311})),t.at(6,-5,Math.PI/2,()=>zv(t)),t.box(.02,2.5,5.6,13.88,.1,-6.75,1053469),t.box(8.6,2.5,.02,9.5,.1,-9.88,1053469),t.mark("poi:cerebro",9.5,-4.6,Math.PI),t.mark("poi:kiosk",7,-5,-Math.PI/2),e.push({x:9.5,y:2.1,z:-6.6,color:5622015,intensity:30,distance:10}),e.push({x:12.6,y:2.3,z:-8.4,color:9067775,intensity:16,distance:8}),n.push({x:9.5,z:-6.6,r:3.4,color:3844351,o:.3});const m=(F,G)=>{t.at(F-.85,.45,0,()=>Mn(t,{cubicle:!0,id:G,glow:G?7332e3:4020876})),t.at(F+.85,.45,0,()=>Mn(t,{cubicle:!0,glow:4020876})),t.at(F-.85,-.45,Math.PI,()=>Mn(t,{cubicle:!0,glow:3098222})),t.at(F+.85,-.45,Math.PI,()=>Mn(t,{cubicle:!0,glow:4020876}))};m(-9.6,"davi"),m(-3.4),t.at(-13.45,2.75,Math.PI/2,()=>Lv(t)),t.at(-13.3,-2.8,.3,()=>Iv(t)),t.at(-12.4,-3.05,0,()=>Cn(t)),t.at(-6.5,0,0,()=>Cn(t,!0)),t.at(-.4,3,0,()=>Uv(t)),t.mark("poi:projetos",-12.3,0,-Math.PI/2),_(-9.6,0,16765082,26,11,3),_(-3.4,0,16765082,26,11,3),_(-13,0,16763024,0,7,1.8),t.box(.5,.55,2.6,4.2,0,0,s.woodDark),t.collide(.5,2.6,4.2,0,"prop",1);for(let F=0;F<3;F++)t.at(4.2,-.85+F*.85,0,()=>po(t,.55),.5);t.at(13.6,0,-Math.PI/2,()=>Rv(t,4.4)),t.at(13.5,-2.95,-Math.PI/2,()=>Cv(t)),t.at(9.3,-.3,0,()=>Pv(t)),t.at(6.4,2.85,Math.PI,()=>Mh(t,s.mustard,2.3,"sofa")),t.at(6.4,1.75,0,()=>yh(t)),t.at(13.55,2.95,-Math.PI/2,()=>Dv(t)),t.at(5,-2.9,0,()=>Cn(t)),_(8.6,-.3,16767400,0,10,2.4),_(10.1,-.3,16767400,0,10,2.4),_(6.4,2,16760704,0,7,2),e.push({x:8.8,y:2.05,z:.2,color:16767400,intensity:38,distance:12}),t.at(-13.7,7.4,Math.PI/2,()=>Ov(t,3124826,3.4)),t.at(-10.8,7.4,-Math.PI/2,()=>Fv(t)),t.at(-11.6,5.3,-Math.PI/2-.55,()=>Th(t)),t.at(-11.6,9.4,-Math.PI/2+.55,()=>Th(t)),t.at(-12.7,7.4,0,()=>Tu(t,s.orange)),t.at(-8.6,9.35,Math.PI,()=>Mn(t,{id:"luna",glow:16751482,top:s.white})),t.at(-6.6,9.35,Math.PI,()=>Mn(t,{id:"theo",dual:!0,glow:12616956,top:s.white})),t.at(-5.75,5.3,-Math.PI/2+.3,()=>Nv(t)),t.at(-13.3,4.2,0,()=>Cn(t)),t.box(2.8,.012,2.2,-7.6,.002,6.2,3814208),t.mark("poi:estudio",-9.8,7.4,-Math.PI/2),_(-7.6,7.4,16766120,24,10,2.6),e.push({x:-11.4,y:1.9,z:7.4,color:16773590,intensity:22,distance:7}),n.push({x:-12.4,z:7.4,r:2.2,color:16773590,o:.28}),t.at(0,4.5,0,()=>Gv(t,5.2,2.7,s.woodDark,2365458)),t.box(5.3,.08,.2,0,2.7,4.5,ue.beam),t.collide(5.2,.24,0,4.5,"wall",2.7),t.at(0,6,0,()=>Av(t)),t.at(-4.45,7.5,Math.PI/2,()=>Mh(t,3820139,2,"lounge")),t.at(-3.3,7.5,0,()=>yh(t,.36)),t.at(-4.4,9.35,0,()=>Cn(t,!0)),t.at(4.4,9.35,0,()=>Cn(t,!0)),t.at(-4.45,5.8,0,()=>Sh(t)),t.box(3.2,.014,1.7,0,.002,8.3,s.wine),t.box(2.9,.016,1.4,0,.002,8.3,8203322),t.box(1.6,.8,.4,4.55,0,6.2,s.woodDark,{ry:Math.PI/2}),t.collide(.45,1.6,4.55,6.2,"prop",.9),t.mark("poi:servicos",3.4,7.6,Math.PI/2),t.mark("poi:recepcao",0,5.35,0),_(-2.3,7.6,16764826,0,10,2.5),_(2.3,7.6,16764826,0,10,2.5),e.push({x:0,y:2.05,z:7.6,color:16764826,intensity:36,distance:11}),e.push({x:0,y:1.8,z:5.3,color:11967487,intensity:10,distance:6}),t.at(7,9.35,Math.PI,()=>Mn(t,{id:"bia",glow:16743068,top:s.white})),t.at(8.9,9.35,Math.PI,()=>Mn(t,{id:"rafa",dual:!0,glow:7324671})),t.at(10.8,9.35,Math.PI,()=>Mn(t,{id:"caio",glow:12054634})),t.at(13.1,4.5,-Math.PI/2-.4,()=>Eh(t,s.green)),t.cyl(.55,.55,.05,11.9,.72,5.7,s.white,{seg:10}),t.cyl(.06,.28,.72,11.9,0,5.7,s.metal,{seg:6}),t.collide(1.1,1.1,11.9,5.7,"prop",.8),t.at(11,5.7,-Math.PI/2,()=>$s(t,s.teal)),t.at(12.8,5.7,Math.PI/2,()=>$s(t,s.teal)),t.at(13.35,9.35,0,()=>Cn(t,!0)),t.box(3.6,.014,2.2,8.9,.002,7.3,2049603),t.mark("poi:marketing",6.3,6.2,-Math.PI/2),_(8.9,7.6,16766112,26,11,2.8),_(11.9,5.7,16764826,0,8,2);const f=new Ys;f.box(34,.06,3,0,-.03,11.9,7169372),f.box(3.2,.06,14,0,-.03,20.2,7169372);for(const F of[-1.9,1.9])f.box(.16,2.8,.16,F,0,12.4,1974054);f.box(4.6,.14,2.8,0,2.8,11.2,2303277),f.box(4.6,.62,.1,0,2.94,12.6,1710882),f.box(4.2,.03,.03,0,2.86,12.66,11967487,{layer:"glow",gain:2.4}),f.collide(.2,.2,-1.9,12.4,"prop",2.8),f.collide(.2,.2,1.9,12.4,"prop",2.8);for(const F of[-10,10])f.at(F,13.2,Math.PI/2,()=>fo(f));f.at(-17,2,0,()=>fo(f)),f.at(17,-2,Math.PI,()=>fo(f)),f.at(-5.5,12.9,Math.PI,()=>wh(f)),f.at(5.5,12.9,Math.PI,()=>wh(f));for(let F=0;F<9;F++){const G=-13+F*3.2;Math.abs(G)>2.6&&f.at(G,10.55,0,()=>po(f,.7+ae()*.3))}for(let F=0;F<8;F++)f.at(-13+F*3.7,-10.7,0,()=>po(f,.8+ae()*.4));for(let F=0;F<130;F++){const G=ae()*Math.PI*2,st=19+ae()*46,ot=Math.cos(G)*st*1.15,gt=Math.sin(G)*st;Math.abs(ot)<3.2&&gt>9||Math.abs(ot)<17&&Math.abs(gt)<13.5||f.at(ot,gt,ae()*6,()=>Hv(f,1.1+ae()*1.5))}n.push({x:-9.6,z:13.2,r:3.4,color:16767392,o:.3},{x:10.4,z:13.2,r:3.4,color:16767392,o:.3}),n.push({x:0,z:11.6,r:3.2,color:11967487,o:.26},{x:-16.6,z:2,r:3,color:16767392,o:.26},{x:16.6,z:-2,r:3,color:16767392,o:.26});const T=Vn(G_(),-110,-110,110,110,6);T.position.y=-.06,T.updateMatrix(),i.add(T);const E=new Ys;E.box(Xe-We+.5,.18,hn-qe+.5,0,De+.02,0,2893346);for(let F=We+3.5;F<Xe;F+=3.5)E.box(.16,.2,hn-qe,F,De-.18,0,2301467);for(const F of[-3.5,3.5])E.box(Xe-We,.22,.27,0,De-.2,F,2301467);for(const[F,G]of[[-12,-2.6],[-6.5,2.6],[-.5,-2.6],[1.5,2.6],[6.5,-2.6],[12,2.6],[-9.5,5],[9.5,5],[0,9],[-9.5,-9],[0,-9.2]])E.box(1.3,.03,.34,F,De-.02,G,16773330,{layer:"glow",gain:1.7});const S=E.build({shadows:!1});S.visible=!1;const L=t.build(),A=f.build({shadows:!1});i.add(L,A);const R=kl("rgba(255,255,255,1)","rgba(255,255,255,0)");for(const F of n){const G=new Ye({map:R,color:F.color,transparent:!0,opacity:F.o,blending:Ln,depthWrite:!1}),st=new Yt(new wn(F.r*2,F.r*2),G);st.rotation.x=-Math.PI/2,st.position.set(F.x,.012,F.z),st.renderOrder=2,st.matrixAutoUpdate=!1,st.updateMatrix(),i.add(st)}const D=(F,G,st,ot,gt="#ffffff",Pt=1.5)=>{const Ht=new Ye({map:V_(F,G,gt),transparent:!0,toneMapped:!1,depthWrite:!1});return Ht.color.setScalar(Pt),new Yt(new wn(st,ot),Ht)},y=D("GRUPO KAIROS","Kairos  ·  Dalas Marketing",4.4,1.1,"#efe8ff",1.7);Xs(y,0,1.85,4.58,0);const v=D("GRUPO KAIROS",void 0,3.6,.42,"#f1ebff",1.8);Xs(v,0,3.26,12.66,0);const C=D("ESCRITÓRIO DE IA","Grupo Kairos",3.6,.9,"#d9ccff",1.2);Xs(C,0,1.9,4.44,Math.PI),i.add(y,v,C);const H=(F,G,st,ot,gt)=>{const Pt=_s(F),Ht=new Ye({map:W_(Pt.name,Pt.color),transparent:!0,toneMapped:!1}),tt=new Yt(new wn(1.5,.36),Ht);Xs(tt,G,st,ot,gt),i.add(tt)};H("diretoria",-7.3,2.8,-3.39,0),H("reuniao",0,2.8,-3.39,0),H("cerebro",8.7,2.8,-3.39,0),H("estudio",-7.3,2.8,3.39,Math.PI),H("recepcao",0,2.8,3.39,Math.PI),H("marketing",8.7,2.8,3.39,Math.PI),H("sistemas",-13.89,2.72,0,Math.PI/2),H("copa",13.3,2.62,0,-Math.PI/2);const V=(F,G,st,ot,gt,Pt,Ht)=>{const tt=new me,at=new Yt(new zi(G+.12,st+.12,.05),new ma({color:723984}));at.position.z=-.03,tt.add(at,F.mesh),Xs(tt,ot,gt,Pt,Ht),tt.updateMatrixWorld(!0),i.add(tt)},K={metas:is(3.2,1.8),tarefa:is(3.2,1.8),projetos:is(3.6,2),marketing:is(2.8,1.6),cerebro:is(2.8,1.6),servicos:is(2.6,1.5)};V(K.metas,3.2,1.8,-7.6,1.75,qe+.17,0),V(K.tarefa,3.2,1.8,0,1.75,qe+.17,0),V(K.projetos,3.6,2,We+.17,1.6,0,Math.PI/2),V(K.marketing,2.8,1.6,5.17,1.7,6.2,Math.PI/2),V(K.cerebro,2.8,1.6,Xe-.2,1.7,-6.9,-Math.PI/2),V(K.servicos,2.6,1.5,4.83,1.75,8.3,-Math.PI/2);const Q=Vv();Q.group.position.set(9.5,1.75,-6.6),i.add(Q.group);const J=e.map(F=>{const G=new rf(F.color,F.intensity*Wv,F.distance+2,1.3);return G.position.set(F.x,F.y>=2?2.6:F.y,F.z),i.add(G),G});for(const F of pi)t.markers.push({name:`room:${F.id}`,x:(F.rect[0]+F.rect[2])/2,z:(F.rect[1]+F.rect[3])/2,rot:0});return{group:i,roof:S,colliders:[...t.colliders,...f.colliders],markers:t.markers,screens:K,lights:J,update:F=>Q.update(F)}}const mi=document.getElementById("scene"),Rn=new $g({canvas:mi,antialias:!0,powerPreference:"high-performance"});Rn.toneMapping=Ml;Rn.toneMappingExposure=1.18;Rn.shadowMap.enabled=!0;Rn.shadowMap.type=Ch;Rn.shadowMap.autoUpdate=!1;const pn=new qd;pn.fog=new Cl(725536,.011);const de=new sn(50,1,.1,260);de.position.set(...ws.pos);{const i=new Yt(new Qs(200,24,12),new Ae({side:ke,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        varying vec3 vP;
        void main(){
          float h = normalize(vP).y;
          vec3 low = vec3(0.043, 0.071, 0.125);
          vec3 high = vec3(0.012, 0.016, 0.04);
          vec3 c = mix(low, high, smoothstep(-0.05, 0.6, h));
          c += vec3(0.10, 0.07, 0.16) * (1.0 - smoothstep(0.0, 0.22, abs(h))) * 0.5;
          gl_FragColor = vec4(c, 1.0);
        }`}));pn.add(i);const t=700,e=new Float32Array(t*3);for(let r=0;r<t;r++){const a=Math.random()*Math.PI*2,o=.08+Math.random()*.9,c=Math.sqrt(1-o*o);e.set([Math.cos(a)*c*190,o*190,Math.sin(a)*c*190],r*3)}const n=new Re;n.setAttribute("position",new Ke(e,3)),pn.add(new iu(n,new Dl({color:13621503,size:1.5,sizeAttenuation:!1,transparent:!0,opacity:.8,fog:!1,toneMapped:!1})));const s=new Yt(new Qs(6,16,12),new Ye({color:14674175,fog:!1,toneMapped:!1}));s.position.set(-90,105,-130),pn.add(s)}pn.add(new nf(10203366,3351578,1.5));const Ze=new of(10335999,1.5);Ze.position.set(-12,24,14);Ze.castShadow=!0;Ze.shadow.mapSize.set(2048,2048);Ze.shadow.camera.left=-20;Ze.shadow.camera.right=20;Ze.shadow.camera.top=16;Ze.shadow.camera.bottom=-16;Ze.shadow.camera.near=1;Ze.shadow.camera.far=60;Ze.shadow.bias=-6e-4;Ze.shadow.normalBias=.04;Ze.shadow.radius=3;pn.add(Ze,Ze.target);const rn=Xv();pn.add(rn.group,rn.roof);const wu=new dv(rn.colliders),_a=new uv(document.getElementById("labels"));for(const i of pi)_a.addChip(i.short,i.color,new P((i.rect[0]+i.rect[2])/2,3.5,(i.rect[1]+i.rect[3])/2));const nr=new Q_(pn,wu,rn.markers,_a),Me=new _v(wu);pn.add(Me.avatar.root);fl(rn.screens);const Au=new hv(Rn,pn,de),xe=new Yg(de,mi);xe.target.set(...ws.target);xe.enableDamping=!0;xe.dampingFactor=.08;xe.minDistance=5;xe.maxDistance=64;xe.maxPolarAngle=1.36;xe.zoomSpeed=.9;xe.update();function Ru(){const i=window.innerWidth,t=window.innerHeight,e=j.ui.quality==="alta"?Math.min(window.devicePixelRatio,1.5):1;Rn.setPixelRatio(e),Rn.setSize(i,t,!1),Au.resize(i,t,e),de.aspect=i/t,de.updateProjectionMatrix(),_a.resize(i,t)}window.addEventListener("resize",Ru);function Hl(i){_u(i),rn.lights.forEach((t,e)=>{t.visible=i==="alta"||e%2===0}),i==="leve"?rn.lights.forEach(t=>{t.visible&&(t.intensity=t.userData.base*1.5)}):rn.lights.forEach(t=>{t.intensity=t.userData.base}),Ru()}rn.lights.forEach(i=>{i.userData.base=i.intensity});let ge=null,En=!1;const Ri={pos:new P(...ws.pos),target:new P(...ws.target)};function gl(i,t,e=1.1){ge={t:0,dur:e,orbit:!0,fromP:de.position.clone(),toP:i.clone(),fromQ:de.quaternion.clone(),toQ:de.quaternion.clone(),fromT:xe.target.clone(),toT:t.clone(),done:()=>{}}}function Cu(i){if(!(En||j.ui.mode===i))if(En=!0,j.ui.mode=i,j.ui.selectedAgentId=i==="walk"?null:j.ui.selectedAgentId,oe(),i==="walk"){Ri.pos.copy(de.position),Ri.target.copy(xe.target),xe.enabled=!1,Me.spawn();const t=Me.eye(new P),e=new Qn().setFromEuler(new an(Me.pitch,Me.yaw,0,"YXZ"));ge={t:0,dur:1.9,orbit:!1,fromP:de.position.clone(),toP:t,fromQ:de.quaternion.clone(),toQ:e,fromT:xe.target.clone(),toT:xe.target.clone(),done:()=>{En=!1}}}else{document.pointerLockElement&&document.exitPointerLock(),Ni(null),j.ui.nearAgentId=null,j.ui.roomId=null,Me.avatar.root.visible=!1;const t=new ye;t.position.copy(Ri.pos),t.lookAt(Ri.target),ge={t:0,dur:1.5,orbit:!1,fromP:de.position.clone(),toP:Ri.pos.clone(),fromQ:de.quaternion.clone(),toQ:t.quaternion.clone(),fromT:xe.target.clone(),toT:Ri.target.clone(),done:()=>{xe.target.copy(Ri.target),xe.enabled=!0,xe.update(),En=!1}}}}const qv=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function $v(i){if(!ge)return;ge.t=Math.min(1,ge.t+i/ge.dur);const t=qv(ge.t);if(de.position.lerpVectors(ge.fromP,ge.toP,t),ge.orbit?(xe.target.lerpVectors(ge.fromT,ge.toT,t),de.lookAt(xe.target)):de.quaternion.slerpQuaternions(ge.fromQ,ge.toQ,t),rn.roof.visible=j.ui.mode==="walk"?ge.t>.45:ge.t<.3,ge.t>=1){const e=ge.done;ge=null,e()}}je.setMode=Cu;je.setView=i=>{Me.view=i,j.ui.view=i,oe()};je.focusRoom=i=>{if(j.ui.mode!=="overview"||En)return;if(!i)return gl(new P(...ws.pos),new P(...ws.target));const t=_s(i);gl(new P(...t.cam.pos),new P(...t.cam.target))};je.focusAgent=i=>{const t=nr.actor(i);if(!t||j.ui.mode!=="overview"||En)return;const e=new P(t.x,.9,t.z);gl(e.clone().add(new P(3.2,5.2,6.2)),e,.9)};je.setQuality=Hl;const jv=i=>{const t=i.target;return!!t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable)};window.addEventListener("keydown",i=>{if(!jv(i)&&j.ui.mode==="walk"&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),Me.keys.add(i.code),!i.repeat&&((i.code==="Digit8"||i.code==="Numpad8")&&je.setView(Me.view==="first"?"third":"first"),i.code==="KeyE"&&j.ui.nearAgentId&&!j.ui.chatAgentId&&(document.pointerLockElement&&document.exitPointerLock(),Me.keys.clear(),Ni(j.ui.nearAgentId)),i.code==="Escape"))){if(j.ui.goalsOpen)return;j.ui.chatAgentId?Ni(null):document.pointerLockElement||Cu("overview")}});window.addEventListener("keyup",i=>Me.keys.delete(i.code));window.addEventListener("blur",()=>Me.keys.clear());document.addEventListener("pointerlockchange",()=>{j.ui.pointerLocked=document.pointerLockElement===mi,oe()});const mo=new cf,go=new xt;let Pu=0,Du=0,Gl=!1;mi.addEventListener("pointerdown",i=>{Pu=i.clientX,Du=i.clientY,Gl=!0});window.addEventListener("pointerup",()=>{Gl=!1});mi.addEventListener("pointermove",i=>{j.ui.mode!=="walk"||En||(document.pointerLockElement===mi?Me.look(i.movementX,i.movementY):Gl&&Me.look(-i.movementX*1.4,-i.movementY*1.4))});mi.addEventListener("click",i=>{if(En||Math.hypot(i.clientX-Pu,i.clientY-Du)>6)return;if(j.ui.mode==="walk"&&!document.pointerLockElement){try{mi.requestPointerLock?.()?.catch?.(()=>{})}catch{}return}j.ui.mode==="walk"?go.set(0,0):go.set(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1),mo.setFromCamera(go,de),mo.far=j.ui.mode==="walk"?4:200;const t=mo.intersectObjects(nr.pickables,!1)[0];if(!t){j.ui.mode==="overview"&&ds(null);return}const{agentId:e,mascotId:n}=t.object.userData;n?nr.pokeMascot(n):e&&(j.ui.mode==="walk"?(document.exitPointerLock(),Ni(e)):ds(e))});let _l=!1;cl("screens-dirty",()=>{_l=!0});let _o=0;Sv(document.getElementById("ui"));U_();Hl(j.ui.quality);const Yv=new ou;let vo=0,qr=0,Ah=0,ls=0,$r=0;const xo={walking:!1,labels:!0,player:Me.pos,forward:Me.forward,camera:de};function Kv(i,t){if(i<Yn.x0||i>Yn.x1||t<Yn.z0||t>Yn.z1)return null;for(const e of pi)if(i>=e.rect[0]&&i<=e.rect[2]&&t>=e.rect[1]&&t<=e.rect[3])return e.id;return null}function Lu(){requestAnimationFrame(Lu),Iu(Math.min(.05,Yv.getDelta()))}function Iu(i){ls+=i,$r++,R_(i),$v(i);const t=j.ui.mode==="walk"&&!En;t?Me.update(i,ls,de,!j.ui.chatAgentId):j.ui.mode==="overview"&&!ge&&xe.update(),xo.walking=t,xo.labels=!En;const e=nr.update(i,ls,xo);if(t){const n=Kv(Me.pos.x,Me.pos.z);(e!==j.ui.nearAgentId||n!==j.ui.roomId)&&(j.ui.nearAgentId=e,j.ui.roomId=n,oe())}if(_a.chipsUpdate(de,j.ui.mode==="overview"&&!En&&de.position.y>12),rn.update(ls),_o+=i,_l?(_l=!1,fl(rn.screens)):_o>.6&&Ds()&&(_o=0,fl(rn.screens,"tarefa")),($r===2||$r===40)&&(Rn.shadowMap.needsUpdate=!0),j.ui.quality==="alta"?Au.render(ls):Rn.render(pn,de),vo++,qr+=i,qr>=1){const n=Math.round(vo/qr);vo=0,qr=0,Math.abs(n-j.ui.fps)>=2&&(j.ui.fps=n,oe()),j.ui.quality==="alta"&&ls>6&&n<24&&document.hasFocus()?++Ah>=5&&Hl("leve"):Ah=0}!j.ui.ready&&$r>3&&(j.ui.ready=!0,oe())}window.kairos={state:j,commands:je,player:Me,crew:nr,camera:de,renderer:Rn,scene:pn,step:Iu};Lu();
