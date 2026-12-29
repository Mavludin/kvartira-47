(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var or=1e3,fl=1001,pl=1002,wl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,dt=2303,N=2400,ft=2401,pt=2402,mt=3200,ht=`srgb`,P=`srgb-linear`,gt=`linear`,F=`srgb`,_t=7680,vt=35044,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,I(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:R,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new V,mn=new fn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new H,gn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:P,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[P]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:F,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=bt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new V,tr=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fl,i=fl,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=an(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x-=Math.floor(e.x);break;case fl:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y-=Math.floor(e.y);break;case fl:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wl,this.minFilter=wl,this.wrapR=fl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wl,this.minFilter=wl,this.wrapR=fl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new V,lr=new sr,ur=new V(0,0,0),dr=new V(1,1,1),fr=new V,pr=new V,mr=new V,hr=new sr,gr=new fn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new V,xr=new fn,Sr=new sr,Cr=new V,wr=new V,Tr=new V,Er=new fn,ei=new V(1,0,0),ti=new V(0,1,0),ni=new V(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new _r,r=new fn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new H}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new V(0,1,0);var U=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=on(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=fi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return vn.workingToColorSpace(gi.copy(this),e),Math.round(R(gi.r*255,0,255))*65536+Math.round(R(gi.g*255,0,255))*256+Math.round(R(gi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=ht){vn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=sn(pi.h,mi.h,t),r=sn(pi.s,mi.s,t),i=sn(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new W;W.NAMES=fi;var _i=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new nr,ra=new nr,ia=new nr,aa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new V,new V,new V,new V,new V,new V,new V,new V],ca=new V,la=new oa,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new V,Ca=new B,wa=0,Ta=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new oa,ro=new V,io=new V,ao=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new sr,co=new li,lo=new V,uo=new oa,fo=new oa,po=new V,mo=new V,ho=new V,go=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new to(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vt,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=an()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new V,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ln(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){St(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ta(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){St(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.round(e*t)}},xo=new V,So=new V,Co=new H,wo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Eo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,ns=new V,rs=new V,is=new V,as=new B,os=new B,ss=new sr,cs=new V,ls=new V,us=new V,ds=new B,fs=new B,ps=new B,ms=class extends li{constructor(e=new es){if(super(),this.isSprite=!0,this.type=`Sprite`,ts===void 0){ts=new go;let e=new _o(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute(`position`,new bo(e,3,0,!1)),ts.setAttribute(`uv`,new bo(e,2,3,!1))}this.geometry=ts,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rs.setFromMatrixScale(this.matrixWorld),ss.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-is.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hs(cs.set(-.5,-.5,0),is,a,rs,r,i),hs(ls.set(.5,-.5,0),is,a,rs,r,i),hs(us.set(.5,.5,0),is,a,rs,r,i),ds.set(0,0),fs.set(1,0),ps.set(1,1);let o=e.ray.intersectTriangle(cs,ls,us,!1,ns);if(o===null&&(hs(ls.set(-.5,.5,0),is,a,rs,r,i),fs.set(0,1),(o=e.ray.intersectTriangle(cs,us,ls,!1,ns))===null))return;let s=e.ray.origin.distanceTo(ns);s<e.near||s>e.far||t.push({distance:s,point:ns.clone(),uv:aa.getInterpolation(ns,cs,ls,us,ds,fs,ps,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function hs(e,t,n,r,i,a){as.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?os.copy(as):(os.x=a*as.x-i*as.y,os.y=i*as.x+a*as.y),e.copy(t),e.x+=os.x,e.y+=os.y,e.applyMatrix4(ss)}var gs=new V,_s=new V,vs=new V,ys=new V,bs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*A);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new sr,Cs=new bs,ws=new ao,Ts=new V,Es=new V,ec=new V,tc=new V,nc=new V,rc=new V,ic=new V,ac=new B,oc=new B,sc=new B,cc=new nr,lc=new nr,uc=new V,dc=new V,G=class extends li{constructor(e=new go,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cc.fromBufferAttribute(a[e],t),o?lc.addScaledVector(cc,r):lc.addScaledVector(cc.sub(n),r))}n.add(lc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Es),e.getVertexAttribute(`position`,c,ec),e.getVertexAttribute(`position`,l,tc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dc.copy(s),dc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dc);return c<n.near||c>n.far?null:{distance:c,point:dc.clone(),object:e}}(e,t,n,r,Es,ec,tc,uc);if(u){let t=new V;aa.getBarycoord(uc,Es,ec,tc,t),i&&(e.getVertexAttribute(`uv`,s,ac),e.getVertexAttribute(`uv`,c,oc),e.getVertexAttribute(`uv`,l,sc),u.uv=new B().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ac),e.getVertexAttribute(`uv1`,c,oc),e.getVertexAttribute(`uv1`,l,sc),u.uv1=new B().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),o&&(e.getVertexAttribute(`normal`,s,nc),e.getVertexAttribute(`normal`,c,rc),e.getVertexAttribute(`normal`,l,ic),u.normal=new V().addScaledVector(nc,t.x).addScaledVector(rc,t.y).addScaledVector(ic,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};aa.getNormal(Es,ec,tc,n.normal),u.face=n,u.barycoord=t}return u}var pc=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=wl,l=wl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=new ao,hc=new B(.5,.5),gc=new V,_c=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mc)}intersectsSprite(e){return mc.center.set(0,0,0),mc.radius=.7071067811865476+hc.distanceTo(e.center),mc.applyMatrix4(e.matrixWorld),this.intersectsSphere(mc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gc.x=r.normal.x>0?e.max.x:e.min.x,gc.y=r.normal.y>0?e.max.y:e.min.y,gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vc=new sr,yc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _c),n[e].setFromProjectionMatrix(vc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _c),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bc=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xc=new sr,Sc=new bs,Cc=new ao,wc=new V,Tc=class extends li{constructor(e=new go,t=new bc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(r),Cc.radius+=i,e.ray.intersectsSphere(Cc)===!1)return;xc.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(xc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);wc.fromBufferAttribute(l,n),Ec(wc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)wc.fromBufferAttribute(l,a),Ec(wc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ec(e,t,n,r,i,a,o){let s=Sc.distanceSqToPoint(e);if(s<n){let n=new V;Sc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var el=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class extends tr{constructor(e,t,n=m,r,i,a,o=wl,s=wl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rl=class extends nl{constructor(e,t=m,n=301,r,i,a=wl,o=wl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},il=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},al=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ol=class e extends go{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new to(o,3)),this.setAttribute(`normal`,new to(s,3)),this.setAttribute(`uv`,new to(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sl=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new to(a,3)),this.setAttribute(`normal`,new to(o,3)),this.setAttribute(`uv`,new to(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cl=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new to(u,3)),this.setAttribute(`normal`,new to(d,3)),this.setAttribute(`uv`,new to(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class e extends cl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ul=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dl=class extends ul{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends dl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ml=new V,hl=new V,gl=new n,_l=new n,vl=new n,yl=class extends ul{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hl.subVectors(n[0],n[1]).add(n[0]),s=hl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ml.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ml),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_l.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_l.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gl.calc(o),_l.calc(o),vl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Sl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Cl=class extends ul{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Sl(e,n.x,r.x,i.x,a.x),Sl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends ul{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Sl(e,n.x,r.x,i.x,a.x),Sl(e,n.y,r.y,i.y,a.y),Sl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends ul{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ul{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends ul{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(xl(e,n.x,r.x,i.x),xl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends ul{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(xl(e,n.x,r.x,i.x),xl(e,n.y,r.y,i.y),xl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends ul{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bl(a,o.x,s.x,c.x,l.x),bl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:yl,CubicBezierCurve:Cl,CubicBezierCurve3:r,EllipseCurve:dl,LineCurve:Tl,LineCurve3:El,QuadraticBezierCurve:eu,QuadraticBezierCurve3:tu,SplineCurve:nu}),iu=class extends ul{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ru[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ru[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},au=class extends iu{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tl(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new eu(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Cl(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new nu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new dl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ou=class extends au{constructor(e){super(e),this.uuid=an(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new au().fromJSON(n))}return this}};function su(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=cu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=cu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(yu(o))}i.sort(hu);for(let e=0;e<i.length;e++)n=gu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return uu(a,o,n,s,c,l,0),o}function cu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=rd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=rd(i/r|0,e[i],e[i+1],a);return a&&wu(a,a.next)&&(id(a),a=a.next),a}function lu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(wu(n,n.next)||Cu(n.prev,n,n.next)===0)){if(id(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function uu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=vu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?fu(e,r,i,a):du(e))t.push(c.i,e.i,l.i),id(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=pu(lu(e),t),uu(e,t,n,r,i,a,2)):o===2&&mu(e,t,n,r,i,a):uu(lu(e),t,n,r,i,a,1);break}}}function du(e){let t=e.prev,n=e.next;if(Cu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&xu(r,o,i,s,a,c,p.x,p.y)&&Cu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fu(e,t,n,r){let i=e.prev,a=e.next;if(Cu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=vu(f,p,t,n,r),_=vu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&xu(o,l,s,u,c,d,v.x,v.y)&&Cu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&xu(o,l,s,u,c,d,y.x,y.y)&&Cu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&xu(o,l,s,u,c,d,v.x,v.y)&&Cu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&xu(o,l,s,u,c,d,y.x,y.y)&&Cu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wu(r,i)&&Tu(r,n,n.next,i)&&td(r,i)&&td(i,r)&&(t.push(r.i,n.i,i.i),id(n),id(n.next),n=e=i),n=n.next}while(n!==e);return lu(n)}function mu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Su(o,e)){let s=nd(o,e);o=lu(o,o.next),s=lu(s,s.next),uu(o,t,n,r,i,a,0),uu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function hu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function gu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wu(e,n))return n;do{if(wu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);td(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&_u(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=nd(n,e);return lu(r,r.next),lu(n,n.next)}function _u(e,t){return Cu(e.prev,e,t.prev)<0&&Cu(t.next,e,e.next)<0}function vu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function yu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bu(e,t,n,r,i,a,o,s)}function Su(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Tu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(td(e,t)&&td(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Cu(e.prev,e,t.prev)||Cu(e,t.prev,t))||wu(e,t)&&Cu(e.prev,e,e.next)>0&&Cu(t.prev,t,t.next)>0)}function Cu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wu(e,t){return e.x===t.x&&e.y===t.y}function Tu(e,t,n,r){let i=ed(Cu(e,t,n)),a=ed(Cu(e,t,r)),o=ed(Cu(n,r,e)),s=ed(Cu(n,r,t));return!!(i!==a&&o!==s||i===0&&Eu(e,n,t)||a===0&&Eu(e,r,t)||o===0&&Eu(n,e,r)||s===0&&Eu(n,t,r))}function Eu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ed(e){return e>0?1:e<0?-1:0}function td(e,t){return Cu(e.prev,e,e.next)<0?Cu(e,t,e.next)>=0&&Cu(e,e.prev,t)>=0:Cu(e,t,e.prev)<0||Cu(e,e.next,t)<0}function nd(e,t){let n=ad(e.i,e.x,e.y),r=ad(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function rd(e,t,n,r){let i=ad(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function id(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ad(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var od=class{static triangulate(e,t,n=2){return su(e,t,n)}},sd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];cd(e),ld(n,e);let a=e.length;t.forEach(cd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ld(n,t[e]);let o=od.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function cd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ld(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ud=class e extends go{constructor(e=new ou([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new to(r,3)),this.setAttribute(`uv`,new to(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?dd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;sd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];sd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let re;if(p===0)re=sd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=sd.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];se(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;M(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];M(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function M(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ru[i.type]().fromJSON(i)),new e(r,t.options)}},dd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},fd=class e extends go{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new to(a,3)),this.setAttribute(`uv`,new to(o,2)),this.setAttribute(`normal`,new to(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pd=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},md=class e extends go{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new to(s,3)),this.setAttribute(`normal`,new to(c,3)),this.setAttribute(`uv`,new to(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hd=class e extends go{constructor(e=new ou([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new to(r,3)),this.setAttribute(`normal`,new to(i,3)),this.setAttribute(`uv`,new to(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;sd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];sd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=sd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},gd=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_d=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var Sd={clone:vd,merge:yd},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Td=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ed=class extends Td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ef=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tf=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function af(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pf(n,t,g,y,r);i[p]=df(x,o,_,b,m)}return i}};function df(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ff(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=df(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ff(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rf(t,this.TimeBufferType),this.values=rf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rf(e.times,Array),values:rf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),af(e.settings)&&(n.settings={inTangents:rf(e.settings.inTangents,Array),outTangents:rf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;af(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;af(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,af(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mf.prototype.ValueTypeName=``,mf.prototype.TimeBufferType=Float32Array,mf.prototype.ValueBufferType=Float32Array,mf.prototype.DefaultInterpolation=lt;var _f=class extends mf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`bool`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=ct,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`color`;var yf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`number`;var bf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};xf.prototype.ValueTypeName=`quaternion`,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends mf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`string`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=ct,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`vector`;var wf=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tf=class extends wf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new sr,ep=new V,tp=new V,np=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rp=new V,ip=new fn,ap=new V,op=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rp,ip,ap),ap.x===1&&ap.y===1&&ap.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rp,ip,ap.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rp,ip,ap),ap.x===1&&ap.y===1&&ap.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rp,ip,ap.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sp=new V,cp=new B,lp=new B,up=class extends op{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sp.x,sp.y).multiplyScalar(-e/sp.z),sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sp.x,sp.y).multiplyScalar(-e/sp.z)}getViewSize(e,t){return this.getViewBounds(e,cp,lp),t.subVectors(lp,cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dp=class extends np{constructor(){super(new up(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fp=class extends wf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pp=class extends np{constructor(){super(new up(90,1,.5,500)),this.isPointLightShadow=!0}},mp=class extends wf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hp=class extends op{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gp=-90,_p=1,vp=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new up(gp,_p,e,t);r.layers=this.layers,this.add(r);let i=new up(gp,_p,e,t);i.layers=this.layers,this.add(i);let a=new up(gp,_p,e,t);a.layers=this.layers,this.add(a);let o=new up(gp,_p,e,t);o.layers=this.layers,this.add(o);let s=new up(gp,_p,e,t);s.layers=this.layers,this.add(s);let c=new up(gp,_p,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yp=class extends up{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bp=RegExp(`[\\[\\]\\.:\\/]`,`g`),xp=`[^\\[\\]\\.:\\/]`,Sp=`((?:WC+[\\/:])*)`.replace(`WC`,xp),Cp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xp),wp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xp),Tp=RegExp(`^`+Sp+`([^\\[\\]:\\/]+)?`+Cp+wp+`$`),Ep=[`material`,`materials`,`bones`,`map`],em=[`__proto__`,`constructor`,`prototype`],tm=class{constructor(e,t,n){let r=n||nm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bp,``)}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ep.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(em.includes(r)||em.includes(n.objectIndex)||em.includes(i)||em.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nm.Composite=tm,nm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nm.prototype.GetterByBindingType=[nm.prototype._getValue_direct,nm.prototype._getValue_array,nm.prototype._getValue_arrayElement,nm.prototype._getValue_toArray],nm.prototype.SetterByBindingTypeAndVersioning=[[nm.prototype._setValue_direct,nm.prototype._setValue_direct_setNeedsUpdate,nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_array,nm.prototype._setValue_array_setNeedsUpdate,nm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_arrayElement,nm.prototype._setValue_arrayElement_setNeedsUpdate,nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_fromArray,nm.prototype._setValue_fromArray_setNeedsUpdate,nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rm=new sr,im=class{constructor(e,t,n=0,r=1/0){this.ray=new bs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return rm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rm),this}intersectObject(e,t=!0,n=[]){return om(e,this,n,t),n.sort(am),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)om(e[r],this,n,t);return n.sort(am),n}};function am(e,t){return e.distance-t.distance}function om(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)om(r[e],t,n,!0)}}function sm(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var um={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},dm=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new al(5,5,5),i=new Td({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new vp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vp(1,10,null),this._boxMesh=new G(new al(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pm(e,t,n){return new dm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:P,depthBuffer:n})}function mm(e,t,n){return new Td({name:e,uniforms:t,vertexShader:um.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hm(e){return mm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gm(e){return mm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _m=256,vm=256,ym=512,bm=class{constructor(e){this._cubeMapGenerator=new fm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),_m),s=Math.min(2*a,vm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pm(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),vm),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},xm={basic:{uniforms:yd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:um.meshbasic_vert,fragmentShader:um.meshbasic_frag},lambert:{uniforms:yd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:um.meshlambert_vert,fragmentShader:um.meshlambert_frag},phong:{uniforms:yd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:um.meshphong_vert,fragmentShader:um.meshphong_frag},standard:{uniforms:yd([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:um.meshphysical_vert,fragmentShader:um.meshphysical_frag},toon:{uniforms:yd([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:um.meshtoon_vert,fragmentShader:um.meshtoon_frag},matcap:{uniforms:yd([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:um.meshmatcap_vert,fragmentShader:um.meshmatcap_frag},points:{uniforms:yd([K.points,K.fog]),vertexShader:um.points_vert,fragmentShader:um.points_frag},dashed:{uniforms:yd([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:um.linedashed_vert,fragmentShader:um.linedashed_frag},depth:{uniforms:yd([K.common,K.displacementmap]),vertexShader:um.depth_vert,fragmentShader:um.depth_frag},normal:{uniforms:yd([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:um.meshnormal_vert,fragmentShader:um.meshnormal_frag},sprite:{uniforms:yd([K.sprite,K.fog]),vertexShader:um.sprite_vert,fragmentShader:um.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:um.background_vert,fragmentShader:um.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:um.backgroundCube_vert,fragmentShader:um.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:um.cube_vert,fragmentShader:um.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:um.equirect_vert,fragmentShader:um.equirect_frag},distance:{uniforms:yd([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:um.distance_vert,fragmentShader:um.distance_frag},shadow:{uniforms:yd([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:um.shadow_vert,fragmentShader:um.shadow_frag}};xm.physical={uniforms:yd([xm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:um.meshphysical_vert,fragmentShader:um.meshphysical_frag};var Sm={r:0,b:0,g:0},Cm=new sr,wm=new H;wm.set(-1,0,0,0,1,0,0,0,1);function Tm(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Sm,xd(e)),n.buffers.color.setClear(Sm.r,Sm.g,Sm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new al(1,1,1),new Td({name:`BackgroundCubeMaterial`,uniforms:vd(xm.backgroundCube.uniforms),vertexShader:xm.backgroundCube.vertexShader,fragmentShader:xm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==F,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new pd(2,2),new Td({name:`BackgroundMaterial`,uniforms:vd(xm.background.uniforms),vertexShader:xm.background.vertexShader,fragmentShader:xm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==F,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function eh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rh=256,ih=3,ah=20,oh=256,sh=16,ch=3,lh=new V,uh=new W,dh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(uh));let h=new vp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pm(e,!1,!1),n=Math.log2(e)-ih;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=mm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ch)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(oh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ah}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ph(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function _h(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ar(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bh(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new to([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new to([0,2,0,0,2,0],2));let d=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new hp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var xh=new tr,Sh=new nl(1,1),Ch=new rl(1),wh=new ar,Th=new e,Eh=new el,eg=[],tg=[],ng=new Float32Array(16),rg=new Float32Array(9),ig=new Float32Array(4);function ag(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=eg[i];if(a===void 0&&(a=new Float32Array(i),eg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function og(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cg(e,t){let n=tg[t];n===void 0&&(n=new Int32Array(t),tg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2fv(this.addr,t),sg(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(og(n,t))return;e.uniform3fv(this.addr,t),sg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4fv(this.addr,t),sg(n,t)}}function pg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;ig.set(r),e.uniformMatrix2fv(this.addr,!1,ig),sg(n,r)}}function mg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;rg.set(r),e.uniformMatrix3fv(this.addr,!1,rg),sg(n,r)}}function hg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;ng.set(r),e.uniformMatrix4fv(this.addr,!1,ng),sg(n,r)}}function gg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2iv(this.addr,t),sg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(og(n,t))return;e.uniform3iv(this.addr,t),sg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4iv(this.addr,t),sg(n,t)}}function bg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2uiv(this.addr,t),sg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(og(n,t))return;e.uniform3uiv(this.addr,t),sg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4uiv(this.addr,t),sg(n,t)}}function wg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wg(Sh):xh,n.setTexture2D(t||a,i)}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Th,i)}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wg(Ch):Eh,n.setTextureCube(t||a,i)}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wh,i)}function n_(e,t){e.uniform1fv(this.addr,t)}function r_(e,t){let n=ag(t,this.size,2);e.uniform2fv(this.addr,n)}function i_(e,t){let n=ag(t,this.size,3);e.uniform3fv(this.addr,n)}function a_(e,t){let n=ag(t,this.size,4);e.uniform4fv(this.addr,n)}function o_(e,t){let n=ag(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s_(e,t){let n=ag(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c_(e,t){let n=ag(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l_(e,t){e.uniform1iv(this.addr,t)}function u_(e,t){e.uniform2iv(this.addr,t)}function d_(e,t){e.uniform3iv(this.addr,t)}function f_(e,t){e.uniform4iv(this.addr,t)}function p_(e,t){e.uniform1uiv(this.addr,t)}function m_(e,t){e.uniform2uiv(this.addr,t)}function h_(e,t){e.uniform3uiv(this.addr,t)}function g_(e,t){e.uniform4uiv(this.addr,t)}function __(e,t,n){let r=this.cache,i=t.length,a=cg(n,i),o;og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wg(Sh):xh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i);og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Th,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i),o;og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wg(Ch):Eh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i);og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wh,a[e])}var x_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return hg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return xg;case 36295:return Sg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}(t.type)}},S_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return n_;case 35664:return r_;case 35665:return i_;case 35666:return a_;case 35674:return o_;case 35675:return s_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return h_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}(t.type)}},C_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w_=/(\w+)(\])?(\[|\.)?/g;function T_(e,t){e.seq.push(t),e.map[t.id]=t}function E_(e,t,n){let r=e.name,i=r.length;for(w_.lastIndex=0;;){let a=w_.exec(r),o=w_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T_(n,l===void 0?new x_(s,e,t):new S_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C_(s),T_(n,e)),n=e}}}var e1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function t1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var n1=37297,r1=0,i1=new H;function a1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var o1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},s1=new V;function c1(e){return e!==``}function l1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function f1(e){return e.replace(d1,p1)}function p1(e,t){let n=um[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return f1(n)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h1(e){return e.replace(m1,g1)}function g1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var v1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},y1={302:`ENVMAP_MODE_REFRACTION`},b1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function x1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return v1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:y1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:b1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c1).join(`
`)).length>0&&(g+=`
`)):(h=[_1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c1).join(`
`),g=[_1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:um.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=o1[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,um.colorspace_pars_fragment,function(e,t){let n=function(e){vn._getMatrix(i1,vn.workingColorSpace,e);let t=`mat3( ${i1.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case F:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(s1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${s1.x.toFixed(4)}, ${s1.y.toFixed(4)}, ${s1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c1).join(`
`)),o=f1(o),o=l1(o,n),o=u1(o,n),s=f1(s),s=l1(s,n),s=u1(s,n),o=h1(o),s=h1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=t1(i,i.VERTEX_SHADER,v),x=t1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=a1(i,b,`vertex`),n=a1(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new e1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,n1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var S1=0,C1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w1(e),t.set(e,n)),n}},w1=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};function T1(e,t,n,r,i,a){let o=new vr,s=new C1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xm[t];n=Sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new x1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function E1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e0),r.length>1&&r.sort(t||t0),i.length>1&&i.sort(t||t0)}}}function r0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n0,e.set(t,[i])):n>=r.length?(i=new n0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var a0=0;function o0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s0(e){let t=new i0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c0(e){let t=new s0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c0(e),t.set(n,[a])):r>=i.length?(a=new c0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],p0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],m0=new sr,h0=new V,g0=new V;function _0(e,t,n){let r=new _c,i=new B,a=new B,s=new nr,c=new tf,l=new nf,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new go;v.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new G(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){I(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ir(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new nl(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=wl,f.map.depthTexture.magFilter=wl}else u.isPointLight?(f.map=new dm(i.x),f.map.depthTexture=new rl(i.x,m)):(f.map=new ir(i.x,i.y),f.map.depthTexture=new nl(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=wl,f.map.depthTexture.magFilter=wl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h0.setFromMatrixPosition(u.matrixWorld),e.position.copy(h0),g0.copy(e.position),g0.add(f0[t]),e.up.copy(p0[t]),e.lookAt(g0),e.updateMatrixWorld(),n.makeTranslation(-h0.x,-h0.y,-h0.z),m0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(m0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v0(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new nr().fromArray(re),M=new nr().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new B,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):bt(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:vn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[or]:e.REPEAT,[fl]:e.CLAMP_TO_EDGE,[pl]:e.MIRRORED_REPEAT},le={[wl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=wl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:wl),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Se(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=sm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=sm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(l.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function b0(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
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

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Td({vertexShader:x0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new pd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w0=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new C0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,ee=null,k=null,te=new up;te.viewport=new nr;let ne=new up;ne.viewport=new nr;let A=[te,ne],j=new yp,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new nl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new cm;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new up,o.layers.enable(n),o.viewport=new nr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new il,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},T0=new sr,E0=new H;E0.set(-1,0,0,0,1,0,0,0,1);function ev(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rv=null,iv=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new nr,_e=new nr,ve=null,ye=new W(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new nr(0,0,xe,Se),et=new nr(0,0,xe,Se),tt=!1,nt=new _c,rt=new yc,it=!1,at=!1,ot=new sr,st=new V,ct=new nr,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,F,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,R,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,B,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){pt=new ph(N),pt.init(),cn=new b0(N,pt),mt=new th(N,pt,e,cn),P=new v0(N,pt),mt.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new gh(N),F=new E1,_t=new y0(N,pt,P,F,mt,cn,gt),vt=new fh(M),xt=new lm(N),ln=new Em(N,xt),Ct=new mh(N,xt,gt,ln),wt=new vh(N,Ct,xt,ln,gt),R=new _h(N,mt,_t),nn=new nh(F),Tt=new T1(M,vt,pt,mt,ln,nn),Et=new ev(M,F),en=new r0,tn=new l0(pt),an=new Tm(M,vt,P,wt,S,u),rn=new _0(M,wt,mt),un=new tv(N,gt,mt,P),on=new eh(N,pt,gt),sn=new hh(N,pt,gt),gt.programs=Tt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=en,M.shadowMap=rn,M.state=P,M.info=gt}C!==1009&&(ae=new bh(C,t.width,t.height,s,r,i));let z=new w0(M,N);function B(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),oe=!0}function fn(){St(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;dn(),gt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function pn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function H(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){z.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ae!==null&&ae.dispose(),an.dispose(),en.dispose(),tn.dispose(),_t.dispose(),F.dispose(),vt.dispose(),wt.dispose(),Ct.dispose(),ln.dispose(),un.dispose(),Tt.dispose(),z.dispose(),z.removeEventListener(`sessionstart`,gn),z.removeEventListener(`sessionend`,_n),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),_t.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:vn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):En(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,_t),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&R.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(rv===null&&(rv=new pc(nv,16,16,ee,g),rv.name=`DFG_LUT`,rv.minFilter=o,rv.magFilter=o,rv.wrapS=fl,rv.wrapT=fl,rv.generateMipmaps=!1,rv.needsUpdate=!0),rv)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Et.refreshFogUniforms(k,a),Et.refreshMaterialUniforms(k,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}e1.upload(N,er(b),k,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(e1.upload(N,er(b),k,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=Ct.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let _,v=on;if(l!==null&&(_=xt.get(l),(v=sn).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=tn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&rn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){yn.stop()}function _n(){yn.start()}let yn=new cm;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=wt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ct.z,s,t)}}else a.visible&&A.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&an.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&nn.setGlobalState(M.clippingPlanes,r),Cn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=Tt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=e1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){hn=e,z.setAnimationLoop(e),e===null?yn.stop():yn.start()},z.addEventListener(`sessionstart`,gn),z.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=z.enabled===!0&&z.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(t),t=z.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=tn.get(e,ie.length),j.init(t),j.state.textureUnits=_t.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,yt,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),A=en.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,M.sortObjects)}bn(e,t,0,M.sortObjects),A.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(we,Te),(ut=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1)&&an.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=j.state.shadowsArray;if(rn.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ut&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(A,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ut&&an.render(e),xn(A,e,t)}pe!==null&&fe===0&&(_t.updateMultisampleRenderTarget(pe),_t.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ln.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],_t.setTextureUnits(j.state.textureUnits),it===!0&&nn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},av=new URL(`CzyQih5Y.mp3`,import.meta.url).href,ov=new URL(`BHxdkKbi.mp3`,import.meta.url).href,sv=new URL(`DK6FKQZz.mp3`,import.meta.url).href,cv=new URL(`BNL3elmo.mp3`,import.meta.url).href,lv=new URL(`hgLCXN8e.mp3`,import.meta.url).href,uv=new URL(`BNCdkM05.mp3`,import.meta.url).href,dv=new URL(`x1fOlbEr.mp3`,import.meta.url).href,fv=new URL(`OBDQJcgH.mp3`,import.meta.url).href,pv=new URL(`BpVaFWzM.mp3`,import.meta.url).href,mv=new URL(`CcTk8iR2.mp3`,import.meta.url).href,hv=new URL(`C2gGIh0y.mp3`,import.meta.url).href,gv=new URL(`CBR-kqwc.mp3`,import.meta.url).href,_v=new URL(`BW9oP68Z.mp3`,import.meta.url).href,vv=new URL(`CPjQ7Y0R.mp3`,import.meta.url).href,yv=new URL(`CUlr44H7.mp3`,import.meta.url).href,bv=new URL(`xHbwpNBu.mp3`,import.meta.url).href,xv=new URL(`Bv99Mb3H.mp3`,import.meta.url).href,Sv=new URL(`eWpCCbDs.mp3`,import.meta.url).href,Cv=new URL(`BrPmsS4W.mp3`,import.meta.url).href,wv=new URL(`CXr2bmSR.mp3`,import.meta.url).href,Tv=new URL(`D5UMqA5I.mp3`,import.meta.url).href,Ev=new URL(`BJj62ceu.mp3`,import.meta.url).href,ey=new URL(`CDvo8xlj.mp3`,import.meta.url).href,ty=new URL(`COZDBLo-.mp3`,import.meta.url).href,ny=new URL(`BWK0jR7x.mp3`,import.meta.url).href,ry={"Добрый вечер, доставка. Это сорок седьмая?":`hello`,"Да вам, вам. Сорок седьмая, тут же написано.":`yours`,"Не подписано. Коробочка небольшая такая.":`box`,"Саш, ну откройте, пожалуйста. Холодно стоять.":`cold`,"Ага, спасибо, Саш.":`thanks`,"Ну ладно. Я подожду.":`fine`,"Саш, вы коробку забрали, а расписаться? Мне без подписи уходить нельзя.":`sign`,"Саш, вы коробку не забрали. Так тут и лежит.":`left`,"Звоните, конечно. Я тут постою.":`call`,"Ну я же слышу, что вы дома.":`hear`,"А, засов. Молодец.":`bolt`,"Ничего. Я подожду.":`wait`,"Ну вот, Саш. Теперь вы закрылись как надо.":`locked`,"Вы не спешите. Я не тороплюсь.":`slow`,"Тут стены тонкие. Мы вас четыре дня слушали.":`walls`,"Вы, кстати, во сне разговариваете.":`sleep`,"А кому вы там пишете?":`text`,"Полиция. Откройте, они ушли.":`police`,"Надо же, догадались.":`guess`,"Не открывает.":`no`,"Ладно, Саш. В другой раз.":`later`,"Заходите, Саша. Тут ближе.":`come`,"Полиция. Заявка 4471. Есть кто живой?":`squad`,"Выходите спокойно. Здесь больше никого.":`out`,"Кто там бегает? Я полицию вызвала!":`who`},iy=Object.assign({"../voice/bolt.mp3":av,"../voice/box.mp3":ov,"../voice/call.mp3":sv,"../voice/cold.mp3":cv,"../voice/come.mp3":lv,"../voice/fine.mp3":uv,"../voice/guess.mp3":dv,"../voice/hear.mp3":fv,"../voice/hello.mp3":pv,"../voice/later.mp3":mv,"../voice/left.mp3":hv,"../voice/locked.mp3":gv,"../voice/no.mp3":_v,"../voice/out.mp3":vv,"../voice/police.mp3":yv,"../voice/sign.mp3":bv,"../voice/sleep.mp3":xv,"../voice/slow.mp3":Sv,"../voice/squad.mp3":Cv,"../voice/text.mp3":wv,"../voice/thanks.mp3":Tv,"../voice/wait.mp3":Ev,"../voice/walls.mp3":ey,"../voice/who.mp3":ty,"../voice/yours.mp3":ny}),ay=new URL(`wtGEOdwE.mp3`,import.meta.url).href,oy=new URL(`C-_EtSc6.mp3`,import.meta.url).href,sy=new URL(`C-v1a8-1.mp3`,import.meta.url).href,cy=new URL(`tuqER2cl.mp3`,import.meta.url).href,ly=new URL(`C7Jm1gtC.mp3`,import.meta.url).href,uy=new URL(`BpQU96XE.mp3`,import.meta.url).href,dy=new URL(`ClPiPmNF.mp3`,import.meta.url).href,fy=new URL(`BvOtXhUi.mp3`,import.meta.url).href,py=new URL(`CQZKIthZ.mp3`,import.meta.url).href,my=new URL(`BbV75hi4.mp3`,import.meta.url).href,hy=new URL(`CC_AOUrP.mp3`,import.meta.url).href,gy=new URL(`DOXVW9KN.mp3`,import.meta.url).href,_y=new URL(`CM7pCfid.mp3`,import.meta.url).href,vy=new URL(`wyefLRoh.mp3`,import.meta.url).href,yy=new URL(`DZqb7eF2.mp3`,import.meta.url).href,by=Object.assign({"../music/chase.mp3":ay,"../music/chase_hot.mp3":oy,"../music/dark.mp3":sy,"../music/dark_hot.mp3":cy,"../music/door.mp3":ly,"../music/door_hot.mp3":uy,"../music/glass.mp3":dy,"../music/hit.mp3":fy,"../music/home.mp3":py,"../music/jolt.mp3":my,"../music/lost.mp3":hy,"../music/low.mp3":gy,"../music/rise.mp3":_y,"../music/safe.mp3":vy,"../music/uneasy.mp3":yy}),xy={home:38,uneasy:38,door:24,dark:34,chase:3360/152},Sy=.25,Cy=[`door`,`dark`,`chase`],wy=[`hit`,`jolt`,`low`,`glass`,`rise`],Ty=class{theme=null;ctx=null;bus;dip;volume=1;raw=new Map;ready=new Map;hits=new Map;now=null;place={};warmth=0;constructor(){for(let[e,t]of Object.entries(by)){let n=fetch(t).then(t=>t.ok?t.arrayBuffer():Promise.reject(Error(`${e}: ${t.status}`)));n.catch(()=>{}),this.raw.set(e.slice(9,-4),n)}}attach(e,t){this.ctx=e,this.bus=e.createGain(),this.dip=e.createGain(),this.bus.gain.value=this.volume,this.bus.connect(this.dip).connect(t);for(let e of wy)this.load(e).then(t=>this.hits.set(e,t),console.warn);let{theme:n}=this;this.theme=null,n&&n in xy&&this.play(n,{...this.place},1)}setVolume(e){this.volume=e,this.ctx&&this.bus.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}async load(e){let t=this.raw.get(e);if(!t)throw Error(`Нет музыки: ${e}`);return this.ctx.decodeAudioData((await t).slice(0))}decoded(e){let t=this.ready.get(e)??this.load(e);return this.ready.delete(e),this.ready.set(e,t),this.ready.size>6&&this.ready.delete(this.ready.keys().next().value),t}warm(...e){if(this.ctx)for(let t of e)for(let e of Cy.includes(t)?[t,`${t}_hot`]:[t])this.decoded(e).catch(()=>{})}play(e,t={},n=2){if(this.theme===e)return t.gain===this.place.gain&&t.pos===this.place.pos?void 0:this.move(t,n);this.place=t,this.begin(e,t,n,xy[e])}finale(e,t){this.begin(e,{gain:t},.05,0)}async begin(e,t,n,r){this.theme=e;let{ctx:i}=this;if(!i)return;let a=Cy.includes(e)?[e,`${e}_hot`]:[e],o;try{o=await Promise.all(a.map(e=>this.decoded(e)))}catch(e){return console.warn(e)}if(this.theme!==e||this.now?.name===e)return;this.drop(n);let s=i.currentTime+.02,c=i.createGain(),l=i.createGain(),u=i.createBiquadFilter(),d=r?this.place:t;u.frequency.value=d.muffle??2e4,c.gain.value=0,c.gain.setTargetAtTime(d.gain??1,s,Math.max(.004,n/3)),l.gain.value=this.warmth;let f=null;d.pos?(f=i.createPanner(),f.panningModel=`HRTF`,f.distanceModel=`inverse`,f.refDistance=2.5,f.rolloffFactor=.7,f.positionX.value=d.pos.x,f.positionY.value=d.pos.y,f.positionZ.value=d.pos.z,c.connect(u).connect(f).connect(this.bus)):c.connect(u).connect(this.bus),l.connect(c);let p=o.map((e,t)=>{let n=i.createBufferSource();return n.buffer=e,r&&(n.loop=!0,n.loopStart=Sy,n.loopEnd=Sy+r),n.connect(t?l:c),n.start(s,r?Sy:0),n});this.now={name:e,...d,level:c,hot:l,lp:u,pan:f,nodes:p}}move(e,t=1){this.place={...this.place,...e};let{now:n,ctx:r}=this;if(!n||!r||n.name!==this.theme)return;let i=r.currentTime;if(e.gain!==void 0&&(n.level.gain.cancelScheduledValues(i),n.level.gain.setTargetAtTime(e.gain,i,t/3)),e.muffle&&n.lp.frequency.setTargetAtTime(e.muffle,i,t/3),e.pos&&n.pan)for(let r of[`x`,`y`,`z`])n.pan[`position${r.toUpperCase()}`].setTargetAtTime(e.pos[r],i,t/3)}heat(e,t=.6){Math.abs(e-this.warmth)<.04||(this.warmth=e,this.now&&this.ctx&&this.now.hot.gain.setTargetAtTime(e,this.ctx.currentTime,t/3))}drop(e){let{now:t,ctx:n}=this;if(!t||!n)return;this.now=null;let r=n.currentTime;t.level.gain.cancelScheduledValues(r),t.level.gain.setTargetAtTime(0,r,Math.max(.004,e/4));for(let n of t.nodes)n.stop(r+e*1.6+.1)}stop(e=2){this.theme=null,this.heat(0,e),this.drop(e)}hit(e,t=1){let{ctx:n}=this,r=this.hits.get(e);if(!n||!r)return;let i=n.createGain();i.gain.value=t;let a=n.createBufferSource();a.buffer=r,a.connect(i).connect(this.bus),a.start()}duck(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=this.dip.gain;n.cancelScheduledValues(t),n.setTargetAtTime(.42,t,.06),n.setTargetAtTime(1,t+e,.35)}},Ey=class{ctx=null;music=new Ty;master;wetBus;white;brown;volume=.8;raw=Object.entries(ry).map(([e,t])=>{let n=iy[`../voice/${t}.mp3`],r=(n?fetch(n):Promise.reject(Error(`Нет записи голоса: ${t}`))).then(e=>e.ok?e.arrayBuffer():Promise.reject(Error(`${t}: ${e.status}`)));return r.catch(()=>{}),[e,r]});lines=new Map;start(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch(e){console.warn(e);return}let e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5;let n=e.createWaveShaper();n.curve=Float32Array.from({length:4097},(e,t)=>{let n=(t/2048-1)*2,r=Math.abs(n);return Math.sign(n)*(r<.8?r:.8+.19*Math.tanh((r-.8)/.19))});let r=e.createGain();r.gain.value=.5,this.master.connect(t).connect(r).connect(n).connect(e.destination);for(let[t,n]of this.raw)n.then(t=>e.decodeAudioData(t)).then(e=>this.lines.set(t,e),console.warn);this.white=this.makeNoise(2,!1),this.brown=this.makeNoise(6,!0);let i=e.createConvolver();i.buffer=this.makeImpulse(2.4,2.6),this.wetBus=e.createGain(),this.wetBus.connect(i).connect(this.master),this.music.attach(e,this.master)}suspend(){this.ctx?.suspend()}setVolume(e){this.volume=e,this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}listen(e){if(!this.ctx)return;let t=this.ctx.listener,n=e.getWorldPosition(new V),r=e.getWorldDirection(new V);if(t.positionX){let e=this.ctx.currentTime+.02;t.positionX.linearRampToValueAtTime(n.x,e),t.positionY.linearRampToValueAtTime(n.y,e),t.positionZ.linearRampToValueAtTime(n.z,e),t.forwardX.linearRampToValueAtTime(r.x,e),t.forwardY.linearRampToValueAtTime(r.y,e),t.forwardZ.linearRampToValueAtTime(r.z,e)}}makeNoise(e,t){let n=this.ctx,r=n.createBuffer(1,n.sampleRate*e,n.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<i.length;e++){let n=Math.random()*2-1;t?(a=(a+.02*n)/1.02,i[e]=a*3.2):i[e]=n}if(t){let e=Math.floor(n.sampleRate*.3);for(let t=0;t<e;t++){let n=t/e;i[t]=i[t]*n+i[i.length-e+t]*(1-n)}return this.trim(r,i.length-e)}return r}trim(e,t){let n=this.ctx.createBuffer(1,t,e.sampleRate);return n.copyToChannel(e.getChannelData(0).slice(0,t),0),n}makeImpulse(e,t){let n=this.ctx,r=n.createBuffer(2,n.sampleRate*e,n.sampleRate);for(let e=0;e<2;e++){let n=r.getChannelData(e),i=0;for(let e=0;e<n.length;e++){let r=e/n.length,a=.75-.6*r;i+=(Math.random()*2-1-i)*a,n[e]=i*(1-r)**t}}return r}out(e,t={}){let n=this.ctx,r=n.createGain();r.gain.value=t.gain??1;let i=r;if(t.muffle){let e=n.createBiquadFilter();e.type=`lowpass`,e.frequency.value=t.muffle,i=i.connect(e)}if(e){let r=n.createPanner();r.panningModel=`HRTF`,r.distanceModel=`inverse`,r.refDistance=t.ref??1.4,r.rolloffFactor=1.15,r.positionX.value=e.x,r.positionY.value=e.y,r.positionZ.value=e.z,i=i.connect(r)}i.connect(this.master);let a=n.createGain();return a.gain.value=t.wet??.08,i.connect(a).connect(this.wetBus),r}burst(e,t,n,r,i,a=1,o=`bandpass`,s=.002){let c=this.ctx,l=c.createBufferSource();l.buffer=this.white;let u=c.createBiquadFilter();u.type=o,u.frequency.value=r,u.Q.value=a;let d=c.createGain();d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(i,t+s),d.gain.exponentialRampToValueAtTime(1e-4,t+Math.max(n,s+.01)),l.connect(u).connect(d).connect(e),l.start(t,Math.random()*1.2),l.stop(t+n+.05)}tone(e,t,n,r,i,a=`sine`,o=r,s=.004){let c=this.ctx,l=c.createOscillator();l.type=a,l.frequency.setValueAtTime(r,t),o!==r&&l.frequency.exponentialRampToValueAtTime(o,t+n);let u=c.createGain();u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(i,t+s),u.gain.exponentialRampToValueAtTime(1e-4,t+Math.max(n,s+.01)),l.connect(u).connect(e),l.start(t),l.stop(t+n+.05)}loop(e,t,n){if(!this.ctx)return{level(){},stop(){}};let r=this.ctx,i=this.out(e,{...t,gain:0});i.gain.setTargetAtTime(t.gain??1,r.currentTime,.12);let a=[];return n(i,e=>{e.start(),a.push(e)}),{level:(e,t=.3)=>i.gain.setTargetAtTime(e,r.currentTime,t/3),stop:(e=.15)=>{i.gain.setTargetAtTime(0,r.currentTime,e/3);for(let t of a)t.stop(r.currentTime+e*2+.1)}}}noiseLoop(e,t,n=1){let r=this.ctx.createBufferSource();return r.buffer=t===`white`?this.white:this.brown,r.loop=!0,r.playbackRate.value=n,e(r),r}filter(e,t,n=.7){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}osc(e,t,n){let r=this.ctx.createOscillator();return r.type=t,r.frequency.value=n,e(r),r}amp(e){let t=this.ctx.createGain();return t.gain.value=e,t}get now(){return this.ctx.currentTime+.01}roomTone(){return this.loop(null,{gain:.34,wet:0},(e,t)=>{this.noiseLoop(t,`brown`,.7).connect(this.filter(`lowpass`,210)).connect(e);let n=this.amp(.012);this.osc(t,`sine`,50).connect(n),this.osc(t,`sine`,100.3).connect(n),n.connect(e)})}wind(e){return this.loop(e,{gain:.5,wet:.05,ref:2},(e,t)=>{let n=this.filter(`bandpass`,420,2.2),r=this.amp(.5);this.noiseLoop(t,`brown`,1.6).connect(n).connect(r).connect(e);let i=this.osc(t,`sine`,.07),a=this.amp(190);i.connect(a).connect(n.frequency);let o=this.osc(t,`sine`,.113),s=this.amp(.32);o.connect(s).connect(r.gain)})}fridgeHum(e){return this.loop(e,{gain:.075,wet:.02,ref:.8},(e,t)=>{let n=this.filter(`lowpass`,320);this.osc(t,`sawtooth`,50).connect(n),this.osc(t,`triangle`,100.6).connect(n),n.connect(e)})}neighbourTv(e){return this.loop(e,{gain:.42,muffle:480,wet:.05,ref:1.6},(e,t)=>{let n=this.amp(.35),r=this.filter(`bandpass`,320,4),i=this.osc(t,`sawtooth`,118);i.connect(r).connect(n).connect(e);for(let[e,r]of[[4.1,.3],[2.7,.24],[.31,.3]])this.osc(t,`sine`,e).connect(this.amp(r)).connect(n.gain);this.osc(t,`sine`,.83).connect(this.amp(24)).connect(i.frequency),this.osc(t,`sine`,1.9).connect(this.amp(130)).connect(r.frequency)})}lampBuzz(e){return this.loop(e,{gain:.05,wet:.3,ref:1.2},(e,t)=>{let n=this.filter(`bandpass`,1100,1.5);this.osc(t,`sawtooth`,100).connect(n).connect(e),this.noiseLoop(t,`white`).connect(this.filter(`highpass`,5e3)).connect(this.amp(.03)).connect(e)})}drone(){return this.loop(null,{gain:0,wet:.5},(e,t)=>{let n=this.filter(`lowpass`,190,3);for(let e of[41.2,43.7,61.9])this.osc(t,`sawtooth`,e).connect(this.amp(.16)).connect(n);this.osc(t,`sine`,.09).connect(this.amp(80)).connect(n.frequency);let r=this.amp(.6);r.connect(e),n.connect(r),this.noiseLoop(t,`brown`,.35).connect(this.filter(`bandpass`,90,2)).connect(this.amp(1.3)).connect(r)})}tvStatic(e){return this.loop(e,{gain:.085,ref:1},(e,t)=>{this.noiseLoop(t,`white`).connect(this.filter(`highpass`,900)).connect(e),this.osc(t,`sine`,15600).connect(this.amp(.015)).connect(e)})}tapWater(e){return this.loop(e,{gain:.2,ref:.8,wet:.2},(e,t)=>{this.noiseLoop(t,`white`).connect(this.filter(`bandpass`,2300,.6)).connect(e)})}microwave(e){return this.loop(e,{gain:.16,ref:1},(e,t)=>{let n=this.filter(`lowpass`,520);this.osc(t,`sawtooth`,100).connect(n),this.osc(t,`sawtooth`,50.4).connect(n),n.connect(e),this.noiseLoop(t,`white`).connect(this.filter(`bandpass`,900,.8)).connect(this.amp(.22)).connect(e)})}elevatorMotor(e){return this.loop(e,{gain:.3,muffle:700,wet:.45,ref:2},(e,t)=>{this.osc(t,`sawtooth`,58).connect(this.amp(.4)).connect(e),this.osc(t,`triangle`,87.5).connect(this.amp(.4)).connect(e),this.noiseLoop(t,`brown`,1.2).connect(this.filter(`bandpass`,260,1)).connect(this.amp(1.4)).connect(e)})}step(e,t,n=null,r,i=1){if(!this.ctx)return;let a=e===`concrete`,o=this.out(n,{gain:i*(t?1.25:.85),wet:a?.42:.05,muffle:r,ref:1.8}),s=this.now,c=.85+Math.random()*.3;if(e===`carpet`){this.burst(o,s,.09,260*c,.24,.8,`lowpass`,.008);return}let l={lino:700,wood:520,tile:1500,concrete:1150}[e];this.tone(o,s,.08,95*c,e===`wood`?.3:.2,`sine`,55),this.burst(o,s,.045,l*c,.26,1.1),this.burst(o,s+.05,.07,l*1.7*c,.07,.8),e===`wood`&&Math.random()<.2&&this.creak(n,.05,.28)}creak(e,t=.12,n=.7,r){if(!this.ctx)return;let i=this.ctx,a=this.now,o=this.out(e,{gain:t,muffle:r,wet:.15}),s=i.createOscillator();s.type=`sawtooth`;let c=90+Math.random()*60,l=Math.max(4,Math.floor(n*14));for(let e=0;e<=l;e++)s.frequency.linearRampToValueAtTime(c*(1+Math.random()*.7+e/l),a+e/l*n);let u=i.createGain();u.gain.setValueAtTime(0,a);for(let e=1;e<l;e++)u.gain.linearRampToValueAtTime(.2+Math.random()*.8,a+e/l*n);u.gain.linearRampToValueAtTime(0,a+n);let d=this.filter(`bandpass`,950+Math.random()*500,6);s.connect(d).connect(u).connect(o),s.start(a),s.stop(a+n+.05)}click(e=null,t=.5){if(!this.ctx)return;let n=this.out(e,{gain:t});this.burst(n,this.now,.02,2600,.7,2),this.tone(n,this.now,.03,420,.2,`square`,180)}metal(e,t=.5,n=1,r={}){if(!this.ctx)return;let i=this.out(e,{gain:t,wet:.12,...r}),a=this.now;for(let[e,t,r]of[[1870,.09,.12],[2930,.06,.1],[4410,.04,.06],[310,.05,.25]])this.tone(i,a,t,e*n*(.97+Math.random()*.06),r,`triangle`);this.burst(i,a,.05,3200*n,.5,1.4)}doorOpen(e,t=.12){this.ctx&&(this.metal(e,.35,.9,{wet:t}),this.creak(e,.13,.8))}doorClose(e,t=.8,n=.2,r){if(!this.ctx)return;let i=this.out(e,{gain:t,wet:n,muffle:r,ref:2}),a=this.now;this.tone(i,a,.22,82,.9,`sine`,42),this.burst(i,a,.12,420,.7,.7),this.burst(i,a+.015,.05,2300,.3,1.5)}bang(e,t=1){if(!this.ctx)return;let n=this.out(e,{gain:t,wet:.4,ref:2.4}),r=this.now;this.tone(n,r,.3,74,1,`sine`,36),this.burst(n,r,.13,300,.95,.6),this.burst(n,r+.01,.1,1900,.3,1),this.metal(e,t*.4,.7,{wet:.4})}knock(e,t=3,n=.8,r=1500){if(!this.ctx)return;let i=this.out(e,{gain:n,wet:.2,muffle:r,ref:2});for(let e=0;e<t;e++){let t=this.now+e*.29;this.tone(i,t,.1,165,.8,`sine`,90),this.burst(i,t,.04,800,.5,1)}}fridge(e,t){if(!this.ctx)return;let n=this.out(e,{gain:.5});this.burst(n,this.now,t?.16:.1,t?900:350,.4,.8),this.tone(n,this.now,.12,110,.4,`sine`,60)}beep(e,t=1,n=2050){if(!this.ctx)return;let r=this.out(e,{gain:.16,ref:2});for(let e=0;e<t;e++)this.tone(r,this.now+e*.75,.42,n,.8,`square`,n,.005)}rustle(e=.3,t=null){if(!this.ctx)return;let n=this.out(t,{gain:e});for(let e=0;e<9;e++)this.burst(n,this.now+e*.05+Math.random()*.04,.05,2500+Math.random()*3500,.35*Math.random()+.08,1.5)}fork(e=1){if(!this.ctx)return;let t=this.out(null,{gain:.5*e,wet:.1}),n=this.now,r=2700+Math.random()*700;for(let[e,i,a]of[[1,.24,.3],[2.32,.13,.16],[3.9,.06,.1]])this.tone(t,n,i,r*e,a,`triangle`,r*e*.998,.001);this.burst(t,n,.02,5200,.35,1.5),this.burst(t,n+.06,.13,3600+Math.random()*500,.1,5,`bandpass`,.05)}chew(){if(!this.ctx)return;let e=this.out(null,{gain:.5,wet:0,muffle:950});for(let t=0;t<4;t++){let n=this.now+t*.29+Math.random()*.04;this.burst(e,n,.13,420+Math.random()*160,.3,.9,`bandpass`,.045),this.burst(e,n+.05,.05,1100+Math.random()*500,.16,1.2,`bandpass`,.012),this.tone(e,n+.02,.07,120,.12,`sine`,80,.02)}}chute(e){if(!this.ctx)return;this.metal(e,.7,.45,{wet:.6});let t=this.out(e,{gain:.6,wet:.7,muffle:1300,ref:2}),n=this.now+.35;for(let e=0;e<11;e++)this.burst(t,n,.12,500-e*25,.7*(1-e/13),.9),this.tone(t,n,.15,130-e*6,.4*(1-e/13),`sine`,60),n+=.16+Math.random()*.12}phoneBuzz(){if(!this.ctx)return;let e=this.out(null,{gain:.24,wet:.02});for(let t of[0,.32])this.tone(e,this.now+t,.24,148,.7,`square`,146,.02),this.burst(e,this.now+t,.24,620,.12,2,`bandpass`,.03)}intercomRing(e){return this.loop(e,{gain:.2,ref:2.2,wet:.12},(e,t)=>{let n=this.osc(t,`square`,1150);this.osc(t,`square`,13).connect(this.amp(190)).connect(n.frequency);let r=this.amp(.5);this.osc(t,`square`,.42).connect(this.amp(.5)).connect(r.gain),n.connect(this.filter(`bandpass`,1400,1.2)).connect(r).connect(e)})}intercomHiss(){return this.loop(null,{gain:.02,wet:0},(e,t)=>{this.noiseLoop(t,`white`).connect(this.filter(`bandpass`,1700,.8)).connect(e),this.osc(t,`sawtooth`,50).connect(this.filter(`highpass`,300)).connect(this.amp(.8)).connect(e)})}doorbell(e,t,n){if(!this.ctx)return;let r=this.ctx,i=this.now,a=this.out(e,{gain:2.2,wet:n?.3:.16,muffle:n,ref:2.6}),o=r.createGain();o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.8,i+.01),o.gain.setValueAtTime(.8,i+t),o.gain.linearRampToValueAtTime(0,i+t+.04);for(let[e,n,a]of[[98,1250,.9],[100,2700,.6]]){let s=r.createOscillator();s.type=`square`,s.frequency.value=e,s.connect(this.filter(`bandpass`,n,3)).connect(this.amp(a)).connect(o),s.start(i),s.stop(i+t+.1)}o.connect(a)}buzzer(e){if(!this.ctx)return;let t=this.out(e,{gain:.12});for(let e=0;e<7;e++)this.tone(t,this.now+e*.17,.12,720,.7,`square`)}lid(e){if(!this.ctx)return;let t=this.out(e,{gain:2.6,muffle:620,wet:.3,ref:2.4});this.tone(t,this.now,.16,130,.8,`sine`,62),this.burst(t,this.now,.09,380,.7,.7),this.burst(t,this.now+.11,.05,520,.25,.9)}marble(e){if(!this.ctx)return;let t=this.out(e,{gain:.9,muffle:1700,wet:.2,ref:2}),n=this.now,r=1;for(let e=.46;e>.035;e*=.77)this.tone(t,n,.05,1050+Math.random()*90,.5*r,`triangle`,700),this.tone(t,n,.07,210,.5*r,`sine`,120),r*=.88,n+=e;this.burst(t,n,1.5,760,.16,2.5,`bandpass`,.15)}pipes(e){if(!this.ctx)return;let t=this.out(e,{gain:.6,muffle:2300,wet:.3,ref:1.6}),n=this.now;for(let e=3+Math.floor(Math.random()*4);e>0;e--){let e=480+Math.random()*60;for(let[r,i]of[[1,.5],[2.71,.28],[5.2,.12]])this.tone(t,n,.34/r**.5,e*r,i,`sine`,e*r*.995,.002);this.burst(t,n,.02,1800,.4,1.5),n+=.24+Math.random()*.75}}scratch(e){if(!this.ctx)return;let t=this.out(e,{gain:.75,muffle:1500,wet:.08,ref:1.8});for(let e of[0,.42,.74])for(let n=0;n<9;n++)this.burst(t,this.now+e+n*.024+Math.random()*.008,.02,700+n*60,.35+.3*Math.random(),1.6);this.tone(t,this.now+1.5,.09,150,.5,`sine`,90)}powerDown(){if(!this.ctx)return;let e=this.out(null,{gain:.6,wet:.2});this.burst(e,this.now,.05,1500,.8,1),this.tone(e,this.now,.12,140,.7,`sine`,60),this.tone(e,this.now+.05,1.5,100,.3,`sawtooth`,22,.02)}siren(e){return this.loop(e,{gain:.02,muffle:1100,wet:.4,ref:5},(e,t)=>{let n=this.osc(t,`sawtooth`,880);this.osc(t,`triangle`,.3).connect(this.amp(320)).connect(n.frequency),n.connect(this.filter(`bandpass`,950,1)).connect(e)})}relay(e){this.ctx&&this.metal(e,.5,.35,{wet:.6,muffle:1400})}elevatorDoors(e){if(!this.ctx)return;let t=this.out(e,{gain:.5,wet:.5,ref:2});this.burst(t,this.now,1.1,480,.35,.6,`bandpass`,.25),this.burst(t,this.now,1.1,2100,.09,1,`bandpass`,.25),this.tone(t,this.now+1.05,.15,95,.7,`sine`,50),this.burst(t,this.now+1.05,.08,900,.4,1)}keyTurn(e){if(!this.ctx)return;let t=this.out(e,{gain:.75,wet:.14,ref:2}),n=this.now;for(let e=0;e<7;e++)this.burst(t,n+e*.045,.025,3800+e*260,.3,4);for(let e of[.62,1.15,1.75])this.tone(t,n+e,.05,240,.7,`square`,120),this.burst(t,n+e,.05,2700,.6,2),this.burst(t,n+e+.07,.03,4200,.3,3)}heart(e){if(!this.ctx)return;let t=this.out(null,{gain:e,wet:0});this.tone(t,this.now,.16,62,.8,`sine`,38,.012),this.tone(t,this.now+.2,.18,54,.55,`sine`,34,.012)}sting(e=.4,t=3.2){if(!this.ctx)return;let n=this.out(null,{gain:e,wet:.6}),r=this.now;for(let e of[58,61.6,233,247,261.6,698,740])this.tone(n,r,t,e,e<100?.4:.07,e<100?`sawtooth`:`triangle`,e*.97,.05);this.burst(n,r,t*.6,180,.5,.5,`lowpass`,.02)}talk(e,t,n={}){if(!this.ctx)return 0;let r=this.lines.get(t);if(!r)return console.warn(`Нет голоса:`,t),0;let i=this.ctx,a=this.out(e,{gain:n.gain??.5,muffle:n.muffle,wet:n.radio?.02:.22,ref:1.8}),o=a;if(n.radio){let e=i.createWaveShaper();e.curve=Float32Array.from({length:257},(e,t)=>Math.tanh((t-128)/128*2.2));let t=this.filter(`highpass`,340),n=this.filter(`lowpass`,3e3),r=this.filter(`peaking`,1700,.8);r.gain.value=9;let s=i.createDynamicsCompressor();s.threshold.value=-30,s.ratio.value=3,s.attack.value=.004,s.release.value=.16;let c=this.amp(1.5);c.connect(s).connect(t).connect(r).connect(n).connect(e).connect(this.amp(.85)).connect(a),o=c}let s=i.createBufferSource();return s.buffer=r,s.connect(o),s.start(this.now),this.music.duck(r.duration),r.duration}breath(e,t=.3){if(!this.ctx)return;let n=this.out(e,{gain:t,wet:.1,ref:.8});this.burst(n,this.now,1.1,900,.3,.9,`bandpass`,.5),this.burst(n,this.now+1.5,1.4,620,.35,.8,`bandpass`,.4)}},e2=class{time=0;waiters=[];wait(e){return new Promise(t=>this.waiters.push({at:this.time+e,resolve:t}))}until(e,t=1/0){return e()?Promise.resolve(!0):new Promise(n=>this.waiters.push({at:this.time+t,pred:e,resolve:n}))}update(e){this.time+=e;let t=[];this.waiters=this.waiters.filter(e=>{if(e.pred?.())t.push([e,!0]);else if(this.time>=e.at)t.push([e,!e.pred]);else return!0;return!1});for(let[e,n]of t)e.resolve(n)}},t2=.21,n2=1.6;function r2(e,t){for(let n of t){if(!n.active)continue;let t=z.clamp(e.x,n.x0,n.x1),r=z.clamp(e.z,n.z0,n.z1),i=e.x-t,a=e.z-r,o=Math.hypot(i,a);o>=t2||(o>1e-5?(e.x=t+i/o*t2,e.z=r+a/o*t2):Math.min(e.x-n.x0,n.x1-e.x)<Math.min(e.z-n.z0,n.z1-e.z)?e.x=e.x-n.x0<n.x1-e.x?n.x0-t2:n.x1+t2:e.z=e.z-n.z0<n.z1-e.z?n.z0-t2:n.z1+t2)}}var i2=class{camera;colliders;pos=new V(.8,0,-.9);yaw=0;pitch=0;mode=`off`;sensitivity=1;keys=new Set;zoom=!1;fov=null;onStep=()=>{};floorAt=()=>0;surfaceAt=()=>`lino`;vel=new B;bob=0;stride=0;eye=n2;anchor=new V;anchorYaw=0;anchorPitch=0;shake=0;roll=0;t=0;constructor(e,t){this.camera=e,this.colliders=t,e.rotation.order=`YXZ`}look(e,t){if(this.mode===`off`)return;let n=.0021*this.sensitivity*(this.zoom?.5:1)*(this.mode===`peep`?.35:1);this.yaw-=e*n,this.pitch=z.clamp(this.pitch-t*n,-1.45,1.45),this.mode===`peep`&&(this.yaw=z.clamp(this.yaw,this.anchorYaw-.22,this.anchorYaw+.22),this.pitch=z.clamp(this.pitch,this.anchorPitch-.16,this.anchorPitch+.16))}face(e,t=this.camera.position){let n=e.clone().sub(t);this.yaw=Math.atan2(-n.x,-n.z),this.pitch=Math.atan2(n.y,Math.hypot(n.x,n.z))}fix(e,t,n){this.mode=e,this.anchor.copy(t),this.face(n,t),this.anchorYaw=this.yaw,this.anchorPitch=this.pitch,this.vel.set(0,0)}free(){this.mode=`free`}get speed(){return this.mode===`free`?this.vel.length():0}get push(){return{x:this.vel.x,z:this.vel.y}}lift(e){this.eye+=e,this.camera.position.y+=e}place(e,t,n,r=0){this.roll=0,this.pos.set(e,this.floorAt(e,t),t),this.yaw=n,this.pitch=r}rattle(e){this.shake=Math.max(this.shake,e)}update(e){this.t+=e,this.shake=Math.max(0,this.shake-e*1.6);let t=this.camera;this.mode===`free`&&this.walk(e);let n=this.fov===null?this.mode===`peep`?this.zoom?62:96:this.zoom?34:68:this.fov;if(Math.abs(t.fov-n)>.05&&(t.fov=this.mode===`peep`&&t.fov<60?n:z.damp(t.fov,n,this.fov===null?9:.7,e),t.updateProjectionMatrix()),this.mode===`seat`||this.mode===`peep`)this.mode===`peep`?t.position.copy(this.anchor):t.position.lerp(this.anchor,1-Math.exp(-e*5));else if(this.mode===`free`){let n=this.floorAt(this.pos.x,this.pos.z)+n2;this.eye=z.damp(this.eye,n,14,e);let r=new V(this.pos.x+Math.cos(this.yaw)*Math.sin(this.bob)*.008,this.eye+Math.abs(Math.sin(this.bob))*.022,this.pos.z);t.position.lerp(r,1-Math.exp(-e*24))}let r=this.shake*.02;t.rotation.set(this.pitch+Math.sin(this.t*.9)*.0022+(Math.random()-.5)*r,this.yaw+Math.sin(this.t*.63+1)*.0026+(Math.random()-.5)*r,this.roll+Math.sin(this.bob)*.0022)}walk(e){let t=this.keys,n=(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0),r=(t.has(`KeyD`)||t.has(`ArrowRight`)?1:0)-(t.has(`KeyA`)||t.has(`ArrowLeft`)?1:0),i=t.has(`ShiftLeft`)||t.has(`ShiftRight`),a=(i?2.7:1.65)/(n&&r?Math.SQRT2:1),o=Math.sin(this.yaw),s=Math.cos(this.yaw),c=(-o*n+s*r)*a,l=(-s*n-o*r)*a;this.vel.x=z.damp(this.vel.x,c,11,e),this.vel.y=z.damp(this.vel.y,l,11,e);let u=this.pos.x,d=this.pos.z;this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.y*e;for(let e=0;e<3;e++)r2(this.pos,this.colliders);this.pos.y=this.floorAt(this.pos.x,this.pos.z);let f=Math.hypot(this.pos.x-u,this.pos.z-d);this.stride+=f,f>5e-4&&(this.bob+=f/.68*Math.PI);let p=i?.95:.68;this.stride>p&&(this.stride=0,this.onStep(this.surfaceAt(this.pos.x,this.pos.z),i))}},a2=`
precision highp float;
uniform sampler2D tScene;
uniform vec2 uLow;
uniform float uTime, uVhs, uGlitch, uPeep, uFade, uExposure, uDread;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(float x) {
  float i = floor(x), f = fract(x);
  return mix(hash(vec2(i, 1.7)), hash(vec2(i + 1.0, 1.7)), f * f * (3.0 - 2.0 * f));
}
vec3 tone(vec3 c) {
  c *= uExposure;
  c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}
const mat3 TO_YIQ = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312);
const mat3 TO_RGB = mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703);
vec3 yiq(vec2 uv) { return TO_YIQ * tone(texture2D(tScene, clamp(uv, 0.001, 0.999)).rgb); }

void main() {
  vec2 uv = vUv;
  vec2 c = uv - 0.5;
  float aspect = uLow.x / uLow.y;
  float mask = 1.0;

  if (uPeep > 0.5) {
    vec2 p = c * vec2(aspect, 1.0) / 0.47;
    float r = length(p);
    mask = smoothstep(1.0, 0.93, r) * (1.0 - 0.55 * smoothstep(0.45, 1.0, r));
    float k = mix(0.72, 1.55, r * r);
    uv = 0.5 + (p * k * 0.36) / vec2(aspect, 1.0) * 1.28;
  } else {
    uv = 0.5 + c * (1.0 + 0.045 * dot(c, c) * uVhs) * 0.995;
  }

  float line = floor(uv.y * uLow.y);
  float frame = mod(floor(uTime * 24.0), 997.0);
  float amt = uVhs;

  // Дрожание строк и редкая бегущая полоса трекинга.
  float jitter = (hash(vec2(line, frame)) - 0.5) * 0.0011 * amt;
  float band = fract(uTime * 0.043);
  float inBand = smoothstep(0.045, 0.0, abs(uv.y - (band * 1.5 - 0.25)));
  jitter += inBand * (vnoise(line * 0.35 + uTime * 9.0) - 0.5) * 0.007 * amt;
  jitter += uGlitch * (vnoise(line * 0.08 + frame * 3.1) - 0.5) * 0.07;
  float head = smoothstep(0.022, 0.0, uv.y) * amt * (1.0 - uPeep);
  jitter += head * (0.02 + hash(vec2(line, frame + 4.0)) * 0.04);
  uv.x += jitter;

  vec2 px = vec2(1.0 / uLow.x, 0.0);
  vec3 a = yiq(uv);
  float y = mix(a.x, (yiq(uv - px).x + yiq(uv + px).x) * 0.5, 0.3 * amt);
  float sharp = yiq(uv - px * 3.0).x;
  y += (y - sharp) * 0.13 * amt;

  // Цвет на кассете размыт сильнее яркости и чуть уезжает вправо.
  vec2 chroma = vec2(0.0);
  float w = 0.0;
  for (int i = -3; i <= 3; i++) {
    float g = exp(-float(i * i) * 0.16);
    chroma += yiq(uv + px * (float(i) * 1.9 - 2.4) * amt).yz * g;
    w += g;
  }
  chroma /= w;
  vec3 col = TO_RGB * vec3(y, chroma * (0.92 - 0.35 * uDread));

  // Тёплые света, холодные приподнятые тени.
  float l = clamp(y, 0.0, 1.0);
  col = mix(col, col * vec3(1.05, 1.0, 0.9), l * 0.6);
  col += vec3(0.008, 0.014, 0.017) * (1.0 - l) * amt;

  float grain = hash(floor(vUv * uLow * 0.9) + frame * vec2(17.3, 9.1)) - 0.5;
  col += grain * mix(0.115, 0.04, l) * amt * (1.0 + uDread * 0.7);
  float drop = step(0.99965, hash(vec2(floor(vUv.x * 40.0) + line * 41.0, frame * 1.37 + 5.0)));
  col += drop * 0.3 * amt;
  col += (inBand * 0.035 + uGlitch * 0.12 * hash(vec2(line, frame))) * amt;
  col *= 1.0 - 0.07 * amt * step(0.5, fract(vUv.y * uLow.y * 0.5));

  float vig = 1.0 - dot(c, c) * (1.05 + uDread * 1.1);
  col *= mix(clamp(vig, 0.0, 1.0), 1.0, uPeep) * mask;
  gl_FragColor = vec4(max(col, 0.0) * (1.0 - uFade), 1.0);
}
`,o2=class{renderer;target;u={tScene:{value:null},uLow:{value:new B(960,540)},uTime:{value:0},uVhs:{value:1},uGlitch:{value:0},uPeep:{value:0},uFade:{value:1},uExposure:{value:1.15},uDread:{value:0}};fadeTo=1;fadeSpeed=1;dreadTo=0;scene=new vi;cam=new hp(-1,1,1,-1,0,1);constructor(e){this.renderer=e,this.target=new ir(960,540,{type:g,samples:2}),this.u.tScene.value=this.target.texture;let t=new Td({uniforms:this.u,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:a2,depthTest:!1,depthWrite:!1}),n=new G(new pd(2,2),t);n.frustumCulled=!1,this.scene.add(n)}resize(e,t,n){let r=Math.min(n,t),i=Math.max(2,Math.round(r*e/t));this.target.setSize(i,r),this.u.uLow.value.set(i,r)}glitch(e){this.u.uGlitch.value=Math.max(this.u.uGlitch.value,e)}update(e){this.u.uTime.value+=e,this.u.uGlitch.value=Math.max(0,this.u.uGlitch.value-e*2.2);let t=this.u.uFade,n=e*this.fadeSpeed;t.value+=z.clamp(this.fadeTo-t.value,-n,n),this.u.uDread.value=z.damp(this.u.uDread.value,this.dreadTo,.8,e)}render(e,t){this.renderer.setRenderTarget(this.target),this.renderer.render(e,t),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.cam)}},s2={"Квартира 47":[`Apartment 47`,`Apartamento 47`],"Эпизод 1. Вам курьер":[`Episode 1. A delivery for you`,`Episodio 1. Un paquete para usted`],Начать:[`Start`,`Empezar`],"Начать сначала":[`Start over`,`Empezar de nuevo`],Продолжить:[`Continue`,`Continuar`],"С момента, когда погас свет":[`From when the lights went out`,`Desde que se fue la luz`],"Вам на восьмой. Нажмите 8":[`Your floor is eight. Press 8`,`Tu piso es el octavo. Pulsa 8`],"Лучше играть ночью и в наушниках":[`Best played at night, with headphones on`,`Mejor jugar de noche y con auriculares`],"Любая клавиша: ехать быстрее":[`Any key: go faster`,`Cualquier tecla: más rápido`],"Загрузка…":[`Loading…`,`Cargando…`],"Последнее сохранение":[`Last checkpoint`,`Último punto de control`],"С последнего сохранения":[`From the last checkpoint`,`Desde el último punto de control`],"В главное меню":[`Main menu`,`Menú principal`],Пауза:[`Paused`,`Pausa`],"Нужен компьютер с клавиатурой и мышью":[`You need a computer with a keyboard and mouse`,`Necesitas un ordenador con teclado y ratón`],"На весь экран":[`Fullscreen`,`Pantalla completa`],"Оконный режим":[`Windowed`,`Modo ventana`],"Выйти из игры":[`Quit game`,`Salir del juego`],"Вы выбрались":[`You made it out`,`Has logrado salir`],"Концовки: {} из {}":[`Endings: {} of {}`,`Finales: {} de {}`],"не найдена":[`not found`,`sin descubrir`],"Не удалось включить 3D-графику. Обновите драйвер видеокарты и запустите игру ещё раз.":[`Could not start 3D graphics. Update your graphics driver and run the game again.`,`No se pudieron iniciar los gráficos 3D. Actualiza el controlador de la tarjeta gráfica y abre el juego de nuevo.`],Язык:[`Language`,`Idioma`],"Чувствительность мыши":[`Mouse sensitivity`,`Sensibilidad del ratón`],Громкость:[`Volume`,`Volumen`],Музыка:[`Music`,`Música`],Цель:[`Objective`,`Objetivo`],"Пока нет. Осмотритесь и прислушайтесь.":[`Nothing right now. Look around and listen.`,`Nada por ahora. Mira a tu alrededor y escucha.`],Плёнка:[`Tape effect`,`Efecto de cinta`],"Чёткость картинки":[`Image sharpness`,`Nitidez de imagen`],идти:[`walk`,`caminar`],быстрее:[`run`,`correr`],"взять, открыть, нажать":[`take, open, press`,`tomar, abrir, pulsar`],телефон:[`phone`,`teléfono`],фонарик:[`flashlight`,`linterna`],ПКМ:[`RMB`,`Clic der.`],всмотреться:[`look closer`,`mirar de cerca`],пауза:[`pause`,`pausa`],"Щёлкните мышью, чтобы курсор не мешал":[`Click to capture the mouse`,`Haz clic para capturar el ratón`],"Чтобы осмотреться, двигайте мышь с зажатой кнопкой":[`Hold a mouse button and drag to look around`,`Para mirar alrededor, mueve el ratón con el botón pulsado`],"Отойти от глазка":[`Step back from the peephole`,`Apartarse de la mirilla`],"Дверь открыта":[`The door is open`,`La puerta abierta`],"Не один":[`Not alone`,`En compañía`],Сосед:[`Neighbor`,`Vecino`],Полиция:[`Police`,`Policía`],Двор:[`The courtyard`,`El patio`],"Заявка 4471":[`Case 4471`,`Caso 4471`],"Tab: открыть телефон":[`Tab: open your phone`,`Tab: abrir el teléfono`],"Колёсико: листать · A и D: чаты · Tab: убрать":[`Wheel: scroll · A and D: chats · Tab: put away`,`Rueda: desplazar · A y D: chats · Tab: guardar`],"A и D: чаты · Tab: убрать":[`A and D: chats · Tab: put away`,`A y D: chats · Tab: guardar`],"{} печатает…":[`{} is typing…`,`{} está escribiendo…`],Дима:[`Dima`,`Dima`],"был недавно":[`last seen recently`,`en línea hace poco`],Хозяйка:[`Landlady`,`Dueña`],"Тамара Ильинична":[`Tamara Ilyinichna`,`Tamara Ilyínichna`],"хозяйка квартиры":[`your landlady`,`dueña del apartamento`],Дом:[`Building`,`Edificio`],"Подъезд 3":[`Entrance 3`,`Entrada 3`],"61 участник":[`61 members`,`61 participantes`],"Служба 112":[`112 Emergency`,`Emergencias 112`],"экстренные службы":[`emergency services`,`servicios de emergencia`],"Людмила, 31":[`Ludmila, apt. 31`,`Ludmila, apto. 31`],"Олег, 52":[`Oleg, apt. 52`,`Oleg, apto. 52`],"Марина, 44":[`Marina, apt. 44`,`Marina, apto. 44`],Людмила:[`Ludmila`,`Ludmila`],Оператор:[`The operator`,`El operador`],вс:[`Sun`,`dom`],пн:[`Mon`,`lun`],вчера:[`yesterday`,`ayer`],"диван дотащили, спина отвалилась":[`got the couch up there, my back is dead`,`subimos el sofá, me quedé sin espalda`],"С меня пицца":[`Pizza's on me`,`Te debo una pizza`],"Саша, показания счётчиков до 25 числа":[`Sasha, please send the meter readings by the 25th`,`Sasha, mándeme las lecturas de los contadores antes del 25`],"И нижний замок заедает. На ночь закрывайтесь на засов":[`Also, the lower lock sticks. Use the bolt at night`,`Y la cerradura de abajo se atasca. Por la noche eche el cerrojo`],"Хорошо, спасибо":[`OK, thank you`,`De acuerdo, gracias`],"Лифт опять застревает на третьем":[`The elevator keeps getting stuck on three again`,`El ascensor se atasca otra vez en el tercero`],"он с 86 года застревает":[`it's been getting stuck since '86`,`se atasca desde el 86`],"На восьмом лампа мигает, вызвала электрика":[`The light on eight is flickering, I called an electrician`,`En el octavo parpadea la lámpara, ya llamé al electricista`],"Ноябрь. Снимаю квартиру, живу здесь четвёртый день.":[`November. I'm renting an apartment. This is my fourth day here.`,`Noviembre. Alquilo un apartamento y este es mi cuarto día aquí.`],"Восьмой этаж, с мебелью, до метро десять минут.":[`Eighth floor, furnished, ten minutes to the metro.`,`Octavo piso, amueblado, a diez minutos del metro.`],"И так дёшево, что лишних вопросов я не задаю.":[`And it's so cheap that I don't ask too many questions.`,`Y es tan barato que prefiero no hacer demasiadas preguntas.`],"Повесить куртку в шкаф в комнате":[`Hang your jacket in the living room wardrobe`,`Colgar la chaqueta en el armario de la sala`],"Открыть шкаф":[`Open the wardrobe`,`Abrir el armario`],"Не поддаётся. Заперт, что ли.":[`Won't budge. Is it locked?`,`No cede. ¿Estará cerrado con llave?`],"Повесить куртку в прихожей":[`Hang your jacket in the hallway`,`Colgar la chaqueta en el recibidor`],"Заперт. Потом спрошу у хозяйки про ключ.":[`Locked. I'll ask the landlady about the key later.`,`Cerrado. Luego le preguntaré a la dueña por la llave.`],"Повесить куртку":[`Hang up the jacket`,`Colgar la chaqueta`],"Пусть висит тут. Остальное уберу в шкаф.":[`It can hang here. The rest goes in the wardrobe.`,`Que se quede aquí. Lo demás va al armario.`],"Заглянуть в шкаф в комнате":[`Check the wardrobe in the living room`,`Mirar el armario de la sala`],"Осмотреть вешалку":[`Look at the coat rack`,`Mirar el perchero`],"Два чужих пальто и одна моя куртка.":[`Two coats that aren't mine and one jacket that is.`,`Dos abrigos ajenos y mi chaqueta.`],"ну как на новом месте?":[`so how's the new place?`,`y qué tal la casa nueva?`],"Ответить Диме: Tab":[`Reply to Dima: Tab`,`Responder a Dima: Tab`],"Тихо. Даже слишком":[`Quiet. Almost too quiet`,`Tranquila. Demasiado, incluso`],"Шкаф заперт, представь":[`The wardrobe's locked, can you believe it`,`El armario está cerrado con llave, imagínate`],"тихо это же хорошо":[`quiet is good though`,`pero tranquila es bueno`],"там точно скелет":[`there's definitely a skeleton in there`,`seguro que hay un esqueleto dentro`],"или нет)":[`or not :)`,`o no :)`],"спроси у хозяйки ключ":[`ask the landlady for the key`,`pídele la llave a la dueña`],"Разогреть ужин. Контейнер в холодильнике":[`Heat up dinner. The container is in the fridge`,`Calentar la cena. El recipiente está en el refrigerador`],"Взять контейнер":[`Take the container`,`Tomar el recipiente`],"Поставить контейнер в микроволновку":[`Put the container in the microwave`,`Meter el recipiente en el microondas`],"Поставить греться":[`Heat it up`,`Poner a calentar`],"Подождать, пока греется":[`Wait for it to heat up`,`Esperar a que se caliente`],"Забрать ужин":[`Get your dinner`,`Recoger la cena`],"Достать ужин":[`Take out dinner`,`Sacar la cena`],"Поесть за столом":[`Eat at the table`,`Cenar en la mesa`],"Сесть ужинать":[`Sit down to eat`,`Sentarse a cenar`],"Саша, добрый вечер. Мусор на ночь не оставляйте, в доме тараканы":[`Good evening, Sasha. Please don't leave trash in overnight, the building has roaches`,`Buenas noches, Sasha. No deje la basura dentro por la noche, en el edificio hay cucarachas`],"Мусоропровод на лестнице, между 7 и 8 этажом":[`The garbage chute is on the stairs, between floors 7 and 8`,`El conducto de basura está en la escalera, entre los pisos 7 y 8`],"Хорошо, сейчас вынесу":[`OK, I'll take it out now`,`De acuerdo, ahora la saco`],"А чем открыть шкаф в комнате?":[`How do I open the living room wardrobe?`,`¿Y cómo se abre el armario de la sala?`],Спасибо:[`Thank you`,`Gracias`],Поужинать:[`Eat`,`Comer`],"Доесть ужин":[`Finish your dinner`,`Terminar la cena`],Доесть:[`Finish eating`,`Terminar de comer`],"Прочитать сообщение: Tab":[`Read the message: Tab`,`Leer el mensaje: Tab`],"Снять трубку":[`Pick up the handset`,`Descolgar`],"Ответить на домофон в прихожей":[`Answer the intercom in the hallway`,`Contestar el interfono del recibidor`],"Кто так поздно?":[`Who is it this late?`,`¿Quién será a estas horas?`],"Добрый вечер, доставка. Это сорок седьмая?":[`Evening, delivery. Is this forty-seven?`,`Buenas noches, una entrega. ¿Es el cuarenta y siete?`],"Это, наверное, не мне":[`That's probably not for me`,`Creo que no es para mí`],"Это, наверное, не мне.":[`That's probably not for me.`,`Creo que no es para mí.`],"А от кого?":[`Who's it from?`,`¿Y de quién es?`],"Да вам, вам. Сорок седьмая, тут же написано.":[`No, it's for you. Forty-seven, says so right here.`,`Que sí, es para usted. Cuarenta y siete, aquí lo dice.`],"Не подписано. Коробочка небольшая такая.":[`Doesn't say. It's just a small box.`,`No lo dice. Es una cajita, nada más.`],"Саш, ну откройте, пожалуйста. Холодно стоять.":[`Come on, Sasha, buzz me in, please. It's cold out here.`,`Sasha, ábrame, por favor. Aquí fuera hace frío.`],"Наверху кто-то играет на пианино.":[`Someone upstairs is playing the piano.`,`Arriba alguien toca el piano.`],"Откуда он знает, как меня зовут?":[`How does he know my name?`,`¿Cómo sabe mi nombre?`],"Открыть подъезд":[`Buzz him in`,`Abrirle la puerta de abajo`],"Повесить трубку":[`Hang up`,`Colgar`],"Ага, спасибо, Саш.":[`Great, thanks, Sasha.`,`Muy bien, gracias, Sasha.`],"Ну ладно. Я подожду.":[`Well, all right. I'll wait.`,`Bueno. Esperaré.`],"Посмотреть во двор из окна кухни":[`Look at the courtyard from the kitchen window`,`Mirar el patio desde la ventana de la cocina`],"Из кухни видно двор.":[`You can see the courtyard from the kitchen.`,`Desde la cocina se ve el patio.`],"Под фонарём пусто. Значит, уже вошёл.":[`No one under the streetlight. So he's already inside.`,`No hay nadie bajo la farola. Entonces ya entró.`],"Стоит под фонарём и смотрит вверх.":[`He's standing under the streetlight, looking up.`,`Está bajo la farola, mirando hacia arriba.`],"Посмотреть в окно":[`Look out the window`,`Mirar por la ventana`],"Под фонарём никого.":[`No one under the streetlight.`,`No hay nadie bajo la farola.`],"Вынести мусор. Пакет у двери на кухне":[`Take out the trash. The bag is by the kitchen door`,`Sacar la basura. La bolsa está junto a la puerta de la cocina`],"Взять пакет":[`Take the bag`,`Tomar la bolsa`],"Спуститься к мусоропроводу, полэтажа вниз":[`Go down to the garbage chute, half a floor below`,`Bajar al conducto de basura, medio piso más abajo`],"Прикрыть дверь":[`Pull the door closed`,`Cerrar la puerta`],"Открыть дверь":[`Open the door`,`Abrir la puerta`],"Закрыть дверь":[`Close the door`,`Cerrar la puerta`],"Выбросить пакет":[`Throw the bag in`,`Tirar la bolsa`],"Лифт.":[`The elevator.`,`El ascensor.`],"Кто-то вышел на моём этаже.":[`Someone got off on my floor.`,`Alguien se bajó en mi piso.`],"Вернуться домой":[`Go back home`,`Volver a casa`],"Посмотреть, кто там":[`See who it is`,`Mirar quién es`],"Переждать внизу":[`Wait down here`,`Esperar aquí abajo`],"Кто-то едет. Лучше переждать внизу.":[`Someone's coming up. Better wait down here.`,`Alguien sube. Mejor espero aquí abajo.`],"Подожду, пока уйдёт.":[`I'll wait until he's gone.`,`Esperaré a que se vaya.`],"Поднимается пешком. Выше.":[`He's taking the stairs. Going up.`,`Sube por la escalera. Más arriba.`],"Поднять коробку":[`Pick up the box`,`Recoger la caja`],"На коробке моё имя. Почти ничего не весит.":[`My name is on the box. It weighs almost nothing.`,`La caja lleva mi nombre. No pesa casi nada.`],"Дверь стоит не так, как раньше.":[`The door isn't how I left it.`,`La puerta no está como la dejé.`],"Дверь приоткрыта. Она была закрыта.":[`The door is ajar. I had closed it.`,`La puerta está entreabierta. Yo la había cerrado.`],"Открыть коробку":[`Open the box`,`Abrir la caja`],"Не открывать":[`Don't open it`,`No abrirla`],"Внутри только листок: «Дверь лучше закрывать».":[`Just a slip of paper inside: “Better keep your door closed.”`,`Dentro solo hay un papel: «Es mejor cerrar la puerta».`],"Пусть полежит до утра.":[`It can wait until morning.`,`Que se quede ahí hasta mañana.`],"Коробка так и стоит за дверью.":[`The box is still outside the door.`,`La caja sigue al otro lado de la puerta.`],"Сейчас мне наружу не нужно.":[`I don't need to go out right now.`,`Ahora no necesito salir.`],"Заперт.":[`Locked.`,`Cerrado con llave.`],Курьер:[`Courier`,`Repartidor`],"Соседи, кто-то ходит по подъезду и звонит во все двери. Говорит, доставка":[`Neighbors, someone is going around the building ringing every doorbell. Says he has a delivery`,`Vecinos, alguien anda por la escalera llamando a todas las puertas. Dice que trae una entrega`],"Прочитать чат подъезда: Tab":[`Read the building chat: Tab`,`Leer el chat del edificio: Tab`],"у меня тоже был. спросил, кто живёт в 47":[`he came to mine too. asked who lives in 47`,`al mío también vino. preguntó quién vive en el 47`],"Жёлтая куртка, лет сорок. Сумки нет":[`Yellow jacket, around forty. No bag`,`Chaqueta amarilla, unos cuarenta años. No lleva bolsa`],"И кто-то ведь ему открыл":[`And somebody buzzed him in`,`Y alguien le abrió`],"Как он вошёл, если домофон закрыт?":[`How did he get in if the entrance is locked?`,`¿Cómo entró si la puerta de abajo está cerrada?`],"Никому не открывайте. В сентябре так же начиналось":[`Don't open to anyone. It started just like this in September`,`No le abran a nadie. En septiembre empezó igual`],"Я из 47. Что было в сентябре?":[`I'm in 47. What happened in September?`,`Soy del 47. ¿Qué pasó en septiembre?`],"Не отвечать":[`Don't reply`,`No responder`],"Посмотреть в глазок":[`Look through the peephole`,`Mirar por la mirilla`],"Никого.":[`No one.`,`Nadie.`],"Саш, вы коробку забрали, а расписаться? Мне без подписи уходить нельзя.":[`Sasha, you took the box, but what about signing for it? I can't leave without a signature.`,`Sasha, se llevó la caja, ¿y la firma? Sin firma no puedo irme.`],"Саш, вы коробку не забрали. Так тут и лежит.":[`Sasha, you didn't take the box. It's still sitting out here.`,`Sasha, no recogió la caja. Aquí sigue.`],"Уходите, я звоню в полицию":[`Go away, I'm calling the police`,`Váyase, estoy llamando a la policía`],"Уходите, я звоню в полицию.":[`Go away, I'm calling the police.`,`Váyase, estoy llamando a la policía.`],Молчать:[`Say nothing`,`No decir nada`],"Звоните, конечно. Я тут постою.":[`Sure, call them. I'll just stand here.`,`Llame, claro. Yo me quedo aquí.`],"Ну я же слышу, что вы дома.":[`Come on, I can hear you in there.`,`Vamos, si oigo que está en casa.`],"Саша, забыла сказать: прошлый жилец второй ключ так и не вернул. Закрывайтесь на засов":[`Sasha, I forgot to mention: the last tenant never returned the second key. Use the bolt`,`Sasha, olvidé decirle que el inquilino anterior nunca devolvió la segunda llave. Eche el cerrojo`],"Задвинуть засов":[`Slide the bolt shut`,`Echar el cerrojo`],"Отодвинуть засов":[`Slide the bolt open`,`Abrir el cerrojo`],"А, засов. Молодец.":[`Ah, the bolt. Well done.`,`Ah, el cerrojo. Bien hecho.`],"Ничего. Я подожду.":[`That's all right. I'll wait.`,`No importa. Esperaré.`],"Ушёл.":[`He's gone.`,`Se fue.`],"Лампа погасла. Ничего не видно.":[`The light went out. I can't see anything.`,`La lámpara se apagó. No se ve nada.`],"Засов был на двери все четыре дня.":[`The bolt had been on the door all four days.`,`El cerrojo estuvo en la puerta los cuatro días.`],"Его нужно было просто задвинуть.":[`It only had to be slid shut.`,`Solo había que echarlo.`],"Это не с лестницы.":[`That didn't come from the stairs.`,`Eso no viene de la escalera.`],"Проверить комнату":[`Check the living room`,`Revisar la sala`],"Не горит.":[`It won't turn on.`,`No enciende.`],"Зажечь свет в прихожей":[`Turn on the hallway light`,`Encender la luz del recibidor`],"Погасить свет в прихожей":[`Turn off the hallway light`,`Apagar la luz del recibidor`],"Зажечь свет на кухне":[`Turn on the kitchen light`,`Encender la luz de la cocina`],"Погасить свет на кухне":[`Turn off the kitchen light`,`Apagar la luz de la cocina`],"Зажечь свет в комнате":[`Turn on the living room light`,`Encender la luz de la sala`],"Погасить свет в комнате":[`Turn off the living room light`,`Apagar la luz de la sala`],"Зажечь свет в ванной":[`Turn on the bathroom light`,`Encender la luz del baño`],"Погасить свет в ванной":[`Turn off the bathroom light`,`Apagar la luz del baño`],"Света нет.":[`No power.`,`No hay luz.`],"Включить телевизор":[`Turn on the TV`,`Encender el televisor`],"Выключить телевизор":[`Turn off the TV`,`Apagar el televisor`],"Антенну так и не подключили.":[`They never hooked up the antenna.`,`Nunca conectaron la antena.`],"Открыть кран":[`Turn on the tap`,`Abrir el grifo`],"Закрыть кран":[`Turn off the tap`,`Cerrar el grifo`],"Открыть холодильник":[`Open the fridge`,`Abrir el refrigerador`],"Закрыть холодильник":[`Close the fridge`,`Cerrar el refrigerador`],"Посмотреть в зеркало":[`Look in the mirror`,`Mirarse al espejo`],"Вид уставший.":[`I look tired.`,`Tengo cara de cansancio.`],"За спиной только пальто.":[`Nothing behind me but coats.`,`Detrás de mí solo hay abrigos.`],"Зеркало старое, всё в пятнах.":[`An old mirror, covered in spots.`,`Un espejo viejo, lleno de manchas.`],"Осмотреть коробки":[`Look at the boxes`,`Mirar las cajas`],"Вещи прошлого жильца. Хозяйка обещала, что он их заберёт.":[`The last tenant's things. The landlady promised he'd pick them up.`,`Cosas del inquilino anterior. La dueña prometió que vendría por ellas.`],"Сверху зимняя шапка и зарядка от телефона. Кто уезжает без зарядки?":[`A winter hat and a phone charger on top. Who moves out without their charger?`,`Encima hay un gorro de invierno y un cargador de teléfono. ¿Quién se muda sin su cargador?`],"Осмотреть постель":[`Look at the bed`,`Mirar la cama`],"Спальни здесь нет, комната одна. Сплю на диване.":[`No bedroom here, just the one room. I sleep on the couch.`,`Aquí no hay dormitorio, solo un cuarto. Duermo en el sofá.`],"Ложиться ещё рано. Сначала ужин.":[`Too early for bed. Dinner first.`,`Aún es temprano para acostarse. Primero la cena.`],"Потрогать ковёр":[`Touch the rug`,`Tocar la alfombra`],"Ковёр на стене. От него пахнет чужим домом.":[`A rug on the wall. It smells like someone else's home.`,`Una alfombra en la pared. Huele a casa ajena.`],"Под ним стена холодная.":[`The wall behind it is cold.`,`Detrás, la pared está fría.`],"Осмотреть плиту":[`Look at the stove`,`Mirar la cocina de gas`],"Газ перекрыт. Хватит и микроволновки.":[`The gas is shut off. The microwave will do.`,`El gas está cortado. Con el microondas basta.`],"Напротив такой же дом. Почти все спят.":[`An identical building across the way. Almost everyone is asleep.`,`Enfrente hay un edificio igual. Casi todos duermen.`],"Двор пустой. Снег идёт с обеда.":[`The courtyard is empty. It's been snowing since noon.`,`El patio está vacío. Nieva desde el mediodía.`],Прислушаться:[`Listen`,`Escuchar`],"Телевизор за дверью бубнит круглые сутки.":[`The TV behind this door mumbles day and night.`,`Tras esta puerta el televisor murmura día y noche.`],"Ни разу не видно, кто там живёт.":[`I've never seen who lives there.`,`Nunca he visto quién vive ahí.`],"Тихо. Хозяйка говорила, квартира пустует.":[`Quiet. The landlady said it's vacant.`,`Silencio. La dueña dijo que está vacío.`],"Прочитать объявление":[`Read the notice`,`Leer el aviso`],"«Уважаемые жильцы! Закрывайте дверь подъезда».":[`“Dear residents! Keep the entrance door closed.”`,`«Estimados vecinos: cierren la puerta de la entrada».`],"Вызвать лифт":[`Call the elevator`,`Llamar al ascensor`],"Ехать некуда. Мусоропровод рядом, полэтажа вниз.":[`No need. The garbage chute is just half a floor down.`,`No hace falta. El conducto de basura está medio piso más abajo.`],"Два чужих пальто. Их тоже никто не забрал.":[`Two coats that aren't mine. Nobody came back for them either.`,`Dos abrigos ajenos. Tampoco vino nadie por ellos.`],"Вы написали в службу 112. Что случилось?":[`You have reached 112. What is your emergency?`,`Ha escrito al servicio 112. ¿Cuál es su emergencia?`],"В квартире чужой, я внутри. Лесная 14, кв. 47":[`There's a stranger in my apartment and I'm inside. 14 Lesnaya St., apt. 47`,`Hay un extraño en mi apartamento y yo estoy dentro. Lesnaya 14, apto. 47`],"Свет погас, по квартире кто-то ходит. Лесная 14, кв. 47":[`The lights went out and someone is walking around my apartment. 14 Lesnaya St., apt. 47`,`Se fue la luz y alguien camina por mi apartamento. Lesnaya 14, apto. 47`],"В шкафу дыра к соседям, ко мне влезли через неё. Лесная 14, кв. 47":[`There is a hole to the next apartment in my wardrobe. Someone climbed in through it. 14 Lesnaya St., apt. 47`,`En mi armario hay un agujero al apartamento de al lado. Alguien entró por ahí. Lesnaya 14, apto. 47`],"Заявка 4471 принята, наряд выехал":[`Case 4471 opened, officers are on the way`,`Caso 4471 registrado, la patrulla va en camino`],"Закройтесь и ждите. Сотрудники назовут номер заявки. Без номера никому не открывайте":[`Lock yourself in and wait. The officers will tell you the case number. Do not open to anyone without it`,`Enciérrese y espere. Los agentes le dirán el número de caso. No abra a nadie que no lo diga`],"Заявка 4471 принята, наряд выехал. Закройтесь и ждите. Сотрудники назовут номер заявки. Без номера никому не открывайте":[`Case 4471 opened, officers are on the way. Lock yourself in and wait. The officers will tell you the case number. Do not open to anyone without it`,`Caso 4471 registrado, la patrulla va en camino. Enciérrese y espere. Los agentes le dirán el número de caso. No abra a nadie que no lo diga`],"Свет отключили. Щиток в подъезде.":[`Power's out. The breaker is on the stairs.`,`Se fue la luz. El cuadro está en la escalera.`],"Осмотреть шкаф. Фонарик: F":[`Look at the wardrobe. Flashlight: F`,`Revisar el armario. Linterna: F`],"Задней стенки нет. За ней прихожая сорок шестой.":[`There's no back panel. Behind it is the hallway of forty-six.`,`No tiene fondo. Detrás está el recibidor del cuarenta y seis.`],"Он здесь.":[`He's in here.`,`Está aquí.`],"Он на кухне.":[`He's in the kitchen.`,`Está en la cocina.`],"в 46 с лета никто не живёт, а телевизор орёт. это вообще нормально?":[`nobody's lived in 46 since summer but the tv is blasting. is that normal?`,`en el 46 no vive nadie desde el verano y la tele está a todo volumen. es normal eso?`],"Уйти из квартиры или закрыться в ванной. Shift: быстрее":[`Leave the apartment or lock yourself in the bathroom. Shift: faster`,`Salir del apartamento o encerrarse en el baño. Shift: más rápido`],"Шкаф был заперт изнутри.":[`The wardrobe was locked from the inside.`,`El armario estaba cerrado por dentro.`],"Четыре ночи подряд он приходил и ждал, пока погаснет свет.":[`Four nights in a row he came and waited for the lights to go out.`,`Cuatro noches seguidas vino y esperó a que se apagara la luz.`],"Засов.":[`The bolt.`,`El cerrojo.`],"Отодвинуть щеколду":[`Slide the latch open`,`Abrir el pestillo`],"Задвинуть щеколду":[`Slide the latch shut`,`Echar el pestillo`],"Бежать вниз. Shift: быстрее":[`Run downstairs. Shift: faster`,`Correr hacia abajo. Shift: más rápido`],Постучать:[`Knock`,`Tocar a la puerta`],"Там пусто.":[`There's no one in there.`,`Ahí no hay nadie.`],"Не едет. Опять застрял на третьем.":[`It's not coming. Stuck on three again.`,`No viene. Otra vez atascado en el tercero.`],"Нажать кнопку":[`Press the button`,`Pulsar el botón`],"Кто там бегает? Я полицию вызвала!":[`Who's running out there? I've called the police!`,`¿Quién corre ahí fuera? ¡Ya llamé a la policía!`],"Голос за дверью":[`Voice behind the door`,`Voz tras la puerta`],"Кнопка справа от двери":[`The button is to the right of the door`,`El botón está a la derecha de la puerta`],"Шаги. Сверху.":[`Footsteps. Above me.`,`Pasos. Arriba.`],"Весь подъезд слышал, как кто-то бежал по лестнице.":[`The whole building heard someone running down the stairs.`,`Todo el edificio oyó a alguien correr por la escalera.`],"Никто не открыл.":[`No one opened their door.`,`Nadie abrió.`],"В чате утром спросили, нельзя ли потише.":[`In the morning, someone in the chat asked to keep the noise down.`,`Por la mañana, en el chat pidieron hacer menos ruido.`],"Откройте! Пожалуйста!":[`Open up! Please!`,`¡Abra! ¡Por favor!`],"Жёлтая куртка на крючке.":[`A yellow jacket on the hook.`,`Una chaqueta amarilla en el gancho.`],"Заходите, Саша. Тут ближе.":[`Come in, Sasha. It's shorter this way.`,`Pase, Sasha. Por aquí es más corto.`],"В сорок шестой с лета никто не живёт.":[`No one has lived in forty-six since summer.`,`En el cuarenta y seis no vive nadie desde el verano.`],"Телевизор включают, чтобы не было слышно шагов.":[`They keep the TV on so no one hears the footsteps.`,`Dejan el televisor encendido para que no se oigan los pasos.`],"За мной никто не вышел.":[`No one followed me out.`,`Nadie salió detrás de mí.`],"Посмотреть на свои окна, восьмой этаж":[`Look up at your windows, eighth floor`,`Mirar las ventanas de casa, octavo piso`],"Наверху зажёгся свет.":[`A light just came on up there.`,`Se encendió una luz arriba.`],"Это моя кухня.":[`That's my kitchen.`,`Esa es mi cocina.`],"Саша, вы дверь не закрыли. Ничего, мы закрыли":[`Sasha, you left your door open. Don't worry, we closed it`,`Sasha, dejó la puerta abierta. No se preocupe, ya la cerramos`],"Полиция приехала через двадцать минут.":[`The police arrived twenty minutes later.`,`La policía llegó veinte minutos después.`],"Квартира пустая, шкаф заперт, вещей моих нет.":[`The apartment was empty, the wardrobe locked, my things gone.`,`El apartamento, vacío. El armario, cerrado. Mis cosas no estaban.`],"Номер Тамары Ильиничны не обслуживается.":[`Tamara Ilyinichna's number is no longer in service.`,`El número de Tamara Ilyínichna ya no existe.`],"Он за дверью.":[`He's outside the door.`,`Está detrás de la puerta.`],"Засов. Он открыл ему дверь.":[`The bolt. He's letting the other one in.`,`El cerrojo. Le abrió la puerta al otro.`],"Ну вот, Саш. Теперь вы закрылись как надо.":[`There you go, Sasha. Now you've locked yourself in properly.`,`Eso es, Sasha. Ahora sí se encerró como es debido.`],"Написать в 112: Tab":[`Text 112: Tab`,`Escribir al 112: Tab`],"Вы не спешите. Я не тороплюсь.":[`Take your time. I'm in no hurry.`,`Tómese su tiempo. Yo no tengo prisa.`],"Тут стены тонкие. Мы вас четыре дня слушали.":[`The walls are thin here. We've been listening to you for four days.`,`Aquí las paredes son finas. Llevamos cuatro días oyendo todo lo que hace.`],"Вы, кстати, во сне разговариваете.":[`You talk in your sleep, by the way.`,`Por cierto, usted habla en sueños.`],"Саша, я вызвала полицию! Номер заявки 4471, они его назовут. Без номера никому не открывайте":[`Sasha, I called the police! The case number is 4471, they'll say it. Don't open to anyone without it`,`Sasha, ¡llamé a la policía! El número de caso es 4471, ellos se lo dirán. No abra a nadie que no lo diga`],"А кому вы там пишете?":[`And who's that you're texting in there?`,`¿Y a quién le escribe ahí dentro?`],"Саша, вы спрашивали или нет, но я скажу. В сентябре из 47 пропал жилец. Вещи остались, хозяйка всем говорит, что съехал":[`Sasha, whether you asked or not, I'll tell you. In September the tenant from 47 disappeared. His things are still there, and the landlady tells everyone he moved out`,`Sasha, haya preguntado o no, se lo cuento. En septiembre desapareció el inquilino del 47. Sus cosas siguen ahí, y la dueña les dice a todos que se mudó`],"Тихо.":[`Quiet.`,`Silencio.`],"Полиция. Откройте, они ушли.":[`Police. Open up, they're gone.`,`Policía. Abra, ya se fueron.`],"Сейчас открою":[`I'll open up`,`Ya abro`],"Сейчас открою.":[`I'll open up.`,`Ya abro.`],"Назовите номер заявки":[`Tell me the case number`,`Dígame el número de caso`],"Назовите номер заявки.":[`Tell me the case number.`,`Dígame el número de caso.`],"Отодвинуть щеколду и открыть":[`Slide the latch open, then open the door`,`Abrir el pestillo y luego la puerta`],"Надо же, догадались.":[`Well, look at that. You figured it out.`,`Vaya, se dio cuenta.`],"Не открывает.":[`Won't open.`,`No abre.`],"Задвинуть щеколду!":[`Slide the latch shut!`,`¡Echar el pestillo!`],"Сирена.":[`A siren.`,`Una sirena.`],"Ладно, Саш. В другой раз.":[`All right, Sasha. Another time.`,`Bueno, Sasha. Otra vez será.`],"Ушли не на лестницу.":[`They didn't take the stairs.`,`No se fueron por la escalera.`],"Вижу машину у подъезда, поднимаются к вам":[`I see the patrol car at the entrance, they're coming up to you`,`Veo la patrulla en la entrada, ya suben a su piso`],"Наряд у вашей двери":[`The officers are at your door`,`La patrulla está en su puerta`],"Полиция. Заявка 4471. Есть кто живой?":[`Police. Case 4471. Is anyone in there?`,`Policía. Caso 4471. ¿Hay alguien ahí?`],"Голос в прихожей":[`Voice in the hallway`,`Voz en el recibidor`],"Настоящий наряд приехал через шесть минут.":[`The real officers arrived six minutes later.`,`La verdadera patrulla llegó seis minutos después.`],"Дверь им никто не открыл.":[`No one opened the door for them.`,`Nadie les abrió la puerta.`],"Щеколда была на двух шурупах.":[`The latch was held on by two screws.`,`El pestillo estaba sujeto con dos tornillos.`],"Её ставил прошлый жилец.":[`The last tenant had put it in.`,`Lo había puesto el inquilino anterior.`],"Щеколда держала.":[`The latch was holding.`,`El pestillo aguantaba.`],"Выйти в прихожую":[`Go out into the hallway`,`Salir al recibidor`],"Выходите спокойно. Здесь больше никого.":[`You can come out. There's no one else here.`,`Salga con calma. Aquí ya no hay nadie más.`],"Шкаф отодвинули. За ним пролом в сорок шестую.":[`They moved the wardrobe. Behind it was a hole into forty-six.`,`Movieron el armario. Detrás había un boquete que daba al cuarenta y seis.`],"Там нашли матрас, телевизор и ключи от семи квартир.":[`Inside they found a mattress, a TV and the keys to seven apartments.`,`Allí encontraron un colchón, un televisor y las llaves de siete apartamentos.`],"Хозяйка на звонки больше не отвечает.":[`The landlady no longer answers her phone.`,`La dueña ya no contesta el teléfono.`]},c2=[[`ru`,`Русский`],[`en`,`English`],[`es`,`Español`]],l2=`kv47.lang`,u2=e=>c2.find(([t])=>t===e)?.[0]??null,d2=function(){let e=u2(localStorage.getItem(l2));if(e)return e;for(let e of navigator.languages??[navigator.language]){let t=u2(e.slice(0,2).toLowerCase());if(t)return t}return`en`}();function q(e,...t){let n=d2===`ru`?e:s2[e]?.[d2===`en`?0:1]??e;return t.reduce((e,t)=>e.replace(`{}`,String(t)),n)}var f2=()=>d2;function p2(e){d2=e,localStorage.setItem(l2,e),m2()}function m2(){document.documentElement.lang=d2,document.title=q(`Квартира 47`)}m2();var h2={door:{title:`Дверь открыта`,good:!1},caught:{title:`Не один`,good:!1},neighbour:{title:`Сосед`,good:!1},fake:{title:`Полиция`,good:!1},yard:{title:`Двор`,good:!0},morning:{title:`Заявка 4471`,good:!0}};async function g2(e,t,n){e.player.mode=`off`,e.phone.toggle(!1),e.objective(null),e.hold(null),e.hud.subtitle(null),e.hud.playing(!1),e.drone?.level(0,1),e.music.stop(1.5),await e.wait(2),e.music.finale(h2[t].good?`safe`:`lost`,.8),e.hud.card(n,3),await e.wait(n.length*3+4),e.hud.card(null),e.finish(t)}function J(e,t,n=`div`){let r=document.createElement(n);return r.className=e,t.append(r),r}var _2=(e,t)=>e.classList.toggle(`hidden`,!t),v2=class{root;dot;promptEl;objectiveEl;subtitleEl;choicesEl;bannerEl;cardEl;dragEl;menuEl;promptText=``;dragText=null;objT=0;bannerT=0;pick=null;count=0;objectiveText=``;said=[null];constructor(e){this.root=e,this.dot=J(`dot`,e),this.promptEl=J(`prompt hidden`,e),this.objectiveEl=J(`objective faded`,e),this.subtitleEl=J(`subtitle hidden`,e),this.choicesEl=J(`choices hidden`,e),this.bannerEl=J(`banner hidden`,e),this.cardEl=J(`card hidden`,e),this.dragEl=J(`drag hidden`,e),this.menuEl=J(`menu hidden`,e),this.relang()}relang(){this.dragHint(this.dragText),this.objectiveEl.textContent=q(this.objectiveEl.dataset.ru??``),this.subtitle(...this.said),this.hideBanner()}playing(e){_2(this.dot,e),e||(this.prompt(null),this.dragHint(null))}dragHint(e){this.dragText=e,this.dragEl.textContent=q(e??``),_2(this.dragEl,!!e)}prompt(e){let t=e??``;t!==this.promptText&&(this.promptText=t,this.dot.classList.toggle(`on`,!!t),_2(this.promptEl,!!t),this.promptEl.dataset.ru=t,t&&(this.promptEl.innerHTML=`<kbd>E</kbd>`,this.promptEl.append(q(t))))}objective(e){this.objectiveText=e??``,e&&(this.objectiveEl.dataset.ru=e,this.objectiveEl.textContent=q(e)),this.objT=e?9:0,this.objectiveEl.classList.toggle(`faded`,!e)}remind(){this.objectiveText&&(this.objT=5,this.objectiveEl.classList.remove(`faded`))}subtitle(e,t){this.said=[e,t],_2(this.subtitleEl,!!e),e&&(this.subtitleEl.textContent=``,t&&(J(``,this.subtitleEl,`b`).textContent=q(t)),this.subtitleEl.append(q(e)))}banner(e,t){this.bannerEl.textContent=``,J(``,this.bannerEl,`strong`).textContent=e,this.bannerEl.append(q(t)),J(``,this.bannerEl,`small`).textContent=q(`Tab: открыть телефон`),_2(this.bannerEl,!0),this.bannerT=6.5}hideBanner(){this.bannerT=0,_2(this.bannerEl,!1)}choose(e){return this.choicesEl.textContent=``,e.forEach((e,t)=>{let n=J(``,this.choicesEl);J(``,n,`kbd`).textContent=String(t+1),n.append(q(e))}),this.count=e.length,_2(this.choicesEl,!0),new Promise(e=>this.pick=e)}dismiss(){this.pick=null,_2(this.choicesEl,!1)}digit(e){if(!this.pick||e<1||e>this.count)return!1;let t=this.pick;return this.pick=null,_2(this.choicesEl,!1),t(e-1),!0}card(e,t=1.6){_2(this.cardEl,!!e),this.cardEl.textContent=``,e?.forEach((e,n)=>{let r=J(``,this.cardEl,`p`);r.textContent=q(e),r.style.animationDelay=`${n*t}s`})}update(e){this.objT>0&&(this.objT-=e)<=0&&this.objectiveEl.classList.add(`faded`),this.bannerT>0&&(this.bannerT-=e)<=0&&_2(this.bannerEl,!1)}menu(e){if(_2(this.menuEl,!!e),this.objectiveEl.classList.toggle(`off`,!!e),!e)return;let t=this.menuEl;if(t.textContent=``,J(``,t,`h1`).textContent=q(e.title),J(``,t,`h2`).textContent=q(e.sub),e.goal!==void 0){let n=J(`goal`,t);J(``,n,`b`).textContent=q(`Цель`),J(``,n,`span`).textContent=q(e.goal??`Пока нет. Осмотритесь и прислушайтесь.`)}for(let[n,r]of e.items){let e=J(``,t,`button`);e.textContent=q(n),e.onclick=e=>{e.stopPropagation(),r()}}if(e.endings?.length){let n=J(`endings`,t),r=Object.keys(h2);J(``,n,`b`).textContent=q(`Концовки: {} из {}`,e.endings.length,r.length);for(let t of r){let r=e.endings.includes(t);J(r?`got`:``,n,`span`).textContent=q(r?h2[t].title:`не найдена`)}}let n=e.settings;if(!n)return;let r=J(`opts`,t),i=(t,i,a,o,s)=>{let c=J(``,r,`label`);c.textContent=q(t);let l=J(``,r,`input`);l.type=`range`,l.id=`opt-${i}`,c.htmlFor=l.id,l.min=String(a),l.max=String(o),l.step=String(s),l.value=String(n[i]),l.oninput=()=>{n[i]=Number(l.value),e.onSettings?.(n)}};J(``,r,`span`).textContent=q(`Язык`);let a=J(`langs`,r);for(let[t,n]of c2){let r=J(t===f2()?`on`:``,a,`button`);r.textContent=n,r.lang=t,r.onclick=n=>{n.stopPropagation(),p2(t),this.relang(),e.onLang?.()}}i(`Чувствительность мыши`,`sens`,.3,2.5,.05),i(`Громкость`,`volume`,0,1,.02),i(`Музыка`,`music`,0,1,.02),i(`Плёнка`,`vhs`,0,1,.05),i(`Чёткость картинки`,`lines`,360,1080,60);let o=J(`keys`,t);for(let[e,t]of[[`WASD`,`идти`],[`Shift`,`быстрее`],[`E`,`взять, открыть, нажать`],[`Tab`,`телефон`],[`F`,`фонарик`],[`ПКМ`,`всмотреться`],[`Esc`,`пауза`]])J(``,o,`kbd`).textContent=q(e),J(``,o,`span`).textContent=q(t)}},y2=class{isOpen=!1;clock=`23:07`;current=`dima`;onNotify=()=>{};onToggle=()=>{};root;latest=null;logEl=document.createElement(`div`);drawn=null;chats={dima:this.chat(`Дима`,`Дима`,`был недавно`),owner:this.chat(`Хозяйка`,`Тамара Ильинична`,`хозяйка квартиры`),house:this.chat(`Дом`,`Подъезд 3`,`61 участник`),sos:{...this.chat(`112`,`Служба 112`,`экстренные службы`),hidden:!0}};constructor(e){this.root=J(`phone down`,e);let t=(e,t,n,r,i=!1)=>this.chats[e].log.push({time:t,text:n,author:r,me:i});t(`dima`,`вс`,`диван дотащили, спина отвалилась`),t(`dima`,`вс`,`С меня пицца`,void 0,!0),t(`owner`,`пн`,`Саша, показания счётчиков до 25 числа`),t(`owner`,`пн`,`И нижний замок заедает. На ночь закрывайтесь на засов`),t(`owner`,`пн`,`Хорошо, спасибо`,void 0,!0),t(`house`,`вчера`,`Лифт опять застревает на третьем`,`Людмила, 31`),t(`house`,`вчера`,`он с 86 года застревает`,`Олег, 52`),t(`house`,`18:20`,`На восьмом лампа мигает, вызвала электрика`,`Марина, 44`),this.render()}chat(e,t,n){return{tab:e,name:t,status:n,log:[],unread:0,typing:null,replies:null}}toggle(e=!this.isOpen){e!==this.isOpen&&(this.isOpen=e,this.root.classList.toggle(`down`,!e),e&&(this.latest&&(this.current=this.latest),this.latest=null,this.render()),this.onToggle(e))}get ids(){return Object.keys(this.chats).filter(e=>!this.chats[e].hidden)}reveal(e,t){let n=this.chats[e];n.hidden=!1,n.log.push({text:t,time:this.clock}),this.isOpen?this.current=e:this.latest=e,this.render()}aim(e){this.isOpen?this.current=e:this.latest=e,this.render()}shift(e){let t=this.ids;this.current=t[(t.indexOf(this.current)+e+t.length)%t.length],this.render()}scroll(e){this.logEl.scrollTop+=e,this.edge()}edge(){this.logEl.classList.toggle(`more`,this.logEl.scrollTop>4)}digit(e){let t=this.chats[this.current].replies;!t||e<1||e>t.options.length||(this.chats[this.current].replies=null,t.resolve(e-1),this.render())}receive(e,t,n){let r=this.chats[e];r.typing=null,r.log.push({text:t,author:n,time:this.clock}),this.isOpen&&this.current===e||(r.unread++,this.latest=e),this.onNotify(n?`${q(r.name)} · ${q(n)}`:q(r.name),t),this.render()}send(e,t){this.chats[e].log.push({text:t,me:!0,time:this.clock}),this.render()}typing(e,t){this.chats[e].typing=t,this.render()}ask(e,t){return new Promise(n=>{this.chats[e].replies={options:t,resolve:n},this.render()})}dropReplies(e){this.chats[e].replies=null,this.render()}read(e){return this.chats[e].unread===0}render(){let e=this.chats[this.current];this.isOpen&&(e.unread=0);let t=this.root,n=this.logEl,r=this.isOpen&&this.drawn===this.current&&n.scrollHeight-n.clientHeight-n.scrollTop>30?n.scrollTop:null;this.drawn=this.current,t.textContent=``;let i=J(`bar`,t);J(``,i,`span`).textContent=this.clock,J(``,i,`span`).textContent=`38%`;let a=J(`tabs`,t);for(let e of this.ids){let t=J(e===this.current?`tab on`:`tab`,a);t.textContent=q(this.chats[e].tab),this.chats[e].unread&&(J(``,t,`i`).textContent=String(this.chats[e].unread))}let o=J(`name`,t);o.textContent=q(e.name),J(``,o,`span`).textContent=q(e.status),this.logEl=J(`log`,t);let s=``;for(let t of e.log){let e=J(t.me?`msg me`:`msg`,this.logEl);t.author&&t.author!==s&&(J(``,e,`b`).textContent=q(t.author)),s=t.me?``:t.author??``,e.append(q(t.text)),J(``,e,`time`).textContent=q(t.time)}if(e.typing&&(J(`typing`,this.logEl).textContent=q(`{} печатает…`,q(e.typing))),e.replies){let n=J(`reply`,t);e.replies.options.forEach((e,t)=>{let r=J(``,n);J(``,r,`kbd`).textContent=String(t+1),r.append(q(e))})}let c=J(`keys`,t);c.textContent=q(`A и D: чаты · Tab: убрать`),this.logEl.scrollHeight>this.logEl.clientHeight+4&&(c.textContent=q(`Колёсико: листать · A и D: чаты · Tab: убрать`)),this.logEl.scrollTop=r??this.logEl.scrollHeight,this.edge()}},b2=class e extends G{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new W(8355711):new W(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new wo,d=new V,f=new V,p=new V,m=new sr,h=new V(0,0,-1),_=new nr,v=new V,y=new V,b=new nr,x=new sr,S=new ir(a,o,{samples:l,type:g}),C=new Td({name:c.name===void 0?`unspecified`:c.name,uniforms:Sd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(b)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let g=n.viewport;g!==void 0&&e.state.viewport(g),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};b2.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var x2={name:`Mirror`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
uniform mat4 textureMatrix;
varying vec4 vAt;
varying vec2 vUv;
void main() {
  vUv = uv;
  vAt = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,fragmentShader:`
uniform vec3 color;
uniform sampler2D tDiffuse;
varying vec4 vAt;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  vec2 at = vAt.xy / vAt.w;
  vec2 d = vec2(0.0011, 0.0019);
  vec3 c = texture2D(tDiffuse, at).rgb * 0.4;
  c += (texture2D(tDiffuse, at + d).rgb + texture2D(tDiffuse, at - d).rgb + texture2D(tDiffuse, at + vec2(d.x, -d.y)).rgb + texture2D(tDiffuse, at + vec2(-d.x, d.y)).rgb) * 0.15;
  vec2 e = min(vUv, 1.0 - vUv);
  float rot = noise(vUv * vec2(9.0, 17.0)) * 0.6 + noise(vUv * vec2(27.0, 51.0)) * 0.4;
  float edge = smoothstep(0.09, 0.0, min(e.x, e.y * 1.8) - (rot - 0.55) * 0.16);
  float spots = smoothstep(0.78, 0.9, noise(vUv * vec2(38.0, 80.0) + 7.0)) * smoothstep(0.34, 0.06, min(e.x, e.y));
  c *= color * (0.9 + 0.1 * rot);
  gl_FragColor = vec4(mix(c, c * 0.12 + vec3(0.004, 0.003, 0.002), clamp(edge * 0.85 + spots * 0.5, 0.0, 1.0)), 1.0);
}`},S2=!1;function C2(e,t,n,r,i,a){let o=new b2(new pd(e,t),{color:0xc4c6ba,textureWidth:640,textureHeight:360,clipBias:.002,multisample:2,shader:x2});o.position.set(n,r,i),o.rotation.y=-Math.PI/2;let s=o.onBeforeRender,c=new V,l=0,u=0;return o.onBeforeRender=function(...e){if(S2)return;if(c.setFromMatrixPosition(e[2].matrixWorld),c.x<a.x){let e=c.z+(i-c.z)*(a.x-c.x)/(n-c.x);if(e<a.z0-.2||e>a.z1+.2)return}let t=c.distanceTo(o.position);if(t>9)return;let r=performance.now();if(r-u<100&&l++<(t>3.5?3:1))return;u=r,l=0;let d=o.getReflectionCamera(e[2]);d.layers.set(0),d.layers.enable(1),S2=!0,s.apply(this,e),S2=!1},o}function w2(e,t,n,r,i){let a=[],o=e;for(let e of[...i].sort((e,t)=>e.a0-t.a0))e.a0>o&&a.push([o,e.a0,n,r]),e.y0>n&&a.push([e.a0,e.a1,n,e.y0]),e.y1<r&&a.push([e.a0,e.a1,e.y1,r]),o=e.a1;return o<t&&a.push([o,t,n,r]),a}function T2(e,t,n){let r=new al(e,t,n),i=r.attributes.uv,a=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=e*4;t<e*4+4;t++)i.setXY(t,i.getX(t)*a[e][0],i.getY(t)*a[e][1]);return r}var E2=class{root;colliders;constructor(e,t){this.root=e,this.colliders=t}add(e,t=this.root){return e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t.add(e),e}box(e,t,n,r,i,a,o,s){let c=new G(T2(t-e,r-n,a-i),o);return c.position.set((e+t)/2,(n+r)/2,(i+a)/2),this.add(c,s)}block(e,t,n,r){let i={x0:e,x1:t,z0:n,z1:r,active:!0};return this.colliders.push(i),i}solid(e,t,n,r,i,a,o){return this.block(e,t,i,a),this.box(e,t,n,r,i,a,o)}wall(e,t,n,r,i,a,o,s,c=[]){for(let[l,u,d,f]of w2(t,n,a,o,c)){let t=d<1.5&&f>.3;e===`x`?(this.box(l,u,d,f,r,i,s),t&&this.block(l,u,r,i)):(this.box(r,i,d,f,l,u,s),t&&this.block(r,i,l,u))}}skin(e,t,n,r,i,a=[],o=.004){let[s,c]=t===`n`||t===`s`?[e.x0,e.x1]:[e.z0,e.z1];for(let[l,u,d,f]of w2(s,c,n,r,a)){let n=new pd(u-l,f-d),r=(l+u)/2,a=(d+f)/2,s=n.attributes.uv,c=n.attributes.position,p=t===`s`||t===`w`?-1:1;for(let e=0;e<s.count;e++)s.setXY(e,r*p+c.getX(e),a+c.getY(e));let m=new G(n,i);t===`n`&&m.position.set(r,a,e.z0+o),t===`s`&&(m.position.set(r,a,e.z1-o),m.rotation.y=Math.PI),t===`w`&&(m.position.set(e.x0+o,a,r),m.rotation.y=Math.PI/2),t===`e`&&(m.position.set(e.x1-o,a,r),m.rotation.y=-Math.PI/2),m.receiveShadow=!0,this.root.add(m)}}floor(e,t,n,r=!0){let i=new pd(e.x1-e.x0,e.z1-e.z0),a=i.attributes.uv;for(let t=0;t<a.count;t++)a.setXY(t,a.getX(t)*(e.x1-e.x0),a.getY(t)*(e.z1-e.z0));let o=new G(i,n);return o.rotation.x=r?-Math.PI/2:Math.PI/2,o.position.set((e.x0+e.x1)/2,t,(e.z0+e.z1)/2),o.receiveShadow=!0,this.root.add(o),o}cylinder(e,t,n,r,i,a,o=10,s=i,c){let l=new G(new cl(s,i,n-t,o),a);return l.position.set(e,(t+n)/2,r),this.add(l,c)}hit(e,t,n,r,i,a,o,s=this.root){let c=new G(new al(n-t,i-r,o-a));return c.position.set((t+n)/2,(r+i)/2,(a+o)/2),c.visible=!1,c.userData.id=e,s.add(c),c}},e4=47,Y=()=>(e4=e4*1664525+0x3c6ef35f>>>0)/4294967296;function t4(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new tl(i);return a.colorSpace=ht,a.anisotropy=4,a.magFilter=o,r&&(a.wrapS=a.wrapT=or),a}function n4(e,t,n,r,i,a,o=1.6){for(let s=0;s<r;s++){e.fillStyle=Y()<.55?`rgba(0,0,0,${Y()*i})`:`rgba(255,245,225,${Y()*a})`;let r=.6+Y()*o;e.fillRect(Y()*t,Y()*n,r,r)}}function r4(e,t,n,r,i,a,o=40){for(let s=0;s<r;s++){let r=Y()*t,s=Y()*n,c=o*(.4+Y()),l=e.createRadialGradient(r,s,0,r,s,c);l.addColorStop(0,`rgba(${i},${a*Y()})`),l.addColorStop(1,`rgba(${i},0)`),e.fillStyle=l,e.fillRect(r-c,s-c,c*2,c*2)}}function i4(e,t,n,r={}){return e.repeat.set(1/t,1/n),new ef({map:e,roughness:.92,metalness:0,...r})}var X=(e,t=.85,n={})=>new ef({color:e,roughness:t,metalness:0,...n});function a4(e,t,n,r){return t4(256,512,(i,a,o)=>{if(i.fillStyle=e,i.fillRect(0,0,a,o),r===`stripe`){i.fillStyle=t;for(let e=0;e<a;e+=64)i.fillRect(e,0,26,o);i.fillStyle=n;for(let e=45;e<a;e+=64)for(let t=20;t<o;t+=64)for(let n=0;n<5;n++){let r=n/5*Math.PI*2;i.beginPath(),i.arc(e+Math.cos(r)*4.5,t+Math.sin(r)*4.5,3,0,7),i.fill()}}else if(r===`damask`){i.strokeStyle=t,i.fillStyle=n,i.lineWidth=3;for(let e=0;e<4;e++)for(let t=0;t<2;t++){let n=t*128+64+(e%2?64:0),r=e*128+64;for(let e of[0,-256]){i.beginPath(),i.ellipse(n+e,r,25,45,0,0,7),i.fill(),i.stroke();for(let t of[-1,1])i.beginPath(),i.moveTo(n+e,r+46),i.bezierCurveTo(n+e+t*46,r+30,n+e+t*44,r-24,n+e+t*12,r-46),i.stroke();i.beginPath(),i.ellipse(n+e,r,9,21,0,0,7),i.stroke()}}}else{i.fillStyle=t;for(let e=0;e<o;e+=32)for(let t=e/32%2?16:0;t<a;t+=32)i.fillRect(t+6,e+6,5,5);i.fillStyle=n;for(let e=0;e<o;e+=128)for(let t=0;t<a;t+=128)i.beginPath(),i.arc(t+74,e+60,9,0,7),i.fill()}r4(i,a,o,9,`66,44,18`,.2,80),n4(i,a,o,5e3,.09,.07),i.fillStyle=`rgba(40,25,10,.25)`,i.fillRect(0,0,1.5,o)})}function o4(e,t,n=0){return t4(256,256,(r,i,a)=>{r.fillStyle=e,r.fillRect(0,0,i,a),r.strokeStyle=t;for(let e=0;e<90;e++){r.globalAlpha=.05+Y()*.2,r.lineWidth=.6+Y()*1.6;let e=Y()*i;r.beginPath(),r.moveTo(e,0),r.bezierCurveTo(e+Y()*10-5,a*.3,e+Y()*12-6,a*.7,e+Y()*6-3,a),r.stroke()}if(r.globalAlpha=1,n){r.fillStyle=`rgba(0,0,0,.55)`;for(let e=0;e<n;e++)r.fillRect(e*i/n,0,1.6,a)}n4(r,i,a,900,.12,.05)})}function s4(){return t4(1024,512,(e,t,n)=>{e.fillStyle=`#0c0e13`,e.fillRect(0,0,t,n);let r=t/40,i=n/12;e.strokeStyle=`rgba(0,0,0,.7)`;for(let t=0;t<=40;t+=2)e.strokeRect(t*r,0,r*2,n);let a=[`#d8a45c`,`#e2bd7e`,`#c7823f`,`#8fa7c4`,`#d7cba2`];for(let t=0;t<12;t++)for(let n=0;n<40;n++){let o=Y()<.17;e.fillStyle=o?a[Math.floor(Y()*a.length)]:`#05070a`,e.globalAlpha=o?.45+Y()*.5:1,e.fillRect(n*r+r*.24,t*i+i*.26,r*.52,i*.46),e.globalAlpha=1,e.fillStyle=`rgba(5,6,9,.8)`,e.fillRect(n*r+r*.5,t*i+i*.26,1.4,i*.46),n%4==1&&(e.fillStyle=`#14161c`,e.fillRect(n*r+r*.1,t*i+i*.62,r*.85,i*.28))}},!1)}function c4(e,t,n,r,i,a){return t4(t,n,o=>{r&&(o.fillStyle=r,o.fillRect(0,0,t,n)),o.fillStyle=i,o.font=a,o.textAlign=`center`,o.textBaseline=`middle`,e.split(`
`).forEach((e,r,i)=>o.fillText(e,t/2,n/2+(r-(i.length-1)/2)*n*.42)),n4(o,t,n,260,.35,.05)},!1)}function l4(e){return t4(256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r);for(let e=-1;e<5;e++)for(let n=-1;n<5;n++){let r=n*64+(e%2?32:0),i=e*64,a=t.createRadialGradient(r+32,i+26,2,r+32,i+32,44);a.addColorStop(0,`rgba(255,220,180,.13)`),a.addColorStop(1,`rgba(0,0,0,.34)`),t.fillStyle=a,t.beginPath(),t.moveTo(r+32,i-32),t.lineTo(r+64,i+32),t.lineTo(r+32,i+96),t.lineTo(r,i+32),t.fill()}for(let e=0;e<5;e++)for(let n=0;n<5;n++)t.fillStyle=`#b08d4f`,t.beginPath(),t.arc(n*64+(e%2?32:0),e*64+32,2.6,0,7),t.fill();n4(t,n,r,1200,.18,.04)})}var u4=class{openAngle;closedCol;openCol;pivot=new U;angle=0;target=0;speed=2.4;shakeT=0;shakeA=0;constructor(e,t,n){this.openAngle=e,this.closedCol=t,this.openCol=n,this.sync()}get isOpen(){return this.target!==0}get isWide(){return Math.abs(this.target)>Math.abs(this.openAngle)*.45}open(e=1){this.target=this.openAngle*e,this.sync()}close(){this.target=0,this.sync()}snap(e){this.target=this.angle=this.openAngle*Number(e),this.pivot.rotation.y=this.angle,this.sync()}jiggle(e=.02,t=.35){this.shakeA=e,this.shakeT=t}sync(){let e=this.isWide;this.closedCol&&(this.closedCol.active=!e),this.openCol&&(this.openCol.active=e)}update(e){let t=this.pivot.rotation.y,n=this.target-this.angle,r=this.speed*e*Math.min(1,.25+Math.abs(n)*2.2);this.angle+=z.clamp(n,-r,r);let i=0;return this.shakeT>0&&(this.shakeT-=e,i=Math.abs(Math.sin(this.shakeT*46))*this.shakeA*Math.sign(this.openAngle)),this.pivot.rotation.y=this.angle+i,Math.abs(this.pivot.rotation.y-t)>1e-5}},d4=class{power;light;on=!0;flicker=0;k=1;hold=0;bulb=null;bulbColor=new W;constructor(e,t,n,r,i,a=!0){if(this.power=r,this.light=new mp(n,r,i,1.8),this.light.position.copy(t),a){let e=this.light.shadow;this.light.castShadow=!0,e.mapSize.set(512,512),e.camera.near=.08,e.bias=-.004,e.normalBias=.03,e.autoUpdate=!1,e.needsUpdate=!0}e.add(this.light)}glow(e,t){return this.bulb=new xs({color:t}),this.bulbColor.set(t),e.material=this.bulb,e.castShadow=!1,e}dirty(){this.light.castShadow&&(this.light.shadow.needsUpdate=!0)}set(e){this.on=e}get level(){return this.on?this.k:0}update(e){if(this.flicker>0){if(this.hold-=e,this.hold<=0){let e=Math.random()<this.flicker;this.k=e?Math.random()*.45:.85+Math.random()*.15,this.hold=e?.03+Math.random()*.09:.08+Math.random()*1.6*(1-this.flicker)}}else this.k=z.damp(this.k,1,12,e);let t=this.level;this.light.intensity=this.power*t,this.bulb?.color.copy(this.bulbColor).multiplyScalar(.06+t*1.9)}};function f4(e,t){let n=e.attributes.position;for(let e=0;e<n.count;e++){let[r,i,a]=[n.getX(e),n.getY(e),n.getZ(e)],o=Math.atan2(a,r),s=1+t*(Math.sin(i*13+o*3)*.5+Math.sin(i*21-o*4)*.35+Math.sin(o*7+i*6)*.4);n.setXYZ(e,r*s,i,a*s)}return e.computeVertexNormals(),e}var p4=class{group=new U;on=!1;k=0;t=0;map;jet;rings=[];constructor(e,t,n,r,i){this.map=t4(32,128,e=>{e.fillStyle=`#9fb4bd`,e.fillRect(0,0,32,128);for(let t=0;t<60;t++)e.fillStyle=`rgba(${t%3?`245,252,255`:`70,92,102`},${.15+Math.random()*.4})`,e.fillRect(Math.random()*32,Math.random()*128,1+Math.random()*2,10+Math.random()*40)});let a=(e,t)=>new ef({color:0xdcebf0,map:t??null,roughness:.12,metalness:.1,transparent:!0,opacity:e,depthWrite:!1}),o=t-n,s=new cl(.0095,.0065,o,10,1,!0);s.translate(0,-o/2,0),this.jet=new G(s,a(.78,this.map)),this.jet.position.y=t,this.group.add(this.jet);let c=(e,t,r,i)=>{let o=new G(e?new md(e,t,24):new sl(t,24),a(r));return o.rotation.x=-Math.PI/2,o.position.y=n+i,this.group.add(o),o};c(0,i,.3,.002),this.rings=[0,1,2].map(e=>c(.75,1,.5,.003+e*6e-4)),this.rings.forEach(e=>e.userData.max=i),this.group.position.set(e,0,r),this.group.visible=!1}update(e){if(this.k=z.clamp(this.k+(this.on?e:-e)*6,0,1),this.group.visible=this.k>0,!this.k)return;this.t+=e,this.map.offset.y=this.t*3.1%1;let t=Math.sin(this.t*31)*.05+Math.sin(this.t*53)*.04;this.jet.scale.set(this.k*(1+t),this.k,this.k*(1-t)),this.rings.forEach((e,t)=>{let n=(this.t*1.7+t/3)%1;e.scale.setScalar(.008+n*e.userData.max),e.material.opacity=.65*(1-n)*this.k})}},m4=class{group=new U;head=new U;torso=new U;t=Math.random()*10;headYaw=0;headPitch=0;pace=0;reach=0;phase=0;legs=[];arms=[];constructor(e=!1){let t=new ef({map:t4(128,128,t=>{t.fillStyle=e?`#1b1d22`:`#5b4920`,t.fillRect(0,0,128,128);for(let e=0;e<46;e++){t.strokeStyle=`rgba(${e%2?`14,9,2`:`150,122,66`},${.03+Math.random()*.08})`,t.lineWidth=2+Math.random()*7;let n=Math.random()*128;t.beginPath(),t.moveTo(n,0),t.bezierCurveTo(n+Math.random()*40-20,40,n+Math.random()*40-20,90,n,128),t.stroke()}for(let e=0;e<1500;e++)t.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,t.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}),roughness:.88,side:2}),n=X(1184535,.95),r=X(592139,.9),i=new xs({color:197379}),a=X(7692623,.8),o=new ef({roughness:.85,map:t4(128,128,e=>{e.fillStyle=`#7d6958`,e.fillRect(0,0,128,128);let t=e.createLinearGradient(0,48,0,76);t.addColorStop(0,`#050403`),t.addColorStop(1,`rgba(5,4,3,0)`),e.fillStyle=t,e.fillRect(0,0,128,80),e.fillStyle=`rgba(30,18,13,.55)`,e.fillRect(27,70,10,3),e.strokeStyle=`#241110`,e.lineWidth=1.7,e.beginPath(),e.moveTo(24,80),e.quadraticCurveTo(32,82.5,40,79),e.stroke(),e.fillStyle=`rgba(24,19,16,.4)`;for(let t=0;t<160;t++)e.fillRect(14+Math.random()*36,76+Math.random()*28,1,1)},!1)}),s=(e,t,n,r,i,a,o=1,s=1,c=1)=>{let l=new G(e,t);return l.position.set(n,r,i),l.scale.set(o,s,c),l.castShadow=l.receiveShadow=!0,a.add(l),l};for(let e of[-1,1]){let t=new U;t.position.set(e*.088,.9,0),s(f4(new cl(.078,.062,.86,10,8),.05),n,0,-.43,0,t),s(new al(.095,.08,.27),r,e*.007,-.86,.045,t),this.group.add(t),this.legs.push(t)}s(f4(new fd(new yl([[.188,-.14],[.196,-.05],[.19,.08],[.178,.2],[.184,.34],[.196,.46],[.19,.54],[.15,.605],[.095,.65],[.06,.69]].map(([e,t])=>new V(e,t,0))).getPoints(26).map(e=>new B(e.x,e.y)),24),.035),t,0,0,0,this.torso,1.04,1,.66),e||s(new fd([new B(.194,.27),new B(.196,.3)],24),X(9277318,.4,{emissive:1316114}),0,0,0,this.torso,1.05,1,.68);for(let e of[-1,1]){let n=new U;n.position.set(e*.168,.55,-.005),n.rotation.set(-.06,0,e*.12),s(new gd(.066,14,12),t,0,-.012,0,n,1,.92,1),s(f4(new cl(.061,.05,.31,12,8),.05),t,0,-.16,0,n);let r=new U;r.position.y=-.31,r.rotation.x=-.16,s(new gd(.051,10,8),t,0,0,0,r),s(f4(new cl(.051,.043,.28,12,8),.05),t,0,-.14,0,r),s(new gd(.036,8,7),a,0,-.31,.004,r,.7,1.35,1);for(let t=0;t<4;t++)s(new ol(.0085,.055,2,6),a,-e*.004,-.375,-.022+t*.016,r);n.add(r),this.torso.add(n),this.arms.push(n)}this.torso.position.y=.88,this.group.add(this.torso),s(new cl(.047,.055,.14,10),r,0,-.02,-.01,this.head),s(new gd(.09,20,16),o,0,.105,0,this.head,.84,1.22,.96);let c=(e,t,n)=>{let r=f4(new fd(new yl([[.15,-.13],[.118,-.06],[.108,0],[.119,.07],[.128,.13],[.12,.19],[.088,.24],[.04,.268],[.002,.272]].map(([t,n])=>new V(t*e,n,0))).getPoints(24).map(e=>new B(Math.max(0,e.x),e.y)),30,t,Math.PI*2-t*2),.03),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getY(e),n=z.smoothstep(t,.13,.25);i.setZ(e,i.getZ(e)+n*.05*(i.getZ(e)>-.02?1:.4)-(1-n)*.006)}return r.computeVertexNormals(),s(r,n,0,0,-.012,this.head,.92,1,1.06)};c(1,.62,t),c(.93,.5,i),s(f4(new _d(.088,.03,8,24),.05),t,0,-.065,.006,this.head,1.05,1,.7).rotation.x=Math.PI/2,this.head.position.set(0,1.56,.02),this.group.add(this.head),this.group.visible=!1}put(e,t,n,r=0){this.group.position.set(e,r,t),this.group.rotation.y=n,this.group.visible=!0}hide(){this.group.visible=!1,this.reach=0}update(e){if(!this.group.visible)return;this.t+=e,this.torso.scale.y=1+Math.sin(this.t*1.5)*.006,this.phase+=e*this.pace*4.4;let t=Math.min(1,this.pace*.8)*.55;for(let[e,n]of this.legs.entries())n.rotation.x=Math.sin(this.phase+e*Math.PI)*t;for(let[e,n]of this.arms.entries()){let r=e?1:-1;n.rotation.x=z.lerp(-.06-Math.sin(this.phase+e*Math.PI)*t*.6,-1.5,this.reach),n.rotation.z=r*z.lerp(.12,-.12,this.reach)}this.torso.position.y=.88-Math.abs(Math.sin(this.phase))*t*.05,this.group.rotation.z=Math.sin(this.t*.55)*.008,this.head.rotation.y=z.damp(this.head.rotation.y,this.headYaw,3,e),this.head.rotation.x=z.damp(this.head.rotation.x,this.headPitch,3,e)}},h4=1.6,g4=new W(.035,.038,.045),_4=class{group=new U;head=new U;torso=new U;legs=[];arms=[];grip=new U;real=null;glow;skins=new Map;carried=new Map;phase=0;yaw=0;t=0;constructor(){let e=new ef({map:t4(128,128,e=>{e.fillStyle=`#59636b`,e.fillRect(0,0,128,128);for(let t=0;t<128;t+=4)e.fillStyle=`rgba(18,22,28,${.16+Math.random()*.1})`,e.fillRect(t,0,1.6,128);for(let t=0;t<900;t++)e.fillStyle=`rgba(${t%2?`0,0,0`:`190,200,205`},${Math.random()*.12})`,e.fillRect(Math.random()*128,Math.random()*128,2,2)}),roughness:.95}),t=X(2304568,.95),n=X(2827811,.9),r=X(0xb08c74,.75),i=X(8216656,1),a=new ef({roughness:.7,side:2,map:t4(128,64,e=>{e.fillStyle=`#2a1d15`,e.fillRect(0,0,128,64);for(let t=0;t<220;t++)e.fillStyle=`rgba(${t%3?`10,6,4`:`92,66,46`},${.1+Math.random()*.3})`,e.fillRect(Math.random()*128,0,.6+Math.random()*1.2,64)})}),o=(e,t,n,r,i,a,o=1,s=1,c=1)=>{let l=new G(e,t);return l.position.set(n,r,i),l.scale.set(o,s,c),l.receiveShadow=!0,a.add(l),l};for(let e of[-1,1]){let r=new U;r.position.set(e*.084,.88,0),o(f4(new cl(.077,.055,.84,10,8),.04),t,0,-.42,0,r),o(new al(.088,.075,.25),n,e*.007,-.84,.04,r),this.group.add(r),this.legs.push(r)}o(f4(new fd(new yl([[.162,-.12],[.164,-.03],[.15,.1],[.146,.22],[.164,.36],[.176,.46],[.168,.53],[.128,.585],[.078,.615],[.062,.635]].map(([e,t])=>new V(e,t,0))).getPoints(26).map(e=>new B(e.x,e.y)),24),.03),e,0,0,0,this.torso,1.04,1,.64),o(new _d(.06,.013,8,20),e,0,.628,0,this.torso,1.05,.85,1).rotation.x=Math.PI/2;for(let t of[-1,1]){let n=new U;n.position.set(t*.155,.525,-.005),n.rotation.z=t*.17,o(new gd(.058,14,12),e,0,-.01,0,n),o(f4(new cl(.054,.045,.29,12,8),.05),e,0,-.15,0,n);let i=new U;i.position.y=-.295,o(new gd(.046,10,8),e,0,0,0,i),o(f4(new cl(.046,.037,.26,12,8),.05),e,0,-.13,0,i),o(new gd(.034,8,7),r,0,-.29,.004,i,.7,1.3,1);for(let e=0;e<4;e++)o(new ol(.008,.05,2,6),r,-t*.004,-.35,-.021+e*.015,i);n.add(i),this.torso.add(n),this.arms.push([n,i])}this.torso.position.y=.86,this.group.add(this.torso),o(new cl(.043,.052,.15,12),r,0,-.125,-.012,this.head),o(new gd(.09,32,24),new ef({roughness:.72,map:t4(512,512,e=>{e.fillStyle=`#b08c74`,e.fillRect(0,0,512,512);let t=(t,n,r,i,a,o)=>{e.save(),e.translate(t,n),e.scale(1,i/r);let s=e.createRadialGradient(0,0,0,0,0,r);s.addColorStop(0,`rgba(${a},${o})`),s.addColorStop(1,`rgba(${a},0)`),e.fillStyle=s,e.fillRect(-r,-r,r*2,r*2),e.restore()};for(let n of[-1,1]){let r=128+n*35;t(r,252,30,24,`58,30,24`,.5),t(r,275,24,11,`70,38,44`,.4),t(128+n*52,306,30,24,`150,72,58`,.2),e.fillStyle=`#c9c0b4`,e.beginPath(),e.ellipse(r,257,15,7.5,0,0,Math.PI*2),e.fill(),e.fillStyle=`#2c2119`,e.beginPath(),e.arc(r,256,7,0,Math.PI*2),e.fill(),e.fillStyle=`#e8e4da`,e.fillRect(r+2,251,2.5,2.5),e.fillStyle=`#8d6a56`,e.beginPath(),e.ellipse(r,249,17,6,0,Math.PI,Math.PI*2),e.fill(),e.strokeStyle=`#22150f`,e.lineWidth=3,e.beginPath(),e.moveTo(r-16,256),e.quadraticCurveTo(r,244,r+16,256),e.stroke(),e.strokeStyle=`#33231a`,e.lineWidth=6.5,e.beginPath(),e.moveTo(r-n*16,231),e.quadraticCurveTo(r+n*4,223,r+n*21,232),e.stroke(),t(128+n*13,290,7,24,`80,48,38`,.28),t(128+n*6,311,5,4,`40,18,14`,.75)}e.fillStyle=`#93594c`,e.beginPath(),e.moveTo(105,342),e.quadraticCurveTo(120,334,128,338),e.quadraticCurveTo(136,334,151,342),e.quadraticCurveTo(128,357,105,342),e.fill(),e.strokeStyle=`#4c2820`,e.lineWidth=2.5,e.beginPath(),e.moveTo(104,342),e.quadraticCurveTo(128,345,152,342),e.stroke(),t(128,366,24,9,`70,42,34`,.35),t(128,440,130,60,`60,36,28`,.5)},!1)}),0,0,0,this.head,.82,1.2,.96),o(new gd(.0112,12,10),i,0,-.027,.0825,this.head,.95,.85,1),o(new ol(.0058,.026,3,8),i,0,-.01,.0815,this.head).rotation.x=-.14;let s=f4(new gd(.098,60,14,0,Math.PI*2,0,Math.PI*.36),.03),c=s.attributes.position;for(let e=0;e<c.count;e++){let[t,n,r]=[c.getX(e),c.getY(e),c.getZ(e)],i=1-z.smoothstep(n,.042,.07);if(r<.02||!i)continue;let a=z.smoothstep(t,-.07,.06),o=.5+.5*Math.sin(t*330+Math.sin(t*95)*2);c.setXYZ(e,t*.99,n-i*(.004+a*.022+o*.011),r+i*.004)}s.computeVertexNormals(),o(s,a,0,.004,-.004,this.head,.86,1.22,1).rotation.x=-.14,o(f4(new fd(new yl([[.102,-.115],[.106,-.07],[.102,-.02],[.1,.03],[.088,.075],[.06,.1]].map(([e,t])=>new V(e,t,0))).getPoints(18).map(e=>new B(e.x,e.y)),30,.98,Math.PI*2-1.96),.05),a,0,0,-.006,this.head,.86,1,.97),this.head.position.set(0,h4,.015),this.group.add(this.head),this.grip.position.set(-.17,1.2,.36),this.grip.rotation.y=Math.PI,this.group.add(this.grip),this.glow=o(new sl(.022,14),new xs({color:new W(9,9.6,11),fog:!1}),-.12,1.47,.16,this.group),this.show(this.group),this.group.traverse(e=>{let t=e.material;t instanceof ef&&!this.skins.has(t)&&(t.emissiveMap=t.map,this.skins.set(t,t.color.clone()))})}show(e){e.traverse(e=>e.layers.set(1))}hold(e){this.grip.clear();for(let e of this.carried.keys())e.dispose();if(this.carried.clear(),this.real?.traverse(e=>e.layers.set(0)),this.real=e,!e)return;let t=e.clone();t.traverse(e=>{let t=e.material;if(!(t instanceof ef))return;let n=e.material=t.clone();this.carried.set(n,n.color)}),this.grip.add(t),this.show(this.grip),e.traverse(e=>e.layers.set(2))}update(e,t,n,r,i){this.t+=e,r&&i.add(g4);for(let e of[this.skins,this.carried])for(let[t,n]of e)t.emissive.copy(n).multiply(i);let{x:a,y:o,z:s}=t.position;this.group.position.set(a,o-h4,s);let c=Math.atan2(Math.sin(t.rotation.y-this.yaw),Math.cos(t.rotation.y-this.yaw));this.yaw+=c*(1-Math.exp(-e*9));let l=z.clamp(c,-.9,.9);this.group.rotation.y=t.rotation.y-l+Math.PI,this.head.rotation.set(-t.rotation.x*.85,l,0,`YXZ`),this.torso.scale.y=1+Math.sin(this.t*1.7)*.005,this.phase+=e*n*4.4;let u=Math.min(1,n*.7)*.5;for(let[e,t]of this.legs.entries())t.rotation.x=Math.sin(this.phase+e*Math.PI)*u;let d=this.grip.children.length>0;for(let[t,[n,r]]of this.arms.entries()){let i=d&&t===0;n.rotation.x=z.damp(n.rotation.x,i?-.45:-.04-Math.sin(this.phase+t*Math.PI)*u*.6,12,e),r.rotation.x=z.damp(r.rotation.x,i?-1.1:-.18,12,e)}this.glow.visible=r}},{smoothstep:v4}=z;function y4(e){let t=.014+e.puff*.7,n=e.x1-e.x0-t,r=Math.PI/2*t,i=[],a=[],o=[];for(let s=0;s<=84;s++){let c=s/84,l=e.z0+(e.z1-e.z0)*c,u=e.top-t-e.bottom+Math.sin(l*9+1)*.012+Math.sin(l*23)*.006,d=n+r+u;for(let u=0;u<=56;u++){let f=u/56*d,p=e.x0+f,m=e.top,h=0,g=1;if(f>n+r)p=e.x1,m=e.top-t-(f-n-r),h=1,g=0;else if(f>n){let r=(f-n)/t;h=Math.sin(r),g=Math.cos(r),p=e.x1-t+h*t,m=e.top-t+g*t}let _=Math.min(v4(c,0,.05),v4(1-c,0,.05))*v4(d-f,0,.07)*v4(f,0,.05),v=1-v4(f,n-.05,n+r),y=Math.sin(l*17+f*9+Math.sin(f*11)*1.4)*.45+Math.sin(l*31-f*21)*.22+Math.sin(f*27+l*7)*.2+(1-v)*Math.sin(l*38+Math.sin(l*9)*2)*.55,b=e.puff*_*(.75+.25*Math.sin(l*6+1)*Math.sin(f*7))+e.fold*y*(.25+.75*_);if(i.push(p+h*b,m+g*b,l),a.push(l,f),s<84&&u<56){let e=s*57+u;o.push(e,e+1,e+56+1,e+1,e+56+2,e+56+1)}}}let s=new go;return s.setAttribute(`position`,new to(i,3)),s.setAttribute(`uv`,new to(a,2)),s.setIndex(o.flatMap((e,t)=>t%3?[]:[o[t],o[t+2],o[t+1]])),s.computeVertexNormals(),s}function b4(e,t,n,r){let i=new gd(1,44,28),a=i.attributes.position,o=i.attributes.uv,s=(e,t)=>Math.sign(e)*Math.abs(e)**t;for(let i=0;i<a.count;i++){let[c,l,u]=[a.getX(i),a.getY(i),a.getZ(i)],d=Math.max(1e-6,Math.hypot(c,u)),[f,p]=[s(c/d,.42),s(u/d,.42)],m=d**.55,h=1-.07*(1-Math.abs(c/d)*Math.abs(u/d)*2)*m,g=f*m*h,_=p*m*h,v=l>0?1-r*Math.exp(-((g*1.5)**2+(_*1.9)**2)):1,y=1+.05*Math.sin(g*9+_*5)*m+.04*Math.sin(_*13-g*4);a.setXYZ(i,g*e/2,l*(.35+.65*(1-m**5))*t*v*y/2,_*n/2),o.setXY(i,g*e/2,_*n/2)}return i.computeVertexNormals(),i}var x4={a0:-3.35,a1:-2.62,y0:0,y1:1.96},S4=class{group=new U;level=1;lit=[];t=0;constructor(e,t,n){let r=this.group,i=(e,t,n=8364e3)=>{let r=e.clone();return r.emissive.set(n),r.emissiveMap=e.map,this.lit.push([r,t]),r},a=i(t.wall,.05),o=i(t.wall,.07),s=i(t.floor,.04),[c,l,u,d]=[-3.74,-2.08,-1.15,0];e.box(c,l,0,2.7,d-.02,d,a,r),e.box(c-.02,c,0,2.7,u,d,o,r),e.box(l,l+.02,0,2.7,u,d,a,r),e.box(c,l,-.02,.002,u,d,s,r),e.box(c,l,2.68,2.7,u,d,X(1381914),r),e.box(c,l,0,.09,d-.035,d-.02,X(2759181),r);let f=i(X(8222308),.012,9414351),p=i(X(3425596),.01,7311278),m=i(X(9406582),.012,0x9fb4d8);e.box(-3.7,-2.5,.002,.15,-.78,-.06,f,r);let h=e.box(-3.12,-2.48,.13,.2,-.82,-.05,p,r);h.rotation.y=.07,e.box(-3.66,-3.28,.15,.24,-.66,-.2,m,r).rotation.set(0,.16,.06),e.box(-3.42,-2.82,1.66,1.74,d-.04,d-.02,X(2102026),r);let g=t.coat(i(X(9071134,.85),.03,0xc99a34));g.position.set(-3.08,1.68,d-.13),g.rotation.y=-Math.PI/2,r.add(g);let _=[X(5188642),X(4531744),X(5911848),X(4860449),X(7169885)],v=X(2893603),y=(t,n,i,a,o)=>{let s=new G(T2(i,a,.135+o%3*.008),_[o*7%11==4?4:o*5%4]);s.position.set(t,n,-1.225-o%2*.005),s.rotation.z=Math.sin(o*4.7)*.025,e.add(s,r)},b=e=>.045+e%2*.05+.05*Math.abs(Math.sin(e*.55))+.02*Math.sin(e*5.3);e.box(x4.a0,x4.a0+.055,0,x4.y1,-1.285,-1.165,v,r),e.box(x4.a1-.055,x4.a1,0,x4.y1,-1.285,-1.165,v,r);for(let e=0;e<24;e++){let t=.04+e*.083;y(x4.a0+b(e)/2,t,b(e)+.05,.072,e),y(x4.a1-b(e+9)/2,t,b(e+9)+.05,.072,e+1)}for(let e=0;e<9;e++)y(x4.a0+.04+e*.083,x4.y1-b(e+3)*.8,.085,b(e+3)*1.6+.05,e);for(let e=0;e<7;e++)y(x4.a0+.06+e*.105,.03,.1,.05+b(e)*.5,e+2);let x=(n.x1-n.x0)/6,S=X(0x9a7248,.9);for(let i=0;i<6;i++){let a=n.x0+i*x,o=i===0||i===5,s=o?.62+.3*Math.abs(Math.sin(i*3)):.12+.2*Math.abs(Math.sin(i*2.6+1)),c=o?1.5:1.86+.14*Math.sin(i*3.4);for(let[o,l,u]of[[.09,s,1],[c,n.h,-1]]){e.box(a+.004,a+x-.004,o,l,n.z-.02,n.z,t.board,r);for(let t=0;t<3;t++){let s=new G(new ll(x/6.4,.07+.09*Math.abs(Math.sin(i*7+t*3)),4),S);s.scale.z=.35,s.position.set(a+x*(t+.5)/3,(u>0?l:o)+u*.03,n.z-.01),u<0&&(s.rotation.x=Math.PI),e.add(s,r)}}}let C=e.box(-.06,.06,0,1.15,-.009,.009,t.board,r);C.position.set(-3.22,.62,-1.02),C.rotation.set(-.16,.2,.12),r.traverse(e=>e.castShadow=!1),r.visible=!1}update(e){if(!this.group.visible)return;this.t+=e;let t=this.level*(.9+Math.sin(this.t*11)*.16+Math.sin(this.t*27)*.13+(Math.sin(this.t*2.3)>.93?.4:0));for(let[e,n]of this.lit)e.emissiveIntensity=n*t}},C4=(e,t,n)=>new V(e,t,n),w4=(e,t,n)=>(e=>e*e*(3-2*e))(z.clamp((e-t)/(n-t),0,1)),T4=(e,t,n)=>({tip:e.tip.clone().lerp(t.tip,n),end:e.end.clone().lerp(t.end,n)}),E4=.19,e3={tip:C4(-.06,.007,-.17),end:C4(.13,.009,-.178)},t3=class{group=new U;fork=new U;hand=new U;sleeve;heap;chunks=[];morsel;lump;act=`idle`;t=0;eaten=0;target=C4(0,0,0);constructor(){let e=X(0xbcb6a6,.35),t=(e,t,n,r=0,i=0,a=0)=>{let o=new G(e,t);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,n.add(o),o},n=(e,t=32)=>new fd(e.map(([e,t])=>new B(e,t)),t);t(n([[0,.001],[.07,.001],[.085,.004],[.124,.018],[.126,.02],[.123,.021],[.086,.008],[.074,.006],[0,.006]]),e,this.group),t(n([[.112,.0185],[.119,.0212]]),X(3951982,.4,{side:2}),this.group).castShadow=!1;let r=new ef({roughness:1,map:t4(128,64,e=>{e.fillStyle=`#4b2f19`,e.fillRect(0,0,128,64);for(let t=0;t<1500;t++)e.fillStyle=[`#6d4626`,`#2f1b0d`,`#7e5631`,`#573619`][t%4],e.fillRect(Math.random()*128,Math.random()*64,1.6,1.4)})}),i=new ef({roughness:.75,map:t4(64,64,e=>{e.fillStyle=`#5a3015`,e.fillRect(0,0,64,64);for(let t=0;t<420;t++)e.fillStyle=[`#7a4620`,`#371b0a`,`#8c5a2c`][t%3],e.fillRect(Math.random()*64,Math.random()*64,2.2,2)})});this.heap=t(f4(new gd(1,26,10,0,Math.PI*2,0,Math.PI/2),.08),r,this.group,-.028,.006,.022),this.heap.scale.set(.056,.03,.062);for(let[e,n,r]of[[.045,-.028,.35],[.052,.038,-.25]]){let a=new U;a.position.set(e,.017,n),a.rotation.y=r,this.group.add(a);for(let e=0;e<3;e++){let n=t(f4(new gd(1,14,10),.06),i,a,(e-1)*.021,0,0);n.scale.set(.0125,.012,e===1?.024:.018),this.chunks.push(n)}}this.chunks.sort((e,t)=>t.getWorldPosition(C4(0,0,0)).x-e.getWorldPosition(C4(0,0,0)).x);let a=X(0xa9abad,.25,{metalness:.75}),o=(e,n,r,i,o,s,c=0)=>{let l=t(new al(e,n,i-r),a,this.fork,o,s,(r+i)/2);l.rotation.x=c};for(let e=0;e<4;e++)o(.0026,.002,0,.042,(e-1.5)*.0062,.0015,.1);o(.0225,.0022,.04,.056,0,-.001),o(.013,.0024,.054,.066,0,0),o(.0065,.003,.064,.125,0,8e-4),o(.0105,.003,.12,E4,0,.001),this.morsel=t(f4(new gd(1,12,8),.06),i,this.fork,0,.002,.012),this.morsel.scale.set(.012,.011,.016),this.lump=t(f4(new gd(1,14,8),.12),r,this.fork,0,.007,.02),this.lump.scale.set(.013,.008,.019);let s=X(0xa8846c,.75);t(new gd(.034,18,14),s,this.hand,.012,-.004,.034).scale.set(.72,.62,1.25);for(let e=0;e<4;e++)t(new ol(.0078-e*4e-4,.03,4,10),s,this.hand,-.004+e*.001,-.009-e*.0012,.006+e*.0148).rotation.set(0,.15,Math.PI/2-.35),t(new ol(.0072-e*4e-4,.014,4,10),s,this.hand,-.02+e*.001,.001-e*.001,.004+e*.0148).rotation.set(0,0,.35);t(new ol(.0088,.036,4,10),s,this.hand,.004,.0125,.008).rotation.set(Math.PI/2-.12,0,.25);let c=new ef({color:5858155,roughness:.95}),l=f4(new cl(.027,.041,.3,20,10),.05);l.rotateX(Math.PI/2).translate(0,0,.15),this.sleeve=t(l,c,this.hand,.012,-.004,.06);let u=t(new cl(.0285,.0285,.03,20),X(4871002,1),this.sleeve,0,0,.006);u.rotation.x=Math.PI/2,t(new gd(.0235,16,12),s,this.hand,.012,-.004,.056),this.group.add(this.fork,this.hand),this.group.position.set(.48,.75,-5.95),this.group.visible=!1,this.idle()}idle(){this.act=`idle`,this.hand.visible=this.morsel.visible=this.lump.visible=!1,this.pose(e3)}go(e){if(this.act=e,this.t=0,this.hand.visible=!0,e!==`bite`)return;let t=this.eaten%3==2?null:this.chunks.find(e=>e.visible);this.target.copy(t?this.group.worldToLocal(t.getWorldPosition(C4(0,0,0))):this.heap.position.clone().add(C4(.03,.016,-.012)))}pose(e){this.fork.position.copy(e.tip);let t=e.end.clone().sub(e.tip).normalize(),n=new V().crossVectors(C4(0,1,0),t).normalize();this.fork.quaternion.setFromRotationMatrix(new sr().makeBasis(n,new V().crossVectors(t,n),t))}grip(e,t,n){let r=e.end.clone().sub(e.tip).setLength(E4*.66).add(e.tip).lerp(t,n);this.hand.position.copy(r),this.hand.quaternion.copy(this.fork.quaternion);let i=this.hand.worldToLocal(this.group.localToWorld(t.clone())).sub(this.sleeve.position).normalize();this.sleeve.quaternion.setFromUnitVectors(C4(0,0,1),i)}update(e,t){if(this.act===`idle`)return;this.t+=e,this.group.updateMatrixWorld();let n=(e,n,r)=>this.group.worldToLocal(C4(e,n,r).applyMatrix4(t.matrixWorld)),r=this.group.worldToLocal(t.getWorldPosition(C4(0,0,0)).add(C4(.02,-.42,-.37))),i={tip:C4(.075,.075,-.05),end:C4(.215,.165,-.14)},a={tip:this.target.clone().add(C4(0,.004,0)),end:this.target.clone().add(C4(.115,.125,-.085))},o={tip:a.tip.clone().add(C4(.008,.03,-.006)),end:a.end.clone().add(C4(.008,.03,-.006))},s={tip:n(.005,-.1,-.075),end:n(.06,-.155,-.25)},{t:c}=this,l=i,u=0;if(this.act===`take`)u=1-w4(c,0,.3),l=T4(e3,i,w4(c,.3,.55));else if(this.act===`lay`){if(l=T4(i,e3,w4(c,0,.45)),u=w4(c,.5,.85),c>.9)return this.idle()}else l=T4(i,o,w4(c,0,.36)),l=T4(l,a,w4(c,.36,.48)),l=T4(l,s,w4(c,.62,1.15)),l=T4(l,i,w4(c,1.32,1.85)),c>.5&&c-e<=.5&&this.pick(),c>1.24&&(this.morsel.visible=this.lump.visible=!1);this.pose(l),this.grip(l,r,u)}pick(){if(this.eaten%3==2){this.lump.visible=!0;let e=this.heap.scale;e.set(e.x*.8,e.y*.76,e.z*.84)}else{let e=this.chunks.find(e=>e.visible);e&&(e.visible=!1),this.morsel.visible=!0}this.eaten++}},n3=(e,t=!1)=>t4(1024,512,n=>{n.fillStyle=e?`#15171b`:`#1c2536`,n.fillRect(0,0,1024,512);for(let e=0;e<5200;e++)n.fillStyle=`rgba(${e%2?`0,0,0`:`140,155,185`},${Math.random()*.1})`,n.fillRect(Math.random()*1024,Math.random()*512,2,2);let r=(e,t,r,i,a)=>{n.fillStyle=`#0d1016`,n.fillRect(e-i/2,t-a/2,i,a),n.fillStyle=`#d5d8d6`,n.font=`bold ${r}px "PT Sans Narrow", "Arial Narrow", Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`ПОЛИЦИЯ`,e,t+2,i-12)};if(e){for(let e of[0,1024]){r(e,150,46,190,58);for(let t of[-1,0,1])n.fillStyle=`#0d0f12`,n.fillRect(e+t*68-29,268,58,150),n.fillStyle=`#23262c`,n.fillRect(e+t*68-29,268,58,40)}r(512,170,74,290,92)}else{for(let e of[0,1024])n.fillStyle=`#0b0f17`,n.fillRect(e-5,0,10,512);n.fillStyle=`#a9aeae`,n.fillRect(0,372,1024,20),r(512,170,74,290,92),t&&r(926,170,34,130,44)}},!1),r3=class{group=new U;lens=new li;torso=new U;head=new U;legs=[];arms=[];beam;t=Math.random()*9;phase=0;from=new V;pace=0;aim=1;aimed=1;watch=null;yaw=0;constructor(e,t){let n=(e,t,n,r,i,a,o=1,s=1,c=1)=>{let l=new G(e,t);return l.position.set(n,r,i),l.scale.set(o,s,c),l.castShadow=l.receiveShadow=!0,a.add(l),l},r=X(1844534,.85),i=X(1514794,.92),a=X(789776,.6),o=X(1316122,.8),s=new ef({map:n3(!1,!t),roughness:.8}),c=X(0xa9aeae,.4,{emissive:1447962}),l=(e,t=26)=>new yl(e.map(([e,t])=>new V(e,t,0))).getPoints(t).map(e=>new B(Math.max(0,e.x),e.y));for(let e of[-1,1]){let t=new U;t.position.set(e*.092,.9,0),n(f4(new cl(.084,.066,.76,14,10),.05),i,0,-.38,0,t),n(f4(new cl(.06,.052,.2,14,6),.03),a,0,-.76,0,t),n(new ol(.046,.15,6,14),a,e*.006,-.843,.052,t,1,1,.92).rotation.x=Math.PI/2,n(new ol(.05,.155,4,14),X(394759,.9),e*.006,-.886,.052,t,1,1,.28).rotation.x=Math.PI/2,this.group.add(t),this.legs.push(t)}if(n(f4(new fd(l([[.2,-.16],[.208,-.06],[.2,.06],[.196,.2],[.204,.34],[.214,.46],[.205,.54],[.16,.6],[.1,.64],[.07,.67]]),40),.025),s,0,0,0,this.torso,1.05,1,.68),n(new fd(l([[.212,-.02],[.218,0],[.212,.03]],8),40),a,0,0,0,this.torso,1.05,1,.7),n(new al(.05,.036,.012),X(9277328,.35,{metalness:.6}),0,.004,.152,this.torso),t){let e=new ef({map:n3(!0),roughness:.85});n(f4(new fd(l([[.219,.07],[.227,.1],[.222,.24],[.228,.38],[.226,.47],[.2,.5]],20),40),.012),e,0,0,0,this.torso,1.03,1,.74);for(let e of[-1,1])n(f4(new _d(.115,.022,8,20,Math.PI),.03),a,e*.108,.5,0,this.torso,1,1.05,1.5).rotation.y=Math.PI/2;n(new al(.042,.075,.028),a,.112,.545,.118,this.torso).rotation.set(-.5,0,.1),n(new cl(.004,.005,.11,6),a,.124,.62,.085,this.torso)}for(let e of[-1,1]){let t=new U;t.position.set(e*.19,.53,-.005),t.rotation.z=e*.1,n(new gd(.076,16,12),r,0,-.01,0,t,1,.95,1),n(f4(new cl(.072,.06,.3,14,8),.05),r,0,-.16,0,t),n(new cl(.071,.071,.075,12,1,!0,e>0?1.1:4.2,.95),X(8006190,.7,{side:2}),0,-.12,0,t);let i=new U;i.position.y=-.3,n(new gd(.06,12,10),r,0,0,0,i),n(f4(new cl(.06,.05,.27,14,8),.05),r,0,-.13,0,i),n(new cl(.0535,.0525,.022,14),c,0,-.21,0,i),n(new gd(.042,12,10),o,0,-.3,.004,i,.78,1.25,1);for(let t=0;t<4;t++)n(new ol(.0105,.045,3,8),o,-e*.004,-.35,-.026+t*.018,i);t.add(i),this.torso.add(t),this.arms.push(t)}let u=this.arms[0].children[this.arms[0].children.length-1],d=new U;d.position.set(0,-.33,.012),n(new cl(.016,.016,.14,12),a,0,0,0,d),n(new cl(.018,.026,.045,14),a,0,-.09,0,d);let f=n(new sl(.023,16),new xs({color:0xfff6e0}),0,-.1135,0,d);f.rotation.x=Math.PI/2,f.castShadow=!1;let p=t4(8,128,e=>{let t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,`#fff`),t.addColorStop(.3,`#555`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,8,128)},!1);this.beam=new G(new cl(.022,.32,1.3,28,1,!0),new xs({map:p,color:0xffedc8,transparent:!0,opacity:.12,blending:2,depthWrite:!1,side:2,fog:!1})),this.beam.position.y=-.765,this.beam.raycast=()=>{},this.lens.position.y=-.5,d.add(this.beam,this.lens),u.add(d),this.torso.position.y=.9,this.group.add(this.torso);let m=new ef({map:(e=>t4(512,512,t=>{t.fillStyle=e.skin,t.fillRect(0,0,512,512);let n=(e,n,r,i,a,o)=>{t.save(),t.translate(e,n),t.scale(1,i/r);let s=t.createRadialGradient(0,0,0,0,0,r);s.addColorStop(0,`rgba(${a},${o})`),s.addColorStop(1,`rgba(${a},0)`),t.fillStyle=s,t.fillRect(-r,-r,r*2,r*2),t.restore()};for(let r of[-1,1]){let i=128+r*34;n(i,250,30,22,`50,28,22`,.5),n(i,274,22,9,`80,45,45`,.3),n(128+r*54,312,32,26,`170,72,56`,.28),t.fillStyle=`#c4bcb0`,t.beginPath(),t.ellipse(i,256,14,6.5,0,0,7),t.fill(),t.fillStyle=`#26211d`,t.beginPath(),t.arc(i,255,6.5,0,7),t.fill(),t.fillStyle=`#e8e4da`,t.fillRect(i+2,251,2.5,2.5),t.strokeStyle=`#1d130e`,t.lineWidth=3,t.beginPath(),t.moveTo(i-15,255),t.quadraticCurveTo(i,245,i+15,255),t.stroke(),t.strokeStyle=e.hair,t.lineWidth=8,t.beginPath(),t.moveTo(i-r*15,235),t.quadraticCurveTo(i+r*4,229,i+r*22,235),t.stroke(),n(128+r*13,290,7,24,`80,48,38`,.3),n(128+r*6,311,5,4,`40,18,14`,.7)}if(e.stubble){n(128,370,78,46,`40,30,26`,.42),t.fillStyle=`rgba(30,22,18,.35)`;for(let e=0;e<1100;e++){let e=Math.random()*Math.PI,n=34+Math.random()*46;t.fillRect(128+Math.cos(e)*n,332+Math.sin(e)*n*.8,1.6,1.6)}}t.strokeStyle=`#5a2f27`,t.lineWidth=7,t.globalAlpha=.55,t.beginPath(),t.moveTo(107,344),t.quadraticCurveTo(128,341,149,344),t.stroke(),t.globalAlpha=1,t.lineWidth=2.5,t.strokeStyle=`#3d1e19`,t.beginPath(),t.moveTo(106,342),t.lineTo(150,342),t.stroke(),n(128,446,130,50,`50,30,24`,.5)},!1))(e),roughness:.8}),h=X(new W(e.skin).getHex(),.8);n(new cl(.05,.058,.14,14),h,0,-.03,-.01,this.head),n(new gd(.1,32,24),m,0,.1,0,this.head,.82,1.2,.94),n(new gd(.017,12,10),h,0,.085,.096,this.head,.8,1.5,.95).rotation.x=-.25;for(let e of[-1,1])n(new gd(.022,12,10),h,e*.083,.088,-.005,this.head,.42,1.25,.85);n(f4(new _d(.082,.032,10,28),.05),r,0,-.07,0,this.head,1.05,.95,.9).rotation.x=Math.PI/2;let g=new ef({roughness:1,map:t4(128,64,e=>{e.fillStyle=`#23262c`,e.fillRect(0,0,128,64);for(let t=0;t<1900;t++){e.strokeStyle=`rgba(${t%2?`8,9,12`:`110,116,128`},${.1+Math.random()*.25})`;let n=Math.random()*128,r=Math.random()*64;e.beginPath(),e.moveTo(n,r),e.lineTo(n+Math.random()*4-2,r+3+Math.random()*3),e.stroke()}})}),_=new U;_.position.set(0,.15,-.006),_.rotation.x=-.06,n(f4(new fd(l([[.093,-.02],[.101,.03],[.1,.085],[.085,.112],[.045,.122],[0,.124]],18),30),.012),r,0,0,0,_,.95,1,1.05),n(f4(new fd(l([[.094,-.022],[.112,-.014],[.116,.02],[.113,.056],[.1,.064]],14),34),.02),g,0,0,0,_,.94,1,1.03),n(f4(new gd(.06,20,14),.04),g,0,.026,.092,_,1.02,.72,.42);let v=X(0xb08d45,.35,{metalness:.6});n(new cl(.0125,.0125,.006,16),v,0,.03,.118,_,.85,1,1.15).rotation.x=Math.PI/2,n(new cl(.0055,.0055,.0075,12),X(9382437,.4),0,.03,.118,_).rotation.x=Math.PI/2,this.head.add(_),this.head.position.set(0,1.575,.015),this.group.add(this.head),this.group.scale.setScalar(e.tall/1.8),this.group.visible=!1}put(e,t,n){this.group.position.set(e,0,t),this.yaw=this.group.rotation.y=n,this.group.visible=!0}update(e){if(!this.group.visible)return;this.t+=e,this.phase+=e*this.pace*4.2;let t=Math.min(1,this.pace*.8)*.5;for(let[e,n]of this.legs.entries())n.rotation.x=Math.sin(this.phase+e*Math.PI)*t;this.torso.position.y=.9-Math.abs(Math.sin(this.phase))*t*.04,this.torso.scale.y=1+Math.sin(this.t*1.4)*.005;let n=z.euclideanModulo(this.yaw-this.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;this.group.rotation.y+=n*Math.min(1,e*4),this.aimed=z.damp(this.aimed,this.aim,5,e);let[r,i]=this.arms;r.rotation.x=-.2-this.aimed*.42+Math.sin(this.t*1.1)*.012+Math.sin(this.phase)*t*.12,r.children[r.children.length-1].rotation.x=-.3-this.aimed*.72+Math.sin(this.t*1.7)*.015,i.rotation.x=-.05+Math.sin(this.phase)*t*.6,i.children[i.children.length-1].rotation.x=-.22;let[a,o]=[0,0];if(this.watch){let e=this.watch.clone().sub(this.head.getWorldPosition(this.from));a=z.euclideanModulo(Math.atan2(e.x,e.z)-this.group.rotation.y+Math.PI,Math.PI*2)-Math.PI,o=-Math.atan2(e.y,Math.hypot(e.x,e.z))}this.head.rotation.y=z.damp(this.head.rotation.y,z.clamp(a,-1,1),5,e),this.head.rotation.x=z.damp(this.head.rotation.x,z.clamp(o,-.4,.5),5,e)}};function i3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ta(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var o3=.272,s3=.013,{smoothstep:c3,lerp:l3}=z;function u3(e){let t=l3(.032,.046,c3(e,.25,.68))-.004*Math.exp(-(((e-.4)/.12)**2)),n=Math.sqrt(Math.max(0,1-Math.max(0,1-e/.13)**2)),r=Math.sqrt(Math.max(0,1-Math.max(0,(e-.74)/.26)**2));return t*n*r}var d3=e=>.007*Math.sin(e*Math.PI*1.15)-.004*e,f3=e=>(e-.5)*o3;function p3(e,t){let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`);let r=new W(t);return n.setAttribute(`color`,new to(Array.from({length:n.attributes.position.count},()=>r.toArray()).flat(),3)),n}function m3(e,t,n,r,i){let a=[],o=n=>e+(t-e)*(.5-Math.cos(n/28*Math.PI)/2);for(let e=0;e<=28;e++)a.push(new B(f3(o(e)),d3(o(e))+u3(o(e))+n));for(let e=28;e>=0;e--)a.push(new B(f3(o(e)),d3(o(e))-u3(o(e))-n));return new ud(new ou(a),{depth:i,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,r+i,0)}function h3(e){let t=e.top,n=e=>l3(t*.98,.05,c3(e,.4,.8))*Math.sqrt(Math.max(0,1-Math.max(0,(e-.8)/.2)**2.4))*l3(1.06,1,c3(e,0,.14)),r=[],i=[],a=new W(e.upper),o=a.clone().offsetHSL(0,-.02,.035),s=new W(723466);for(let e=0;e<=48;e++){let t=l3(e/48,.5-Math.cos(e/48*Math.PI)/2,.8),c=u3(t),l=n(t),u=1-c3(t,.42,.5),d=c3(t,.012,.03)*u;for(let e=0;e<=40;e++){let n=e/40*Math.PI,f=Math.cos(n),p=Math.sign(f)*Math.abs(f)**.62,m=l3(Math.sin(n)**.8,Math.min(1,Math.sin(n)**.55/.8),u),h=p*c*l3(1,.86,m*(1-t)),g=m*l,_=d*(1-c3(Math.abs(f),.62,.74));_>0&&(g=l3(g,Math.min(g,.018),_),h=l3(h,f*c*1.05,_)),r.push(f3(t),s3+g,d3(t)+h);let v=a.clone().lerp(o,c3(t,.72,.95)).lerp(s,_);i.push(v.r,v.g,v.b)}}let c=[];for(let e=0;e<48;e++)for(let t=0;t<40;t++){let n=e*41+t,r=n+40+1;c.push(n,r,n+1,r,r+1,n+1)}let l=new go;l.setAttribute(`position`,new to(r,3)),l.setAttribute(`color`,new to(i,3)),l.setIndex(c),l.computeVertexNormals();let u=[l.toNonIndexed(),p3(m3(0,1,.0035,.006,.009),e.sole),p3(m3(0,.3,.002,0,.007),e.sole),p3(m3(.52,.97,.001,0,.007),e.sole)],d=e=>Math.atan2(n(e+.03)-n(e-.03),.06*o3);u.push(p3(new cl(.017,.015,.004,14).scale(1.5,1,1).rotateZ(d(.53)-.2).translate(f3(.445),s3+n(.47)+.004,d3(.46)),e.upper));for(let t=0;t<4;t++){let r=.52+t*.05,i=new al(.0055,.004,u3(r)*1.05).rotateY(t%2?.22:-.22).rotateZ(d(r));u.push(p3(i.translate(f3(r),s3+n(r)+.0015,d3(r)),e.lace))}for(let t of[-1,1]){let r=new _d(.011,.0017,5,12).rotateX(Math.PI/2-.35).scale(1.25,1,.75);u.push(p3(r.translate(f3(.53),s3+n(.53)+.004,d3(.53)+t*.012),e.lace))}return i3(u)}var Z=2.55,g3={x0:0,x1:1.6,z0:-4.2,z1:0},_3={x0:-3.75,x1:-.15,z0:-6.9,z1:-1.3},v3={x0:0,x1:3,z0:-6.9,z1:-4.35},y3={x0:1.75,x1:3,z0:-4.2,z1:-2.5},b3={x0:-2.6,x1:3.4,z0:.2,z1:2.6},x3={x0:-2.6,x1:-.2,z0:2.6,z1:6.8},S3={a0:.35,a1:1.25,y0:0,y1:2.05},C3={a0:-3,a1:-2.15,y0:0,y1:2.03},w3={a0:-3.7,a1:-3,y0:0,y1:1.98},T3={a0:.4,a1:1.22,y0:0,y1:2.05},E3={a0:-2.7,a1:-1.1,y0:.85,y1:2.2},e6={a0:.9,a1:2.3,y0:.88,y1:2.2},t6={a0:-1.84,a1:-.96,y0:0,y1:2.05},n6={a0:.9,a1:1.9,y0:0,y1:2.05},r6=new V(.8,1.55,.13),i6=new V(2.6,-19.9,-33),a6=new W(0),o6=class{scene=new vi;root=new U;colliders=[];m;hemi=new Tf(4872304,1906450,.32);b;lamps={};stranger=new m4;lurker=new m4(!0);watcher=new U;frontDoor;roomDoor;bathDoor;fridgeDoor;microDoor;wardrobeDoor;door46;power=!0;bathLatched=!1;tv46On=!1;loop=!1;high=!1;stairBlock;railBlock;upBlock;gateBlock;exitDoor=new U;gate=new U;onlyEighth=[];eight;tv46;tv46K=1;breach;lining=[];siren=new mp(3827455,0,9,1.6);sirenOn=!1;clockT=0;turn=0;ourHouse=new U;ourWindow=new U;pair=[];latchBolt;bathBolt;latched=!1;handle;liftDoors=[];liftK=0;liftOpen=!1;props={};fridgeLight;microLight;microOn=!1;display;tv;tvOn=!1;hero=new _4;squad=[new r3({tall:1.8,skin:`#ab8570`,hair:`#2b1f18`,stubble:!0},!0),new r3({tall:1.87,skin:`#b8937f`,hair:`#5a4632`,stubble:!1},!1)];meal=new t3;glow=new W;water={};snow;doorLamps=[];constructor(){this.m=function(){let e=t4(256,256,(e,t,n)=>{e.fillStyle=`#7b5a37`,e.fillRect(0,0,t,n);for(let t=0;t<4;t++)for(let n=0;n<4;n++)for(let r=0;r<4;r++){let i=(n+t)%2;e.fillStyle=`hsl(${27+Y()*7},${34+Y()*10}%,${23+Y()*11}%)`,i?e.fillRect(n*64,t*64+r*16,63,15):e.fillRect(n*64+r*16,t*64,15,63)}r4(e,t,n,8,`20,12,6`,.35,50),n4(e,t,n,2200,.2,.06)}),t=t4(256,256,(e,t,n)=>{for(let t=0;t<8;t++)for(let n=-1;n<3;n++)e.fillStyle=`hsl(${25+Y()*6},${38+Y()*10}%,${20+Y()*10}%)`,e.fillRect(n*128+t%2*64,t*32,127,31);n4(e,t,n,2600,.2,.05)}),n=(e,t,n=4)=>t4(256,256,(r,i,a)=>{r.fillStyle=t,r.fillRect(0,0,i,a);let o=i/n;for(let t=0;t<n;t++)for(let i=0;i<n;i++)r.fillStyle=e,r.fillRect(i*o+1.5,t*o+1.5,o-3,o-3),r.fillStyle=`rgba(${Y()<.5?`0,0,0`:`255,255,255`},${Y()*.08})`,r.fillRect(i*o+1.5,t*o+1.5,o-3,o-3);r4(r,i,a,7,`80,60,30`,.2,40),n4(r,i,a,900,.12,.05)}),r=t4(256,256,(e,t,n)=>{e.fillStyle=`#5a5750`,e.fillRect(0,0,t,n);for(let r=0;r<1500;r++)e.fillStyle=[`#777267`,`#3f3d38`,`#8a8272`,`#5f4a3d`][Math.floor(Y()*4)],e.fillRect(Y()*t,Y()*n,1+Y()*3,1+Y()*3);e.fillStyle=`rgba(15,14,12,.7)`,e.fillRect(0,0,t,2),e.fillRect(0,0,2,n),r4(e,t,n,9,`10,10,8`,.4,60)}),i=e=>t4(256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r),r4(t,n,r,8,`90,70,40`,.14,70),n4(t,n,r,3e3,.07,.07)}),a=t4(256,256,(e,t,n)=>{e.fillStyle=`#6f7275`,e.fillRect(0,0,t,n);for(let r=0;r<260;r++)e.fillStyle=`rgba(${Y()<.5?`20,20,22`:`210,210,205`},${Y()*.1})`,e.fillRect(Y()*t,0,1,n);r4(e,t,n,6,`40,30,20`,.4,50),n4(e,t,n,600,.3,.1)}),o=e=>t4(128,128,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r);for(let e=0;e<r;e+=2)t.fillStyle=`rgba(0,0,0,${Y()*.16})`,t.fillRect(0,e,n,1),t.fillStyle=`rgba(255,255,255,${Y()*.05})`,t.fillRect(e,0,1,r);n4(t,n,r,900,.2,.06)});return{wallHall:i4(a4(`#a58d63`,`#98805a`,`#7c5a3a`,`stripe`),.55,1.1),wallRoom:i4(a4(`#6f7358`,`#8d8a62`,`#5f6449`,`damask`),.7,1.4),wallKitchen:i4(a4(`#b3a273`,`#9f8a55`,`#a4623a`,`dots`),.6,1.2),tileKitchen:i4(n(`#a9b3a4`,`#5d5a4c`),.6,.6,{roughness:.45}),tileBath:i4(n(`#8fa7ab`,`#4c4b43`,5),.75,.75,{roughness:.4}),tileBathFloor:i4(n(`#7a6a58`,`#33302a`,6),.9,.9,{roughness:.55}),lino:i4(e,.9,.9,{roughness:.6}),parquet:i4(t,.9,.9,{roughness:.62}),terrazzo:i4(r,.8,.8,{roughness:.75}),ceiling:i4(i(`#a8a18e`),1.6,1.6),trim:i4(i(`#b9b09a`),1.2,1.2,{roughness:.6}),concrete:i4(i(`#77746a`),1.5,1.5),stairWall:i4(function(e){return t4(512,512,(t,n,r)=>{t.fillStyle=`#a9a495`,t.fillRect(0,0,n,r),r4(t,n,r*.5,16,`70,62,44`,.26,70);let i=r*(1-1.42/2.7);t.fillStyle=e,t.fillRect(0,i,n,r-i),t.fillStyle=`rgba(20,28,24,.8)`,t.fillRect(0,i-3,n,4),r4(t,n,r,13,`16,20,16`,.35,60);for(let e=0;e<34;e++){let e=Y()*n,a=i+Y()*(r-i);t.fillStyle=Y()<.5?`#8b8778`:`#5d6a5e`,t.beginPath(),t.ellipse(e,a,1+Y()*7,1+Y()*4,Y()*3,0,7),t.fill()}n4(t,n,r,5200,.16,.06)})}(`#4d6b5d`),2.7,2.7,{roughness:.7}),wood:i4(o4(`#5d3c22`,`#2a170a`),.9,.9,{roughness:.55}),woodLight:i4(o4(`#8a6238`,`#4a2c12`),.9,.9,{roughness:.55}),woodDark:i4(o4(`#38220f`,`#150b04`),.9,.9,{roughness:.42}),laminate:i4(o4(`#77532f`,`#46290f`,2),1,1,{roughness:.4}),doorIn:i4(l4(`#3a2114`),.42,.42,{roughness:.5}),doorRed:i4(l4(`#4d1a16`),.42,.42,{roughness:.5}),doorMetal:i4(a,1.1,1.1,{roughness:.5,metalness:.25,color:9071186}),metal:i4(a,.9,.9,{roughness:.42,metalness:.45}),sofa:i4(o(`#5a4632`),.35,.35),curtain:i4(o(`#6a4a30`),.3,.3,{side:2}),coat:i4(o(`#23262b`),.25,.25),coat2:i4(o(`#4a3a2c`),.25,.25),cardboard:i4(o(`#8f6c43`),.5,.5),enamel:X(0xb9b6a8,.35),white:X(0xbab3a0,.5),dark:X(1381658,.6),chrome:X(0x9a9c9e,.28,{metalness:.7}),brass:X(0xa8874a,.35,{metalness:.6}),rail:X(3097144,.6),black:new xs({color:131587}),rug:new ef({map:t4(256,384,(e,t,n)=>{e.fillStyle=`#4a1416`,e.fillRect(0,0,t,n);let r=(r,i)=>{e.fillStyle=i,e.fillRect(r,r,t-r*2,n-r*2)};r(8,`#1c1a26`),r(14,`#6b1d1d`),r(34,`#b49a68`),r(38,`#231c2a`),r(50,`#7a2220`),e.fillStyle=`#b49a68`;for(let r=0;r<26;r++){let i=r/26;e.fillRect(20+i*(t-44),21,5,6),e.fillRect(20+i*(t-44),n-24-3,5,6),e.fillRect(21,20+i*(n-44),6,5),e.fillRect(t-24-3,20+i*(n-44),6,5)}let i=t/2,a=n/2,o=(t,n,r)=>{e.fillStyle=r,e.beginPath(),e.moveTo(i,a-n),e.quadraticCurveTo(i+t*.45,a-n*.45,i+t,a),e.quadraticCurveTo(i+t*.45,a+n*.45,i,a+n),e.quadraticCurveTo(i-t*.45,a+n*.45,i-t,a),e.quadraticCurveTo(i-t*.45,a-n*.45,i,a-n),e.fill()};o(72,126,`#231c2a`),o(62,110,`#a8895a`),o(54,96,`#5b1717`),o(34,60,`#27303f`),o(18,32,`#b49a68`),e.strokeStyle=`rgba(190,160,105,.75)`,e.lineWidth=2;for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let r=0;r<4;r++)e.beginPath(),e.arc(i+t*(68-r*5),a+n*(128-r*6),7+r*6,0,7),e.stroke();for(let r=0;r<n;r+=2)e.fillStyle=`rgba(0,0,0,${.06+Y()*.12})`,e.fillRect(0,r,t,1);n4(e,t,n,7e3,.24,.09)},!1),roughness:1}),facade:new xs({map:s4()}),plate47:new ef({map:c4(`47`,64,48,`#b59a5c`,`#1b140a`,`bold 34px serif`),roughness:.5}),plate46:new ef({map:c4(`46`,64,48,`#c9c4b2`,`#1b1b1b`,`bold 34px sans-serif`),roughness:.5}),plate48:new ef({map:c4(`48`,64,48,`#26303f`,`#cfc9b4`,`bold 34px sans-serif`),roughness:.5}),floors:Array.from({length:8},(e,t)=>new ef({map:c4(String(t+1),128,128,null,`#3a2a22`,`bold 120px sans-serif`),transparent:!0,roughness:.9})),exitSign:new xs({map:c4(`ВЫХОД`,192,64,`#0c3a1c`,`#8dffac`,`bold 44px sans-serif`)}),ownFacade:new xs({map:s4(),color:0xb8bccb}),notice:new ef({map:c4(`УВАЖАЕМЫЕ ЖИЛЬЦЫ!
ЗАКРЫВАЙТЕ
ДВЕРЬ ПОДЪЕЗДА`,256,192,`#cfc9b6`,`#22201c`,`bold 20px sans-serif`),roughness:.95}),parcelLabel:new ef({map:c4(`САША
кв. 47`,128,96,`#d5cdb8`,`#16130f`,`bold 32px sans-serif`),roughness:.9})}}(),this.b=new E2(this.root,this.colliders),this.scene.add(this.root,this.hero.group),this.scene.background=new W(724243),this.scene.fog=new _i(856087,.0085),this.scene.add(this.hemi),this.shell(),this.hall(),this.kitchen(),this.room(),this.bath(),this.landing(),this.stairs(),this.outside(),this.lights(),this.root.add(this.stranger.group,this.lurker.group,...this.squad.map(e=>e.group)),this.root.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])t.side===0&&(t.shadowSide=0)})}shell(){let{b:e,m:t}=this,n=t.trim;e.wall(`x`,-2.75,3.55,0,.2,0,2.7,n,[t6,S3]),e.wall(`z`,-6.9,0,-.15,0,0,Z,n,[C3]),e.wall(`z`,-4.2,0,1.6,1.75,0,Z,n,[w3]),e.wall(`x`,0,3,-4.35,-4.2,0,Z,n,[T3]),e.wall(`x`,1.75,3.15,-2.5,-2.35,0,Z,n),e.wall(`z`,-7.2,-2.35,3,3.15,0,Z,n),e.wall(`x`,-3.9,3.15,-7.2,-6.9,0,Z,n,[E3,e6]),e.wall(`z`,-7.2,-1.15,-3.9,-3.75,0,Z,n),e.wall(`x`,-3.75,-.15,-1.3,-1.15,0,Z,n,[x4]),e.box(-3.9,3.15,-.2,-.002,-7.2,.2,t.concrete),e.box(-3.9,3.15,2.5519999999999996,2.75,-7.2,.2,t.concrete),e.skin(g3,`n`,0,Z,t.wallHall,[T3]),e.skin(g3,`s`,0,Z,t.wallHall,[S3]),e.skin(g3,`w`,0,Z,t.wallHall,[C3]),e.skin(g3,`e`,0,Z,t.wallHall,[w3]),e.floor(g3,0,t.lino),e.floor(g3,Z,t.ceiling,!1),e.skin(v3,`n`,0,Z,t.wallKitchen,[e6]),e.skin(v3,`s`,0,Z,t.wallKitchen,[T3]),e.skin(v3,`w`,0,Z,t.wallKitchen),e.skin(v3,`e`,0,Z,t.wallKitchen),e.skin(v3,`e`,.86,1.46,t.tileKitchen,[],.01),e.floor(v3,0,t.lino),e.floor(v3,Z,t.ceiling,!1),e.skin(_3,`n`,0,Z,t.wallRoom,[E3]),e.skin(_3,`s`,0,Z,t.wallRoom,[x4]),e.skin(_3,`w`,0,Z,t.wallRoom),e.skin(_3,`e`,0,Z,t.wallRoom,[C3]),e.floor(_3,0,t.parquet),e.floor(_3,Z,t.ceiling,!1),e.skin(y3,`n`,0,Z,t.tileBath),e.skin(y3,`s`,0,Z,t.tileBath),e.skin(y3,`w`,0,Z,t.tileBath,[w3]),e.skin(y3,`e`,0,Z,t.tileBath),e.floor(y3,0,t.tileBathFloor),e.floor(y3,Z,t.ceiling,!1),e.floor({x0:-.15,x1:0,z0:-3,z1:-2.15},.001,t.woodDark),e.floor({x0:1.6,x1:1.75,z0:-3.7,z1:-3},.001,t.woodDark),e.floor({x0:.4,x1:1.22,z0:-4.35,z1:-4.2},.001,t.woodDark),this.baseboard(g3,{n:[T3],s:[S3],w:[C3],e:[w3]}),this.baseboard(_3,{e:[C3]}),this.baseboard(v3,{s:[T3]}),this.casing(`z`,C3,-.15,0),this.casing(`z`,w3,1.6,1.75),this.casing(`x`,T3,-4.35,-4.2),this.casing(`x`,S3,0,.2),this.casing(`x`,t6,0,.2)}baseboard(e,t){let n=.075,r=.018,i=this.m.woodDark,a=(e,t,n=[],r)=>{let i=e;for(let e of n)r(i,e.a0-.07),i=e.a1+.07;r(i,t)};a(e.x0,e.x1,t.n,(t,a)=>this.b.box(t,a,0,n,e.z0,e.z0+r,i)),a(e.x0,e.x1,t.s,(t,a)=>this.b.box(t,a,0,n,e.z1-r,e.z1,i)),a(e.z0,e.z1,t.w,(t,a)=>this.b.box(e.x0,e.x0+r,0,n,t,a,i)),a(e.z0,e.z1,t.e,(t,a)=>this.b.box(e.x1-r,e.x1,0,n,t,a,i))}casing(e,t,n,r){for(let[i,a]of[[n-.014,n],[r,r+.014]]){let n=(t,n,r,o)=>e===`x`?this.b.box(t,n,r,o,i,a,this.m.white):this.b.box(i,a,r,o,t,n,this.m.white);n(t.a0-.07,t.a0,0,t.y1+.07),n(t.a1,t.a1+.07,0,t.y1+.07),n(t.a0,t.a1,t.y1,t.y1+.07)}}window(e){let{b:t,m:n}=this,r=.055;t.box(e.a0,e.a1,e.y0,e.y0+r,-7.08,-7.02,n.white),t.box(e.a0,e.a1,e.y1-r,e.y1,-7.08,-7.02,n.white);let i=e.a0+(e.a1-e.a0)*.62;for(let a of[e.a0,i-r/2,e.a1-r])t.box(a,a+r,e.y0,e.y1,-7.08,-7.02,n.white);t.box(e.a0-.08,e.a1+.08,e.y0-.035,e.y0,-7,-6.76,n.white);let a=new G(new pd(e.a1-e.a0,e.y1-e.y0),new ef({color:659480,transparent:!0,opacity:.22,roughness:.08,metalness:.2}));a.position.set((e.a0+e.a1)/2,(e.y0+e.y1)/2,-7.05),this.root.add(a);for(let r=e.a0+.2;r<e.a1-.2;r+=.085)t.box(r,r+.06,.16,.72,-6.86,-6.79,n.white)}curtain(e,t,n,r,i,a,o,s=.035){let c=new pd(t-e,r-n,48,1),l=c.attributes.position,u=c.attributes.uv;for(let i=0;i<l.count;i++){let a=u.getX(i);l.setZ(i,Math.sin(a*Math.PI*2*o)*s*(l.getY(i)<0?1:.6)),u.setXY(i,a*(t-e)*1.6,u.getY(i)*(r-n))}c.computeVertexNormals();let d=new G(c,a);return d.position.set((e+t)/2,(n+r)/2,i),d.castShadow=d.receiveShadow=!0,this.root.add(d),d}lightSwitch(e,t,n,r){let i=.045,[a,o,s,c]={n:[t-i,t+i,n,n+.02],s:[t-i,t+i,n-.02,n],w:[t,t+.02,n-i,n+i],e:[t-.02,t,n-i,n+i]}[r];this.b.box(a,o,1.205,1.295,s,c,this.m.white),this.b.hit(e,a-.05,o+.05,1.14,1.36,s-.05,c+.05)}hall(){let{b:e,m:t}=this,n=e.block(.35,1.25,0,.12),r=e.block(.33,.4,-.88,.02),i=this.frontDoor=new u4(1.52,n,r);i.pivot.position.set(.35,0,.04),this.root.add(i.pivot);let a=new G(T2(.89,2.03,.055),[t.woodDark,t.woodDark,t.woodDark,t.woodDark,t.doorMetal,t.doorIn]);a.position.set(.45,1.022,0),e.add(a,i.pivot),this.handle=e.box(.7,.84,1,1.025,-.075,-.05,t.brass,i.pivot),e.box(.78,.83,.9,1.1,-.036,-.026,t.brass,i.pivot),e.box(.7,.84,1,1.025,.05,.075,t.chrome,i.pivot),e.box(.66,.88,1.335,1.405,-.04,-.026,t.chrome,i.pivot),this.latchBolt=e.box(.63,.81,1.355,1.385,-.062,-.04,t.brass,i.pivot),e.box(.675,.69,1.34,1.4,-.085,-.04,t.brass,this.latchBolt),this.latchBolt.children[0].position.set(-.03,0,-.018),e.box(1.24,1.3,1.33,1.41,-.05,0,t.chrome);let o=e.cylinder(.45,0,.02,0,.017,t.brass,12,.017,i.pivot);o.rotation.x=Math.PI/2,o.position.set(.45,1.55,-.034);let s=new G(new sl(.009,10),new xs({color:0xc9b98a}));s.rotation.y=Math.PI,s.position.set(.45,1.55,-.046),i.pivot.add(s);let c=new G(new pd(.09,.065),t.plate47);c.position.set(.45,1.68,.03),i.pivot.add(c),this.onlyEighth.push(c),e.hit(`frontDoor`,0,.9,0,2.04,-.05,.05,i.pivot),e.hit(`latch`,.6,.93,1.27,1.47,-.13,-.05,i.pivot),e.hit(`peephole`,.33,.57,1.47,1.67,-.12,-.05,i.pivot),this.doorLamps.push([i,[`hall`,`landing`]]),e.box(1.55,1.597,1.36,1.62,-.62,-.5,t.white);let l=new U;e.box(1.51,1.55,1.34,1.64,-.59,-.53,t.white,l),e.box(1.49,1.55,1.58,1.64,-.595,-.525,t.white,l),e.box(1.49,1.55,1.34,1.4,-.595,-.525,t.white,l),this.root.add(l),this.props.handset=l;for(let n=0;n<5;n++)e.cylinder(1.575+Math.sin(n*2)*.008,1.36-(n+1)*.05,1.36-n*.05,-.56+Math.cos(n*2)*.01,.006,t.white,5);e.hit(`intercom`,1.44,1.6,1.28,1.7,-.68,-.44),e.box(0,.025,1.72,1.86,-1.75,-.98,t.woodDark);for(let n of[-1.65,-1.45,-1.25,-1.07])e.box(.02,.08,1.76,1.78,n-.01,n+.01,t.brass);this.coat(.12,-1.63,t.coat,1),this.coat(.12,-1.42,t.coat2,.84),this.props.jacket=this.coat(.12,-1.12,new ef({color:3951164,roughness:.9}),.72),this.props.jacket.visible=!1,e.hit(`rack`,0,.26,.75,1.9,-1.8,-.95),e.solid(1.32,1.6,0,.446,-2.35,-1.55,t.laminate),e.box(1.317,1.32,.03,.446,-2.34,-1.56,t.woodDark);for(let[n,r]of[[-2.34,-1.955],[-1.945,-1.56]])for(let[i,a]of[[.045,.235],[.245,.435]])e.box(1.303,1.317,i,a,n,r,t.laminate),e.box(1.293,1.303,a-.035,a-.023,(n+r)/2-.045,(n+r)/2+.045,t.brass);e.box(1.297,1.6,.446,.462,-2.36,-1.54,t.laminate),this.shoes(),e.box(1.585,1.6,.85,1.85,-2.2,-1.7,t.woodDark),this.root.add(C2(.42,.92,1.583,1.35,-1.95,{x:-.075,z0:C3.a0,z1:C3.a1})),e.hit(`mirror`,1.5,1.6,.85,1.85,-2.2,-1.7),e.box(0,.09,1.95,2.3,-.5,-.15,t.metal);let u=e.box(.42,1.18,0,.014,-.62,-.12,t.coat2);u.castShadow=!1,this.lightSwitch(`swHall`,1.6,-.25,`e`),this.lightSwitch(`swBath`,1.6,-2.85,`e`);let d=e.block(-.12,-.04,-3,-2.15),f=e.block(-.95,-.12,-2.17,-2.1),p=this.roomDoor=new u4(1.5,d,f);p.pivot.position.set(-.08,0,-2.155),this.root.add(p.pivot),e.box(-.022,.022,.01,2.02,-.84,0,t.woodLight,p.pivot);for(let[n,r]of[[.2,.85],[1,1.85]])e.box(-.028,.028,n,r,-.7,-.14,t.wood,p.pivot);e.box(-.06,.06,.98,1,-.79,-.69,t.brass,p.pivot),e.hit(`roomDoor`,-.05,.05,0,2.02,-.84,0,p.pivot),p.snap(!0),this.doorLamps.push([p,[`hall`,`room`,`street`]]);let m=e.block(1.65,1.71,-3.7,-3),h=this.bathDoor=new u4(-1.35,m);h.pivot.position.set(1.62,0,-3.695),this.root.add(h.pivot),e.box(-.02,.02,.01,1.97,0,.69,t.white,h.pivot),e.box(-.055,.055,.98,1,.56,.65,t.chrome,h.pivot),e.hit(`bathDoor`,-.05,.05,0,1.97,0,.69,h.pivot),e.box(.02,.03,1.18,1.26,.5,.68,t.chrome,h.pivot),this.bathBolt=e.box(.03,.045,1.21,1.23,.5,.62,t.brass,h.pivot),e.box(1.705,1.76,1.18,1.26,-3,-2.96,t.chrome),e.hit(`bathLatch`,.05,.13,1.1,1.34,.44,.69,h.pivot),this.doorLamps.push([h,[`hall`,`bath`]])}coat(e,t,n,r){let i=new U,a=new G(new fd([[.03,0],[.09,-.05],[.15,-.14],[.145,-.4],[.17,-r+.03],[.16,-r]].map(([e,t])=>new B(e,t)),12),n);a.scale.set(.62,1,1.02),i.add(a);for(let e of[-1,1]){let t=new G(new ol(.045,.46,3,7),n);t.position.set(.02,-.38,e*.15),t.rotation.x=-e*.08,i.add(t)}return i.position.set(e,1.78,t),this.b.add(i)}kitchen(){let{b:e,m:t}=this;this.window(e6);let n=t.curtain.clone();n.color.set(0xd8c9a6),this.curtain(.74,1.12,1.2,2.36,-6.72,n,4),this.curtain(2.1,2.4,1.2,2.36,-6.72,n,3),e.box(.65,2.5,2.36,2.385,-6.74,-6.7,t.woodDark),e.block(.9,2.3,-6.9,-6.76),e.hit(`kitchenWindow`,1.05,2.15,.95,2.15,-7,-6.9),e.solid(2.4299999999999997,3,0,.82,-6.9,-5.66,t.laminate),e.box(2.4,3,.82,.86,-6.9,-5.66,t.woodDark);for(let n of[-6.88,-6.48,-6.08])e.box(2.412,2.4299999999999997,.1,.79,n+.01,n+.39,t.woodLight),e.box(2.396,2.412,.6,.72,n+.33,n+.345,t.chrome);e.box(2.5,2.92,.858,.868,-6.26,-5.8,t.metal),e.box(2.55,2.87,.862,.872,-6.2,-5.86,t.dark),e.cylinder(2.93,.86,1.1,-6.03,.014,t.chrome),e.box(2.74,2.94,1.09,1.11,-6.04,-6.02,t.chrome),this.water.tap=new p4(2.752,1.09,.8725,-6.03,.085),this.root.add(this.water.tap.group),e.hit(`tap`,2.5,2.98,.86,1.15,-6.26,-5.8),e.solid(2.42,3,0,.85,-5.64,-5.09,t.enamel),e.box(2.405,2.42,.16,.6,-5.59,-5.14,t.dark),e.box(2.38,2.405,.63,.65,-5.56,-5.17,t.chrome);for(let n of[2.57,2.85])for(let r of[-5.5,-5.23])e.cylinder(n,.85,.868,r,.085,t.dark,14);for(let n of[-5.52,-5.42,-5.31,-5.21]){let r=e.cylinder(2.405,.73,.76,n,.018,t.dark,8);r.rotation.z=Math.PI/2}e.cylinder(2.85,.87,1.02,-5.5,.095,X(8268320,.35),14,.06),e.cylinder(2.85,1.02,1.05,-5.5,.02,t.dark,8),e.hit(`stove`,2.36,3,.1,1.1,-5.64,-5.09),e.box(2.68,3,1.5,2.15,-6.9,-5.09,t.laminate);for(let n=0;n<4;n++)e.box(2.664,2.68,1.52,2.13,-6.88+n*.447,-6.46+n*.447,t.woodLight);this.fridge(),this.microwave(),e.solid(.04,.72,.71,.745,-6.45,-5.45,t.woodLight);for(let n of[.09,.67])for(let r of[-6.4,-5.5])e.box(n-.02,n+.02,0,.71,r-.02,r+.02,t.metal);let r=e.box(.05,.71,.746,.749,-6.44,-5.46,t.tileKitchen);r.castShadow=!1,e.cylinder(.18,.75,.84,-6.3,.035,t.white,10),e.cylinder(.2,.75,.86,-5.6,.03,X(7154210,.4),10),this.stool(1,-5.95),this.stool(.4,-5.12),e.hit(`table`,.04,.78,.7,.95,-6.45,-5.45),this.root.add(this.meal.group),this.props.dinner=this.meal.group;let i=new G(new gd(.17,12,9),X(1513757,.38)),a=i.geometry.attributes.position;for(let e=0;e<a.count;e++){let t=a.getY(e),n=1+Math.sin(e*12.9)*.05-Math.max(0,t)*2.2;a.setXYZ(e,a.getX(e)*n,t>0?t*1.5:t*.95,a.getZ(e)*n)}i.geometry.computeVertexNormals(),i.position.set(1.62,.16,-4.62),e.add(i),this.props.trash=i,e.hit(`trash`,1.4,1.84,0,.5,-4.84,-4.38),this.lightSwitch(`swKitchen`,.24,-4.2,`n`);let o=e.cylinder(0,0,.03,0,.13,t.white,20);o.rotation.x=Math.PI/2,o.position.set(2.1,2,-4.37)}shoes(){let e=new ef({vertexColors:!0,roughness:.62}),t=h3({top:.125,upper:1908e3,sole:921103,lace:3421242}),n=h3({top:.07,upper:5979173,sole:1840402,lace:2759442});for(let[r,i,a,o,s]of[[t,1.452,-2.225,.05,1],[t,1.458,-2.105,-.09,-1],[n,1.448,-1.82,-.04,1],[n,1.462,-1.7,.13,-1]]){let t=new G(r,e);t.position.set(i,.462,a),t.rotation.y=Math.PI+o,t.scale.z=s,t.castShadow=t.receiveShadow=!0,this.root.add(t)}}stool(e,t){let{b:n,m:r}=this;n.cylinder(e,.42,.46,t,.16,r.sofa,14);for(let[i,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.box(e+i*.1-.012,e+i*.1+.012,0,.42,t+a*.1-.012,t+a*.1+.012,r.metal);n.block(e-.13,e+.13,t-.13,t+.13)}fridge(){let{b:e,m:t}=this,[n,r,i,a]=[2.38,2.99,-5.03,-4.42];e.block(n-.04,r,i,a);let o=X(0xc9cdc8,.4);e.box(r-.04,r,0,1.72,i,a,t.enamel),e.box(n,r,0,1.72,i,i+.035,t.enamel),e.box(n,r,0,1.72,a-.035,a,t.enamel),e.box(n,r,1.68,1.72,i,a,t.enamel),e.box(n,r,0,.12,i,a,t.enamel);for(let t of[.5,.85,1.2])e.box(n+.06,r-.04,t,t+.012,i+.035,a-.035,o);e.cylinder(2.6,.862,1.06,-4.9,.035,X(0xd6d8cf,.3),9,.03),e.box(2.7,2.86,1.212,1.29,-4.92,-4.78,X(0xb08a2c,.6)),e.cylinder(2.62,.512,.6,-4.62,.05,X(7020315,.3),10);let s=this.container();s.position.set(2.62,1.212,-4.64),this.root.add(s),this.props.foodFridge=s;let c=this.fridgeDoor=new u4(1.5);c.speed=3,c.pivot.position.set(n,0,a),this.root.add(c.pivot),e.box(-.05,0,.12,1.72,-.61,0,t.enamel,c.pivot),e.box(-.075,-.05,.75,1.15,-.57,-.545,t.chrome,c.pivot);for(let[t,n,r]of[[1.45,-.22,0xa3342a],[1.38,-.34,3107466],[1.5,-.42,0xc09a2f]])e.box(-.056,-.05,t,t+.05,n,n+.05,X(r,.5),c.pivot);let l=new G(new pd(.13,.17),new ef({color:0xb5aa8c,roughness:1}));l.rotation.y=-Math.PI/2,l.position.set(-.052,1.27,-.2),c.pivot.add(l),e.hit(`fridge`,-.09,0,.1,1.72,-.61,0,c.pivot),e.hit(`fridgeInside`,n+.05,r-.05,1.18,1.5,i+.05,a-.05),this.fridgeLight=new mp(0xd8e6ff,0,2.6,1.8),this.fridgeLight.position.set(2.5,1.6,-4.72),this.scene.add(this.fridgeLight)}container(){let e=new U;return this.b.box(-.09,.09,0,.055,-.065,.065,X(9414312,.3,{transparent:!0,opacity:.75}),e),this.b.box(-.08,.08,.004,.045,-.056,.056,X(5979426,1),e),this.b.box(-.095,.095,.055,.064,-.07,.07,X(3828614,.4),e),e}microwave(){let{b:e,m:t}=this,[n,r,i,a,o,s]=[2.5,2.93,.862,1.16,-6.86,-6.36],c=t.enamel;e.box(n,r,i,i+.02,o,s,c),e.box(n,r,a-.02,a,o,s,c),e.box(r-.02,r,i,a,o,s,c),e.box(n,r,i,a,o,o+.02,c),e.box(n,r,i,a,s-.13,s,c);let l=this.container();l.position.set(2.7,i+.025,-6.67),l.visible=!1,this.root.add(l),this.props.foodMicro=l;let u=this.microDoor=new u4(-1.5);u.speed=4,u.pivot.position.set(n,0,o),this.root.add(u.pivot),e.box(-.022,0,i+.022,a,0,.365,c,u.pivot);let d=new G(new pd(.25,.19),new ef({color:657930,roughness:.2,transparent:!0,opacity:.8}));d.rotation.y=-Math.PI/2,d.position.set(-.024,(i+a)/2,.18),u.pivot.add(d);let f=document.createElement(`canvas`);f.width=64,f.height=32;let p=f.getContext(`2d`),m=new tl(f);m.colorSpace=ht,this.display={tex:m,ctx:p,shown:``};let h=new G(new pd(.095,.048),new xs({map:m}));h.rotation.y=-Math.PI/2,h.position.set(n-.002,a-.06,s-.065),this.root.add(h);for(let r=0;r<4;r++)for(let a=0;a<3;a++)e.box(n-.004,n,i+.03+r*.035,i+.055+r*.035,s-.112+a*.032,s-.09+a*.032,t.metal);e.hit(`microwave`,n-.06,r,i,a,o,s),this.microLight=new mp(0xffc070,0,1.3,1.8),this.microLight.position.set(2.42,1.02,-6.66),this.scene.add(this.microLight),this.setDisplay(`23:07`)}setDisplay(e){let t=this.display;t.shown!==e&&(t.shown=e,t.ctx.fillStyle=`#031008`,t.ctx.fillRect(0,0,64,32),t.ctx.fillStyle=`#5dffa0`,t.ctx.font=`bold 22px monospace`,t.ctx.textAlign=`center`,t.ctx.textBaseline=`middle`,t.ctx.fillText(e,32,17),t.tex.needsUpdate=!0)}room(){let{b:e,m:t}=this;this.window(E3),this.curtain(-3.05,-2.3,.12,2.42,-6.66,t.curtain,6,.045),this.curtain(-1.5,-.75,.12,2.42,-6.66,t.curtain,6,.045),e.box(-3.2,-.6,2.42,2.45,-6.68,-6.64,t.woodDark),e.block(-3.75,-.15,-6.9,-6.72),e.hit(`roomWindow`,-2.6,-1.2,.9,2.15,-7,-6.9),e.solid(-3.7,-2.85,.1,.42,-4.95,-2.85,t.sofa),e.box(-3.72,-3.5,.42,.88,-4.95,-2.85,t.sofa),e.box(-3.7,-2.85,.1,.6,-5.08,-4.95,t.sofa),e.box(-3.7,-2.85,.1,.6,-2.85,-2.72,t.sofa),this.root.add(function(){let e=new U,t=e=>new ef({color:e,roughness:.95,side:2}),n=t4(256,256,(e,t,n)=>{e.fillStyle=`#7d8796`,e.fillRect(0,0,t,n);for(let t=0;t<26;t++){let n=t*97%256+4,r=(t*61+t%3*40)%256+4;for(let i of[-256,0,256])for(let a of[-256,0,256]){e.save(),e.translate(n+i,r+a),e.rotate(t*1.7),e.fillStyle=`#4f5d58`,e.beginPath(),e.ellipse(11,5,8,3,.5,0,7),e.ellipse(-9,8,7,3,2.4,0,7),e.fill(),e.fillStyle=t%3?`#a8696a`:`#c2b48c`;for(let t=0;t<5;t++)e.beginPath(),e.arc(Math.cos(t*1.257)*5.5,Math.sin(t*1.257)*5.5,4.4,0,7),e.fill();e.fillStyle=`#d2c7a4`,e.beginPath(),e.arc(0,0,2.6,0,7),e.fill(),e.restore()}}for(let r=0;r<1500;r++)e.fillStyle=`rgba(${r%2?`0,0,0`:`255,250,235`},${Math.random()*.09})`,e.fillRect(Math.random()*t,Math.random()*n,1.5,1.5)});n.repeat.set(1/.42,1/.42);let r=new ef({map:n,roughness:.95,side:2}),i=(t,n)=>{let r=new G(t,n);return r.castShadow=r.receiveShadow=!0,e.add(r),r},a=t(0xaaa595);i(y4({z0:-4.945,z1:-2.855,x0:-3.5,x1:-2.834,top:.433,bottom:.27,puff:0,fold:.004}),a),i(y4({z0:-4.16,z1:-2.87,x0:-3.49,x1:-2.8,top:.436,bottom:.15,puff:.065,fold:.011}),r),i(y4({z0:-4.3,z1:-4.02,x0:-3.48,x1:-2.785,top:.452,bottom:.17,puff:.075,fold:.007}),t(0x9a9789));let o=i(b4(.6,.17,.46,.1),r);o.position.set(-3.18,.5,-4.69),o.rotation.set(.05,.05,0);let s=i(b4(.57,.17,.44,.4),t(0xb6b1a1));return s.position.set(-3.17,.6,-4.66),s.rotation.set(.2,-.13,.03),e}()),this.nightstand();let n=new G(new pd(1.3,1.95),t.rug);n.rotation.set(0,Math.PI/2,Math.PI/2,`YXZ`),n.position.set(-3.742,1.68,-3.9),n.receiveShadow=!0,this.root.add(n),e.hit(`wallRug`,-3.75,-3.68,1,2.3,-4.85,-2.95),e.hit(`sofa`,-3.7,-2.8,.1,.9,-4.95,-2.85);let r=new G(new pd(1.55,2.3),t.rug);r.rotation.x=-Math.PI/2,r.position.set(-1.85,.006,-4),r.receiveShadow=!0,this.root.add(r),e.solid(-2.75,-1.45,.7,.735,-6.72,-6.12,t.laminate);for(let n of[-2.73,-1.51])e.box(n,n+.04,0,.7,-6.7,-6.14,t.laminate);e.box(-2.25,-1.93,.736,.75,-6.52,-6.3,t.dark);let i=e.box(-2.25,-1.93,.75,.96,-6.54,-6.53,t.dark);i.rotation.x=-.25,e.cylinder(-1.65,.736,.82,-6.4,.038,t.white,10),e.solid(-.7,-.17,0,.5,-5.55,-4.6,t.wood),e.box(-.68,-.22,.5,.98,-5.4,-4.78,t.dark);let a=t4(64,48,e=>{e.fillStyle=`#000`,e.fillRect(0,0,64,48)},!1),o=new xs({map:a,color:724240}),s=new G(new pd(.5,.38),o);s.rotation.y=-Math.PI/2,s.position.set(-.683,.75,-5.09),this.root.add(s);let c=new mp(9417471,0,5,1.8);c.position.set(-1,.8,-5.09),this.scene.add(c),this.tv={mat:o,tex:a,light:c,t:0},e.hit(`tv`,-.74,-.2,.5,1,-5.4,-4.78),e.solid(-.85,-.3,0,.42,-6.6,-6.05,t.cardboard);let l=e.box(-.8,-.38,.42,.72,-6.52,-6.12,t.cardboard);l.rotation.y=.2,e.hit(`boxes`,-.9,-.25,0,.75,-6.65,-6),this.wardrobe(),this.lightSwitch(`swRoom`,-.15,-3.18,`e`)}nightstand(){let{b:e,m:t}=this;e.solid(-3.72,-3.36,.06,.48,-5.5,-5.12,t.woodDark),e.box(-3.74,-3.34,.48,.5,-5.52,-5.1,t.wood);for(let n of[.09,.28])e.box(-3.36,-3.348,n,n+.175,-5.48,-5.14,t.wood),e.cylinder(-3.342,n+.078,n+.096,-5.31,.009,t.brass,8);for(let n of[-3.7,-3.4])for(let r of[-5.48,-5.16])e.box(n,n+.025,0,.06,r,r+.025,t.woodDark);e.cylinder(-3.6,.5,.515,-5.38,.062,t.brass,20),e.cylinder(-3.6,.515,.7,-5.38,.009,t.brass,8),e.cylinder(-3.6,.66,.82,-5.38,.1,X(9271893,.95,{side:2}),24,.062);let n=e.box(-3.5,-3.385,.5,.524,-5.34,-5.17,X(5186336,.8));n.rotation.y=.25;let r=e.box(-3.497,-3.383,.504,.52,-5.337,-5.173,t.white);r.rotation.y=.25,e.cylinder(-3.45,.5,.605,-5.43,.029,X(0xa8b6b8,.15,{transparent:!0,opacity:.35}),16,.033)}wardrobe(){let{b:e,m:t}=this,[n,r,i,a]=[-3.4,-1.7,-1.9,-1.31];e.block(n,r,i,a),e.box(-2.55,r,0,2.2,a-.02,a,t.woodDark);let o=e.box(n,-2.55,0,2.2,a-.02,a,t.woodDark);e.box(n,n+.02,0,2.2,i,a,t.wood),e.box(r-.02,r,0,2.2,i,a,t.wood),e.box(-2.5599999999999996,-2.54,0,2.2,i,a,t.woodDark),e.box(n-.02,r+.02,2.2,2.24,i-.04,a,t.wood),e.box(n,r,0,.09,i,a,t.woodDark),this.lining=[o,e.box(n+.02,-2.55,.09,2.2,a-.024,a-.02,t.black)],this.breach=new S4(e,{wall:t.wallHall,floor:t.lino,board:t.woodDark,coat:e=>this.coat(0,0,e,.8)},{x0:n+.02,x1:-2.5599999999999996,h:2.2,z:a}),this.root.add(this.breach.group),e.box(-2.546,r,.1,2.1900000000000004,i-.022,i,t.wood),e.box(-2.5,-2.485,1,1.18,i-.045,i-.022,t.brass);let s=this.wardrobeDoor=new u4(1.14);s.speed=.28,s.pivot.position.set(n,0,i),this.root.add(s.pivot),e.box(0,.846,.1,2.1900000000000004,-.022,0,t.wood,s.pivot),e.box(.78,.795,1,1.18,-.045,-.022,t.brass,s.pivot),e.hit(`wardrobe`,n,r,0,2.2,i-.06,i),this.doorLamps.push([s,[`room`,`street`,`hall`]]);let c=new U,l=X(9205607,.7);for(let e=0;e<4;e++){let t=new G(new ol(.0095,.05+(e===1||e===2?.012:0),3,7),l);t.position.set(-.022,-e*.024,-.028),t.rotation.z=Math.PI/2,c.add(t);let n=new G(new ol(.0105,.03,3,7),l);n.position.set(.012,-e*.024,-.01),n.rotation.x=Math.PI/2,c.add(n)}c.position.set(.846,1.46,0),c.scale.setScalar(1.3),c.visible=!1,s.pivot.add(c),this.props.hand=c}bath(){let{b:e,m:t}=this;e.solid(1.78,2.98,0,.56,-4.18,-3.72,t.enamel),e.box(1.86,2.9,.54,.565,-4.12,-3.78,t.dark),e.solid(2.62,2.98,.55,.82,-3.3,-2.9,t.enamel),e.cylinder(2.84,0,.55,-3.1,.06,t.enamel),e.box(2.655,2.885,.815,.822,-3.22,-2.98,t.dark),e.box(2.9,2.96,.82,.98,-3.12,-3.08,t.chrome),e.box(2.785,2.92,.955,.975,-3.11,-3.09,t.chrome),this.water.bathTap=new p4(2.797,.955,.8225,-3.1,.075),this.root.add(this.water.bathTap.group),e.box(2.97,2.992,1.2,1.75,-3.35,-2.85,t.chrome).castShadow=!1,this.root.add(C2(.47,.52,2.968,1.475,-3.1,{x:1.675,z0:w3.a0,z1:w3.a1})),e.solid(2.1,2.5,0,.4,-2.95,-2.52,t.enamel),e.box(2.12,2.48,.4,.8,-2.62,-2.52,t.enamel),e.hit(`bathTap`,2.6,2.99,.55,1.05,-3.3,-2.9),e.hit(`bathMirror`,2.94,3,1.2,1.75,-3.35,-2.85)}landing(){let{b:e,m:t}=this,n=t.concrete;e.wall(`z`,.2,2.75,3.4,3.55,0,2.7,n),e.wall(`x`,-.2,3.55,2.6,2.75,0,2.7,n,[n6]),e.box(-2.75,3.55,-.2,-.002,.2,2.6,n),e.box(-2.75,3.55,2.5519999999999996,2.73,.2,2.6,n),e.skin(b3,`n`,0,Z,t.stairWall,[t6,S3]),e.skin(b3,`e`,0,Z,t.stairWall),e.skin({...b3,x0:-.2},`s`,0,Z,t.stairWall,[n6]),e.floor(b3,0,t.terrazzo),e.floor(b3,Z,t.ceiling,!1),e.floor({x0:.35,x1:1.25,z0:0,z1:.2},.001,t.terrazzo);let r=e.box(.45,1.15,0,.012,.28,.7,t.coat2);r.castShadow=!1,this.flat46(),e.box(3.375,3.4,0,2.08,.85,1.81,t.white),e.box(3.355,3.38,.01,2.04,.89,1.77,t.woodLight),e.box(3.32,3.355,.95,1.08,.95,1.01,t.chrome);let i=new G(new pd(.1,.075),t.plate48);i.rotation.y=-Math.PI/2,i.position.set(3.352,1.68,1.33),this.root.add(i),this.onlyEighth.push(i),e.hit(`door48`,3.3,3.4,0,2.08,.85,1.81),e.box(1.33,1.39,1.3,1.4,.2,.22,t.dark);let a=this.eight=new G(new pd(.42,.42),t.floors[7]);a.rotation.y=Math.PI,a.position.set(.32,1.86,2.592),this.root.add(a);let o=new G(new pd(.3,.22),t.notice);o.rotation.y=Math.PI,o.position.set(2.45,1.58,2.59),this.root.add(o),e.hit(`notice`,2.28,2.62,1.45,1.72,2.52,2.6);let s={x0:.78,x1:2.02,z0:2.82,z1:3.9};e.box(.68,.78,0,2.3,2.75,4,n),e.box(2.02,2.12,0,2.3,2.75,4,n),e.box(.68,2.12,0,2.3,3.9,4,n),e.box(.68,2.12,2.25,2.35,2.75,4,n),e.box(.68,2.12,-.2,-.002,2.6,4,n),e.skin(s,`w`,0,2.25,t.laminate),e.skin(s,`e`,0,2.25,t.laminate),e.skin(s,`s`,0,2.25,t.laminate),e.floor({...s,z0:2.6},.002,t.lino),e.box(1.99,2.02,1,1.5,3.1,3.3,t.metal),e.block(.9,1.9,2.62,2.75);for(let[n,r]of[[.9,1.4],[1.4,1.9]])this.liftDoors.push(e.box(n+.002,r-.002,.01,2.05,2.66,2.69,t.metal));for(let n of[.83,1.9])e.box(n,n+.07,0,2.12,2.575,2.6,t.metal);e.box(.83,1.97,2.05,2.12,2.575,2.6,t.metal),e.box(2.08,2.17,1.05,1.22,2.58,2.6,t.metal);let c=new G(new sl(.018,12),new xs({color:0xc22a16}));c.rotation.y=Math.PI,c.position.set(2.125,1.14,2.578),this.root.add(c),e.hit(`lift`,.9,2.2,0,2.1,2.55,2.65);let l=new U;e.box(-.13,.13,0,.11,-.09,.09,t.cardboard,l),e.box(-.131,.131,.02,.111,-.018,.018,X(0xa5894f,.3),l);let u=new G(new pd(.1,.07),t.parcelLabel);u.rotation.x=-Math.PI/2,u.position.set(-.06,.1125,.045),l.add(u),l.position.set(.8,.012,.5),l.rotation.y=.22,l.visible=!1,this.root.add(l),this.props.parcel=l;let d=e.hit(`parcel`,-.2,.2,0,.26,-.18,.18,l);d.userData.gated=!0;let f=this.exitDoor;e.box(3.3,3.36,0,2.12,.8,1.86,t.metal,f),e.box(3.26,3.3,.3,1.9,.98,1.02,t.chrome,f),e.box(3.28,3.4,1.05,1.27,.5,.66,t.dark,f);let p=new G(new sl(.035,14),new xs({color:5111674}));p.rotation.y=-Math.PI/2,p.position.set(3.277,1.16,.58),f.add(p);let m=new G(new pd(.62,.2),t.exitSign);m.rotation.y=-Math.PI/2,m.position.set(3.37,2.28,1.33),f.add(m),e.hit(`exit`,3.2,3.4,0,2.12,.42,1.86,f).userData.gated=!0,f.visible=!1,this.root.add(f);for(let n=-2.56;n<-1.42;n+=.11)e.box(n,n+.018,0,2.05,2.66,2.68,t.rail,this.gate);for(let n of[.1,1.05,2])e.box(-2.6,-1.42,n,n+.03,2.655,2.685,t.rail,this.gate);this.gate.visible=!1,this.root.add(this.gate)}flat46(){let{b:e,m:t}=this,n={x0:-1.95,x1:-.5,z0:-1.08,z1:0};e.box(-2.05,-1.95,0,Z,-1.15,0,t.concrete),e.box(-.5,-.4,0,Z,-1.15,0,t.concrete),e.box(-1.95,-.5,0,Z,-1.15,-1.08,t.concrete),e.skin(n,`n`,0,Z,t.wallHall),e.skin(n,`w`,0,Z,t.wallHall),e.skin(n,`e`,0,Z,t.wallHall),e.floor(n,0,t.lino),e.floor(n,Z,t.ceiling,!1),e.block(-1.84,-.96,0,.2);let r=this.door46=new u4(1.35);r.speed=.7,r.pivot.position.set(-1.84,0,.12),this.root.add(r.pivot),e.box(.004,.876,.01,2.04,-.025,.025,t.doorRed,r.pivot),e.box(.78,.84,.95,1.08,.025,.06,t.brass,r.pivot);let i=new G(new pd(.1,.075),t.plate46);i.position.set(.44,1.68,.03),r.pivot.add(i),this.onlyEighth.push(i),e.hit(`door46`,0,.88,0,2.05,-.03,.08,r.pivot),this.doorLamps.push([r,[`landing`]]),e.box(-1.5,-.95,1.76,1.84,-1.075,-1.05,t.woodDark);let a=this.coat(0,0,X(9071134,.85),.8);a.position.set(-1.16,1.78,-.96),a.rotation.y=-Math.PI/2,this.tv46=new mp(0x9dbcff,0,4,1.7),this.tv46.position.set(-.72,.95,-.55),this.scene.add(this.tv46)}stairs(){let{b:e,m:t}=this,n=t.concrete;e.wall(`z`,.2,6.95,-2.75,-2.6,-4,4,n),e.wall(`z`,2.75,6.95,-.2,-.05,-4,4,n);let r={a0:-2.1,a1:-1.2,y0:-.4,y1:.45},i={...r,y0:r.y0+2.7,y1:r.y1+2.7};e.wall(`x`,-2.6,-.2,6.8,6.95,-4,1.2,n,[r]),e.wall(`x`,-2.6,-.2,6.8,6.95,1.2,4,n,[i]),e.skin({...b3},`w`,-4,4,t.stairWall),e.skin(x3,`w`,-4,4,t.stairWall),e.skin(x3,`e`,-4,4,t.stairWall),e.skin(x3,`s`,-4,1.2,t.stairWall,[r]),e.skin(x3,`s`,1.2,4,t.stairWall,[i]);let a=(n,r,i,a,o,s)=>{let c=(s-a)/9,l=(o-i)/9;for(let o=0;o<9;o++){let s=a+c*o,u=s+c,d=l<0?i+l*o:i+l*(o+1);e.box(n,r,d-.2,d,Math.min(s,u),Math.max(s,u),t.terrazzo)}let u=Math.hypot(s-a,o-i),d=e.box(n,r,-.06,.06,-u/2,u/2,t.ceiling);d.position.set((n+r)/2,(i+o)/2-.2,(a+s)/2),d.rotation.x=-Math.atan2(o-i,s-a)};a(-2.6,-1.42,0,2.6,-1.35,5.4),a(-1.28,-.2,0,2.6,1.35,5.4),a(-1.28,-.2,-2.7,2.6,-1.35,5.4),a(-2.6,-1.42,2.7,2.6,1.35,5.4);for(let r of[-1.35,1.35])e.box(-2.6,-.2,r-.18,r-.002,5.4,6.8,n),e.floor({x0:-2.6,x1:-.2,z0:5.4,z1:6.8},r,t.terrazzo);e.box(-2.75,3.4,-2.9,-2.7,.2,2.6,t.terrazzo);for(let[n,r]of[[2.7,4.9],[-2.7,-.2]]){e.skin(b3,`n`,n,r,t.stairWall),e.skin(b3,`e`,n,r,t.stairWall),e.skin({...b3,x0:-.2},`s`,n,r,t.stairWall);for(let i of[-1.84,.35])e.box(i,i+.9,n,Math.min(r,n+2.05),.21,.24,i<0?t.doorRed:t.woodDark)}e.skin(b3,`w`,4,4.9,t.stairWall),e.floor(b3,2.735,t.terrazzo),e.box(-2.75,3.4,4.9,5,.1,2.7,n),e.box(-2.75,3.4,4,4.9,2.6,2.7,n),e.box(-2.6,-.2,4,4.1,2.6,6.8,n),this.stairBlock=e.block(-1.42,-.2,2.62,5.4),this.railBlock=e.block(-1.42,-1.28,2.62,5.4),this.upBlock=e.block(-2.6,-1.42,5.24,5.36),this.gateBlock=e.block(-2.6,-1.42,2.62,2.74),this.railBlock.active=this.upBlock.active=this.gateBlock.active=!1;let o=(n,r,i,a,o)=>{let s=Math.hypot(o-i,a-r),c=e.box(-.022,.022,-.018,.018,-s/2,s/2,t.woodDark);c.position.set(n,(r+a)/2+.92,(i+o)/2),c.rotation.x=-Math.atan2(a-r,o-i);for(let s=0;s<=14;s++){let c=s/14,l=r+(a-r)*c,u=i+(o-i)*c;e.box(n-.008,n+.008,l,l+.91,u-.008,u+.008,t.rail)}};o(-1.38,0,2.66,-1.35,5.36),o(-1.31,0,2.66,1.35,5.36),e.cylinder(-.56,-4,4,6.42,.21,t.metal,16),e.block(-.78,-.2,6.2,6.8);let s=new U;e.box(-.15,.15,0,.26,-.05,0,t.metal,s),e.box(-.06,.06,.2,.22,-.085,-.05,t.chrome,s),s.position.set(-.56,-.62,6.2),this.root.add(s),this.props.chuteDoor=s,e.hit(`chute`,-.8,-.32,-.75,-.2,6.08,6.25);let c=s.clone();c.position.y+=2.7,this.root.add(c);for(let n of[r,i])e.box(n.a0,n.a1,n.y0,n.y0+.05,6.86,6.9,t.white),e.box(n.a0,n.a1,n.y1-.05,n.y1,6.86,6.9,t.white),e.box(-1.675,-1.625,n.y0,n.y1,6.86,6.9,t.white);e.cylinder(-1.35,-.4,-.31,6.84,.035,t.metal,10)}outside(){let{m:e}=this,t=new G(new pd(110,36),e.facade);t.position.set(-4,-3,-66),this.scene.add(t);let n=t.clone();n.position.set(8,-3,60),n.rotation.y=Math.PI,this.scene.add(n);let r=i6.y,i=new G(new pd(160,64),new xs({color:1843499}));i.rotation.x=-Math.PI/2,i.position.set(0,r,-38),this.scene.add(i);let a=new G(new pd(160,5),new xs({color:921879}));a.rotation.x=-Math.PI/2,a.position.set(0,r+.02,-39),this.scene.add(a);let o=t4(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,196,120,.85)`),t.addColorStop(.4,`rgba(235,160,85,.4)`),t.addColorStop(1,`rgba(200,120,60,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)},!1),s=new xs({map:o,transparent:!0,depthWrite:!1});for(let[e,t]of[[i6.x,i6.z],[-19,-36],[25,-37]]){let n=new G(new pd(12,12),s);n.rotation.x=-Math.PI/2,n.position.set(e,r+.05,t),this.scene.add(n);let i=new G(new cl(.07,.1,6.5,6),new xs({color:460811}));i.position.set(e+1.3,r+3.25,t-.4),this.scene.add(i);let a=new ms(new es({map:o,transparent:!0,depthWrite:!1,blending:2}));a.scale.set(2.6,2.6,1),a.position.set(e+.9,r+6.5,t-.4),this.scene.add(a)}let c=new xs({color:658449}),l=new xs({color:2896704});for(let e of[-15,-9.5,9,14.5,20]){let t=new G(new al(4.2,.8,1.8),c);t.position.set(e,r+.6,-35.6);let n=new G(new al(2.2,.6,1.6),c);n.position.set(e,r+1.3,-35.6);let i=new G(new al(2.2,.12,1.6),l);i.position.set(e,r+1.65,-35.6),this.scene.add(t,n,i)}let u=new xs({color:657673}),d=new xs({color:8018454}),f=(e,t,n,r=0)=>{let i=new G(e,t);i.position.set(r,n,0),this.watcher.add(i)};for(let e of[-1,1])f(new ol(.09,.7,3,6),u,.45,e*.11);f(new ol(.24,.42,3,8),d,1.18),f(new gd(.13,8,8),u,1.72),this.watcher.position.copy(i6).add(new V(-.2,0,1.1));let p=new G(new pd(.6,3.2),new xs({color:328965,transparent:!0,opacity:.55}));p.rotation.x=-Math.PI/2,p.position.set(0,.07,1.6),this.watcher.add(p),this.watcher.visible=!1,this.scene.add(this.watcher),this.ownFacade();let m=new Float32Array(4500);for(let e=0;e<1500;e++)m[e*3]=-13+Math.random()*28,m[e*3+1]=-20+Math.random()*27,m[e*3+2]=-8-Math.random()*Math.random()*28;let h=new go;h.setAttribute(`position`,new Ta(m,3)),this.snow=new Tc(h,new bc({color:0xaab4c4,size:.055,transparent:!0,opacity:.75,depthWrite:!1})),this.snow.frustumCulled=!1,this.scene.add(this.snow)}ownFacade(){let e=this.ourHouse,t=(e,t,n,r)=>(e.rotation.y=Math.PI,e.position.set(t,n,r),e);e.add(t(new G(new pd(60,32),this.m.ownFacade),.85,-2.49,-7.3)),e.add(t(new G(new pd(60,2),new xs({color:855828})),.85,-19.3,-7.3));let n=e=>new xs({color:e}),r=(n,r,i,a,o,s)=>e.add(t(new G(new pd(r-n,a-i),s),(n+r)/2,(i+a)/2,o)),i=i6.y;r(-.5,2.9,i,i+3.1,-7.34,n(1775378)),r(.55,1.75,i+.1,i+2.3,-7.36,n(2830134)),r(1.13,1.16,i+.1,i+2.3,-7.37,n(723983)),r(-.8,3.2,i+2.85,i+3.05,-7.6,n(3094338)),r(.55,1.75,i+.1,i+2.3,-7.365,new xs({color:6965798,transparent:!0,opacity:.35}));for(let e=-28;e<30;e+=4.4)Math.abs(e-1)>2.4&&r(e,e+1.1,i+.35,i+.8,-7.34,n(263430));let a=new xs({map:t4(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,220,165,1)`),t.addColorStop(.05,`rgba(255,196,120,.55)`),t.addColorStop(.16,`rgba(240,160,80,.12)`),t.addColorStop(.45,`rgba(220,140,70,.025)`),t.addColorStop(1,`rgba(200,120,50,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)},!1),transparent:!0,depthWrite:!1,blending:2});r(-1.85,4.15,i-.45,i+5.55,-7.7,a);let o=new G(new pd(9,7),a);o.rotation.x=-Math.PI/2,o.position.set(1.15,i+.06,-9.4),e.add(o);let s=n(1119516);for(let t=0;t<26;t++){let n=t/25,r=new G(new pd(.13,.3),s);r.rotation.set(-Math.PI/2,0,.05),r.position.set(1.15-n*.55+(t%2?.14:-.14),i+.07,-8.4-n*17),e.add(r)}let c=this.ourWindow,l=t4(64,64,e=>{let t=e.createRadialGradient(32,12,4,32,26,54);t.addColorStop(0,`#ffe2a6`),t.addColorStop(1,`#b9742c`),e.fillStyle=t,e.fillRect(0,0,64,64)},!1);c.add(t(new G(new pd(1.4,1.32),new xs({map:l,fog:!1})),1.6,1.54,-7.32));let u=new xs({color:328707,fog:!1});for(let[e,n]of[[1.35,0],[1.88,-.07]]){let r=new U,i=new ou;i.moveTo(-.27,.88),i.lineTo(-.245,1.32),i.quadraticCurveTo(-.22,1.47,-.08,1.5),i.lineTo(.08,1.5),i.quadraticCurveTo(.22,1.47,.245,1.32),i.lineTo(.27,.88),r.add(new G(new hd(i),u));let a=new G(new sl(.125,18),u);a.scale.y=1.25,a.position.y=1.63,r.add(a),t(r,e,n,-7.34),r.visible=!1,c.add(r),this.pair.push(r)}c.add(t(new G(new pd(.05,1.32),u),1.77,1.54,-7.36)),c.visible=!1,e.add(c),e.visible=!1,this.scene.add(e)}lights(){let{b:e,m:t}=this,n=(e,t,n)=>new V(e,t,n),r=this.lamps;r.hall=new d4(this.scene,n(.8,2.22,-2.1),0xffc078,7,9),r.kitchen=new d4(this.scene,n(1.5,1.92,-5.65),0xffcf90,6.6,9),r.room=new d4(this.scene,n(-1.95,2,-4.1),0xffb56c,9.5,10),r.bath=new d4(this.scene,n(2.35,2.2,-3.2),0xe6f0e4,5,5),r.landing=new d4(this.scene,n(-.2,2.3,1.4),0xd9e0b0,7.5,11),r.mid=new d4(this.scene,n(-1.5,.95,6.2),0xffb870,4.2,8),r.lift=new d4(this.scene,n(1.4,2,3.3),15266e3,4.5,6),r.street=new d4(this.scene,n(-1.9,1.75,-6.5),8493256,5,10),r.yard=new d4(this.scene,n(1.6,1.8,-6.6),8493256,3.2,9),r.mid2=new d4(this.scene,n(-1.5,3.65,6.2),0xffb870,4.2,8),this.siren.position.set(.8,1.7,-1.2),this.scene.add(this.siren);let i=(e,t,n,i)=>{let a=r[e].light.position,o=new G(new gd(t,14,10));o.position.set(a.x,n,a.z),r[e].glow(o,i),this.root.add(o)},a=(n,i)=>{let a=r[n].light.position,o=e.cylinder(a.x,i,Z,a.z,.006,t.dark,5);o.castShadow=!1};i(`hall`,.09,2.4,0xffd9a0),i(`bath`,.07,2.42,0xf2f6e6),i(`landing`,.08,2.46,0xeef2c6),i(`mid`,.06,1.1,0xffcf90),i(`mid2`,.06,3.8,0xffcf90),a(`kitchen`,2.2);let o=new G(new cl(.05,.2,.17,18,1,!0),new ef({color:9190178,side:2,roughness:.6}));o.position.set(1.5,2.12,-5.65),o.castShadow=!0,this.root.add(o),i(`kitchen`,.045,2.05,0xffe0b0),a(`room`,2.25);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=new G(new gd(.075,12,9));n.position.set(-1.95+Math.cos(t)*.17,2.2,-4.1+Math.sin(t)*.17),e===0&&r.room.glow(n,0xffcf95),this.root.add(n),this.chandelier.push(n)}this.chandelier[1].material=this.chandelier[2].material=this.chandelier[0].material;let s=new G(new pd(.8,.5));s.rotation.x=Math.PI/2,s.position.set(1.4,2.245,3.35),r.lift.glow(s,0xeef4d8),this.root.add(s),r.kitchen.set(!1),r.room.set(!1),r.bath.set(!1),r.lift.set(!1),r.mid2.set(!1),r.landing.flicker=.16}chandelier=[];floorAt=(e,t)=>this.loop&&t>2.6?t>=5.4?this.high?1.35:-1.35:(t-2.6)/2.8*(e>-1.35?1.35:-1.35):t<=2.6||e>-1.35?t>5.4&&e<=-.2?-1.35:0:t>=5.4?-1.35:-1.35*((t-2.6)/2.8);surfaceAt=(e,t)=>t>.1?`concrete`:e>1.65&&t>-4.25?`tile`:e<-.1?e>-2.63&&e<-1.07&&t>-5.15&&t<-2.85?`carpet`:`wood`:`lino`;setLatch(e){this.latched=e}openStairs(){this.loop=!0,this.stairBlock.active=!1,this.railBlock.active=!0,this.lamps.mid2.set(!0),this.dirty()}descend(e,t){return t>2.7&&t<5.4&&(this.high=e>-1.35),this.upBlock.active=this.high&&t>5.4,t<5.58||this.high?!1:(this.high=this.upBlock.active=!0,!0)}breakThrough(){this.breach.group.visible=!0;for(let e of this.lining)e.visible=!1;this.tv46.position.set(-2.42,.62,-.62),this.tv46.distance=1.75,this.tv46K=.55,this.tv46On=!0}tvHome(){this.tv46.position.set(-.72,.95,-.55),this.tv46.distance=4,this.tv46K=1,this.tv46On=!1}glare(e){this.tv46.position.copy(e),this.tv46.distance=4,this.tv46K=.15,this.tv46On=!0}get isHigh(){return this.high}snapLift(e){this.liftOpen=e,this.liftK=e?.999:.001}setFloor(e){let t=this.m.floors[e-1];this.eight.material=t;for(let t of this.onlyEighth)t.visible=e===8;this.exitDoor.visible=this.gate.visible=this.gateBlock.active=e===1,e!==8&&(this.frontDoor.snap(!1),this.props.parcel.visible=!1),this.dirty([`landing`])}nightVision(){this.m.facade.color.setScalar(2.6),this.scene.background=new W(2304054)}wiggleHandle(e){this.handle.rotation.z=-e*.5}dirty(e=Object.keys(this.lamps)){for(let t of e)this.lamps[t].dirty()}bounce(e){let t=t=>e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1,n=t(y3)?this.lamps.bath:t(g3)?this.lamps.hall:t(v3)?this.lamps.kitchen:t(_3)?this.lamps.room:null;return this.glow.copy(n?n.light.color:a6).multiplyScalar(n?n.level*.26:0)}update(e){for(let t in this.lamps)this.lamps[t].update(e);for(let[t,n]of this.doorLamps)t.update(e)&&this.dirty(n);this.water.tap.update(e),this.water.bathTap.update(e),this.fridgeDoor.update(e),this.microDoor.update(e),this.stranger.update(e),this.lurker.update(e);for(let t of this.squad)t.update(e);this.turn=1-this.turn;for(let e of[this.stranger.group,this.lurker.group,this.squad[0].group])e.visible&&Object.values(this.lamps).filter(e=>e.on).sort((t,n)=>t.light.position.distanceToSquared(e.position)-n.light.position.distanceToSquared(e.position))[this.turn]?.dirty();this.clockT+=e,this.siren.intensity=this.sirenOn?this.clockT*2.6%1<.5?16:1.5:0,this.tv46.intensity=this.tv46On?(1.6+Math.sin(this.clockT*13)*.5+Math.sin(this.clockT*31)*.4)*this.tv46K:0,this.latchBolt.position.x=z.damp(this.latchBolt.position.x,this.latched?.805:.72,18,e),this.bathBolt.position.z=z.damp(this.bathBolt.position.z,this.bathLatched?.67:.56,18,e),this.breach.update(e),this.fridgeLight.intensity=this.power?Math.min(1,Math.abs(this.fridgeDoor.angle)*2)*.75:0,this.microLight.intensity=z.damp(this.microLight.intensity,this.power&&(this.microOn||Math.abs(this.microDoor.angle)>.2)?.9:0,14,e),this.microOn&&(this.props.foodMicro.rotation.y+=e*.7);let t=this.liftK;if(this.liftK=z.clamp(this.liftK+(this.liftOpen?1:-1)*e*.85,0,1),this.liftK!==t){let e=this.liftK*this.liftK*(3-2*this.liftK);this.liftDoors[0].position.x=1.15-e*.49,this.liftDoors[1].position.x=1.65+e*.49,this.dirty([`landing`,`lift`])}let n=this.tv;if(n.t-=e,this.tvOn&&n.t<=0){n.t=.05;let e=n.tex.image.getContext(`2d`),t=e.createImageData(64,48);for(let e=0;e<t.data.length;e+=4){let n=Math.random()*215;t.data[e]=t.data[e+1]=n,t.data[e+2]=n*1.12,t.data[e+3]=255}e.putImageData(t,0,0),n.tex.needsUpdate=!0,n.mat.color.setScalar(.75),n.light.intensity=1.5+Math.random()*.7}else this.tvOn||(n.mat.color.set(724240),n.light.intensity=0);let[r]=this.squad;r.group.visible&&(r.lens.getWorldPosition(n.light.position),n.light.color.set(0xffe2b4),n.light.intensity=3.2);let i=this.snow.geometry.attributes.position;for(let t=0;t<i.count;t++){let n=i.getY(t)-e*(.7+t%7*.09);n<-20&&(n=7),i.setY(t,n),i.setX(t,i.getX(t)+Math.sin(n*.8+t)*e*.16)}i.needsUpdate=!0}},s6=`kv47`,c6=`${s6}.save`,l6=`${s6}.settings`,u6=`${s6}.fork`,d6=`${s6}.endings`,f6=1.75,p6=e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}},m6=class e{canvas;renderer;camera=new up(68,16/9,.04,130);world=new o6;player;snd=new Ey;music=this.snd.music;dir=new e2;vhs;hud;phone;settings={sens:1,volume:.8,music:.8,vhs:1,lines:600,...p6(l6)};state=`menu`;save={at:`start`,opened:!1,parcel:!1,latched:!1,triedWardrobe:!1};torch=new fp(0xdfe8ff,0,11,.52,.75,.9);drone=null;ticks=new Set;seated=null;handlers=new Map;ray=new im;aimed=null;held=null;hand=new U;last=0;drag=!1;noLock=!1;loose=!1;hadLock=!1;pausedAt=0;unattended=!1;sayId=0;peepDone=null;isFull=!1;redrawMenu=()=>{};constructor(e,t){this.canvas=e,this.renderer=new iv({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.vhs=new o2(this.renderer),this.player=new i2(this.camera,this.world.colliders),this.player.floorAt=this.world.floorAt,this.player.surfaceAt=this.world.surfaceAt,this.player.onStep=(e,t)=>this.snd.step(e,t),this.world.scene.add(this.camera),this.camera.layers.enable(2),this.camera.add(this.hand,this.torch,this.torch.target),this.hand.position.set(.24,-.23,-.5),this.torch.position.set(.12,-.1,0),this.torch.target.position.set(0,0,-4),this.ray.far=f6,this.ray.camera=this.camera,this.hud=new v2(t),this.phone=new y2(t),this.phone.onNotify=(e,t)=>{this.snd.phoneBuzz(),this.phone.isOpen||this.hud.banner(e,t)},this.phone.onToggle=e=>{e&&(this.hud.hideBanner(),this.hud.remind())},this.applySettings(),this.bind(),addEventListener(`resize`,()=>this.resize());let n=e=>{this.isFull=e,this.state!==`play`&&this.redrawMenu()};window.desktop?window.desktop.onFull(n):document.addEventListener(`fullscreenchange`,()=>n(!!document.fullscreenElement)),this.resize()}on(e,t,n){this.handlers.set(e,{label:t,act:n})}off(...e){for(let t of e)this.handlers.delete(t)}wait(e){return this.dir.wait(e)}async say(e,t,n=0,r=0){let i=++this.sayId;this.hud.subtitle(e,t),await this.dir.wait(Math.max(1.3+q(e).length*.052,r+.35)+n),i===this.sayId&&this.hud.subtitle(null)}objective(e){this.hud.objective(e)}hold(e){this.held&&this.hand.remove(this.held),this.held=e,e&&this.hand.add(e),this.world.hero.hold(e)}get isHolding(){return this.held!==null}still(){this.player.fix(`seat`,this.camera.position.clone(),this.camera.position.clone().add(this.camera.getWorldDirection(new V)))}peep(e,t){return this.vhs.u.uPeep.value=1,this.player.fix(`peep`,e,t),this.camera.near=.02,this.phone.toggle(!1),new Promise(e=>this.peepDone=e)}get peeping(){return this.peepDone!==null}endPeep(){if(!this.peepDone)return;let e=this.peepDone;this.peepDone=null,this.vhs.u.uPeep.value=0,this.camera.near=.04,this.player.free(),this.camera.position.set(this.player.pos.x,this.player.pos.y+1.6,this.player.pos.z),this.camera.fov=68,this.camera.updateProjectionMatrix(),e()}gaze(e){return e.clone().sub(this.camera.position).normalize().dot(this.camera.getWorldDirection(new V))}checkpoint(e){this.save.at=e,this.save.latched=this.world.latched,localStorage.setItem(c6,JSON.stringify(this.save)),e===`dark`&&localStorage.setItem(u6,JSON.stringify(this.save))}static seen(){return p6(d6)??[]}static hasFork(){return p6(u6)!==null}replayFork(){localStorage.setItem(c6,localStorage.getItem(u6)??`null`),this.restart(!0)}static loadSave(){return p6(c6)}static clearSave(){localStorage.removeItem(c6)}async lock(){if(this.unattended)return;this.loose=this.hadLock;try{await this.grab().catch(async()=>{await new Promise(e=>setTimeout(e,1500)),this.state===`play`&&await this.grab()}),this.noLock=!1}catch{this.noLock=!this.hadLock}if(this.state!==`play`)return;let e=!document.pointerLockElement;this.hud.dragHint(e?this.noLock?`Чтобы осмотреться, двигайте мышь с зажатой кнопкой`:`Щёлкните мышью, чтобы курсор не мешал`:null)}grab(){return document.pointerLockElement?Promise.resolve():new Promise((e,t)=>{let n=()=>{document.removeEventListener(`pointerlockchange`,n),document.removeEventListener(`pointerlockerror`,n),document.pointerLockElement?e():t(Error(`no pointer lock`))};document.addEventListener(`pointerlockchange`,n),document.addEventListener(`pointerlockerror`,n),Promise.resolve(this.canvas.requestPointerLock()).catch(n)})}applySettings(){let e=this.settings;this.player.sensitivity=e.sens,this.vhs.u.uVhs.value=e.vhs,this.snd.setVolume(e.volume),this.music.setVolume(e.music)}bind(){addEventListener(`keydown`,e=>{if(e.code===`Tab`&&e.preventDefault(),e.repeat)return;if(this.state===`pause`&&e.code===`Escape`&&performance.now()-this.pausedAt>250)return this.play();if(this.state!==`play`)return;if(e.code===`Escape`)return this.pause();let t=/^(?:Digit|Numpad)([1-4])$/.exec(e.code);if(this.phone.isOpen)e.code===`Tab`||e.code===`KeyE`?this.phone.toggle(!1):e.code===`KeyA`||e.code===`ArrowLeft`?this.phone.shift(-1):e.code===`KeyD`||e.code===`ArrowRight`?this.phone.shift(1):e.code===`KeyW`||e.code===`ArrowUp`?this.phone.scroll(-90):e.code===`KeyS`||e.code===`ArrowDown`?this.phone.scroll(90):t&&this.phone.digit(Number(t[1]));else if(!(t&&this.hud.digit(Number(t[1])))){if(e.code===`Tab`&&!this.peeping&&this.player.mode!==`off`)this.player.keys.clear(),this.phone.toggle(!0);else{if(e.code===`KeyE`)return this.use();e.code===`KeyF`?(this.snd.click(null,.25),this.torch.intensity=this.torch.intensity?0:5.5):this.player.keys.add(e.code)}}}),addEventListener(`keyup`,e=>this.player.keys.delete(e.code)),addEventListener(`blur`,()=>this.player.keys.clear()),this.canvas.addEventListener(`mousedown`,e=>{this.state===`play`&&(this.drag=!0,!document.pointerLockElement&&(this.lock(),!this.noLock)||(e.button===2?this.player.zoom=!0:e.button===0&&!this.noLock&&!this.phone.isOpen&&this.use()))}),addEventListener(`mouseup`,e=>{this.drag=!1,e.button===2&&(this.player.zoom=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{this.state!==`play`||this.phone.isOpen||(document.pointerLockElement===this.canvas||this.loose?this.player.look(e.movementX,e.movementY):this.noLock&&this.drag&&this.player.look(e.movementX*1.6,e.movementY*1.6))}),addEventListener(`wheel`,e=>this.phone.isOpen&&this.phone.scroll(e.deltaY),{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement?(this.hadLock=!0,this.loose=!1,this.hud.dragHint(null)):this.state===`play`&&!this.noLock&&this.pause()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`play`&&!this.noLock&&this.pause()})}act(e){return new Promise(t=>this.seated={label:e,go:t})}use(){if(this.peeping)return this.endPeep();if(this.seated&&this.player.mode===`seat`){let{go:e}=this.seated;return this.seated=null,e()}this.player.mode===`free`&&this.aimed?.act()}aim(){if(this.aimed=null,this.player.mode!==`free`||this.phone.isOpen)return this.hud.prompt(this.phone.isOpen?null:this.peeping?`Отойти от глазка`:this.player.mode===`seat`?this.seated?.label??null:null);this.ray.setFromCamera(new B(0,0),this.camera);for(let e of this.ray.intersectObject(this.world.root,!0)){let t=e.object.userData.id;if(!t){let t=e.object;for(;t&&t.visible;)t=t.parent;if(t)continue;break}if(e.object.userData.gated&&!e.object.parent?.visible)continue;let n=this.handlers.get(t),r=typeof n?.label==`function`?n.label():n?.label;if(n&&r)return this.aimed=n,this.hud.prompt(r)}this.hud.prompt(null)}play(){this.state=`play`,this.hud.menu(null),this.hud.playing(!0),this.snd.start(),this.lock()}pause(){this.state===`play`&&(this.state=`pause`,this.pausedAt=performance.now(),document.pointerLockElement&&document.exitPointerLock(),this.player.keys.clear(),this.player.zoom=!1,this.hud.playing(!1),this.snd.suspend(),this.openMenu(`Пауза`,`Эпизод 1. Вам курьер`,[[`Продолжить`,()=>this.play()],[`С последнего сохранения`,()=>this.restart(!0)],[`В главное меню`,()=>this.restart(!1)]]))}finish(t){this.state=`end`;let{title:n,good:r}=h2[t];r&&e.clearSave(),localStorage.setItem(d6,JSON.stringify([...new Set([...e.seen(),t])])),document.pointerLockElement&&document.exitPointerLock(),this.openMenu(n,r?`Вы выбрались`:`Эпизод 1. Вам курьер`,[...r?[]:[[`С последнего сохранения`,()=>this.restart(!0)]],...e.hasFork()?[[`С момента, когда погас свет`,()=>this.replayFork()]]:[],[`В главное меню`,()=>this.restart(!1)]])}openMenu(t,n,r){let i=this.state===`pause`?this.hud.objectiveText||null:void 0;this.redrawMenu=()=>this.openMenu(t,n,r);let a=window.desktop;this.hud.menu({title:t,sub:n,goal:i,items:[...r,[this.isFull?`Оконный режим`:`На весь экран`,()=>this.fullscreen()],...a?[[`Выйти из игры`,()=>a.quit()]]:[]],endings:this.state===`pause`?void 0:e.seen(),settings:this.settings,onLang:()=>{this.phone.render(),this.redrawMenu()},onSettings:e=>{localStorage.setItem(l6,JSON.stringify(e)),this.applySettings(),this.resize()}})}fullscreen(){window.desktop?window.desktop.toggleFull():document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}async warm(){this.renderer.setRenderTarget(this.vhs.target);let e=this.renderer.compileAsync(this.world.scene,this.camera);this.renderer.setRenderTarget(null),await e}restart(e){e&&sessionStorage.setItem(`kv47.resume`,`1`),location.reload()}resize(){let e=Math.max(2,innerWidth),t=Math.max(2,innerHeight);this.renderer.setPixelRatio(1),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.vhs.resize(e,t,this.settings.lines)}frame=e=>{let t=Math.min(.05,(e-this.last)/1e3||.016);this.last=e,this.step(t),requestAnimationFrame(this.frame)};step(e){if(this.state!==`pause`&&(this.world.update(e),this.vhs.update(e)),this.state===`play`){this.dir.update(e);for(let t of this.ticks)t(e);this.phone.isOpen||this.player.update(e),this.hud.update(e),this.world.hero.update(e,this.camera,this.player.speed,this.torch.intensity>0,this.world.bounce(this.player.pos)),this.camera.updateMatrixWorld(),this.world.root.updateMatrixWorld(),this.aim(),this.snd.listen(this.camera),this.hand.position.y=-.23+Math.sin(this.dir.time*1.3)*.003}this.vhs.render(this.world.scene,this.camera)}},h6=(e,t,n)=>new V(e,t,n),Q={door:h6(.8,1.1,.1),lock:h6(1.12,1,.1),bell:h6(1.36,1.35,.1),lift:h6(1.4,1.1,2.7),wardrobe:h6(-2.9,1.2,-1.8),intercom:h6(1.55,1.5,-.56),micro:h6(2.6,1,-6.6),chute:h6(-.56,-.5,6.2)};function g6(e,t,n){t.isOpen?(t.close(),e.dir.wait(.55).then(()=>e.snd.doorClose(n,.4,.08))):(t.open(),e.snd.doorOpen(n))}var _6=(e,t)=>t>.1?`landing`:e<-.07?`room`:t<-4.28?`kitchen`:e>1.68?`bath`:`hall`,v6={W:[-2.5,-2.45],R1:[-1.7,-2.9],R2:[-1.75,-4.9],R3:[-1.7,-5.7],RD:[-.6,-2.6],H1:[.75,-2.6],H0:[.8,-.9],HB:[1.15,-3.35],H2:[.8,-3.9],K1:[.8,-4.75],K2:[1.65,-5.3],K3:[1.65,-6.2],B1:[2.1,-3.35],L0:[.8,.75],L1:[-.9,1.4],L2:[-1.9,2.1]},y6=[[`W`,`R1`],[`R1`,`R2`],[`R2`,`R3`],[`R1`,`RD`],[`RD`,`H1`],[`H1`,`H0`],[`H1`,`H2`],[`H1`,`HB`],[`HB`,`H2`],[`H2`,`K1`],[`K1`,`K2`],[`K2`,`K3`],[`HB`,`B1`],[`H0`,`L0`],[`L0`,`L1`],[`L1`,`L2`]],b6=[`K1`,`H1`,`H0`,`RD`,`R2`,`R1`,`H1`,`HB`,`B1`,`H2`,`K2`],x6=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),S6=class{g;caught=!1;arrived=!1;on=!1;scored=!0;pos=[0,0];mode=`search`;goal=[0,0];path=[];pathZone=null;round=0;pause=0;sense=0;lost=0;sees=!1;stride=0;yaw=0;stuck=0;age=0;met=!1;breath=0;ray=new im;constructor(e){this.g=e}start(e,t=0){this.on=!0,this.pos=[...v6[e]],this.goal=v6[e],this.pause=t,this.g.world.lurker.put(this.pos[0],this.pos[1],this.yaw),this.g.ticks.add(this.tick)}stop(){this.on=!1,this.g.ticks.delete(this.tick),this.g.world.lurker.pace=0,this.g.world.lurker.hide()}noise(e,t){this.mode===`search`&&(this.goal=[e,t],this.pause=.35)}send(e){this.mode=`sent`,this.goal=v6[e],this.arrived=!1,this.pause=0}release(e,t=!1){let n=this.g.player.pos;this.mode=`search`,this.goal=t?[n.x,n.z]:[...this.pos],this.met=t,this.wary=t,this.sees=!1,this.sense=t?e:0,this.pause=e,this.age=0}wary=!1;get distance(){return x6(this.pos,[this.g.player.pos.x,this.g.player.pos.z])}get watched(){let{g:e}=this;return e.gaze(new V(this.pos[0],1.3,this.pos[1]))>.95&&this.clear()}get safe(){let{world:e,player:t}=this.g;return e.bathLatched&&!e.bathDoor.isOpen&&_6(t.pos.x,t.pos.z)===`bath`}look(){let{g:e}=this,t=e.player.pos,n=this.pos,r=x6(n,[t.x,t.z]);return r>(_6(t.x,t.z)===`landing`?9:e.torch.intensity?7:e.player.speed>2?4.4:e.player.speed>.4?3:1.7)*(this.age>60?1.7:1)||r>1.1&&(Math.sin(this.yaw)*(t.x-n[0])+Math.cos(this.yaw)*(t.z-n[1]))/r<.2?!1:this.clear()}clear(){let{g:e}=this,t=this.pos,n=new V(t[0],1.6,t[1]),r=e.camera.position.clone().sub(n);this.ray.far=Math.max(.05,r.length()-.25),this.ray.set(n,r.normalize());for(let t of this.ray.intersectObject(e.world.root,!0)){if(t.object.userData.id)continue;let n=t.object;for(;n&&n.visible&&n!==e.world.lurker.group;)n=n.parent;if(!n)return!1}return!0}route(e){let t=_6(...e);for(this.path.length&&this.pathZone===t||(this.path=this.plan(e),this.pathZone=t),this.path[this.path.length-1]=e;this.path.length>1&&x6(this.pos,this.path[0])<.2;)this.path.shift();return this.path[0]}plan(e){let[t,n]=[_6(...this.pos),_6(...e)];if(t===n)return[e];let r=Object.keys(v6),i=e=>_6(...v6[e]),a=Object.fromEntries(r.map(t=>[t,i(t)===n?x6(v6[t],e):1/0]));for(let e=0;e<r.length;e++)for(let[e,t]of y6){let n=x6(v6[e],v6[t]);a[e]=Math.min(a[e],a[t]+n),a[t]=Math.min(a[t],a[e]+n)}let o=(e,t)=>e.sort((e,n)=>a[e]+x6(t,v6[e])-a[n]-x6(t,v6[n]))[0],s=o(r.filter(e=>i(e)===t),this.pos),c=[v6[s]];for(;i(s)!==n;)s=o(y6.flatMap(([e,t])=>e===s?[t]:t===s?[e]:[]),v6[s]),c.push(v6[s]);return[...c,e]}score(e){let{music:t}=this.g;this.scored&&this.mode!==`sent`&&(this.mode===`chase`?(t.play(`chase`,{gain:1.7},.15),t.heat(z.clamp(1.3-e/4,.2,1),.5)):(t.theme===`chase`||t.theme===`dark`)&&(t.play(`dark`,{gain:.55},3),t.heat(z.clamp((6-e)/4.5,0,1),1.2)))}tick=e=>{let{g:t}=this,{world:n,snd:r,player:i}=t,a=i.pos;this.age+=e;let o=x6(this.pos,[a.x,a.z]);if(this.mode!==`sent`){(this.sense-=e)<=0&&(this.sense=.15,this.sees=!this.safe&&this.look(),this.sees&&this.mode!==`chase`&&(this.mode=`chase`,this.pause=this.met?.45:1,this.met=!0,t.music.hit(`jolt`,1.3),r.sting(.12,2),t.vhs.glitch(.4))),this.sees&&(this.lost=0),this.mode===`chase`?(this.lost+=e,this.lost<.9?this.goal=[a.x,a.z]:(this.lost>5||this.arrived&&this.lost>2.4)&&(this.mode=`search`)):i.speed>2&&o<6.5&&this.noise(a.x,a.z);let n=_6(...this.pos)!==_6(a.x,a.z)&&!this.sees;if(o<.72&&!this.safe&&!n)return this.caught=!0,this.g.ticks.delete(this.tick)}this.score(o);let s=n.lurker;if(this.arrived=x6(this.pos,this.goal)<.2,this.mode===`search`&&o<2.6&&(this.breath-=e)<=0&&(this.breath=2.4,r.breath(new V(this.pos[0],1.6,this.pos[1]),.8)),(this.pause-=e)>0||this.arrived){if(s.pace=0,this.pause>0&&(this.mode===`chase`||this.wary)){let t=Math.atan2(a.x-this.pos[0],a.z-this.pos[1]),n=Math.atan2(Math.sin(t-this.yaw),Math.cos(t-this.yaw));s.headYaw=z.clamp(n,-1.1,1.1),this.yaw+=n*Math.min(1,e*(this.mode===`chase`?4:1.1)),s.put(this.pos[0],this.pos[1],this.yaw);return}this.arrived&&this.mode===`search`&&this.pause<=0&&(this.pause=1.2+Math.random()*1.4,this.round=(this.round+1)%b6.length,this.goal=v6[b6[this.round]]),s.headYaw=this.mode===`search`?Math.sin(this.age*1.3)*.7:0;return}this.wary=!1;let c=this.route(this.goal),[l,u]=[_6(...this.pos),_6(...c)];for(let[e,t,i]of[[`room`,n.roomDoor,[-.1,1,-2.6]],[`bath`,n.bathDoor,[1.65,1,-3.3]]])if(!(l===u||l!==e&&u!==e||t.isOpen)){if(e===`bath`&&n.bathLatched){this.goal=[...this.pos];return}t.open(),r.doorOpen(new V(...i)),this.pause=.7;return}let d=this.mode===`chase`?2.05:this.mode===`sent`?1.25:.95,f=d*e,p=Math.min(1,f/Math.max(1e-4,x6(this.pos,c))),m={x:this.pos[0]+(c[0]-this.pos[0])*p,z:this.pos[1]+(c[1]-this.pos[1])*p};this.stuck<.5&&r2(m,n.colliders);let h=x6(this.pos,[m.x,m.z]);this.stuck=this.stuck>=.5?this.stuck>1.5?0:this.stuck+e:h<f*.4?this.stuck+e:0;let g=Math.atan2(c[0]-this.pos[0],c[1]-this.pos[1]);this.yaw+=Math.atan2(Math.sin(g-this.yaw),Math.cos(g-this.yaw))*Math.min(1,e*8),this.pos=[m.x,m.z],s.put(m.x,m.z,this.yaw),s.pace=d,s.headYaw=0,this.stride+=h,this.stride>(d>1.5?.85:.62)&&(this.stride=0,r.step(n.surfaceAt(m.x,m.z),d>1.5,new V(m.x,0,m.z),void 0,1.35))}},C6=[[-.74,2.3],[-2,2.3],[-2,5.75],[-.85,5.75]],w6=[3.45,1.26,3.45,1.15],T6=w6.reduce((e,t)=>e+t),E6=class{g;playerFloor;caught=!1;on=!1;gap=1/0;floor=9;leg=1;pos=[-.74,2.3];stride=0;looked=!1;wait=0;constructor(e,t){this.g=e,this.playerFloor=t}start(){this.on=!0,this.g.ticks.add(this.tick)}stop(){this.on=!1,this.g.ticks.delete(this.tick),this.g.world.stranger.pace=0,this.g.world.stranger.hide()}height(){let e=z.clamp((this.pos[1]-2.6)/2.8,0,1)*1.35;return(this.leg===0?e:this.leg===1?0:-e)+(this.floor-this.playerFloor())*2.7}ahead(){let e=this.g.player.pos,t=w6[0]+z.clamp(-.74-e.x,0,w6[1]);return e.z>2.6&&(t=this.g.world.isHigh?Math.max(0,5.75-e.z)-(e.z>5.4?Math.max(0,-.85-e.x):0):w6[0]+w6[1]+(e.z-2.3)+(e.z>5.4?Math.max(0,e.x+2):0)),(8-this.playerFloor())*T6+t}behind(){let e=0;for(let t=0;t<this.leg;t++)e+=w6[t];return(8-this.floor)*T6+e+Math.max(0,w6[this.leg]-x6(this.pos,C6[this.leg]))}tick=e=>{let{g:t}=this,n=t.player.pos;this.gap=this.ahead()-this.behind(),t.music.heat(z.clamp((9-this.gap)/6,.2,1),1);let r=this.height();if(x6(this.pos,[n.x,n.z])<.8&&Math.abs(r-n.y)<.75){this.caught=!0,t.ticks.delete(this.tick);return}let i=t.world.stranger,a=(this.floor===9&&this.leg===3||this.floor===8&&this.leg===0)&&this.playerFloor()===8&&n.z<2.6;if(a&&!this.looked&&(this.looked=!0,this.wait=1.2,t.music.hit(`jolt`,.9)),a&&(this.wait-=e)>0){i.put(this.pos[0],this.pos[1],Math.atan2(n.x-this.pos[0],n.z-this.pos[1]),r),i.headPitch=.35,i.pace=0;return}i.headPitch=.1;let o=this.floor===this.playerFloor()&&this.pos[1]<2.7&&n.z<2.7,s=o?[n.x,Math.max(.45,n.z)]:C6[this.leg],c=a?1.5:this.gap>8?3:this.gap>4.5?2.5:1.95,l=x6(this.pos,s),u=Math.min(1,c*e/Math.max(1e-4,l));this.pos=[this.pos[0]+(s[0]-this.pos[0])*u,this.pos[1]+(s[1]-this.pos[1])*u],o?this.leg=1:l<.12&&(this.leg===3&&this.floor--,this.leg=(this.leg+1)%4);let d=Math.atan2(s[0]-this.pos[0],s[1]-this.pos[1]);i.put(this.pos[0],this.pos[1],d,this.height()),i.group.visible=Math.abs(this.floor-this.playerFloor())<2,i.pace=c,this.stride+=c*e,this.stride>.85&&(this.stride=0,t.snd.step(`concrete`,!0,new V(this.pos[0],this.height(),this.pos[1]),void 0,1.6))}},$=(e,t,n)=>new V(e,t,n),eb=`Курьер`;async function tb(e,t,n,r,i=.62,a){for(let o=0;o<r;o++)e.snd.step(`concrete`,!1,t.clone().lerp(n,o/Math.max(1,r-1)),a,1.5),await e.wait(i+Math.random()*.06)}function nb(e,t,n,r=.95){let i=t.group.position,a=0,o=0;return new Promise(s=>{let c=l=>{let u=n[a],[d,f,p]=[u.x-i.x,u.y-i.y,u.z-i.z],m=Math.hypot(d,p),h=Math.abs(f)>.05&&m>.05,g=Math.min(1,(h?.78:1)*r*l/Math.max(1e-4,m));i.set(i.x+d*g,i.y+f*g,i.z+p*g),t.pace=z.damp(t.pace,r,9,l);let _=z.euclideanModulo(Math.atan2(d,p)-t.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;t.group.rotation.y+=_*Math.min(1,l*7),(o+=m*g)>(h?.311:.6)&&(o=0,e.snd.step(`concrete`,!1,i.clone(),void 0,1.5)),m*(1-g)>.02||++a<n.length||(e.ticks.delete(c),t.pace=0,s())};e.ticks.add(c)})}var rb=$(-1.4,3.9,-3.2),ib=(e,t=3)=>e.music.play(`home`,{gain:.6,pos:rb,muffle:780},t);function ab(e){e.music.stop(.05),e.snd.lid(rb)}function ob(e,t=.82){let n=!0;return(async()=>{for(;n;)e.snd.heart(.55),await e.wait(t)})(),{stop:()=>n=!1}}var sb=(e,t,n,r,i)=>e.say(n,r,0,e.snd.talk(t,n,i));async function cb(e,t){let n=e.save.at;return n===`stairs`?yb(e,t,null):n===`bath`?Sb(e,null,hb(e)):gb(e,t)}function lb(e,t){let{world:n}=e;n.power=!1;for(let e of[`hall`,`kitchen`,`room`,`bath`])n.lamps[e].set(!1);t?.fridge.level(0,.4),n.tvOn=!1,n.setDisplay(``),n.props.jacket.visible=!0,n.props.trash.visible=!1,n.props.hand.visible=!1,n.breakThrough(),n.stranger.hide(),n.watcher.visible=!1,n.wardrobeDoor.speed=2,n.wardrobeDoor.snap(1),n.nightVision(),n.dirty(),e.ticks.delete(ub),ub=t=>function(e,t){let n=e.player.pos.z>.1||e.world.sirenOn,r=e.vhs.u.uExposure;e.world.breach.level=2.7/r.value;let i=e.world.hemi;r.value=z.damp(r.value,n?1.35:e.torch.intensity?1.55:2.7,n?4:2.2,t),i.intensity=z.damp(i.intensity,n?.4:1.25,3,t)}(e,t),e.ticks.add(ub),n.hemi.intensity=1.25,e.vhs.u.uExposure.value=2.7,e.off(`peephole`,`intercom`,`microwave`,`fridgeInside`,`sofa`,`mirror`,`bathMirror`,`boxes`,`wallRug`,`stove`,`rack`,`table`)}var ub=()=>{},db=()=>{};async function fb(e,t,n,r,i){let{snd:a,player:o,camera:s,vhs:c}=e;e.phone.toggle(!1),e.hud.dismiss(),e.objective(null),e.still(),o.mode=`off`,t.pace=0,t.group.visible=!0,t.headYaw=0,t.headPitch=.08;let l=t.group.position,u=s.position.clone(),d=o.pos.y,f=l.clone().sub(u).setY(0),p=Math.max(.62,f.length());f.length()<.01&&f.set(-Math.sin(o.yaw),0,-Math.cos(o.yaw)),f.normalize(),t.group.rotation.y=Math.atan2(-f.x,-f.z);let m=e=>l.set(u.x+f.x*e,l.y,u.z+f.z*e);m(p),o.pos.z<.2&&e.world.glare(u.clone().lerp(l.clone().setY(l.y+1.62),.35).setY(l.y+1.17));let h=o.yaw,g=o.pitch,_=Math.atan2(Math.sin(Math.atan2(-f.x,-f.z)-h),Math.cos(Math.atan2(-f.x,-f.z)-h)),v=z.smootherstep,y=0,b=n=>{y+=n;let r=v(y,.05,.42),i=v(y,.75,1.3);m(z.lerp(p,.5,r)),t.reach=v(y,0,.32)*(1-.42*i),t.headPitch=.08+i*.5,s.position.set(u.x-f.x*.12*i,u.y-.05*r-(u.y-d-.62)*i,u.z-f.z*.12*i);let c=Math.atan2(l.y+1.6-s.position.y,s.position.distanceTo(l.clone().setY(s.position.y))),b=v(y,0,.26);o.yaw=h+_*b,o.pitch=z.lerp(g,Math.min(c,.95),b),o.roll=.05*Math.sin(y*21)*r*(1-i)+.38*i,r>.5&&o.rattle(1.5*(1-i)),i>.3&&e.torch.intensity&&(e.torch.intensity=0,a.click(null,.5))};e.ticks.add(b),e.music.stop(.05),e.music.hit(`hit`,1.7),a.sting(.3,4),c.glitch(1),await e.wait(.32),a.rustle(.9),await e.wait(.5),a.rustle(.7),c.glitch(.6),await e.wait(.5),a.bang(null,.9),await e.wait(.16),c.u.uFade.value=c.fadeTo=1,e.ticks.delete(b),t.reach=0,i&&await i(),await g2(e,n,r)}async function pb(e){let{snd:t}=e;await e.wait(1.1);for(let n=0;n<4;n++)t.rustle(.5),t.step(`wood`,!1,null,1400,1.1),await e.wait(.62);t.creak(null,.3,1.1),await e.wait(1.2),t.metal(null,.6,.8),await e.wait(.2)}var mb=`В шкафу дыра к соседям, ко мне влезли через неё. Лесная 14, кв. 47`;function hb(e){let{phone:t}=e,n=[`В квартире чужой, я внутри. Лесная 14, кв. 47`,e.save.sawHole?mb:`Свет погас, по квартире кто-то ходит. Лесная 14, кв. 47`],r={sent:!!e.save.called,number:!!e.save.called,hole(){n[1]=mb,t.render()}};return t.reveal(`sos`,`Вы написали в службу 112. Что случилось?`),r.sent?(t.send(`sos`,n[0]),t.reveal(`sos`,`Заявка 4471 принята, наряд выехал. Закройтесь и ждите. Сотрудники назовут номер заявки. Без номера никому не открывайте`)):t.ask(`sos`,n).then(async i=>{r.sent=e.save.called=!0,t.send(`sos`,n[i]),await e.wait(1.2),t.typing(`sos`,`Оператор`),await e.wait(2.4),t.receive(`sos`,`Заявка 4471 принята, наряд выехал`),await e.wait(2.6),t.receive(`sos`,`Закройтесь и ждите. Сотрудники назовут номер заявки. Без номера никому не открывайте`),r.number=!0}),r}async function gb(e,t){let{world:n,snd:r,phone:i,player:a}=e,o=a.mode===`off`;o?(a.place(-1.15,-3,0),a.face($(-2.9,1.3,-1.6),$(-1.15,1.6,-3)),e.camera.position.set(-1.15,1.6,-3)):r.powerDown(),e.vhs.u.uFade.value=e.vhs.fadeTo=1,i.toggle(!1),i.clock=`00:21`,e.objective(null),e.still(),n.setLatch(!0),n.bathDoor.close(),n.roomDoor.open(),lb(e,t),e.checkpoint(`dark`),e.vhs.dreadTo=.6,e.drone?.level(.45,3),e.music.stop(.4),e.music.warm(`dark`,`chase`),await e.wait(o?.6:1.4);let s=new S6(e),c=a.pos.z<-4.3&&a.pos.x>0;s.start(c?`K1`:`W`),s.send(c?`R1`:`K3`);let l=1/0;await e.dir.until(()=>{let e=s.distance;return e>l+.03||(l=Math.min(l,e),!1)},5);let u=n.lurker.group.position.clone();r.rustle(.4,u.clone().setY(1.2)),r.breath(u.setY(1.6),1),await e.dir.until(()=>s.distance>1.7||s.arrived,4),e.vhs.fadeSpeed=.9,e.vhs.fadeTo=0,a.free(),e.music.play(`dark`,{gain:.55},6),function(e){let{world:t,snd:n}=e;e.on(`latch`,()=>t.frontDoor.isOpen?null:t.latched?`Отодвинуть засов`:`Задвинуть засов`,()=>{t.setLatch(!t.latched),n.metal(Q.lock,.6,t.latched?.7:.85),_b(.8,-.9)}),e.on(`frontDoor`,()=>t.frontDoor.isOpen?null:`Открыть дверь`,()=>{_b(.8,-.9),t.latched?(t.frontDoor.jiggle(.02,.2),n.metal(Q.lock,.5,.6),e.say(`Засов.`)):(t.lamps.landing.set(!0),t.lamps.landing.flicker=.3,t.frontDoor.speed=3.4,t.frontDoor.open(),n.doorOpen(Q.door,.3))}),vb(e)}(e);let d=hb(e),f=()=>n.bathLatched&&!n.bathDoor.isOpen&&a.pos.x>1.75&&a.pos.z<-2.4,p=()=>a.pos.z>.32,m=0,h=!1;_b=()=>h=!0;let g=e=>m=s.arrived&&s.watched?m+e:0;e.ticks.add(g);let _=()=>h||m>.9||s.distance<(s.arrived?1.5:.9)||p()||f(),v=a.pos.x<-.07,y=!1,b=()=>{a.pos.x>-1.95||e.gaze($(-3.05,1.2,-1.4))<.93||(y=e.save.sawHole=!0,d.hole(),e.ticks.delete(b),e.wait(1.6).then(()=>{s.caught||e.say(`Задней стенки нет. За ней прихожая сорок шестой.`)}))};e.ticks.add(b),(async()=>{await e.say(`Свет отключили. Щиток в подъезде.`),!y&&!_()&&a.pos.x<-.07&&e.objective(`Осмотреть шкаф. Фонарик: F`)})(),await e.dir.until(()=>y||_(),v?15:7),await e.dir.until(_,4.6),_()?e.music.hit(`glass`,.9):(e.music.hit(`glass`,.7),r.metal(c?Q.wardrobe:Q.micro,.45,1.7),r.rustle(.3,c?Q.wardrobe:Q.micro),await e.dir.until(_,1.2));let x=_();e.ticks.delete(g),p()||e.say(s.distance<2.2||c?`Он здесь.`:`Он на кухне.`),i.receive(`house`,`в 46 с лета никто не живёт, а телевизор орёт. это вообще нормально?`,`Олег, 52`),e.objective(`Уйти из квартиры или закрыться в ванной. Shift: быстрее`),s.release(x?3:3.2,x),_b=(e,t)=>s.noise(e,t);let S=ob(e,.72);return await e.dir.until(()=>s.caught||f()||p()),S.stop(),_b=()=>{},e.ticks.delete(b),s.caught?(s.stop(),fb(e,n.lurker,`caught`,[`Шкаф был заперт изнутри.`,`Четыре ночи подряд он приходил и ждал, пока погаснет свет.`],()=>pb(e))):p()?yb(e,t,s):Sb(e,s,d)}var _b=()=>{};function vb(e){let{world:t,snd:n}=e,r=$(1.65,1,-3.3);e.on(`bathDoor`,()=>t.bathLatched&&!t.bathDoor.isOpen?null:t.bathDoor.isOpen?`Закрыть дверь`:`Открыть дверь`,()=>g6(e,t.bathDoor,r)),e.on(`bathLatch`,()=>t.bathDoor.isOpen?null:t.bathLatched?`Отодвинуть щеколду`:`Задвинуть щеколду`,()=>{t.bathLatched=!t.bathLatched,n.metal(r,.45,t.bathLatched?1.3:1.5)})}async function yb(e,t,n){let{world:r,snd:i,phone:a,player:o}=e,s=o.pos;a.clock=`00:24`,n||(lb(e,t),r.frontDoor.snap(!0),o.place(.8,.75,0),o.face($(-2,1.3,2.6),$(.8,1.6,.75)),e.camera.position.set(.8,1.6,.75),o.free(),e.vhs.fadeSpeed=1.4,e.vhs.fadeTo=0),r.setLatch(!1),r.tvHome(),r.openStairs(),r.lamps.landing.set(!0),r.lamps.landing.flicker=.3,r.lamps.mid.set(!0),e.checkpoint(`stairs`),e.objective(`Бежать вниз. Shift: быстрее`),e.vhs.dreadTo=.55,e.drone?.level(.4,1),n&&(n.scored=!1),e.music.heat(.25,.5),e.music.play(`chase`,{gain:1.7},.4);let c=8,l=null,u=new E6(e,()=>c);e.on(`frontDoor`,null,()=>{}),e.on(`door46`,()=>c===8?`Постучать`:null,()=>l=`neighbour`),e.on(`door48`,()=>c===8?`Постучать`:null,()=>{i.knock($(3.3,1.3,1.3),3,.8,4e3),e.say(`Там пусто.`)}),e.on(`lift`,()=>c===8?`Вызвать лифт`:null,()=>{i.click($(2.1,1.1,2.6),.5),e.say(`Не едет. Опять застрял на третьем.`)}),e.on(`exit`,`Нажать кнопку`,()=>l=`exit`),e.off(`notice`,`chute`);let d=i=>{i===7&&(n?.stop(),t.tv46.level(0,.5),e.objective(null)),i===6&&sb(e,$(.8,1.5,-.3),`Кто там бегает? Я полицию вызвала!`,`Голос за дверью`,{muffle:1700,gain:2.4}),i===5&&r.lamps.landing.set(!1),i===4&&(r.lamps.landing.set(!0),r.lamps.landing.flicker=.55),i===3&&(r.lamps.landing.flicker=.2,r.lamps.lift.set(!0),r.snapLift(!0)),i===2&&(r.lamps.lift.set(!1),r.snapLift(!1)),i===1&&(r.lamps.landing.flicker=0,e.objective(`Кнопка справа от двери`))},f=()=>{r.descend(s.x,s.z)&&(c--,o.lift(2.7),s.y+=2.7,r.setFloor(c),d(c))};e.ticks.add(f);let p=ob(e,.6);e.wait(.7).then(()=>{l||(u.start(),e.say(`Шаги. Сверху.`))}),await e.dir.until(()=>u.caught||!!n?.caught||l!==null);let m=l;p.stop();let h=n?.caught;return e.ticks.delete(f),n?.stop(),u.stop(),m===`neighbour`?bb(e,t):m===`exit`?xb(e):fb(e,h?r.lurker:r.stranger,`caught`,[`Весь подъезд слышал, как кто-то бежал по лестнице.`,c>6?`Никто не открыл.`:`В чате утром спросили, нельзя ли потише.`])}async function bb(e,t){let{world:n,snd:r,player:i}=e,a=$(-1.4,1.2,.2);e.objective(null),e.phone.toggle(!1),e.still(),i.face($(-1.35,1.45,0)),e.music.stop(2.5),r.knock(a,4,1,5e3),await e.wait(1.3),e.say(`Откройте! Пожалуйста!`),await e.wait(1.5),t.tv46.level(0,.05),await e.wait(1.6),await tb(e,$(-1.2,0,-.9),$(-1.3,0,-.3),3,.55,700),r.metal($(-1.05,1,.1),.5),await e.wait(.8),n.tv46On=!0,n.door46.open(),r.creak(a,.25,1.6),await e.wait(1.9),e.music.hit(`low`,1),e.say(`Жёлтая куртка на крючке.`),await e.wait(2.3),n.lurker.put(-1.42,-.62,0),n.lurker.headPitch=.12,n.dirty([`landing`]),r.step(`lino`,!1,$(-1.4,0,-.6),void 0,1.4),await e.wait(1.1),await sb(e,$(-1.4,1.5,-.5),`Заходите, Саша. Тут ближе.`,`Сосед`,{gain:.8}),e.music.hit(`hit`,1.7),r.sting(.3,4),e.vhs.glitch(1),n.lamps.landing.set(!1),await e.wait(.5),e.vhs.u.uFade.value=e.vhs.fadeTo=1,r.doorClose(a,1,.5),await g2(e,`neighbour`,[`В сорок шестой с лета никто не живёт.`,`Телевизор включают, чтобы не было слышно шагов.`])}async function xb(e){let{world:t,snd:n,phone:r,player:i,camera:a}=e;n.buzzer($(3.3,1.2,.6)),n.metal($(3.3,1.1,1),.7,.5),e.objective(null),e.vhs.fadeSpeed=4,e.vhs.fadeTo=1,e.music.stop(.6),await e.wait(.5),n.doorClose($(3.3,1,1.3),1,.4),i.mode=`off`,r.toggle(!1),e.hud.subtitle(null),e.torch.intensity=0,e.drone?.level(0,2),await e.wait(1.6),e.ticks.delete(ub),t.root.visible=!1,t.ourHouse.visible=!0,t.nightVision(),e.vhs.u.uExposure.value=1.5,e.vhs.dreadTo=.25,r.clock=`00:29`;let o=i6.clone().add($(-2.1,1.6,6.5));a.position.copy(o),i.fix(`seat`,o,$(1,-15.5,-7.3));let s=n.wind(null);e.vhs.fadeSpeed=.45,e.vhs.fadeTo=0;for(let t=0;t<3;t++)n.breath(null,.8),await e.wait(1.7);await e.say(`За мной никто не вышел.`),await e.wait(1),e.music.play(`home`,{gain:.5,muffle:1500},2),t.ourWindow.visible=!0,await e.wait(.6),e.objective(`Посмотреть на свои окна, восьмой этаж`),e.say(`Наверху зажёгся свет.`);let c=$(1.6,1.5,-7.32),l=()=>e.gaze(c)>.955;await e.dir.until(l,14),e.objective(null);let u=()=>i.fov=l()?15:null;e.ticks.add(u),await e.wait(1.6),e.say(`Это моя кухня.`),await e.wait(2.2),t.pair[0].visible=!0,e.music.hit(`low`,.8),n.heart(.6),await e.wait(1.9),t.pair[1].visible=!0,e.music.hit(`jolt`,.6),n.sting(.15,4),await e.wait(3.4),r.receive(`owner`,`Саша, вы дверь не закрыли. Ничего, мы закрыли`),e.objective(`Прочитать сообщение: Tab`),await e.dir.until(()=>r.read(`owner`),9),await e.dir.until(()=>!r.isOpen,7),await e.wait(1.2),t.ourWindow.visible=!1,e.music.stop(.05),n.click(null,.3),e.objective(null),await e.wait(1.8),e.ticks.delete(u),i.fov=null,e.vhs.fadeSpeed=.6,e.vhs.fadeTo=1,await e.wait(1.8),s.stop(1),await g2(e,`yard`,[`Полиция приехала через двадцать минут.`,`Квартира пустая, шкаф заперт, вещей моих нет.`,`Номер Тамары Ильиничны не обслуживается.`])}async function Sb(e,t,n){let{world:r,snd:i,phone:a,player:o}=e,s=$(1.6,1.4,-3.35);a.clock=`00:25`;let c=!t,l=t??new S6(e);c&&(lb(e,null),r.setLatch(!0),r.bathLatched=!0,r.bathDoor.snap(!1),o.place(2.3,-3.35,Math.PI/2),e.camera.position.set(2.3,1.6,-3.35),o.free(),vb(e),e.vhs.fadeSpeed=.8,e.vhs.fadeTo=0,l.start(`H1`)),e.checkpoint(`bath`),e.objective(null),e.music.heat(.2,1),e.music.play(`dark`,{gain:.6},2.5),e.vhs.dreadTo=.6;let u=!0,d=!1,f=!1,p=null,m=null,h=async e=>{let t=await e;return u?t:new Promise(()=>{})},g=t=>h(e.wait(t)),_=async(t,n=eb,r=0)=>{await h(e.say(t,n,r,i.talk(s,t,{muffle:1200,gain:.95})))},v=e=>{r.bathDoor.jiggle(.03*e,.28),i.bang(s,.65*e),o.rattle(.8*e)},y=ob(e,.78),b=async()=>{if(l.send(`HB`),await h(e.dir.until(()=>l.arrived,9)),await g(1.4),r.bathDoor.jiggle(.015,.4),i.metal(s,.35,.8),await g(1.6),e.music.heat(.9,2),e.say(`Он за дверью.`),await g(4),e.music.heat(0,4),l.send(`H0`),await h(e.dir.until(()=>l.arrived,9)),await g(.6),r.setLatch(!1),i.metal(Q.lock,.8,.85),await g(.7),l.stop(),r.frontDoor.open(),i.doorOpen(Q.door,.3),e.music.hit(`low`,1),e.say(`Засов. Он открыл ему дверь.`),await g(1.6),e.music.play(`door`,{gain:.55},5),await h(tb(e,$(.8,0,.6),$(1.1,0,-3.1),7,.55)),await g(.9),await _(`Ну вот, Саш. Теперь вы закрылись как надо.`),!n.sent){a.aim(`sos`),e.objective(`Написать в 112: Tab`);for(let t of[`Вы не спешите. Я не тороплюсь.`,`Тут стены тонкие. Мы вас четыре дня слушали.`,`Вы, кстати, во сне разговариваете.`]){if(await h(e.dir.until(()=>n.sent,13)))break;await _(t)}n.sent||(a.dropReplies(`sos`),a.receive(`house`,`Саша, я вызвала полицию! Номер заявки 4471, они его назовут. Без номера никому не открывайте`,`Людмила, 31`),n.sent=n.number=n.neighbour=!0,e.objective(`Прочитать чат подъезда: Tab`),await h(e.dir.until(()=>a.read(`house`),15)))}await h(e.dir.until(()=>n.number,12)),await h(e.dir.until(()=>!a.isOpen,14)),e.objective(null),await g(1.5),e.music.hit(`glass`,.6),await _(`А кому вы там пишете?`),await g(2.5),await h(tb(e,$(1.1,0,-3.1),$(.8,0,.4),7,.5)),i.doorClose(Q.door,.9,.3),r.frontDoor.close(),e.drone?.level(.05,4),e.music.stop(5),e.vhs.dreadTo=.25,await g(4),a.receive(`house`,`Саша, вы спрашивали или нет, но я скажу. В сентябре из 47 пропал жилец. Вещи остались, хозяйка всем говорит, что съехал`,`Людмила, 31`),await g(5),e.say(`Тихо.`),await g(5),a.clock=`00:31`,i.knock(s,3,1,3e3),d=!0,e.music.play(`uneasy`,{gain:.5},4),await g(1.4),await _(`Полиция. Откройте, они ушли.`,`Голос за дверью`);let t=await h(Promise.race([e.hud.choose([`Сейчас открою`,`Назовите номер заявки`]),e.wait(16).then(()=>(e.hud.dismiss(),2))]));t===0?(e.say(`Сейчас открою.`),e.objective(`Отодвинуть щеколду и открыть`),await h(e.dir.until(()=>!1,12)),e.objective(null)):t===1&&await h(e.say(`Назовите номер заявки.`)),await g(2.6),d=!1,await _(t===1?`Надо же, догадались.`:`Не открывает.`),e.drone?.level(.4,1),e.vhs.dreadTo=.8,await g(1.1),e.music.heat(.6,.3),e.music.play(`chase`,{gain:1.4},.3);for(let[t,n,a]of[[.8,!1,1.5],[1,!0,4.2],[1.1,!1,1.2],[1.25,!0,3.4]])if(v(t),e.vhs.glitch(.35),n){if(r.bathLatched=!1,i.metal(s,.7,1.5),e.music.hit(`jolt`,1.2),e.music.heat(1,.3),e.objective(`Задвинуть щеколду!`),!await h(e.dir.until(()=>r.bathLatched,a)))return`burst`;e.objective(null),e.music.heat(.4,.8),await g(1.5)}else await g(a);return p=i.siren($(4,-18,-30)),p.level(.5,6),e.drone?.level(.15,5),e.music.stop(5),await g(3.5),e.say(`Сирена.`),await g(2),await _(`Ладно, Саш. В другой раз.`),await g(.6),e.vhs.dreadTo=.2,await h(tb(e,$(1,0,-3),$(-2.4,0,-2.4),7,.36)),i.creak(Q.wardrobe,.3,.9),await g(1.2),f=!0,e.music.hit(`low`,.9),e.say(`Ушли не на лестницу.`),await g(4),await h(x()),`safe`},x=async()=>{n.neighbour?a.receive(`house`,`Вижу машину у подъезда, поднимаются к вам`,`Людмила, 31`):a.receive(`sos`,`Наряд у вашей двери`),p?.level(.75,2),await e.wait(3),i.knock(Q.door,4,1,3500),await e.wait(1.6),r.sirenOn=!0,r.lamps.landing.set(!0),r.lamps.landing.flicker=0,r.frontDoor.open(),i.doorOpen(Q.door,.3),function(e){let t=e.world,[n,r]=t.squad,i=[{man:n,wait:0,i:1,way:[[.84,1.1],[.84,.1],[.74,-.7],[.72,-1.6],[.6,-2.6]],block:null},{man:r,wait:.9,i:1,way:[[.2,1.3],[.84,.75],[.86,-.28]],block:null}];for(let e of i)e.man.put(e.way[0][0],e.way[0][1],Math.PI);t.siren.position.set(.9,2.1,-4.1),n.aim=1,r.aim=.35,db=a=>{let o=e.player.pos,s=e=>(e===n?r:n).group.position;for(let n of i){let{man:r,way:i}=n,c=r.group.position;r.watch=e.camera.position,n.wait-=a;let l=i[n.i],u=0;if(l&&n.wait<=0){let[e,t]=[l[0]-c.x,l[1]-c.z],i=Math.hypot(e,t),d=(n,r)=>Math.hypot(n.x-c.x-e/i*.1,n.z-c.z-t/i*.1)<r;i<.03?n.i++:(r.yaw=Math.atan2(e,t),!d(o,.95)&&!d(s(r),.62)&&(u=1.25,c.x+=e/i*Math.min(i,u*a),c.z+=t/i*Math.min(i,u*a)))}r.pace=z.damp(r.pace,u,10,a),u||(r.yaw=Math.atan2(o.x-c.x,o.z-c.z)),!u&&!n.block&&Math.hypot(o.x-c.x,o.z-c.z)>.6&&t.colliders.push(n.block={x0:0,x1:0,z0:0,z1:0,active:!0}),n.block&&Object.assign(n.block,{x0:c.x-.22,x1:c.x+.22,z0:c.z-.18,z1:c.z+.18,active:!u})}},e.ticks.add(db)}(e),await tb(e,$(.8,0,.9),$(.6,0,-2.6),6,.5),m=sb(e,r.squad[0].group.position.clone().setY(1.6),`Полиция. Заявка 4471. Есть кто живой?`,`Голос в прихожей`,{gain:.9})},S=()=>r.bathDoor.isOpen,C=await Promise.race([b(),e.dir.until(S).then(()=>`opened`)]);if(u=!1,y.stop(),e.objective(null),C===`opened`&&f)await x();else if(C!==`safe`){let t=C===`opened`&&d,n=l.on&&C===`opened`?r.lurker:r.stranger;return l.stop(),e.music.stop(.15),e.hud.dismiss(),r.bathDoor.speed=6,r.bathDoor.open(),i.doorOpen(s,.2),e.still(),n.put(1.42,-3.35,Math.PI/2),o.face($(1.42,1.6,-3.35)),await e.wait(.45),t?fb(e,n,`fake`,[`Настоящий наряд приехал через шесть минут.`,`Дверь им никто не открыл.`]):fb(e,n,`caught`,C===`burst`?[`Щеколда была на двух шурупах.`,`Её ставил прошлый жилец.`]:[`Щеколда держала.`])}S()||e.objective(`Открыть дверь`),await e.dir.until(S),e.objective(`Выйти в прихожую`),e.drone?.level(0,3),await e.dir.until(()=>o.pos.x<1.45,25),e.objective(null),r.squad[0].aim=0,await e.wait(.6),await m,await sb(e,r.squad[0].group.position.clone().setY(1.6),`Выходите спокойно. Здесь больше никого.`,`Полиция`,{gain:.8}),await e.wait(.8),e.vhs.fadeSpeed=.5,e.vhs.fadeTo=1,await e.wait(2.2),r.sirenOn=!1,function(e){e.ticks.delete(db);for(let t of e.world.squad)t.group.visible=!1}(e),p?.stop(1),await g2(e,`morning`,[`Шкаф отодвинули. За ним пролом в сорок шестую.`,`Там нашли матрас, телевизор и ключи от семи квартир.`,`Хозяйка на звонки больше не отвечает.`])}async function Cb(e){let t=function(e){let{world:t,snd:n}=e,r=null,i={},a=(t,n,...r)=>{let i=0;e.on(t,n,()=>void e.say(r[Math.min(i++,r.length-1)]))};for(let[r,i,a]of[[`swHall`,`hall`,h6(1.6,1.25,-.25)],[`swKitchen`,`kitchen`,h6(.24,1.25,-4.2)],[`swRoom`,`room`,h6(-.15,1.25,-3.18)],[`swBath`,`bath`,h6(1.6,1.25,-2.85)]]){let[o,s]={hall:[`Зажечь свет в прихожей`,`Погасить свет в прихожей`],kitchen:[`Зажечь свет на кухне`,`Погасить свет на кухне`],room:[`Зажечь свет в комнате`,`Погасить свет в комнате`],bath:[`Зажечь свет в ванной`,`Погасить свет в ванной`]}[i];e.on(r,()=>t.lamps[i].on?s:o,()=>{if(n.click(a,.6),!t.power)return void e.say(`Света нет.`);t.lamps[i].set(!t.lamps[i].on)})}for(let[n,r,i]of[[`roomDoor`,t.roomDoor,h6(-.1,1,-2.6)],[`bathDoor`,t.bathDoor,h6(1.65,1,-3.3)]])e.on(n,()=>r.isOpen?`Закрыть дверь`:`Открыть дверь`,()=>g6(e,r,i));e.on(`tv`,()=>t.tvOn?`Выключить телевизор`:`Включить телевизор`,()=>{if(!t.power)return void e.say(`Света нет.`);t.tvOn=!t.tvOn,n.click(h6(-.6,.8,-5.1),.5),t.tvOn?(r=n.tvStatic(h6(-.7,.75,-5.1)),e.say(`Антенну так и не подключили.`)):r?.stop()});let o=()=>{t.tvOn&&r?.stop(),t.tvOn=!1};for(let[r,a]of[[`tap`,h6(2.74,.95,-6.03)],[`bathTap`,h6(2.84,.9,-3.1)]])e.on(r,()=>i[r]?`Закрыть кран`:`Открыть кран`,()=>{i[r]?(i[r]?.stop(),i[r]=void 0):i[r]=n.tapWater(a),t.water[r].on=!!i[r],n.click(a,.2)});return e.on(`fridge`,()=>t.fridgeDoor.isOpen?`Закрыть холодильник`:`Открыть холодильник`,()=>{let e=!t.fridgeDoor.isOpen;e?t.fridgeDoor.open():t.fridgeDoor.close(),n.fridge(h6(2.4,1,-4.7),e)}),a(`mirror`,`Посмотреть в зеркало`,`Вид уставший.`,`За спиной только пальто.`),a(`bathMirror`,`Посмотреть в зеркало`,`Зеркало старое, всё в пятнах.`),a(`boxes`,`Осмотреть коробки`,`Вещи прошлого жильца. Хозяйка обещала, что он их заберёт.`,`Сверху зимняя шапка и зарядка от телефона. Кто уезжает без зарядки?`),a(`sofa`,`Осмотреть постель`,`Спальни здесь нет, комната одна. Сплю на диване.`,`Ложиться ещё рано. Сначала ужин.`),a(`wallRug`,`Потрогать ковёр`,`Ковёр на стене. От него пахнет чужим домом.`,`Под ним стена холодная.`),a(`stove`,`Осмотреть плиту`,`Газ перекрыт. Хватит и микроволновки.`),a(`roomWindow`,`Посмотреть в окно`,`Напротив такой же дом. Почти все спят.`),a(`kitchenWindow`,`Посмотреть в окно`,`Двор пустой. Снег идёт с обеда.`),a(`door46`,`Прислушаться`,`Телевизор за дверью бубнит круглые сутки.`,`Ни разу не видно, кто там живёт.`),a(`door48`,`Прислушаться`,`Тихо. Хозяйка говорила, квартира пустует.`),a(`notice`,`Прочитать объявление`,`«Уважаемые жильцы! Закрывайте дверь подъезда».`),a(`lift`,`Вызвать лифт`,`Ехать некуда. Мусоропровод рядом, полэтажа вниз.`),a(`rack`,`Осмотреть вешалку`,`Два чужих пальто. Их тоже никто не забрал.`),e.on(`latch`,()=>t.frontDoor.isOpen?null:t.latched?`Отодвинуть засов`:`Задвинуть засов`,()=>{t.setLatch(!t.latched),n.metal(Q.lock,.6,t.latched?.7:.85)}),{stopTv:o}}(e),n=function(e){let t=e.snd,n=e.world;t.roomTone(),t.wind(h6(1.6,1.6,-7.2)),t.wind(h6(-1.9,1.6,-7.2));let r=t.fridgeHum(h6(2.8,.3,-4.7)),i=t.neighbourTv(h6(-1.6,1.2,0));t.lampBuzz(h6(-.2,2.4,1.4)),e.drone=t.drone();let a=()=>h6(-3+Math.random()*5,2.9,-6+Math.random()*5),o=()=>e.save.at===`start`,s=()=>e.player.pos.z<-.2,c=[[()=>!0,()=>{let n=a();for(let r=0;r<4;r++)e.wait(r*.52).then(()=>t.step(`wood`,!1,n,420,1.1))}],[()=>!0,()=>t.creak(a(),.14,.5,800)],[()=>!0,()=>t.pipes(h6(Math.random()<.5?1.6:-1.9,.4,-7))],[()=>e.save.at!==`start`||!!e.save.triedWardrobe,()=>t.marble(a())],[()=>s(),()=>t.doorClose(h6(-.8,-4.5,4),.9,.7,700)],[o,()=>{let n=t.elevatorMotor(Q.lift);n.level(.16,1),e.wait(3+Math.random()*2).then(()=>{n.stop(.3),t.relay(h6(Q.lift.x,-5,Q.lift.z))})}],[()=>n.power&&!!e.save.triedWardrobe&&s()&&e.player.pos.x>.1&&!n.wardrobeDoor.isOpen,()=>t.scratch(Q.wardrobe)]],l=[],u=18,d=0,f=12;return e.ticks.add(r=>{if(f-=r,(d=e.player.speed>.6?-1:d<0?0:d+r)===0&&f<0&&!o()&&n.power&&s()&&e.player.mode===`free`){f=26+Math.random()*16;let r=e.camera.getWorldDirection(new V).setY(0).normalize().multiplyScalar(-1.6),i=e.player.pos.clone().add(r);e.wait(.38).then(()=>t.step(n.surfaceAt(i.x,i.z),!1,i,1400,.75))}if((u-=r)>0||e.peeping)return;u=o()?14+Math.random()*14:n.power?10+Math.random()*11:16+Math.random()*16,l.length||(l=c.map((e,t)=>t).sort(()=>Math.random()-.5));let i=l.findIndex(e=>c[e][0]());if(i<0)return void(l=[]);c[l.splice(i,1)[0]][1]()}),{fridge:r,tv46:i}}(e),r=e.save.at;if(r===`dark`||r===`stairs`||r===`bath`)return cb(e,n);r===`start`&&(await wb(e),await Tb(e)),r!==`door`&&await t8(e,r===`trash`),await i8(e,t.stopTv,r===`door`)&&await cb(e,n)}async function wb(e){let{world:t,snd:n,phone:r,player:i}=e;r.clock=`23:07`,i.place(.8,-.55,0),n8(e),e.hud.card([`Ноябрь. Снимаю квартиру, живу здесь четвёртый день.`,`Восьмой этаж, с мебелью, до метро десять минут.`,`И так дёшево, что лишних вопросов я не задаю.`],2.7),e.music.play(`home`,{gain:.6},2),await e.wait(7),e.music.stop(4),await e.wait(3),e.hud.card(null),e.vhs.fadeSpeed=.6,e.vhs.fadeTo=0,n.doorClose(Q.door),n.metal(Q.lock,.4);let a=t.props.jacket.clone();a.visible=!0,a.scale.setScalar(.62),a.position.set(.1,.1,-.12),a.rotation.set(.12,1.1,-.14),e.hold(a),i.free(),await e.wait(2),e.objective(`Повесить куртку в шкаф в комнате`);let o=!1,s=!1;e.on(`wardrobe`,`Открыть шкаф`,()=>{t.wardrobeDoor.jiggle(.02,.3),n.knock(Q.wardrobe,1,.5,900),n.creak(Q.wardrobe,.06,.25),o?e.say(`Заперт. Потом спрошу у хозяйки про ключ.`):(o=!0,e.save.triedWardrobe=!0,e.say(`Не поддаётся. Заперт, что ли.`),s||e.objective(`Повесить куртку в прихожей`))}),e.on(`rack`,()=>s?`Осмотреть вешалку`:`Повесить куртку`,()=>{if(s)return void e.say(`Два чужих пальто и одна моя куртка.`);s=!0,e.hold(null),t.props.jacket.visible=!0,n.rustle(.25),o||(e.say(`Пусть висит тут. Остальное уберу в шкаф.`),e.objective(`Заглянуть в шкаф в комнате`))}),await e.dir.until(()=>o&&s),await e.wait(1.6),r.receive(`dima`,`ну как на новом месте?`),e.objective(`Ответить Диме: Tab`);let c=r.ask(`dima`,[`Тихо. Даже слишком`,`Шкаф заперт, представь`]);c.then(async t=>{r.send(`dima`,[`Тихо. Даже слишком`,`Шкаф заперт, представь`][t]),await e.wait(1.4),r.typing(`dima`,`Дима`),await e.wait(2.2),r.receive(`dima`,t===0?`тихо это же хорошо`:`там точно скелет`),await e.wait(1.7),r.receive(`dima`,t===0?`или нет)`:`спроси у хозяйки ключ`)}),await Promise.race([c,e.dir.until(()=>r.read(`dima`)&&!r.isOpen,25)]),await e.wait(1)}async function Tb(e){let{world:t,snd:n,phone:r,player:i}=e,a=t.props;e.objective(`Разогреть ужин. Контейнер в холодильнике`);let o=!1;e.on(`fridgeInside`,()=>t.fridgeDoor.isOpen&&!o?`Взять контейнер`:null,()=>{o=!0,a.foodFridge.visible=!1,e.hold(t.container()),n.rustle(.12)}),await e.dir.until(()=>o),ib(e),e.objective(`Поставить контейнер в микроволновку`);let s=!1;e.on(`microwave`,`Поставить греться`,()=>s=!0),await e.dir.until(()=>s),e.off(`microwave`),t.microDoor.open(),n.click(Q.micro,.6),await e.wait(.6),e.hold(null),a.foodMicro.visible=!0,await e.wait(.5),t.microDoor.close(),await e.wait(.4),n.click(Q.micro,.8);let c=n.microwave(Q.micro);t.microOn=!0;let l=55,u=r=>{l=Math.max(0,l-r);let i=Math.ceil(l);t.setDisplay(l>0?`0:${String(i).padStart(2,`0`)}`:`END`),l===0&&(e.ticks.delete(u),t.microOn=!1,c.stop(),n.beep(Q.micro,3))};e.ticks.add(u),e.objective(`Подождать, пока греется`),await e.wait(3),e.say(`Наверху кто-то играет на пианино.`),await e.wait(6),await Eb(e),await e8(e),await e.dir.until(()=>l===0),e.objective(`Забрать ужин`);let d=!1;e.on(`microwave`,`Достать ужин`,()=>d=!0),await e.dir.until(()=>d),e.off(`microwave`),t.microDoor.open(),n.click(Q.micro,.6),await e.wait(.6),a.foodMicro.visible=!1,e.hold(t.container()),t.microDoor.close(),e.objective(`Поесть за столом`);let f=!1;e.on(`table`,`Сесть ужинать`,()=>f=!0),await e.dir.until(()=>f),e.off(`table`),e.hold(null),a.dinner.visible=!0,i.fix(`seat`,$(1,1.16,-5.95),$(.3,.8,-5.9));let p=n=>t.meal.update(n,e.camera);e.ticks.add(p);let m=async r=>{t.meal.go(`take`),await e.wait(.3),n.fork(.5),await e.wait(.25);for(let i=0;i<r;i++)t.meal.go(`bite`),await e.wait(.46),n.fork(),await e.wait(.8),n.chew(),await e.wait(.64);t.meal.go(`lay`),await e.wait(.45),n.fork(.7),await e.wait(.5)};await e.wait(.6),await e.act(`Поужинать`),e.objective(null),await m(3),r.clock=`23:26`,r.receive(`owner`,`Саша, добрый вечер. Мусор на ночь не оставляйте, в доме тараканы`),await e.wait(1.5),r.receive(`owner`,`Мусоропровод на лестнице, между 7 и 8 этажом`);let h=[`Хорошо, сейчас вынесу`,`А чем открыть шкаф в комнате?`];r.ask(`owner`,h).then(async t=>{r.send(`owner`,h[t]),await e.wait(2),r.typing(`owner`,`Тамара Ильинична`),await e.wait(t===0?2.4:6),t===0?r.receive(`owner`,`Спасибо`):r.typing(`owner`,null)}),e.objective(`Прочитать сообщение: Tab`),await e.dir.until(()=>r.read(`owner`),16),await e.dir.until(()=>!r.isOpen),e.objective(`Доесть ужин`),await e.act(`Доесть`),e.objective(null),await m(4),e.vhs.fadeSpeed=1.2,e.vhs.fadeTo=1,e.music.stop(2),await e.wait(1.6),r.toggle(!1),r.clock=`23:41`,e.ticks.delete(p),a.dinner.visible=!1,i.place(1.5,-5.4,2.6)}async function Eb(e){let{world:t,snd:n}=e,r=n.intercomRing(Q.intercom),i=!1;e.on(`intercom`,()=>i?null:`Снять трубку`,()=>i=!0),e.objective(`Ответить на домофон в прихожей`),await e.wait(1.6),e.say(`Кто так поздно?`),await e.dir.until(()=>i),r.stop(.02),e.off(`intercom`),e.objective(null),e.still(),t.props.handset.visible=!1,n.click(Q.intercom,.6);let a=n.intercomHiss(),o=async(t,r=0)=>{await e.say(t,eb,r,n.talk(null,t,{radio:!0,gain:.55}))};await e.wait(1.8),await o(`Добрый вечер, доставка. Это сорок седьмая?`);let s=await e.hud.choose([`Это, наверное, не мне`,`А от кого?`]);await e.say(s===0?`Это, наверное, не мне.`:`А от кого?`),await e.wait(.9),await o(s===0?`Да вам, вам. Сорок седьмая, тут же написано.`:`Не подписано. Коробочка небольшая такая.`),await e.wait(1.6),await o(`Саш, ну откройте, пожалуйста. Холодно стоять.`,.4),ab(e),e.drone?.level(.12,4),await e.say(`Откуда он знает, как меня зовут?`);let c=await e.hud.choose([`Открыть подъезд`,`Повесить трубку`]);e.save.opened=c===0,c===0?(n.buzzer(Q.intercom),await e.wait(1.5),await o(`Ага, спасибо, Саш.`)):await o(`Ну ладно. Я подожду.`),a.stop(.05),n.click(Q.intercom,.7),t.props.handset.visible=!0,e.player.free(),await e.wait(1.2)}async function e8(e){let{world:t,snd:n}=e,r=i6.clone().add($(-.2,1.4,1.1));e.objective(`Посмотреть во двор из окна кухни`),e.say(`Из кухни видно двор.`),t.watcher.visible=!e.save.opened,e.off(`kitchenWindow`),e.music.play(`uneasy`,{gain:.5},5);let i=()=>e.player.pos.z<-5.9&&e.player.pos.x>.1,a=0,o=t=>{a=i()&&e.gaze(r)>(e.player.zoom?.985:.955)?a+t:Math.max(0,a-t)};e.ticks.add(o);let s=await e.dir.until(()=>a>.9,50);if(e.ticks.delete(o),s&&e.save.opened)await e.say(`Под фонарём пусто. Значит, уже вошёл.`);else if(s){e.music.hit(`low`,.8),n.sting(.1,2.6),await e.say(`Стоит под фонарём и смотрит вверх.`),e.dir.until(()=>!i()||e.gaze(r)<.8).then(()=>{t.watcher.visible=!1,e.on(`kitchenWindow`,`Посмотреть в окно`,()=>void e.say(`Под фонарём никого.`))});return}t.watcher.visible=!1,e.on(`kitchenWindow`,`Посмотреть в окно`,()=>void e.say(`Под фонарём никого.`))}async function t8(e,t){let{world:n,snd:r,phone:i,player:a}=e,o=n.props,s=n.frontDoor;i.clock=`23:41`,t&&(o.jacket.visible=!0,a.place(1.5,-5.4,2.6),r8(e)),n.lamps.hall.set(!0),n.lamps.kitchen.set(!0),n.setLatch(!1),n8(e),e.checkpoint(`trash`),await e.wait(.6),a.free(),e.vhs.fadeSpeed=.8,e.vhs.fadeTo=0,ib(e,5),e.objective(`Вынести мусор. Пакет у двери на кухне`);let c=!1;e.on(`trash`,()=>c?null:`Взять пакет`,()=>{c=!0,o.trash.visible=!1;let t=o.trash.clone();t.visible=!0,t.position.set(.02,-.12,0),t.scale.setScalar(.72),e.hold(t),r.rustle(.4)}),await e.dir.until(()=>c),e.off(`trash`),e.objective(`Спуститься к мусоропроводу, полэтажа вниз`),e.dir.until(()=>a.pos.z>.4).then(()=>e.music.theme===`home`&&e.music.move({gain:.75,pos:$(-1.4,4.6,3.4),muffle:1300},2)),e.on(`frontDoor`,()=>s.isWide?`Прикрыть дверь`:`Открыть дверь`,()=>{s.isWide?(s.close(),e.wait(.6).then(()=>r.doorClose(Q.door,.6,.4))):(n.setLatch(!1),s.open(),r.doorOpen(Q.door,.3))}),n.lamps.landing.flicker=.24,n.lamps.mid2.set(!0);let l=!1;e.on(`chute`,()=>l?null:`Выбросить пакет`,()=>{l=!0,e.hold(null),o.chuteDoor.rotation.x=-.7,r.chute(Q.chute)}),await e.dir.until(()=>l);let u=s.isOpen;e.objective(null),await e.wait(.8),o.chuteDoor.rotation.x=0,r.metal(Q.chute,.6,.5,{wet:.6});let d=n.stranger,f={x0:-2.62,x1:-1.4,z0:2.6,z1:Math.min(5.36,a.pos.z-.24),active:!0};n.colliders.push(f);let p=!1,m=e.dir.time+1,h=t=>(m=e.dir.time+4,e.say(t)),g=()=>{e.dir.time<m||a.pos.z-f.z1>.25||a.push.z>-.5||h(p?`Подожду, пока уйдёт.`:`Кто-то едет. Лучше переждать внизу.`)};e.ticks.add(g),await e.wait(.5);let _=r.elevatorMotor(Q.lift);await e.wait(1.1),h(`Лифт.`),e.objective(`Переждать внизу`),e.drone?.level(.3,5),e.vhs.dreadTo=.35,await e.wait(2.2),ab(e),await e.wait(1.8),_.stop(.3),r.relay(Q.lift),await e.wait(.7),n.lamps.lift.set(!0),n.liftOpen=!0,r.elevatorDoors(Q.lift),d.put(1.4,3.35,Math.PI),d.headPitch=.12,p=!0,await e.wait(1.6),h(`Кто-то вышел на моём этаже.`),e.objective(`Посмотреть, кто там`),n.lamps.landing.flicker=.12,await nb(e,d,[$(1.4,0,2.2),$(.82,0,1.02)]),await e.wait(.6),r.rustle(.35,$(.8,.3,.5)),o.parcel.visible=!0,await e.wait(1.3),r.creak(Q.door,.16,1.1),e.music.hit(`low`,1),s.speed=.9,s.open(.36),n.dirty([`hall`,`landing`]),await e.wait(2.8),s.speed=2.4,await nb(e,d,[$(.3,0,1.6),$(-.74,0,2.55),$(-.74,.19,2.95)]),d.headYaw=z.clamp(Math.atan2(a.pos.x+.74,a.pos.z-2.95),-.6,.6),d.headPitch=.3,await e.dir.until(()=>a.pos.x<-1.35&&e.gaze($(-.74,1.6,2.95))>.86,5),await e.wait(1.5),e.objective(`Переждать внизу`),d.headYaw=0,d.headPitch=.12,await e.wait(.4),nb(e,d,[$(-.74,1.35,5.4),$(-.8,1.35,5.95),$(-2,1.35,5.95),$(-2,1.35,5.4),$(-2,2.7,2.6),$(-2,2.735,1.7),$(.5,2.735,1.5)]).then(()=>d.hide()),await e.wait(.5),h(`Поднимается пешком. Выше.`),n.liftOpen=!1,r.elevatorDoors(Q.lift),e.wait(1.3).then(()=>n.lamps.lift.set(!1)),await e.dir.until(()=>d.group.position.x<-1.6),r.click($(-.2,2.4,1.4),.8),n.lamps.landing.set(!1),e.wait(1.1).then(()=>{r.click($(-1.5,3.6,6),.6),n.lamps.mid2.set(!1)}),await e.wait(1.6),e.ticks.delete(g),n.colliders.splice(n.colliders.indexOf(f),1),e.music.play(`uneasy`,{gain:.65},3),e.objective(`Вернуться домой`);let v=!1;e.on(`parcel`,()=>e.save.parcel?null:`Поднять коробку`,()=>{e.save.parcel=!0,o.parcel.visible=!1;let t=o.parcel.clone();t.visible=!0,t.position.set(0,0,0),t.scale.setScalar(.8),t.rotation.set(.35,.3,0),e.hold(t),r.rustle(.2),e.say(`На коробке моё имя. Почти ничего не весит.`)}),e.dir.until(()=>a.pos.z<1.7&&a.pos.z>.2&&a.pos.y>-.1).then(()=>e.wait(.4)).then(()=>{v||e.say(u?`Дверь стоит не так, как раньше.`:`Дверь приоткрыта. Она была закрыта.`),v=!0}),await e.dir.until(()=>a.pos.z<-.35),v=!0,e.objective(`Закрыть дверь`);let y=!1;e.on(`frontDoor`,()=>`Закрыть дверь`,()=>{s.close(),y=!0}),await e.dir.until(()=>y),e.off(`parcel`),o.parcel.visible=!1,await e.wait(.6),r.doorClose(Q.door),await e.wait(.35),r.metal(Q.lock,.5),n8(e),e.objective(null),e.vhs.dreadTo=.15,e.drone?.level(.1,4),await e.wait(1.4),e.save.parcel?(e.still(),await e.hud.choose([`Открыть коробку`,`Не открывать`])===0?(r.rustle(.5),e.music.stop(1.2),await e.wait(1.3),e.music.hit(`low`,1),await e.say(`Внутри только листок: «Дверь лучше закрывать».`,void 0,1.4),e.vhs.glitch(.35)):await e.say(`Пусть полежит до утра.`),e.hold(null),a.free()):await e.say(`Коробка так и стоит за дверью.`),i.clock=`23:52`,e.checkpoint(`door`)}function n8(e){e.on(`frontDoor`,`Открыть дверь`,()=>void e.say(`Сейчас мне наружу не нужно.`))}function r8(e){e.on(`wardrobe`,`Открыть шкаф`,()=>{e.world.wardrobeDoor.jiggle(.02,.3),e.snd.knock(Q.wardrobe,1,.5,900),e.say(`Заперт.`)})}async function i8(e,t,n){let{world:r,snd:i,phone:a,player:o}=e;a.clock=`23:52`,n&&(r.props.jacket.visible=!0,r.props.trash.visible=!1,r.lamps.kitchen.set(!0),r.setLatch(e.save.latched),o.place(.8,-1.2,0),n8(e),r8(e),o.free(),e.vhs.fadeSpeed=.8,e.vhs.fadeTo=0),r.lamps.landing.set(!0),r.lamps.landing.flicker=.3,e.music.play(`uneasy`,{gain:.45},6),await e.wait(1.6),i.doorbell($(1.4,-4,3),.8,1500),await e.wait(3.4),await a8(e),e.objective(null),e.music.stop(2.5),await tb(e,$(-.75,1.3,5),$(.8,0,.9),7,.55,900),await e.wait(1.6),i.doorbell(Q.bell,.7),await e.wait(1.6);let s=0,c=null;e.on(`peephole`,`Посмотреть в глазок`,()=>c=(s++,e.objective(null),e.peep(r6,$(.62,1.25,2.4)))),e.objective(`Посмотреть в глазок`),await e.dir.until(()=>s===1),e.wait(1.6).then(()=>{e.peeping&&(e.music.hit(`low`,.8),e.say(`Никого.`))}),await c,e.music.warm(`dark`,`chase`),e.music.play(`door`,{gain:.4},5),await e.wait(6),i.doorbell(Q.bell,2.4),e.drone?.level(.35,3),e.music.move({gain:.7},2),e.vhs.dreadTo=.55,r.stranger.put(-.55,2.2,.1),r.stranger.headPitch=.1,e.objective(`Посмотреть в глазок`),await e.dir.until(()=>s===2),await o8(e),e.endPeep(),e.off(`peephole`),r.stranger.put(.8,.62,Math.PI),await e.wait(1.3);let l=$(.8,1.5,.35),u=async(t,n=0)=>{await e.say(t,eb,n,i.talk(l,t,{muffle:1e3,gain:.9}))};await u(e.save.parcel?`Саш, вы коробку забрали, а расписаться? Мне без подписи уходить нельзя.`:`Саш, вы коробку не забрали. Так тут и лежит.`),await Promise.race([e.hud.choose([`Уходите, я звоню в полицию`,`Молчать`]),e.wait(9).then(()=>(e.hud.digit(2),1))])===0?(await e.say(`Уходите, я звоню в полицию.`),await e.wait(.8),await u(`Звоните, конечно. Я тут постою.`)):(await e.wait(2.2),await u(`Ну я же слышу, что вы дома.`)),await e.wait(1.6),e.music.stop(3),a.clock=`00:04`,a.receive(`owner`,`Саша, забыла сказать: прошлый жилец второй ключ так и не вернул. Закрывайтесь на засов`),await e.wait(3.4),i.keyTurn(Q.lock),e.wait(1.1).then(()=>{e.music.play(`door`,{gain:1.4},.6),e.music.heat(1,3)}),e.vhs.dreadTo=.9,e.drone?.level(.55,2),r.latched||e.objective(`Задвинуть засов`);let d=ob(e);if(!await s8(e))return await c8(e,d),!1;r.frontDoor.jiggle(.035,.25),i.bang(Q.door,.7),e.music.hit(`jolt`,1.2),o.rattle(.5),e.objective(null),e.off(`latch`),await e.wait(1.5);for(let[t,n]of[[.9,.55],[1,.6],[1.15,2.4]])r.frontDoor.jiggle(.045,.28),i.bang(Q.door,t),o.rattle(1),e.vhs.glitch(.3),await e.wait(n);return e.music.heat(0,1.5),e.music.move({gain:.5},1.5),await u(`А, засов. Молодец.`),await e.wait(1.4),await u(`Ничего. Я подожду.`,.6),e.music.stop(4),d.stop(),e.drone?.level(.12,5),e.vhs.dreadTo=.35,r.stranger.hide(),await tb(e,$(.8,0,1),$(-.75,1.3,5),9,.58,1100),await e.wait(5),e.say(`Ушёл.`),e.on(`peephole`,`Посмотреть в глазок`,()=>void e.say(`Лампа погасла. Ничего не видно.`)),r.lamps.landing.set(!1),await e.wait(6),await l8(e,t),!0}async function a8(e){let{phone:t}=e;t.receive(`house`,`Соседи, кто-то ходит по подъезду и звонит во все двери. Говорит, доставка`,`Людмила, 31`),e.objective(`Прочитать чат подъезда: Tab`),await e.wait(3.2),t.receive(`house`,`у меня тоже был. спросил, кто живёт в 47`,`Олег, 52`),await e.wait(3.4),t.receive(`house`,`Жёлтая куртка, лет сорок. Сумки нет`,`Марина, 44`),await e.wait(3.2),t.receive(`house`,e.save.opened?`И кто-то ведь ему открыл`:`Как он вошёл, если домофон закрыт?`,`Марина, 44`),await e.wait(3),t.receive(`house`,`Никому не открывайте. В сентябре так же начиналось`,`Людмила, 31`);let n=`Я из 47. Что было в сентябре?`,r=t.ask(`house`,[n,`Не отвечать`]);r.then(async r=>{r===0&&(t.send(`house`,n),await e.wait(2),t.typing(`house`,`Людмила`),await e.wait(9),t.typing(`house`,null))}),await e.dir.until(()=>t.read(`house`),40),await Promise.race([r,e.dir.until(()=>!t.isOpen,18)]),await e.dir.until(()=>!t.isOpen,12),t.toggle(!1)}async function o8(e){let{world:t,snd:n}=e,r=t.stranger,i=t.lamps.landing,a=async t=>{i.set(!1),n.click($(-.2,2.4,1.4),.5),await e.wait(t),i.set(!0)};i.flicker=0,await e.wait(1.9),e.peeping&&(await a(.45),r.put(-.55,2.2,Math.PI-.55),n.heart(.5),await e.wait(1.7),e.peeping&&(await a(.55),r.put(.42,1.35,Math.PI-.12),r.headPitch=-.05,n.heart(.7),await e.wait(1.4),e.peeping&&(await a(.6),r.put(.76,.66,Math.PI+.02),r.head.rotation.x=r.headPitch=.14,e.music.hit(`hit`,1.4),n.sting(.2),e.vhs.glitch(.7),await e.wait(.95),i.set(!1),n.knock($(.8,1.55,.15),1,.7,2500),await e.wait(1.5))))}async function s8(e){let{world:t,snd:n}=e,r=0,i=e=>{r+=e*9,t.wiggleHandle(Math.max(0,Math.sin(r)))};e.ticks.add(i);let a=e.wait(3.6).then(()=>n.keyTurn(Q.lock)),o=await e.dir.until(()=>t.latched,7.5);return o&&=(await a,await e.wait(1.6),t.latched),e.ticks.delete(i),t.wiggleHandle(0),o}async function c8(e,t){let{world:n,snd:r}=e;e.phone.toggle(!1),e.objective(null),e.still(),t.stop(),e.music.stop(.3),n.lamps.landing.set(!0),n.stranger.put(.8,.72,Math.PI),n.stranger.head.rotation.x=.1,n.frontDoor.speed=5,n.frontDoor.open(),r.doorOpen(Q.door,.3),e.player.face($(.8,1.6,.7)),await e.wait(.75),e.music.hit(`hit`,1.7),r.sting(.3,4),n.lamps.hall.set(!1),await e.wait(.55),n.lamps.landing.set(!1),await e.wait(.35),n.stranger.put(e.player.pos.x+(.8-e.player.pos.x)*.4,Math.max(-.2,e.player.pos.z+.75),Math.PI),n.lamps.landing.set(!0),e.vhs.glitch(1),await e.wait(.4),e.vhs.u.uFade.value=e.vhs.fadeTo=1,r.bang(null,.9),await g2(e,`door`,[`Засов был на двери все четыре дня.`,`Его нужно было просто задвинуть.`])}async function l8(e,t){let{world:n,snd:r}=e;t(),e.off(`swRoom`,`wardrobe`,`tv`),n.lamps.room.set(!1),n.roomDoor.open(),r.creak(Q.wardrobe,.3,1.3),e.music.hit(`low`,1),e.music.play(`dark`,{gain:.55},6),e.drone?.level(.4,6),e.vhs.dreadTo=.45,await e.wait(2.2),e.say(`Это не с лестницы.`),e.objective(`Проверить комнату`),e.on(`swRoom`,`Зажечь свет в комнате`,()=>{r.click($(-.15,1.25,-3.18),.6),e.say(`Не горит.`)});let i=t=>{e.vhs.u.uExposure.value=Math.min(2.7,e.vhs.u.uExposure.value+t*.4)};e.ticks.add(i);let a=()=>e.player.pos.x<-.25&&e.player.pos.z>-5.5;await e.dir.until(a,40);let o=a();e.objective(null),e.phone.toggle(!1),n.props.hand.visible=!0,e.music.stop(1.2),n.wardrobeDoor.open(.71),r.creak(Q.wardrobe,.34,2.6),o||(n.lamps.hall.set(!1),n.lamps.kitchen.set(!1),r.click($(1.6,1.25,-.25),.7)),await e.wait(1.2);let s=ob(e);await e.dir.until(()=>o&&e.gaze($(-2.75,1.4,-2.1))>.9,7),e.music.hit(`rise`,1),await e.wait(2.6),r.breath(Q.wardrobe,.5),await e.wait(1.5),s.stop(),e.music.hit(`hit`,1.7),r.sting(.25,4),e.vhs.glitch(1),await e.wait(.28),e.ticks.delete(i)}var u8=()=>({at:`start`,opened:!1,parcel:!1,latched:!1,triedWardrobe:!1}),d8=[``,`0110000`,`1101101`,`1111001`,`0110011`,`1011011`,`1011111`,`1110000`,`1111111`],f8=8,p8=e=>new Promise(t=>setTimeout(t,e)),m8=class{short;root;segs=[];strips=[];leaves=[];note;floor=0;hurry=!1;pressed;constructor(e){this.short=e,this.root=J(``,document.body),this.root.id=`lift`;let t=J(`car`,this.root);for(let e of[`ceil`,`floor`,`wall-l`,`wall-r`,`front-l`,`front-r`,`lintel`,`sill`])J(e,t);let n=J(`gate`,t);for(let e of[`l`,`r`]){let t=J(`leaf ${e}`,n),r=J(`strip`,J(`pane`,t));for(let t=f8;t>0;t--){let n=J(`landing n${t}`,r);t===6&&e===`r`&&J(`someone`,n)}this.leaves.push(t),this.strips.push(r)}let r=J(`board`,t);J(`up`,r);let i=J(`seg`,r);for(let e=0;e<7;e++)this.segs.push(J(`s${e}`,i,`i`));let a=J(`desk`,t),o;for(let e of[8,9,6,7,4,5,2,3,1]){let t=J(e===f8?`key mine`:`key`,a,e===f8?`button`:`div`);t.textContent=String(e),e===f8&&(o=t)}J(`key stop`,a),J(`shade`,t),J(`dim`,t),J(`grain`,this.root),this.note=J(`note`,this.root,`p`),this.show(e?f8:1),this.strips.forEach(t=>t.style.transform=h8(e?f8:1)),e?(this.root.classList.add(`short`),this.pressed=Promise.resolve()):(this.note.textContent=q(`Вам на восьмой. Нажмите 8`),this.pressed=new Promise(e=>{let t=e=>{[`Digit8`,`Numpad8`,`Enter`,`Space`,`KeyE`].includes(e.code)&&n()},n=()=>{removeEventListener(`keydown`,t),o.onclick=null,o.blur(),this.root.classList.add(`called`),e()};o.onclick=n,addEventListener(`keydown`,t)}))}async ride(e,t){if(await this.pressed,this.short)return e;t.start(),t.click(null,.5),this.note.textContent=q(`Лучше играть ночью и в наушниках`),J(``,this.note,`small`).textContent=q(`Любая клавиша: ехать быстрее`),await p8(420),t.relay(null);let n=t.elevatorMotor(null),r=()=>this.hurry=!0;addEventListener(`keydown`,r),addEventListener(`pointerdown`,r),this.root.classList.add(`moving`),await this.travel(1,7,3900,`cubic-bezier(.5, 0, .75, .75)`,t);let i=!1;e.then(()=>i=!0),await Promise.race([e,p8(30)]),i||(this.root.classList.remove(`moving`),this.root.classList.add(`stuck`),n.level(.25,.4),await e,this.root.classList.remove(`stuck`),this.root.classList.add(`moving`),n.level(1,.3)),await this.travel(7,f8,1300,`cubic-bezier(.2, .4, .4, 1)`,t),removeEventListener(`keydown`,r),removeEventListener(`pointerdown`,r),this.root.classList.remove(`moving`),this.root.classList.add(`there`),this.halt(n,t),this.note.textContent=``,await p8(this.hurry?250:700),t.elevatorDoors(null)}async open(e){let t=this.hurry||this.short?900:1500;this.leaves.forEach((e,n)=>e.animate({transform:[`none`,`translateX(${n?101:-101}%)`]},{duration:t,easing:`cubic-bezier(.6, 0, .3, 1)`,fill:`forwards`})),this.root.style.pointerEvents=`none`,this.root.animate({transform:[`none`,`scale(1.35)`],opacity:[1,0]},{duration:t*.7,delay:t*.62,easing:`ease-in`,fill:`forwards`}),await p8(t*.75),e(),await p8(t*.6),this.remove()}remove(){this.root.remove()}halt(e,t){e.stop(.35),t.relay(null)}show(e){e!==this.floor&&(this.floor=e,this.segs.forEach((t,n)=>t.classList.toggle(`on`,d8[e][n]===`1`)))}async travel(e,t,n,r,i){let a=this.strips.map(i=>i.animate({transform:[h8(e),h8(t)]},{duration:n,easing:r,fill:`forwards`})),o=setInterval(()=>{if(this.hurry)for(let e of a)e.playbackRate===1&&e.updatePlaybackRate(5);let n=Math.round(e+(t-e)*(a[0].effect?.getComputedTiming().progress??0));n!==this.floor&&(this.show(n),i.click(null,.1))},40);await Promise.race([a[0].finished,p8(n+400)]),clearInterval(o),this.show(t)}},h8=e=>`translateY(${-(f8-e)/f8*100}%)`,g8=document.querySelector(`#ui`),_8=location.search.includes(`bot`),v8=matchMedia(`(hover: none) and (pointer: coarse)`).matches,y8=_8||v8?null:new m8(!!(sessionStorage.getItem(`kv47.rode`)||sessionStorage.getItem(`kv47.resume`)));y8&&await Promise.race([new Promise(e=>requestAnimationFrame(()=>setTimeout(e))),new Promise(e=>setTimeout(e,150))]);var b8=function(){try{return new m6(document.querySelector(`#view`),g8)}catch(e){throw y8?.remove(),g8.innerHTML=`<div class="menu"><h1></h1><h2></h2></div>`,g8.querySelector(`h1`).textContent=q(`Квартира 47`),g8.querySelector(`h2`).textContent=q(`Не удалось включить 3D-графику. Обновите драйвер видеокарты и запустите игру ещё раз.`),e}}();function x8(){b8.camera.position.set(-.75,1.42,2.35),b8.player.face(new V(1.55,1.12,.2)),b8.camera.rotation.set(b8.player.pitch,b8.player.yaw,0),b8.vhs.fadeTo=0}function S8(e){let t=e?m6.loadSave():null;t||m6.clearSave(),b8.save=t??u8(),b8.vhs.fadeTo=b8.vhs.u.uFade.value=1,b8.play(),Cb(b8)}function C8(){(function(){if(b8.hud.playing(!1),b8.snd.ctx&&b8.music.play(`home`,{gain:.6},4),x8(),v8)return b8.openMenu(`Квартира 47`,`Нужен компьютер с клавиатурой и мышью`,[]);let e=m6.loadSave();b8.openMenu(`Квартира 47`,`Эпизод 1. Вам курьер`,[...e?[[`Продолжить`,()=>S8(!0)]]:[],[e?`Начать сначала`:`Начать`,()=>S8(!1)],...m6.seen().length&&m6.hasFork()?[[`С момента, когда погас свет`,()=>b8.replayFork()]]:[]])})(),sessionStorage.getItem(`kv47.resume`)&&(sessionStorage.removeItem(`kv47.resume`),b8.vhs.fadeTo=b8.vhs.u.uFade.value=1,b8.openMenu(`Квартира 47`,`Последнее сохранение`,[[`Продолжить`,()=>S8(m6.loadSave()!==null)]]))}_8&&(b8.noLock=b8.unattended=!0),async function(){y8||b8.openMenu(`Квартира 47`,`Загрузка…`,[]);let e=b8.warm().catch(e=>console.warn(e)),t=Promise.race([e,new Promise(e=>setTimeout(e,15e3))]).then(()=>{sessionStorage.getItem(`kv47.resume`)||x8(),_8||requestAnimationFrame(b8.frame)});await y8?.ride(t,b8.snd).catch(e=>console.warn(e)),await t,sessionStorage.setItem(`kv47.rode`,`1`),y8?await y8.open(C8):C8()}();