import{J as e,d as t,p as n}from"./index-B4tqo-w4.js";var r=`attached`,i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,E=1021,D=1022,O=1023,k=1026,A=1027,j=1028,ee=1029,M=1030,N=1031,te=1033,P=33776,F=33777,I=33778,ne=33779,re=35840,ie=35841,ae=35842,oe=35843,L=36196,R=37492,se=37496,z=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,B=36285,Ae=36286,je=2300,Me=2301,V=2302,Ne=2303,H=2400,Pe=2401,Fe=2402,Ie=3200,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,U(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=1234567,rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ct(e,t,n){return e===t?0:(n-e)/(t-e)}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t,n,r){return lt(e,t,1-Math.exp(-n*r))}function dt(e,t=1){return t-Math.abs(ot(e,t*2)-t)}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ht(e,t){return e+Math.random()*(t-e)}function gt(e){return e*(.5-Math.random())}function _t(e){e!==void 0&&(nt=e);let t=nt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*rt}function yt(e){return e*it}function bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xt(e){return 2**Math.ceil(Math.log2(e))}function St(e){return 2**Math.floor(Math.log2(e))}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Et(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Dt={DEG2RAD:rt,RAD2DEG:it,generateUUID:at,clamp:G,euclideanModulo:ot,mapLinear:st,inverseLerp:ct,lerp:lt,damp:ut,pingpong:dt,smoothstep:ft,smootherstep:pt,randInt:mt,randFloat:ht,randFloatSpread:gt,seededRandom:_t,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Et,denormalize:Tt},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(At.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(At.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kt.copy(this).projectOnVector(e),this.sub(kt)}reflect(e){return this.sub(kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kt=new q,At=new Ot,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(jt.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(jt.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jt=new J,Mt=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nt=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pt(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var Ft=Pt();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=Ke(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new q,Gt=class e extends et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=O,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=at(),this.name=``,this.source=new Vt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=G(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new q,$t=new Zt,en=new q(0,0,0),tn=new q(1,1,1),nn=new q,rn=new q,an=new q,on=new Zt,sn=new Ot,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new q,fn=new Ot,pn=new Zt,mn=new q,hn=new q,gn=new q,_n=new Ot,vn=new q(1,0,0),yn=new q(0,1,0),bn=new q(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=!0,En=!0,Dn=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new cn,r=new Ot,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new J}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Tn,this.matrixWorldAutoUpdate=En,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ze(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ze(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ze(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),En}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ze(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),En=e}};Dn.DEFAULT_UP=new q(0,1,0);var On=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=ot(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=jn[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return Ft.workingToColorSpace(Fn.copy(this),e),Math.round(G(Fn.r*255,0,255))*65536+Math.round(G(Fn.g*255,0,255))*256+Math.round(G(Fn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,i=Fn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Le){Ft.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn),Mn.s===0&&(Mn.h=Nn.h),Nn.s===0&&(Nn.h=Mn.h);let n=lt(Mn.h,Nn.h,t),r=lt(Mn.s,Nn.s,t),i=lt(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Y;Y.NAMES=jn;var In=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new q,Rn=new q,zn=new q,Bn=new q,Vn=new q,Hn=new q,Un=new q,Wn=new q,Gn=new q,Kn=new q,qn=new Kt,Jn=new Kt,Yn=new Kt,Xn=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ln.subVectors(r,t),Rn.subVectors(n,t),zn.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(Rn),s=Ln.dot(zn),c=Rn.dot(Rn),l=Rn.dot(zn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bn)!==null&&Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Bn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Bn.x),s.addScaledVector(a,Bn.y),s.addScaledVector(o,Bn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return qn.setScalar(0),Jn.setScalar(0),Yn.setScalar(0),qn.fromBufferAttribute(e,t),Jn.fromBufferAttribute(e,n),Yn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qn,i.x),a.addScaledVector(Jn,i.y),a.addScaledVector(Yn,i.z),a}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),Rn.subVectors(e,t),Ln.cross(Rn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ln.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Vn.subVectors(r,n),Hn.subVectors(i,n),Wn.subVectors(e,n);let s=Vn.dot(Wn),c=Hn.dot(Wn);if(s<=0&&c<=0)return t.copy(n);Gn.subVectors(e,r);let l=Vn.dot(Gn),u=Hn.dot(Gn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Vn,a);Kn.subVectors(e,i);let f=Vn.dot(Kn),p=Hn.dot(Kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Hn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Un.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Un,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Vn,a).addScaledVector(Hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,$n):$n.fromBufferAttribute(r,t),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sr),cr.subVectors(this.max,sr),tr.subVectors(e.a,sr),nr.subVectors(e.b,sr),rr.subVectors(e.c,sr),!fr(dr,tr,nr,rr,cr)))return!1;ir.subVectors(nr,tr),ar.subVectors(rr,nr),or.subVectors(tr,rr);let t=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-or.z,or.y,ir.z,0,-ir.x,ar.z,0,-ar.x,or.z,0,-or.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-or.y,or.x,0];return fr(t,tr,nr,rr,cr)?(lr.crossVectors(ir,ar),t=[lr.x,lr.y,lr.z],fr(t,tr,nr,rr,cr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new q,new q,new q,new q,new q,new q,new q,new q],$n=new q,er=new Zn,tr=new q,nr=new q,rr=new q,ir=new q,ar=new q,or=new q,sr=new q,cr=new q,lr=new q,ur=new q,dr=[1,0,0,0,1,0,0,0,1];function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ur.fromArray(e,a);let o=i.x*Math.abs(ur.x)+i.y*Math.abs(ur.y)+i.z*Math.abs(ur.z),s=t.dot(ur),c=n.dot(ur),l=r.dot(ur);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new q,mr=new K,hr=0,gr=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=y,this.version=0,this._normalizationScale=e===void 0?void 0:wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.round(e*t)}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yr=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new Zn,xr=new q,Sr=new q,Cr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new Zt,Er=new Dn,Dr=new q,Or=new Zn,kr=new Zn,Ar=new q,jr=new q,Mr=new q,Nr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,Or.min),Mr.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(jr.addVectors(Or.min,kr.min),Mr.addVectors(Or.max,kr.max),Or.expandByPoint(jr),Or.expandByPoint(Mr)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=at()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ir=new q,Lr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix4(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyNormalMatrix(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.transformDirection(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ye(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ye(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.round(e*t)}},Rr=new q,zr=new q,Br=new J,Vr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rr.subVectors(n,t).cross(zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Rr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Br.getNormalMatrix(e),r=this.coplanarPoint(Rr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hr=0,Ur=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends Ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,Kr=new q,qr=new q,Jr=new q,Yr=new K,Xr=new K,Zr=new Zt,Qr=new q,$r=new q,ei=new q,ti=new K,ni=new K,ri=new K,ii=class extends Dn{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type=`Sprite`,Gr===void 0){Gr=new Nr;let e=new Pr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute(`position`,new Lr(e,3,0,!1)),Gr.setAttribute(`uv`,new Lr(e,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),qr.setFromMatrixScale(this.matrixWorld),Zr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ai(Qr.set(-.5,-.5,0),Jr,a,qr,r,i),ai($r.set(.5,-.5,0),Jr,a,qr,r,i),ai(ei.set(.5,.5,0),Jr,a,qr,r,i),ti.set(0,0),ni.set(1,0),ri.set(1,1);let o=e.ray.intersectTriangle(Qr,$r,ei,!1,Kr);if(o===null&&(ai($r.set(-.5,.5,0),Jr,a,qr,r,i),ni.set(0,1),o=e.ray.intersectTriangle(Qr,ei,$r,!1,Kr),o===null))return;let s=e.ray.origin.distanceTo(Kr);s<e.near||s>e.far||t.push({distance:s,point:Kr.clone(),uv:Xn.getInterpolation(Kr,Qr,$r,ei,ti,ni,ri,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ai(e,t,n,r,i,a){Yr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Xr.copy(Yr):(Xr.x=a*Yr.x-i*Yr.y,Xr.y=i*Yr.x+a*Yr.y),e.copy(t),e.x+=Xr.x,e.y+=Xr.y,e.applyMatrix4(Zr)}var oi=new q,si=new q,ci=new q,li=new q,ui=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){si.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),li.copy(this.origin).sub(si);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ci),o=li.dot(this.direction),s=-li.dot(ci),c=li.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(si).addScaledVector(ci,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,F=T-N*D,I=E-te*D,ne=O-N*A,re=k-te*A,ie=j-N*M,ae=ee-te*M,oe=ie*re-ae*ne,L=F*ae-I*ie,R=ne*I-re*F;if(r){if(oe<0||L<0||R<0)return null}else if((oe<0||L<0||R<0)&&(oe>0||L>0||R>0))return null;let se=oe+L+R;if(se===0)return null;let z=P*(oe*D+L*A+R*M);return(se>0?z<0:z>0)?null:this.at(z/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=new Zt,pi=new ui,mi=new Cr,hi=new q,gi=new q,_i=new q,vi=new q,yi=new q,bi=new q,xi=new q,Si=new K,Ci=new K,wi=new K,Ti=new Kt,Ei=new Kt,Di=new q,Oi=new q,ki=class extends Dn{constructor(e=new Nr,t=new di){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ei.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ti.fromBufferAttribute(a[e],t),o?Ei.addScaledVector(Ti,r):Ei.addScaledVector(Ti.sub(n),r))}n.add(Ei)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mi.copy(n.boundingSphere),mi.applyMatrix4(i),pi.copy(e.ray).recast(e.near),mi.containsPoint(pi.origin)===!1&&(pi.intersectSphere(mi,hi)===null||pi.origin.distanceToSquared(hi)>(e.far-e.near)**2)||(fi.copy(i).invert(),pi.copy(e.ray).applyMatrix4(fi),(n.boundingBox===null||pi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ji(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ji(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ji(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ji(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Oi.copy(s),Oi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Oi);return l<n.near||l>n.far?null:{distance:l,point:Oi.clone(),object:e}}function ji(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gi),e.getVertexAttribute(`position`,c,_i),e.getVertexAttribute(`position`,l,vi);let u=Ai(e,t,n,r,gi,_i,vi,Di);if(u){let t=new q;Xn.getBarycoord(Di,gi,_i,vi,t),i&&(e.getVertexAttribute(`uv`,s,Si),e.getVertexAttribute(`uv`,c,Ci),e.getVertexAttribute(`uv`,l,wi),u.uv=new K().addScaledVector(Si,t.x).addScaledVector(Ci,t.y).addScaledVector(wi,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Si),e.getVertexAttribute(`uv1`,c,Ci),e.getVertexAttribute(`uv1`,l,wi),u.uv1=new K().addScaledVector(Si,t.x).addScaledVector(Ci,t.y).addScaledVector(wi,t.z)),o&&(e.getVertexAttribute(`normal`,s,yi),e.getVertexAttribute(`normal`,c,bi),e.getVertexAttribute(`normal`,l,xi),u.normal=new q().addScaledVector(yi,t.x).addScaledVector(bi,t.y).addScaledVector(xi,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};Xn.getNormal(gi,_i,vi,n.normal),u.face=n,u.barycoord=t}return u}var Mi=new Kt,Ni=new Kt,Pi=new Kt,Fi=new Kt,Ii=new Kt,Li=new q,Ri=new Cr,zi=new Zt,Bi=new ui,Vi=class extends ki{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=r,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Li),this.boundingBox.expandByPoint(Li)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Li),this.boundingSphere.expandByPoint(Li)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ri.copy(this.boundingSphere),Ri.applyMatrix4(r),e.ray.intersectsSphere(Ri)!==!1&&(zi.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(zi),(this.boundingBox===null||Bi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Bi)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Ii.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ii),n.x=Ii.x,n.y=Ii.y,n.z=Ii.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Kt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():U(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ni.fromBufferAttribute(r.attributes.skinIndex,e),Pi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Mi.copy(t),t.set(0,0,0,0)):(Mi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Pi.getComponent(e);if(r!==0){let i=Ni.getComponent(e);Fi.copy(Mi).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Fi,r)}}return t.isVector4&&(t.w=Mi.w),t.applyMatrix4(this.bindMatrixInverse)}},Hi=class extends Dn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ui=class extends Gt{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wi=new Zt,Gi=new Zt,Ki=class e{constructor(e=[],t=[]){this.uuid=at(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){U(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Zt;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Gi;Wi.multiplyMatrices(i,t[r]),Wi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ui(t,e,e,O,y);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(U(`Skeleton: No bone found with UUID:`,r),i=new Hi),this.bones.push(i),this.boneInverses.push(new Zt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},qi=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ji=new Zt,Yi=new Zt,Xi=[],Zi=new Zn,Qi=new Zt,$i=new ki,ea=new Cr,ta=class extends ki{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Qi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Zi.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Zi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),ea.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if($i.geometry=this.geometry,$i.material=this.material,$i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ji),Yi.multiplyMatrices(n,Ji),$i.matrixWorld=Yi,$i.raycast(e,Xi);for(let e=0,n=Xi.length;e<n;e++){let n=Xi[e];n.instanceId=i,n.object=this,t.push(n)}Xi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(r*this.count),r,this.count,j,y));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},na=new Cr,ra=new K(.5,.5),ia=new q,aa=class{constructor(e=new Vr,t=new Vr,n=new Vr,r=new Vr,i=new Vr,a=new Vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(e){return na.center.set(0,0,0),na.radius=.7071067811865476+ra.distanceTo(e.center),na.applyMatrix4(e.matrixWorld),this.intersectsSphere(na)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ia.x=r.normal.x>0?e.max.x:e.min.x,ia.y=r.normal.y>0?e.max.y:e.min.y,ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oa=new Zt,sa=class e{constructor(){this.coordinateSystem=Ue,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oa.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new aa),n[e].setFromProjectionMatrix(oa,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new aa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ca=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends Gt{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends ua{constructor(e,t=v,n=301,r,i,a=s,o=s,c,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pa=class e extends Nr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ma=class e extends Nr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class e extends Nr{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=G(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new yr(a,3)),this.setAttribute(`uv`,new yr(o,2)),this.setAttribute(`normal`,new yr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ga=class e extends Nr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class e extends Nr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function va(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ba(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ba(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ya(e){let t={};for(let n=0;n<e.length;n++){let r=va(e[n]);for(let e in r)t[e]=r[e]}return t}function ba(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ft.workingColorSpace}var Ca={clone:va,merge:ya},wa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ta=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ea=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wa,this.fragmentShader=Ta,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=xa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends Ea{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Oa=class extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ka=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ja(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ma(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Na=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Pa=class extends Na{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:H,endingEnd:H}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pe:i=e,o=2*t-n;break;case Fe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Pe:a=e,s=2*n-t;break;case Fe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Fa=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ia=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Na{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ba(n,t,g,y,r);i[p]=Ra(x,o,_,b,m)}return i}};function Ra(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function za(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ba(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ra(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=za(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Va=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ma(e.settings)&&(n.settings={inTangents:ja(e.settings.inTangents,Array),outTangents:ja(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case V:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return V;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ma(this.settings)&&(Ha(this.settings.inTangents,e),Ha(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ma(this.settings)&&(Ua(this.settings.inTangents,e),Ua(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===V,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ma(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ha(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ua(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Va.prototype.ValueTypeName=``,Va.prototype.TimeBufferType=Float32Array,Va.prototype.ValueBufferType=Float32Array,Va.prototype.DefaultInterpolation=Me;var Wa=class extends Va{constructor(e,t,n){super(e,t,n)}};Wa.prototype.ValueTypeName=`bool`,Wa.prototype.ValueBufferType=Array,Wa.prototype.DefaultInterpolation=je,Wa.prototype.InterpolantFactoryMethodLinear=void 0,Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName=`color`;var Ka=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Ka.prototype.ValueTypeName=`number`;var qa=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ot.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ja=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName=`quaternion`,Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Va{constructor(e,t,n){super(e,t,n)}};Ya.prototype.ValueTypeName=`string`,Ya.prototype.ValueBufferType=Array,Ya.prototype.DefaultInterpolation=je,Ya.prototype.InterpolantFactoryMethodLinear=void 0,Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Xa.prototype.ValueTypeName=`vector`;var Za={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Qa(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Qa(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Qa(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var $a=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},eo=class{constructor(e){this.manager=e===void 0?$a:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var to=new WeakMap,no=class extends eo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Za.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=to.get(a);e===void 0&&(e=[],to.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ke(`img`);function s(){l(),t&&t(this);let n=to.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}to.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Za.remove(`image:${e}`);let n=to.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}to.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Za.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ro=class extends eo{constructor(e){super(e)}load(e,t,n,r){let i=new Gt,a=new no(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},io=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ao=class extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oo=new Zt,so=new q,co=new q,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=p,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;so.setFromMatrixPosition(e.matrixWorld),t.position.copy(so),co.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(co),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new q,fo=new Ot,po=new q,mo=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,po),po.x===1&&po.y===1&&po.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,po.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uo,fo,po),po.x===1&&po.y===1&&po.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,po.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ho=new q,go=new K,_o=new K,vo=class extends mo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ho.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ho.x,ho.y).multiplyScalar(-e/ho.z),ho.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ho.x,ho.y).multiplyScalar(-e/ho.z)}getViewSize(e,t){return this.getViewBounds(e,go,_o),t.subVectors(_o,go)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yo=class extends mo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bo=class extends lo{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new bo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},So=class extends Nr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Co=-90,wo=1,To=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vo(Co,wo,e,t);r.layers=this.layers,this.add(r);let i=new vo(Co,wo,e,t);i.layers=this.layers,this.add(i);let a=new vo(Co,wo,e,t);a.layers=this.layers,this.add(a);let o=new vo(Co,wo,e,t);o.layers=this.layers,this.add(o);let s=new vo(Co,wo,e,t);s.layers=this.layers,this.add(s);let c=new vo(Co,wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eo=class extends vo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Do=`\\[\\]\\.:\\/`,Oo=RegExp(`[\\[\\]\\.:\\/]`,`g`),ko=`[^\\[\\]\\.:\\/]`,Ao=`[^`+Do.replace(`\\.`,``)+`]`,jo=`((?:WC+[\\/:])*)`.replace(`WC`,ko),Mo=`(WCOD+)?`.replace(`WCOD`,Ao),No=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ko),Po=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ko),Fo=RegExp(`^`+jo+Mo+No+Po+`$`),Io=[`material`,`materials`,`bones`,`map`],Lo=[`__proto__`,`constructor`,`prototype`],Ro=class{constructor(e,t,n){let r=n||zo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Oo,``)}static parseTrackName(e){let t=Fo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Io.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Lo.includes(r)||Lo.includes(n.objectIndex)||Lo.includes(i)||Lo.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zo.Composite=Ro,zo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},zo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},zo.prototype.GetterByBindingType=[zo.prototype._getValue_direct,zo.prototype._getValue_array,zo.prototype._getValue_arrayElement,zo.prototype._getValue_toArray],zo.prototype.SetterByBindingTypeAndVersioning=[[zo.prototype._setValue_direct,zo.prototype._setValue_direct_setNeedsUpdate,zo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zo.prototype._setValue_array,zo.prototype._setValue_array_setNeedsUpdate,zo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zo.prototype._setValue_arrayElement,zo.prototype._setValue_arrayElement_setNeedsUpdate,zo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zo.prototype._setValue_fromArray,zo.prototype._setValue_fromArray_setNeedsUpdate,zo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Bo(e,t,n,r){let i=Vo(r);switch(n){case E:return e*t;case j:case ee:return e*t/i.components*i.byteLength;case M:case N:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case O:case te:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case L:case R:case z:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case B:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vo(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Ho(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Uo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var Wo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Go=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ca(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pa(5,5,5),i=new Ea({name:`CubemapFromEquirect`,uniforms:va(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ki(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ko=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new To(1,10,null),this._boxMesh=new ki(new pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yo(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qo(e,t,n){return new Go(e,{minFilter:f,generateMipmaps:t,type:b,colorSpace:Re,depthBuffer:n})}function Jo(e,t,n){return new Ea({name:e,uniforms:t,vertexShader:Wo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Yo(e){return Jo(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Xo(e){return Jo(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zo=256,Qo=256,$o=512,es=class{constructor(e){this._cubeMapGenerator=new Ko(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(St(6/i),16),Zo),o=Math.min(2*a,Qo),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qo(a,!1,!1),n.texture.minFilter=u);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ts());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(St(n),Qo),$o);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ts(){return Jo(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var X={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},ns={basic:{uniforms:ya([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Wo.meshbasic_vert,fragmentShader:Wo.meshbasic_frag},lambert:{uniforms:ya([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Wo.meshlambert_vert,fragmentShader:Wo.meshlambert_frag},phong:{uniforms:ya([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wo.meshphong_vert,fragmentShader:Wo.meshphong_frag},standard:{uniforms:ya([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wo.meshphysical_vert,fragmentShader:Wo.meshphysical_frag},toon:{uniforms:ya([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:Wo.meshtoon_vert,fragmentShader:Wo.meshtoon_frag},matcap:{uniforms:ya([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Wo.meshmatcap_vert,fragmentShader:Wo.meshmatcap_frag},points:{uniforms:ya([X.points,X.fog]),vertexShader:Wo.points_vert,fragmentShader:Wo.points_frag},dashed:{uniforms:ya([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wo.linedashed_vert,fragmentShader:Wo.linedashed_frag},depth:{uniforms:ya([X.common,X.displacementmap]),vertexShader:Wo.depth_vert,fragmentShader:Wo.depth_frag},normal:{uniforms:ya([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Wo.meshnormal_vert,fragmentShader:Wo.meshnormal_frag},sprite:{uniforms:ya([X.sprite,X.fog]),vertexShader:Wo.sprite_vert,fragmentShader:Wo.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wo.background_vert,fragmentShader:Wo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Wo.backgroundCube_vert,fragmentShader:Wo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wo.cube_vert,fragmentShader:Wo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wo.equirect_vert,fragmentShader:Wo.equirect_frag},distance:{uniforms:ya([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wo.distance_vert,fragmentShader:Wo.distance_frag},shadow:{uniforms:ya([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Wo.shadow_vert,fragmentShader:Wo.shadow_frag}};ns.physical={uniforms:ya([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Wo.meshphysical_vert,fragmentShader:Wo.meshphysical_frag};var rs={r:0,b:0,g:0},is=new Zt,as=new J;as.set(-1,0,0,0,1,0,0,0,1);function os(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new es(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ki(new pa(1,1,1),new Ea({name:`BackgroundCubeMaterial`,uniforms:va(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(is.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(as),l.material.toneMapped=Ft.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ki(new ga(2,2),new Ea({name:`BackgroundMaterial`,uniforms:va(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(rs,Sa(e)),n.buffers.color.setClear(rs.r,rs.g,rs.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function ss(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function cs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ls(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function us(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vr,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ds=256,fs=3,ps=20,ms=256,hs=16,gs=3,_s=new q,vs=new Y,ys=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_s}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vs));let h=new To(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ds,St(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ds:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qo(e,!1,!1),n=Math.log2(e)-fs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qo(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bs(),this._integrationMaterial=xs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gs)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ms*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ss());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bs(){return Jo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ms}u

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
	`)}function xs(){return Jo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hs}},`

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
	`)}function Ss(){return Jo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ps}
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
	`)}function Cs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Go(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ws(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ts(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vr:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Es(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ds(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Os(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Yt(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ks(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var As={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function js(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Nr;u.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yr([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ki(u,d),p=new yo(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Jt(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ua(t,n),a===!0&&(l.format=A,l.type=C)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ft.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=As[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ms=new Gt,Ns=new ua(1,1),Ps=new da(1),Fs=new Yt,Is=new Xt,Ls=new ca,Rs=[],zs=[],Bs=new Float32Array(16),Vs=new Float32Array(9),Hs=new Float32Array(4);function Us(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rs[i];if(a===void 0&&(a=new Float32Array(i),Rs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ws(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ks(e,t){let n=zs[t];n===void 0&&(n=new Int32Array(t),zs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2fv(this.addr,t),Gs(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ws(n,t))return;e.uniform3fv(this.addr,t),Gs(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4fv(this.addr,t),Gs(n,t)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Hs.set(r),e.uniformMatrix2fv(this.addr,!1,Hs),Gs(n,r)}}function Qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Vs.set(r),e.uniformMatrix3fv(this.addr,!1,Vs),Gs(n,r)}}function $s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Bs.set(r),e.uniformMatrix4fv(this.addr,!1,Bs),Gs(n,r)}}function ec(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2iv(this.addr,t),Gs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3iv(this.addr,t),Gs(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4iv(this.addr,t),Gs(n,t)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2uiv(this.addr,t),Gs(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3uiv(this.addr,t),Gs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4uiv(this.addr,t),Gs(n,t)}}function cc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?cc(Ns):Ms,n.setTexture2D(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Is,i)}function dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?cc(Ps):Ls,n.setTextureCube(t||a,i)}function fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fs,i)}function pc(e){switch(e){case 5126:return qs;case 35664:return Js;case 35665:return Ys;case 35666:return Xs;case 35674:return Zs;case 35675:return Qs;case 35676:return $s;case 5124:case 35670:return ec;case 35667:case 35671:return tc;case 35668:case 35672:return nc;case 35669:case 35673:return rc;case 5125:return ic;case 36294:return ac;case 36295:return oc;case 36296:return sc;case 35678:case 36198:case 36298:case 36306:case 35682:return lc;case 35679:case 36299:case 36307:return uc;case 35680:case 36300:case 36308:case 36293:return dc;case 36289:case 36303:case 36311:case 36292:return fc}}function mc(e,t){e.uniform1fv(this.addr,t)}function hc(e,t){let n=Us(t,this.size,2);e.uniform2fv(this.addr,n)}function gc(e,t){let n=Us(t,this.size,3);e.uniform3fv(this.addr,n)}function _c(e,t){let n=Us(t,this.size,4);e.uniform4fv(this.addr,n)}function vc(e,t){let n=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yc(e,t){let n=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bc(e,t){let n=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xc(e,t){e.uniform1iv(this.addr,t)}function Sc(e,t){e.uniform2iv(this.addr,t)}function Cc(e,t){e.uniform3iv(this.addr,t)}function wc(e,t){e.uniform4iv(this.addr,t)}function Tc(e,t){e.uniform1uiv(this.addr,t)}function Ec(e,t){e.uniform2uiv(this.addr,t)}function Dc(e,t){e.uniform3uiv(this.addr,t)}function Oc(e,t){e.uniform4uiv(this.addr,t)}function kc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?cc(Ns):Ms;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Is,a[e])}function jc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?cc(Ps):Ls;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Mc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fs,a[e])}function Nc(e){switch(e){case 5126:return mc;case 35664:return hc;case 35665:return gc;case 35666:return _c;case 35674:return vc;case 35675:return yc;case 35676:return bc;case 5124:case 35670:return xc;case 35667:case 35671:return Sc;case 35668:case 35672:return Cc;case 35669:case 35673:return wc;case 5125:return Tc;case 36294:return Ec;case 36295:return Dc;case 36296:return Oc;case 35678:case 36198:case 36298:case 36306:case 35682:return kc;case 35679:case 36299:case 36307:return Ac;case 35680:case 36300:case 36308:case 36293:return jc;case 36289:case 36303:case 36311:case 36292:return Mc}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pc(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nc(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Rc(e,t){e.seq.push(t),e.map[t.id]=t}function zc(e,t,n){let r=e.name,i=r.length;for(Lc.lastIndex=0;;){let a=Lc.exec(r),o=Lc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Rc(n,l===void 0?new Pc(s,e,t):new Fc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ic(s),Rc(n,e)),n=e}}}var Bc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);zc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Vc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Hc=37297,Uc=0;function Wc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Gc=new J;function Kc(e){Ft._getMatrix(Gc,Ft.workingColorSpace,e);let t=`mat3( ${Gc.elements.map(e=>e.toFixed(4))} )`;switch(Ft.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function qc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Wc(e.getShaderSource(t),r)}return i}function Jc(e,t){let n=Kc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Yc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Xc(e,t){let n=Yc[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Zc=new q;function Qc(){return Ft.getLuminanceCoefficients(Zc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Zc.x.toFixed(4)}, ${Zc.y.toFixed(4)}, ${Zc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function $c(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nl).join(`
`)}function el(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function tl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function nl(e){return e!==``}function rl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function il(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var al=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(e){return e.replace(al,sl)}function sl(e,t){let n=Wo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ol(n)}var cl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(e){return e.replace(cl,ul)}function ul(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var fl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function pl(e){return fl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ml={302:`ENVMAP_MODE_REFRACTION`};function hl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ml[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var gl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _l(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gl[e.combine]||`ENVMAP_BLENDING_NONE`}function vl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=pl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=hl(n),d=_l(n),f=$c(n),p=el(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nl).join(`
`),g.length>0&&(g+=`
`)):(h=[dl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nl).join(`
`),g=[dl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Wo.tonemapping_pars_fragment,n.toneMapping===0?``:Xc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Wo.colorspace_pars_fragment,Jc(`linearToOutputTexel`,n.outputColorSpace),Qc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nl).join(`
`)),o=ol(o),o=rl(o,n),o=il(o,n),s=ol(s),s=rl(s,n),s=il(s,n),o=ll(o),s=ll(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Vc(i,i.VERTEX_SHADER,v),x=Vc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=qc(i,b,`vertex`),n=qc(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Bc(i,m),w=tl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Hc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Uc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yl=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=yl++,this.code=e,this.usedTimes=0}};function Sl(e){return e===1030||e===37490||e===36285}function Cl(e,t,n,r,i,a){let o=new ln,s=new bl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ns[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,z=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,he=z&&!!i.clearcoatMap,ge=z&&!!i.clearcoatNormalMap,_e=z&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?V.length-1:null,envMapSize:F?V[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&Sl(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:me,clearcoat:z,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Ft.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ns[t];n=Ca.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new vl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function wl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Tl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function El(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Dl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Tl),r.length>1&&r.sort(t||El),i.length>1&&i.sort(t||El)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ol(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Dl,e.set(t,[i])):n>=r.length?(i=new Dl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function kl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Al(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var jl=0;function Ml(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Nl(e){let t=new kl,n=Al(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Ml);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=jl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Pl(e){let t=new Nl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Fl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Pl(e),t.set(n,[a])):r>=i.length?(a=new Pl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Il=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ll=`uniform sampler2D shadow_pass;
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
}`,Rl=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],zl=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Bl=new Zt,Vl=new q,Hl=new q;function Ul(e,t,n){let r=new aa,i=new K,a=new K,o=new Kt,c=new ka,l=new Aa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Il,fragmentShader:Ll}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Nr;g.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ki(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(i.x,i.y,{format:M,type:b,minFilter:u,magFilter:u,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ua(i.x,i.y,y),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else d.isPointLight?(p.map=new Go(i.x),p.map.depthTexture=new da(i.x,v)):(p.map=new Jt(i.x,i.y),p.map.depthTexture=new ua(i.x,i.y,v)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Vl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Vl),Hl.copy(e.position),Hl.add(Rl[t]),e.up.copy(zl[t]),e.lookAt(Hl),e.updateMatrixWorld(),n.makeTranslation(-Vl.x,-Vl.y,-Vl.z),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(i.x,i.y,{format:M,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Wl(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,F={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Kt().fromArray(I),ie=new Kt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,!0)}function z(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(M&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function be(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function B(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function V(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function H(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,getBoundFramebuffer:z,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:B,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:H,uniformBlockBinding:Pe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:V,viewport:Ne,reset:Fe}}function Gl(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ke(`canvas`)}function D(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ze:Ft.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,F),P(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),P(e),oe(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},le={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,i){let a=i.magFilter,o=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||o!==1003&&o!==1004)&&Ze(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=s,o=o!==1003&&o!==1006&&i.mipmaps.length>0?c:s),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[o]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=R(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Ft.getPrimaries(Ft.workingColorSpace),r=i.colorSpace===``?null:Ft.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=D(i.image,!1,p.maxTextureSize);r=Te(i,r);let u=m.convert(i.format,i.colorSpace),d=m.convert(i.type),f=ee(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,x=N(i,r);if(i.isDepthTexture)f=M(i.format===A,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height),y&&me(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(y){if(i.layerUpdates.size>0){let r=Bo(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,r.width,r.height,r.depth),y){if(i.layerUpdates.size>0){let t=Bo(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,f,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,f,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),b.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}let o;try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,r);O(i)&&i.mipmapsAutoUpdate===!0&&k(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Ft.getPrimaries(Ft.workingColorSpace),r=i.colorSpace===``?null:Ft.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=Te(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=ee(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=N(i,h);de(e.TEXTURE_CUBE_MAP,i);let C;if(i.isDepthTexture){if(v=M(i.format===A,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ee(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(i)&&i.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function _e(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=ee(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,Se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=Se(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ft.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,I),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),_e(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=j(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function Kl(e,t){function n(n,r=``){let i,a=Ft.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ql=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jl=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ea({vertexShader:ql,fragmentShader:Jl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ki(new ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new Yl,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new K,E=null,D=null,j=new vo;j.viewport=new Kt;let ee=new vo;ee.viewport=new Kt;let M=[j,ee],N=new Eo,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new An,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new An,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new An,S[e]=t),t.getHandSpace()};function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}te=null,P=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?A:k,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Jt(d.textureWidth,d.textureHeight,{format:O,type:p,depthTexture:new ua(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Jt(f.framebufferWidth,f.framebufferHeight,{format:O,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(e){return _[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=M[n];o===void 0&&(o=new vo,o.layers.enable(n),o.viewport=new Kt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new fa,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let L=new Ho;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Zl=new Zt,Ql=new J;Ql.set(-1,0,0,0,1,0,0,0,1);function $l(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Sa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Zl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ql),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function eu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var tu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nu=null;function ru(){return nu===null&&(nu=new Ui(tu,16,16,M,b),nu.name=`DFG_LUT`,nu.minFilter=u,nu.magFilter=u,nu.wrapS=a,nu.wrapT=a,nu.generateMipmaps=!1,nu.needsUpdate=!0),nu}var iu=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=p}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let _=m,y=new Set([te,N,ee]),w=new Set([p,v,g,C,x,S]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Le;let ae=0,oe=0,L=null,R=-1,se=null,z=new Kt,ce=new Kt,le=null,ue=new Y(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Kt(0,0,fe,pe),ve=new Kt(0,0,fe,pe),ye=!1,be=new aa,xe=new sa,Se=!1,Ce=!1,we=new Zt,Te=new q,Ee=new Kt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return L===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,Pe,Fe,Ie,Re,ze,Be,Ve,He,We,Ge,Ke,Je,Xe,Ze,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,G,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),W(`WebGLRenderer: `+e.message),e}function rt(){je=new ws(B),je.init(),et=new Kl(B,je),Me=new ls(B,je,e,et),V=new Wl(B,je),Me.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),ne=B.createFramebuffer(),re=B.createFramebuffer(),ie=B.createFramebuffer(),Ne=new Ds(B),H=new wl,Pe=new Gl(B,je,V,H,Me,et,Ne),Fe=new Cs(P),Ie=new Uo(B),tt=new ss(B,Ie),Re=new Ts(B,Ie,Ne,tt),ze=new ks(B,Re,Ie,tt,Ne),Xe=new Os(B,Me,Pe),Ge=new us(H),Be=new Cl(P,Fe,je,Me,tt,Ge),Ve=new $l(P,H),He=new Ol,We=new Fl(je),Je=new os(P,Fe,V,ze,h,s),Ke=new Ul(P,ze,Me),nt=new eu(B,Ne,Me,V),Ze=new cs(B,je,Ne),$e=new Es(B,je,Ne),Ne.programs=Be.programs,P.capabilities=Me,P.extensions=je,P.properties=H,P.renderLists=He,P.shadowMap=Ke,P.state=V,P.info=Ne}_!==1009&&(M=new js(_,t.width,t.height,o,r,i));let it=new Xl(P,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&e!==me&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){it.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(z.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=y.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),M!==null&&M.dispose(),Je.dispose(),He.dispose(),We.dispose(),Pe.dispose(),H.dispose(),Fe.dispose(),ze.dispose(),Re.dispose(),tt.dispose(),nt.dispose(),Be.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,pt),it.removeEventListener(`sessionend`,mt),ht.stop()};function at(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),F=!0}function G(){Ye(`WebGLRenderer: Context Restored.`),F=!1;let e=Ne.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;rt(),Ne.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ot(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),H.remove(e)}function lt(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Ie.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Se===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),k=We.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),I!==null&&I.updateLights(k.state.lightsArray),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),Se===!0&&Ge.setGlobalState(this.clippingPlanes,t),I!==null&&Ke.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),k=j.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Ho;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,it.setAnimationLoop(e),e===null?ht.stop():ht.start()},it.addEventListener(`sessionstart`,pt),it.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),k=We.get(e,j.length),k.init(t),k.state.textureUnits=Pe.getTextureUnits(),j.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,Ue,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),O=He.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,P.sortObjects)}gt(e,t,0,P.sortObjects),O.finish(),I!==null&&I.updateLights(k.state.lightsArray),P.sortObjects===!0&&O.sort(he,ge),Oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Oe&&Je.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ge.beginShadows();let i=k.state.shadowsArray;if(Ke.render(i,e,t),Se===!0&&Ge.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Oe&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(O,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Oe&&Je.render(e),_t(O,e,t)}L!==null&&oe===0&&(Pe.updateMultisampleRenderTarget(L),Pe.updateRenderTargetMipmap(L)),r&&M.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),tt.resetDefaultState(),R=-1,se=null,j.pop(),j.length>0?(k=j[j.length-1],Pe.setTextureUnits(k.state.textureUnits),Se===!0&&Ge.setGlobalState(P.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,I!==null&&I.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ze.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Se===!0&&Ge.setGlobalState(P.clippingPlanes,n),r&&V.viewport(z.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?b:p,minFilter:f,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||z;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ue),de=P.getClearAlpha(),de<1&&P.setClearColor(0xffffff,.5),P.clear(),Oe&&Je.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Se===!0&&Ge.setGlobalState(P.clippingPlanes,r),yt(e,n,r),Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(ue,de),d!==void 0&&(r.viewport=d),P.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Be.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Tt(e,s),r.needsLights=K(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Bc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=De),Pe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ft.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=k.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===R;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):St(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==R&&(R=r.id,w=!0),C||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Pe),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Pe),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Pe),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Pe)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,Pe))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,Pe),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,Pe),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,Pe));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ru()),w){if(E.setValue(B,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Dt(O,T),a&&r.fog===!0&&Ve.refreshFogUniforms(O,a),Ve.refreshMaterialUniforms(O,r,me,pe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Bc.upload(B,wt(v),O,Pe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Bc.upload(B,wt(v),O,Pe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function K(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(z),V.scissor(ce),V.setScissorTest(le),R=-1;return}if(o.__webglFramebuffer===void 0)Pe.setupRenderTarget(e);else if(o.__hasExternalTextures)Pe.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Pe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Pe.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else z.copy(_e).multiplyScalar(me).round(),ce.copy(ve).multiplyScalar(me).round(),le=ye;if(n!==0&&(r=ne),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(z),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}R=-1};function Ot(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Ot(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,et.convert(u),et.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Pe.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Pe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Pe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,re),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Pe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Pe.setTextureCube(e,0):e.isData3DTexture?Pe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Pe.setTexture2DArray(e,0):Pe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,V.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}},au=new URL(`player-nr6fPDyg.bin`,import.meta.url).href,ou={guard:[[.1275,.2057,.0035,.0589],[.1875,.2023,-.0043,.0492],[.2475,.1967,-.0076,.0529],[.3075,.1891,-.0154,.0668],[.3675,.1773,-.0193,.082],[.4275,.1716,-.0183,.0846],[.4875,.1671,-.0075,.0807],[.5475,.1519,.0074,.0784]],nv:20510,nt:35547,off:[0,123060,205100,287140,369180,451220,471732,553772,635812,717852,799892,881932,963972,1177256],ms:.02,me:.03,bones:[{n:`hips`,p:-1,j:[-0,1.0408,-.0036]},{n:`spine`,p:0,j:[0,1.1319,-.0368]},{n:`chest`,p:1,j:[0,1.2692,-.0366]},{n:`neck`,p:2,j:[0,1.6311,.0053]},{n:`head`,p:3,j:[0,1.7328,.048]},{n:`clav.L`,p:2,j:[.0236,1.5537,.0176]},{n:`ua.L`,p:5,j:[.2196,1.5231,.0118]},{n:`fa.L`,p:6,j:[.4106,1.308,.0145]},{n:`fb.L`,p:7,j:[.4813,1.2406,.1151]},{n:`hand.L`,p:8,j:[.5519,1.1731,.2156]},{n:`t1.L`,p:9,j:[.5522,1.1649,.2675]},{n:`t2.L`,p:10,j:[.5287,1.156,.2927]},{n:`t3.L`,p:11,j:[.5144,1.1406,.3298]},{n:`a1.L`,p:9,j:[.5834,1.1285,.3281]},{n:`a2.L`,p:13,j:[.5875,1.112,.3531]},{n:`a3.L`,p:14,j:[.587,1.0938,.373]},{n:`b1.L`,p:9,j:[.6017,1.1144,.3078]},{n:`b2.L`,p:16,j:[.611,1.0857,.3329]},{n:`b3.L`,p:17,j:[.6144,1.0615,.3539]},{n:`c1.L`,p:9,j:[.6109,1.105,.288]},{n:`c2.L`,p:19,j:[.6227,1.0777,.3057]},{n:`c3.L`,p:20,j:[.6278,1.0538,.3214]},{n:`d1.L`,p:9,j:[.6134,1.0946,.2656]},{n:`d2.L`,p:22,j:[.6204,1.0725,.2756]},{n:`d3.L`,p:23,j:[.622,1.0559,.2826]},{n:`thigh.L`,p:0,j:[.1128,1.0353,-.0147]},{n:`shin.L`,p:25,j:[.1565,.5598,.0212]},{n:`foot.L`,p:26,j:[.2004,.095,.0029]},{n:`toe.L`,p:27,j:[.1969,.0477,.1557]},{n:`clav.R`,p:2,j:[-.0236,1.5537,.0176]},{n:`ua.R`,p:29,j:[-.2196,1.5231,.0118]},{n:`fa.R`,p:30,j:[-.4106,1.308,.0145]},{n:`fb.R`,p:31,j:[-.4813,1.2406,.1151]},{n:`hand.R`,p:32,j:[-.5519,1.1731,.2156]},{n:`t1.R`,p:33,j:[-.5522,1.1649,.2675]},{n:`t2.R`,p:34,j:[-.5287,1.156,.2927]},{n:`t3.R`,p:35,j:[-.5144,1.1406,.3298]},{n:`a1.R`,p:33,j:[-.5834,1.1285,.3281]},{n:`a2.R`,p:37,j:[-.5875,1.112,.3531]},{n:`a3.R`,p:38,j:[-.587,1.0938,.373]},{n:`b1.R`,p:33,j:[-.6017,1.1144,.3078]},{n:`b2.R`,p:40,j:[-.611,1.0857,.3329]},{n:`b3.R`,p:41,j:[-.6144,1.0615,.3539]},{n:`c1.R`,p:33,j:[-.6109,1.105,.288]},{n:`c2.R`,p:43,j:[-.6227,1.0777,.3057]},{n:`c3.R`,p:44,j:[-.6278,1.0538,.3214]},{n:`d1.R`,p:33,j:[-.6134,1.0946,.2656]},{n:`d2.R`,p:46,j:[-.6204,1.0725,.2756]},{n:`d3.R`,p:47,j:[-.622,1.0559,.2826]},{n:`thigh.R`,p:0,j:[-.1128,1.0353,-.0147]},{n:`shin.R`,p:49,j:[-.1565,.5598,.0212]},{n:`foot.R`,p:50,j:[-.2004,.095,.0029]},{n:`toe.R`,p:51,j:[-.1969,.0477,.1557]},{n:`us.L`,p:5,j:[.2196,1.5231,.0118]},{n:`us.R`,p:29,j:[-.2196,1.5231,.0118]},{n:`kn.L`,p:25,j:[.1565,.5598,.0212]},{n:`kn.R`,p:49,j:[-.1565,.5598,.0212]},{n:`el.L`,p:6,j:[.4106,1.308,.0145]},{n:`el.R`,p:30,j:[-.4106,1.308,.0145]}],ex:{t4:[.5076,1.122,.3551],a4:[.5831,1.0714,.3944],b4:[.6145,1.0361,.3722],c4:[.6307,1.0263,.3355],d4:[.6255,1.035,.2916]}},su=new URL(`player-base-Cr9gxYGR.webp`,import.meta.url).href,cu=new URL(`player-mask-DfwqXZ6l.webp`,import.meta.url).href,lu=new URL(`player-normal-Cm6T2Cpc.webp`,import.meta.url).href,uu=new URL(`player-face-CXrIHQaI.webp`,import.meta.url).href,du=[.21,.072,.022],fu=[.135,.042,.014],pu=[.4,.2,.075],mu=[.02,.01,.007],hu=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),gu=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],_u=(e,t,n)=>e+(t-e)*n;function vu(e,t,n){let r=t-1,i=r>0?11.5:13.5,a=r/i,o=Math.max(0,e-9)/30;return[Math.min(e,9)+(30-n)*Math.sin(o),1+(i-n)*Math.sin(a),-.7+i*(1-Math.cos(a))+30*(1-Math.cos(o))+n*Math.cos(a)*Math.cos(o)]}function yu(){let e=[],t=[],n=[],r=(n,r)=>(e.push(...n),t.push(...r),e.length/3-1),i=(t,i,a,o,s=.62)=>{let c=e.length/3;for(let e=0;e<=t;e++){let n=.5-.5*Math.cos(e/t*Math.PI),[c,l,u,d,f,p]=a(n),m=a(Math.max(0,n-.01)),h=a(Math.min(1,n+.01)),g=h[0]-m[0],_=h[1]-m[1],v=Math.hypot(g,_)||1;for(let e=0;e<i;e++){let t=e/i*Math.PI*2,a=Math.cos(t),m=Math.sin(t),h=Math.sign(a)*Math.abs(a)**s*u;r(vu(c-_/v*h,l+g/v*h,p+(m>0?d:f)*m),o(n,t))}}for(let e=0;e<t;e++)for(let t=0;t<i;t++){let r=c+e*i+t,a=c+e*i+(t+1)%i;n.push(r,a,a+i,r,a+i,r+i)}},a=(t,i,a,o=6)=>{let s=t.map(e=>vu(...e)),c=e.length/3;s.forEach((e,t)=>{let n=s[Math.max(0,t-1)],c=s[Math.min(s.length-1,t+1)],l=[c[0]-n[0],c[1]-n[1],c[2]-n[2]],u=Math.hypot(...l)||1;l.forEach((e,t)=>{l[t]/=u});let d=Math.abs(l[2])<.8?[0,0,1]:[1,0,0],f=[l[1]*d[2]-l[2]*d[1],l[2]*d[0]-l[0]*d[2],l[0]*d[1]-l[1]*d[0]],p=Math.hypot(...f);f.forEach((e,t)=>{f[t]/=p});let m=[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],h=t===0||t===s.length-1?i*.35:i;for(let t=0;t<o;t++){let n=t/o*Math.PI*2;r([0,1,2].map(t=>e[t]+h*(f[t]*Math.cos(n)+m[t]*Math.sin(n))),a)}});for(let e=0;e<s.length-1;e++)for(let t=0;t<o;t++){let r=c+e*o+t,i=c+e*o+(t+1)%o;n.push(r,i,i+o,r,i+o,r+o)}},o=(e,t,n)=>Math.sqrt(Math.max(4e-4,1-(e<t?(1-e/t)**2:e>1-n?(1-(1-e)/n)**2:0)));i(16,34,e=>{let t=_u(-2.2,14.5,e),n=o(e,.22,.2),r=_u(-6.6,-9.4,hu(e*1.5)),i=_u(6.6,11.4,hu(e*1.4));return[t,(r+i)/2,(i-r)/2*(.35+.65*n),1.15*n,2.1*n,0]},(e,t)=>Math.sin(t)>.1?gu(du,fu,hu(1.5-Math.abs(Math.cos(t))*1.6)):du,.7);let s=(e,t,n,r,a,s)=>{let c=i=>{let c=o(i,.1,.12),l=hu(i/.42),u=l*l*(3-2*l);return[_u(e[0],t[0],i),_u(e[1],t[1],i)+a*Math.sin(i*Math.PI),_u(n,r,i)*c,s*_u(.45,.72,u)*c,s*1.1*c,_u(.35,.2,u)]};return i(18,16,c,(e,t)=>{let n=Math.abs(Math.cos(t));return gu(Math.sin(t)>0?gu(fu,du,hu(e*1.3-.2)):du,mu,n>.9?.9:0)}),c},c=[s([7,3.7],[28.2,4.7],1.8,2.1,.15,1.4),s([7,.15],[29.2,.45],1.8,2.1,0,1.4),s([7,-3.4],[28.2,-3.9],1.8,2.12,-.1,1.4),s([2,-7],[25.8,-8.7],2.1,2.75,-.5,1.45)],l=s([.5,7.6],[24.8,16.2],2.3,2.7,.7,1.5),u=(e,t,n)=>{let r=0;for(;r<1&&e(r)[0]<t;)r+=.01;let i=e(Math.min(.9,r));return i[1]+n*i[2]*.75};for(let t of[1,-1]){let i=e.length/3;for(let e=0;e<=24;e++)for(let n=0;n<=20;n++){let i=e/24,a=n/20,o=_u(10.5,26-1.5*a+.8*Math.sin(a*Math.PI),i),s=u(c[0],o,1),d=u(l,o,-1),f=Math.sin(a*Math.PI*5)*Math.sin(i*Math.PI*6),p=a<.04||a>.96||i>.97;r(vu(o,_u(s,d,a),.1-1.1*Math.sin(a*Math.PI)*Math.sin(hu(i,0,.92)*Math.PI)+t*(.22+(p?0:.16*f))),p?du:Math.abs(f)<.12?mu:f>0?gu(du,pu,.45):fu)}for(let e=0;e<24;e++)for(let r=0;r<20;r++){let a=i+e*21+r,o=a+1,s=o+20+1,c=a+20+1;t>0?n.push(a,o,s,a,s,c):n.push(a,s,o,a,c,s)}}a(Array.from({length:13},(e,t)=>{let n=t/12,r=26-1.5*n+.8*Math.sin(n*Math.PI);return[r,_u(u(c[0],r,1)-.5,u(l,r,-1)+.5,n),.15]}),.62,du,8);for(let e=1;e<10;e++){let t=e/10,n=26-1.5*t+.8*Math.sin(t*Math.PI),r=_u(u(c[0],n,1)-.5,u(l,n,-1)+.5,t);a([[n-.75,r,.35],[n-.2,r+.12,.88],[n+.55,r+.25,.55]],.13,pu,5)}for(let e=0;e<3;e++)for(let t of[.8,.87]){let n=c[e](t),r=c[e+1](e===2?t+.06:t);a([[n[0],n[1]-n[2]*.25,1.1],[n[0],n[1]-n[2]*.8,1.15],[(n[0]+r[0])/2,(n[1]-n[2]+r[1]+r[2])/2,.75],[r[0],r[1]+r[2]*.8,1.15],[r[0],r[1]+r[2]*.25,1.1]],.2,pu,5)}let d=e=>{let t=_u(-1,1,e);return[-1.9+5.4*Math.abs(t)**2.6,t<0?t*7.7:t*8.6]};a(Array.from({length:21},(e,t)=>{let[n,r]=d(t/20);return[n,r,.35]}),.6,mu,8);for(let e=1;e<15;e++){let[t,n]=d(e/15);a([[t-.35,n,.85],[t+.4,n*.97,1.15],[t+1.7,n*.9,1.1]],.17,pu,5)}return a(Array.from({length:13},(e,t)=>{let n=t/12;return[6.6+1.1*Math.sin(n*Math.PI),_u(-5.2,5.6,n),-2.1]}),.42,mu,7),i(8,18,e=>{let t=o(e,.3,.3);return[_u(.4,5.2,e),.2,6.4*(.75+.25*t),.4*t,.85*t,-1.95]},()=>gu(du,pu,.18),.6),{pos:e,col:t,idx:n}}var Z={skin:0,eyes:1,shirt:2,pants:3,belt:4,shoes:5,cap:6,helmet:7,chelmet:8,mask:9,chest:10,shin:11,glove:12,handL:13,handR:14,mitt:15,guard:16},bu=[Z.skin,Z.eyes,Z.shirt,Z.pants,Z.belt,Z.shoes],xu={fielder:[...bu,Z.cap,Z.handR],fielderL:[...bu,Z.cap,Z.handL],batter:[...bu,Z.helmet,Z.handL,Z.handR,Z.guard],catcher:[...bu,Z.chelmet,Z.mask,Z.chest,Z.shin,Z.mitt,Z.handR],umpire:[...bu,Z.chelmet,Z.mask,Z.handL,Z.handR],baseump:[...bu,Z.cap,Z.handL,Z.handR],bench:[...bu,Z.cap,Z.handL,Z.handR],fan:[...bu,Z.handL,Z.handR]},Su={},Q={};ou.bones.forEach((e,t)=>{Su[e.n]=new q(...e.j),Q[e.n]=t});var Cu=ou.bones.length;Su.hips.y;var wu=ou.guard;function Tu(e){let t=e.y,n=wu.length;if(t>wu[n-1][0]+.06)return e;let r=0;for(;r<n-2&&t>wu[r+1][0];)r++;let i=wu[r],a=wu[r+1],o=Dt.clamp((t-i[0])/(a[0]-i[0]),0,1),s=Math.sign(e.x)*(i[1]+(a[1]-i[1])*o),c=i[2]+(a[2]-i[2])*o,l=i[3]+(a[3]-i[3])*o,u=e.x-s,d=e.z-c,f=Math.hypot(u,d),p=Dt.smoothstep(wu[n-1][0]+.06-t,0,.06);if(f<=l)return e;let m=1+(l/f-1)*p;return e.x=s+u*m,e.z=c+d*m,e}var Eu=null;async function Du(){if(Eu)return Eu;let e=new ro,[t,n,r,i,a]=await Promise.all([fetch(au).then(e=>e.arrayBuffer()),e.loadAsync(su),e.loadAsync(cu),e.loadAsync(lu),e.loadAsync(uu)]);n.colorSpace=a.colorSpace=Le;for(let e of[n,r,i,a])e.anisotropy=8;let{nv:o,nt:s,off:c}=ou,l=new Float32Array(o*3),u=new Int16Array(t,c[0],o*3);for(let e=0;e<l.length;e++)l[e]=u[e]/16384;let d={position:new gr(l,3),normal:new gr(new Int8Array(t,c[1],o*4),4,!0),uv:new gr(new Uint16Array(t,c[2],o*2),2,!0),skinIndex:new gr(new Uint8Array(t,c[3],o*4),4),skinWeight:new gr(new Uint8Array(t,c[4],o*4),4,!0),aPart:new gr(new Uint8Array(t,c[5],o),1),...Object.fromEntries([0,1,2,3,4,5].map(e=>[`aFace${e}`,new gr(new Int8Array(t,c[6+e],o*4),4,!0)]))},f=new Uint16Array(t,c[12],s*3),p=new Uint8Array(t,c[13],s),m={};for(let[e,t]of Object.entries(xu)){let n=[];for(let e=0;e<s;e++)t.includes(p[e])&&n.push(f[e*3],f[e*3+1],f[e*3+2]);let r=new Nr;for(let[e,t]of Object.entries(d))r.setAttribute(e,t);let i=e===`fielder`||e===`fielderL`;if(i||t.includes(Z.mitt)){let t=e===`fielderL`,n=r.getAttribute(`position`).clone(),a=r.getAttribute(`skinIndex`).clone(),s=d.skinWeight.clone(),c=t?`R`:`L`,l=Su[`hand.${c}`],u=l.clone().sub(Su[`fa.${c}`]).normalize(),f=new q,p=new q;for(let e=0;e<o;e++)if(d.aPart.getX(e)===Z.skin&&d.position.getX(e)*(t?-1:1)>.3){let t=p.set(d.position.getX(e),d.position.getY(e),d.position.getZ(e)).sub(l).dot(u);if(t<-.05)continue;f.copy(l).addScaledVector(u,t),p.add(l).sub(f).multiplyScalar(1-(i?.26:.5)*Dt.smoothstep(t,-.05,-.015)).add(f).addScaledVector(u,-Math.max(0,t+(i?.002:.015))),n.setXYZ(e,p.x,p.y,p.z),a.array.set([Q[`fb.${c}`],0,0,0],e*4),s.array.set([255,0,0,0],e*4)}r.setAttribute(`position`,n),r.setAttribute(`skinIndex`,a),r.setAttribute(`skinWeight`,s)}if(e===`catcher`){let e=r.getAttribute(`position`).clone(),t=new q;for(let n=0;n<o;n++)d.aPart.getX(n)===Z.pants&&(t.fromBufferAttribute(e,n),Tu(t),e.setXYZ(n,t.x,t.y,t.z));r.setAttribute(`position`,e)}if(i&&Ou(r,n,e===`fielderL`?`R`:`L`),e===`batter`){let e=d.position.clone(),t=e.array;for(let e=0;e<o;e++)d.aPart.getX(e)===Z.skin&&t[e*3+1]>1.7&&Math.abs(t[e*3])<.12&&(t[e*3]=Math.max(-.077,Math.min(.077,t[e*3])));r.setAttribute(`position`,e)}r.setIndex(new gr(new Uint16Array(n),1)),r.boundingSphere=new Cr(new q,1e4),m[e]=r}return Eu={geo:m,base:n,mask:r,normal:i,face:a},Eu}function Ou(e,t,n){let r=yu(),{d:i,n:a}=Ju[n],o=ed[n].side,s=Su[`hand.${n}`],c=r.pos.length/3,l=e.getAttribute(`position`).count,u=new q,d=new Float32Array(c*3);for(let e=0;e<c;e++)u.copy(s).addScaledVector(i,r.pos[e*3]/100).addScaledVector(o,r.pos[e*3+1]/100).addScaledVector(a,r.pos[e*3+2]/100).toArray(d,e*3);let f=new q().crossVectors(i,o).dot(a)<0,p=r.idx.slice();if(f)for(let e=0;e<p.length;e+=3)[p[e],p[e+1]]=[p[e+1],p[e]];let m=new Nr;m.setAttribute(`position`,new gr(d,3)),m.setIndex(p),m.computeVertexNormals();let h=m.getAttribute(`normal`),g=(t,n)=>{let r=e.getAttribute(t),i=r.itemSize,a=new r.array.constructor((l+c)*i);a.set(r.array.subarray(0,l*i));for(let e=0;e<c;e++)n(a,(l+e)*i,e);e.setAttribute(t,new gr(a,i,r.normalized))};g(`position`,(e,t,n)=>{for(let r=0;r<3;r++)e[t+r]=d[n*3+r]}),g(`normal`,(e,t,n)=>{e[t]=h.getX(n)*127,e[t+1]=h.getY(n)*127,e[t+2]=h.getZ(n)*127}),g(`uv`,()=>{}),g(`skinIndex`,(e,t)=>{e[t]=Q[`hand.${n}`]}),g(`skinWeight`,(e,t)=>{e[t]=255}),g(`aPart`,(e,t)=>{e[t]=Z.glove});for(let e=0;e<6;e++)g(`aFace${e}`,()=>{});let _=new Float32Array((l+c)*3);_.set(r.col,l*3),e.setAttribute(`aLea`,new gr(_,3));for(let e of p)t.push(e+l)}var ku=e=>new Y(e);function Au(e){let t=ku(e.jersey),n=ku(e.trim),r=ku(e.pants),i=ku(e.cap),a=ku(`#ffffff`),o=[ku(`#ffffff`).multiplyScalar(1.3),ku(`#fff0e4`).multiplyScalar(1.12),ku(`#ead0ba`),ku(`#8f6a54`)][e.skin??0],s=Array.from({length:51},()=>a.clone()),c=(e,t,n,r)=>{s[e*3]=t,s[e*3+1]=n,s[e*3+2]=r},l=e.gloves?ku(e.gloves):o;c(Z.handL,o,o,l),c(Z.handR,o,o,l),c(Z.skin,e.sleeve?ku(e.sleeve):o,o,e.gloves?ku(e.gloves):o),c(Z.shirt,t,n,r),c(Z.pants,t,n,r),c(Z.belt,t,i,r);for(let e of[Z.shoes,Z.cap,Z.helmet,Z.chelmet,Z.chest,Z.shin,Z.guard])c(e,i,i,i);return s}function ju(e,t){let n=new Oa({map:e.base,normalMap:e.normal,normalScale:new K(.95,.95),roughness:.86,metalness:0,side:2}),r={uMask:{value:e.mask},uPal:{value:Au(t)},uDecal:{value:t.decal??null},uHasDecal:{value:+!!t.decal},uSkin:{value:Au(t)[1]},uFace:{value:e.face},uTile:{value:t.face?.tile??1},uFaceW:{value:new Kt(...t.face?.w??[0,0,0,0])},uExpr:{value:new K},uDirt:{value:0},uUnder:{value:ku(t.sleeve??t.cap)},uLead:{value:t.lead??0},uTeam:{value:ku(t.cap)},uGuard:{value:wu.map(e=>new Kt(...e))}};return n.userData.u=r,n.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aPart; attribute vec4 aFace0; attribute vec4 aFace1; attribute vec4 aFace2; attribute vec4 aFace3; attribute vec4 aFace4; attribute vec4 aFace5; uniform vec4 uFaceW; uniform vec2 uExpr; attribute vec3 aLea; varying vec3 vLea; varying float vHead; uniform float uLead; varying vec3 vRestN;
// 보호대가 덮는 곳: 0 없음, 1 덮음. 팔꿈치 바깥쪽과 정강이 앞쪽
float guardAt(vec3 p, vec3 n, float part) { if (abs(uLead) < .5 || p.x * uLead < 0.) return 0.; p.x = abs(p.x); if (part < .5) { vec3 e = p - vec3(.405, 1.308, .0); return smoothstep(.108, .094, length(e * vec3(1., .92, 1.))) * smoothstep(.45, .20, n.z); } return 0.; } uniform vec3 uPal[51]; uniform vec4 uGuard[8]; varying vec3 vRest; varying vec3 vR; varying vec3 vG; varying vec3 vB; varying float vPart;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest = position; vRestN = normal; vPart = aPart; transformed += normal * guardAt(position, normal, aPart) * .017;
if (aPart > 15.5 && position.x * uLead <= 0.) transformed = vec3(0., .9, 0.); // 정강이 보호대는 투수 쪽 다리에만 찬다
if (aPart > 2.5 && aPart < 3.5 && position.x * uLead > 0. && position.y < uGuard[7].x + .06) {
  vec4 g = uGuard[0]; for (int i = 0; i < 7; i++) g = mix(g, uGuard[i + 1], clamp((position.y - uGuard[i].x) / (uGuard[i + 1].x - uGuard[i].x), 0., 1.));
  vec2 c = vec2(sign(position.x) * g.y, g.z), e = position.xz - c; float d = length(e); transformed.xz = c + e * mix(1., min(1., (g.w - .002) / max(d, 1e-4)), smoothstep(uGuard[7].x + .06, uGuard[7].x, position.y) * smoothstep(.115, .16, position.y));
}
 vLea = aLea; vHead = step(aPart, .5) * step(abs(position.x), .19) * step(1.30, position.y);
transformed += (aFace0.xyz * uFaceW.x + aFace1.xyz * uFaceW.y + aFace2.xyz * uFaceW.z + aFace3.xyz * uFaceW.w) * ${ou.ms.toFixed(4)} + (aFace4.xyz * uExpr.x + aFace5.xyz * uExpr.y) * ${ou.me.toFixed(4)}; int pi = int(aPart + .5) * 3; vR = uPal[pi]; vG = uPal[pi + 1]; vB = uPal[pi + 2];`),e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,Wo.shadowmap_pars_fragment.replaceAll(`interleavedGradientNoise( gl_FragCoord.xy ) * PI2`,`0.7`)).replace(`#include <common>`,`#include <common>
uniform sampler2D uFace; uniform float uTile; uniform float uDirt; float hs(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.55); } float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1.)), f.x), f.y); } uniform vec3 uUnder, uTeam; uniform float uLead; varying vec3 vLea, vRestN; varying float vHead; float gearGloss = 0.; uniform sampler2D uMask; uniform sampler2D uDecal; uniform float uHasDecal; uniform vec3 uSkin; varying vec3 vRest; varying vec3 vR; varying vec3 vG; varying vec3 vB; varying float vPart;`).replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 mk = texture2D(uMask, vMapUv).rgb; vec3 fc = texture2D(uFace, vec2((uTile + vMapUv.x) * .25, vMapUv.y)).rgb; bool head = vHead > .5; if (head) { diffuseColor.rgb = fc; mk = vec3(0.);
  // 뒤통수와 목덜미: 얼굴 그림의 가장자리라 이음새가 보이므로 머리카락과 살을 직접 칠한다
  float ang = abs(vRest.x) / max(.02, .045 - vRest.z), bk = smoothstep(1.5, .95, ang) * step(vRest.z, .03); if (bk > 0. && vRest.y > 1.5) {
    float ty = (uTile + .10) * .25; vec3 hr = texture2D(uFace, vec2(ty, .42)).rgb, sk = texture2D(uFace, vec2((uTile + .88) * .25, .90)).rgb;
    float line = 1.688 + .012 * ang * ang, n = vn(vec2(vRest.x * 420., vRest.y * 130.)) * .6 + vn(vec2(vRest.x * 1100., vRest.y * 260.)) * .4, h = smoothstep(-.013, .012, vRest.y - line + (n - .5) * .018);
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(sk * (.90 + .10 * smoothstep(1.58, 1.66, vRest.y)), hr * (.8 + .5 * n), h * (.75 + .25 * smoothstep(0., .03, vRest.y - line))), bk);
  } }
float rest = max(0., 1. - mk.r - mk.g - mk.b);
vec3 lit = (vPart < .5 || (vPart > 12.5 && vPart < 14.5)) ? uSkin : vec3(1.);
if (vPart > 1.5 && vPart < 3.5) diffuseColor.rgb = .40 + .60 * diffuseColor.rgb; // 천의 주름 그늘이 때처럼 보이지 않게
if (vPart > 3.5 && vPart < 4.5) { float bk = step(abs(vRest.x), .026) * step(0., vRest.z); diffuseColor.rgb = mix(vec3(.62), vec3(.72, .70, .64), bk); mk = vec3(0., 1. - bk, 0.); rest = bk; }
diffuseColor.rgb *= vR * mk.r + vG * mk.g + vB * mk.b + lit * rest;
if (uDirt > .01 && vPart > 1.5 && vPart < 3.5) { // 슬라이딩하며 묻은 흙: 허벅지 앞과 무릎, 옆구리
  vec2 q = vec2(vRest.x * 9. + vRest.z * 6., vRest.y * 5.); float n = vn(q * 1.3) * .55 + vn(q * 4.1) * .3 + vn(q * 15.) * .15;
  float at = vPart > 2.5 ? smoothstep(-.03, .07, vRest.z + (vRest.x < 0. ? .05 : 0.)) * smoothstep(1.02, .86, vRest.y) * smoothstep(.14, .36, vRest.y) * (vRest.x < 0. ? 1. : .72) : smoothstep(1.26, 1.08, vRest.y) * smoothstep(.02, .10, vRest.z) * .55;
  float d = smoothstep(.62, .86, n * .95 + at * .30) * at * uDirt; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .165, .09) * (.75 + .5 * diffuseColor.r), d * .78);
}
bool lea = abs(vPart - 12.) < .5; if (lea) diffuseColor.rgb = vLea;
if (vPart > 4.5 && vPart < 5.5) { // 스파이크: 검은 갑피, 흰 중창, 뒤축에 구단 색
  float y = vRest.y, tone = .55 + .45 * diffuseColor.g / max(vG.g, .02); vec3 up = mix(vec3(.022, .023, .027), uTeam * .9, smoothstep(-.012, -.020, vRest.z) * step(.045, y)); up = mix(up, vec3(.70), smoothstep(.006, .003, abs(vRest.z - .045 - (y - .05) * .9)) * step(.035, y) * step(y, .075));
  diffuseColor.rgb = y < .012 ? vec3(.03) : mix(vec3(.72, .72, .70), up * clamp(tone, .5, 1.2), smoothstep(.030, .033, y)); gearGloss = .5;
}
if (abs(uLead) > .5) {
  vec3 q = vec3(abs(vRest.x), vRest.yz), w = q - vec3(.547, 1.173, .216); float a = dot(w, vec3(.41, -.486, .771)); bool hand = vPart > 12.5 && vPart < 14.5;
  if (hand || (vPart < .5 && q.x > .4 && a > -.034)) { // 타격 장갑: 흰 가죽, 구단 색 손목 띠와 손등 무늬
    float l = hand ? clamp(dot(diffuseColor.rgb / max(uSkin, vec3(.05)), vec3(.333)) * 2.1, .55, 1.05) : .92; float band = smoothstep(.012, .008, a), pal = smoothstep(.1, .5, vRestN.x * sign(vRest.x) * .6 + vRestN.y * .6) * smoothstep(.030, .034, a) * smoothstep(.078, .074, a);
    diffuseColor.rgb = mix(vec3(.74, .74, .72), uTeam * 1.15, max(band, pal)) * l; gearGloss = .52;
  }
  bool arm = vPart < .5; float g = 0., rimG = 0.; if (vRest.x * uLead > 0.) {
    if (arm) { vec3 e = q - vec3(.405, 1.308, .0); float d = length(e * vec3(1., .92, 1.)); g = smoothstep(.102, .099, d) * smoothstep(.34, .30, vRestN.z); rimG = smoothstep(.095, .097, d); }
  }
  if (g > .001) { diffuseColor.rgb = mix(diffuseColor.rgb, mix(uTeam, vec3(.72), rimG * .85), g); gearGloss = max(gearGloss, .34 * step(.5, g)); }
}
if (head) { // 유니폼 안에 받쳐 입은 셔츠의 목선
  float cl = 1.560 - .42 * vRest.z + .9 * vRest.x * vRest.x - vRest.y; float un = smoothstep(-.0012, .0012, cl);
  diffuseColor.rgb = mix(diffuseColor.rgb, uUnder * (.80 + .35 * smoothstep(.013, .016, cl)), un);
}
if (uHasDecal > .5) {
  vec2 du = vec2(-1.);
  if (abs(vPart - 2.) < .5) {
    float ax = vRest.x * (1. + 7. * vRest.x * vRest.x); vec2 fold = (texture2D(normalMap, vMapUv).xy - .5) * .012; // 몸을 감싼 길이로 펴고, 천의 굴곡을 따라 일그러뜨린다
    if (vRest.z < -.005) du = vec2(.5 - ax / .42, (vRest.y - 1.18) / .40) + fold;
    else du = vec2(.5 + ax / .42, (vRest.y - 1.21) / .20) + fold;
    if (du.x > 0. && du.x < 1. && du.y > 0. && du.y < 1.) { du = vRest.z < -.005 ? vec2(du.x * .5, du.y) : vec2(.5 + du.x * .5, du.y * .5); } else du = vec2(-1.);
  } else if ((abs(vPart - 6.) < .5 || abs(vPart - 7.) < .5) && vRest.z > .08) {
    du = vec2(.5 + vRest.x / .085, (vRest.y - 1.862) / .075);
    if (du.x > 0. && du.x < 1. && du.y > 0. && du.y < 1.) du = vec2(.5 + du.x * .25, .5 + du.y * .25); else du = vec2(-1.);
  }
  if (du.x >= 0.) { vec4 dc = texture2D(uDecal, du); diffuseColor.rgb = mix(diffuseColor.rgb, dc.rgb * texture2D(map, vMapUv).r, dc.a); }
}`).replace(`#include <normal_fragment_maps>`,`vec3 flatN = normal;
#include <normal_fragment_maps>
if (vHead > .5 || abs(vPart - 12.) < .5 || (gearGloss > .3 && gearGloss < .4)) normal = flatN;`).replace(`#include <opaque_fragment>`,`{ vec3 al = max(diffuseColor.rgb, vec3(.004)), q = outgoingLight / al; outgoingLight = al * sqrt(q * q + vec3(.036, .038, .045)); } // 사방의 조명탑이 비추는 야간 경기라 깊은 그늘도 까맣지 않다
#include <opaque_fragment>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness;
if (vPart > 6.5 && vPart < 8.5) roughnessFactor = dot(diffuseColor.rgb, vec3(1.)) < .06 ? .9 : .22; else if (vPart < .5) roughnessFactor = mix(.95, .60, smoothstep(.02, .16, dot(diffuseColor.rgb, vec3(.333)))); else if (vPart > 3.5 && vPart < 4.5) roughnessFactor = .45; else if (vPart > .5 && vPart < 1.5) roughnessFactor = .15; else if (abs(vPart - 12.) < .5) roughnessFactor = .55; else if (vPart > 9.5 && vPart < 11.5) roughnessFactor = .42; else if (vPart > 15.5) roughnessFactor = .34; if (gearGloss > .01) roughnessFactor = gearGloss;`)},n}var Mu=()=>new q,Nu=Array.from({length:24},Mu),Pu=new Ot,Fu=new Ot,Iu=new Ot,Lu=new Ot,Ru=new Zt,zu=new Zt;function Bu(e,t,n){let r=Nu[20].copy(t).normalize(),i=Nu[21].copy(n).addScaledVector(r,-n.dot(r)).normalize(),a=Nu[22].crossVectors(i,r);return e.makeBasis(r,a,i)}function Vu(e,t,n,r,i){return Bu(Ru,t,n),Bu(zu,r,i),Ru.transpose(),zu.multiply(Ru),e.setFromRotationMatrix(zu)}var Hu=new cn,Uu=(e,t)=>e.setFromEuler(Hu.set(t[1],t[0],-t[2],`YXZ`)),Wu=(e,t,n,r)=>{let i=Su[t].clone().sub(Su[e]),a=Su[n].clone().sub(Su[t]);return{a:e,b:t,c:n,d0:i,e0:a,n0:r??new q().crossVectors(i,a).normalize(),la:i.length(),lb:a.length()}},Gu=new q(1,0,0),Ku={L:Wu(`ua.L`,`fa.L`,`hand.L`),R:Wu(`ua.R`,`fa.R`,`hand.R`)},qu={L:Wu(`thigh.L`,`shin.L`,`foot.L`,Gu),R:Wu(`thigh.R`,`shin.R`,`foot.R`,Gu)},Ju=[`L`,`R`].reduce((e,t)=>{let n=Su[`b1.${t}`],r=Su[`hand.${t}`],i=new q(...ou.ex.b4);t===`R`&&(i.x*=-1);let a=n.clone().sub(r).normalize(),o=i.sub(n);return o.addScaledVector(a,-o.dot(a)).normalize(),e[t]={d:a,n:o},e},{}),Yu=[.072,.158],Xu=[1.3,2.75,4.05],Zu=[1.62,3.55,5],Qu=[[.62,.3,.72],[.62,-.42,.66],[.12,-.98,.16]],$u=[[.45,.66,.6],[.55,.1,.83],[.84,-.5,.2]],ed=[`L`,`R`].reduce((e,t)=>{let{d:n,n:r}=Ju[t],i=new q().crossVectors(n,r),a=e=>{let n=new q(...ou.ex[e]);return t===`R`&&(n.x*=-1),n},o=e=>[1,2,3].map(n=>(n<3?Su[`${e}${n+1}.${t}`].clone():a(`${e}4`)).sub(Su[`${e}${n}.${t}`]).normalize()),s=[`a`,`b`,`c`,`d`].map((e,i)=>({bones:[1,2,3].map(n=>`${e}${n}.${t}`),rest:o(e).map(e=>Math.atan2(e.dot(r),e.dot(n))),lead:i*.05}));i.dot(Su[`t1.${t}`].clone().sub(Su[`d1.${t}`]))<0&&i.negate();let c=e=>o(`t`).map((t,a)=>{let[o,s,c]=e[a],l=new q().addScaledVector(n,o).addScaledVector(i,s).addScaledVector(r,c).normalize();return new Ot().setFromUnitVectors(t,l)});return e[t]={fingers:s,thumb:c($u),tight:c(Qu),side:i,axis:new q().crossVectors(n,r).normalize()},e},{}),td={c:[.112,0,.034],tilt:[.2,1,-.06],r:.0135,finger:[.0095,.0095,.009,.008],row:[.0215,0,-.0195,-.037]},nd=[[66,48,22],[99,51,51],[133,31,56]],rd=[`L`,`R`].reduce((e,t)=>{let{d:n,n:r}=Ju[t],{side:i}=ed[t],a=Su[`hand.${t}`],o=e=>new q().addScaledVector(n,e[0]).addScaledVector(i,e[1]).addScaledVector(r,e[2]),s=o(td.c),c=o(td.tilt).normalize(),l=n.clone().addScaledVector(c,-n.dot(c)).normalize(),u=r.clone().addScaledVector(c,-r.dot(c));u.addScaledVector(l,-u.dot(l)).normalize();let d=e=>{let n=new q(...ou.ex[e]);return t===`R`&&(n.x*=-1),n},f={},p=(e,t,n,r)=>Vu(new Ot,e,t,n,r);[`a`,`b`,`c`,`d`].forEach((e,i)=>{let o=[1,2,3].map(n=>Su[`${e}${n}.${t}`]).concat(d(`${e}4`)),m=o[0].clone().sub(a).sub(s),h=td.r+td.finger[i],g=m.dot(l),_=m.dot(u),v=m.dot(c);for(let t=0;t<3;t++){let a=o[t+1].clone().sub(o[t]),s=a.length(),d=Math.hypot(g,_),m=Math.atan2(-_,-g)-Math.asin(Math.min(1,h/d)),y=Dt.clamp((td.row[i]-v)/s,-.45,.45),b=Math.sqrt(1-y*y),x=new q().addScaledVector(l,Math.cos(m)*b).addScaledVector(u,Math.sin(m)*b).addScaledVector(c,y),S=new q().addScaledVector(l,-Math.sin(m)).addScaledVector(u,Math.cos(m)),C=Math.atan2(a.dot(r),a.dot(n)),w=new q().addScaledVector(n,-Math.sin(C)).addScaledVector(r,Math.cos(C));f[`${e}${t+1}`]=p(a,w,x,S),g+=x.dot(l)*s,_+=x.dot(u)*s,v+=y*s}});let m=Su[`t1.${t}`].clone().sub(a);for(let e=0;e<3;e++){let n=(e<2?Su[`t${e+2}.${t}`].clone():d(`t4`)).sub(Su[`t${e+1}.${t}`]),r=o(nd[e]).multiplyScalar(.001).sub(m).normalize();f[`t${e+1}`]=new Ot().setFromUnitVectors(n.clone().normalize(),r),m=m.addScaledVector(r,n.length())}return e[t]={c:s,b:c,e:l,q:f},e},{}),id=class{outfit;material;mesh;bones=[];wp=Array.from({length:Cu},Mu);wq=Array.from({length:Cu},()=>new Ot);root=new q;heading=0;mirror=!1;scale=1;bat=null;constructor(e,t){this.outfit=e,this.material=t;for(let e=0;e<Cu;e++){let e=new Hi;e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.bones.push(e)}let n=ou.bones.map(e=>new Zt().makeTranslation(-e.j[0],-e.j[1],-e.j[2]));this.mesh=new Vi(Eu.geo[e],t),this.mesh.bindMode=`detached`,this.mesh.bind(new Ki(this.bones,n),new Zt),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}child(e,t,n){let r=Q[e];return n.copy(Su[t]).sub(Su[e]).applyQuaternion(this.wq[r]).add(this.wp[r])}two(e,t,n,r){let i=this.wp[Q[e.a]],a=Nu[0].copy(t).sub(i),o=a.length(),s=(e.la+e.lb)*.998,c=Math.abs(e.la-e.lb)*1.05+.02;o>s&&(o=s),o<c&&(o=c),a.normalize();let l=(e.la*e.la+o*o-e.lb*e.lb)/(2*e.la*o),u=Math.sqrt(Math.max(0,1-l*l)),d=Nu[1].copy(n).addScaledVector(a,-n.dot(a));d.lengthSq()<1e-6&&d.set(0,0,1),d.normalize();let f=Nu[2].copy(i).addScaledVector(a,e.la*l).addScaledVector(d,e.la*u),p=Nu[3].copy(i).addScaledVector(a,o),m=Nu[4].crossVectors(a,d).multiplyScalar(r).normalize();Vu(Fu,e.d0,e.n0,Nu[5].copy(f).sub(i),m),Vu(Iu,e.e0,e.n0,Nu[6].copy(p).sub(f),m),this.wq[Q[e.a]].copy(Fu),this.wp[Q[e.b]].copy(f),this.wq[Q[e.b]].copy(Iu),this.wp[Q[e.c]].copy(p)}pose(e,t=0){let n=new q,r=Uu(this.wq[Q.hips],e.hipR),i=new Ot;Uu(i,e.chestR),this.wp[Q.hips].set(...e.hip),this.child(`hips`,`spine`,this.wp[Q.spine]),this.wq[Q.spine].copy(r).slerp(i,.45),this.child(`spine`,`chest`,this.wp[Q.chest]),this.wq[Q.chest].copy(i);let a=Uu(new Ot,e.headR);this.child(`chest`,`neck`,this.wp[Q.neck]),this.wq[Q.neck].copy(i).slerp(a,.45),this.child(`neck`,`head`,this.wp[Q.head]),this.wq[Q.head].copy(a);for(let r of[`L`,`R`]){let a=r===`L`?1:-1,o=r===`L`?e.lh:e.rh,s=r===`L`?e.lhO:e.rhO,c=r===`L`?e.lf:e.rf;this.child(`chest`,`clav.${r}`,this.wp[Q[`clav.${r}`]]);let l=Nu[7],u=Nu[8],d=0,f=0;if(e.bat&&e.bat.hold>0){let t=Nu[10].set(...e.bat.d).normalize(),n=r===(e.bat.top??`R`),a=Nu[11].set(...e.bat.p).addScaledVector(t,n?Yu[1]+(e.bat.slide??0):Yu[0]),s=Nu[12].copy(Su[`ua.${r}`]).sub(Su.chest).applyQuaternion(i).add(this.wp[Q.chest]);u.copy(a).sub(s),u.addScaledVector(t,-u.dot(t)).normalize(),Vu(Pu,rd[r].e,rd[r].b,u,t),l.copy(a).sub(Nu[13].copy(rd[r].c).applyQuaternion(Pu)),f=Math.min(1,e.bat.hold),e.bat.hold<1&&l.lerp(Nu[13].set(...o.p),1-e.bat.hold)}else l.set(...o.p);let p=Nu[23],m=Nu[13];s&&(p.set(...s.d),m.set(...s.n),d=Math.min(1,p.length()),d>.02&&m.lengthSq()>1e-4?(p.normalize(),m.normalize()):d=0);let h=this.wp[Q[`clav.${r}`]],g=Nu[14].copy(Su[`ua.${r}`]).sub(Su[`clav.${r}`]).applyQuaternion(i).add(h),_=Nu[15].copy(l).sub(g),v=Math.min(1,_.length()/.5);_.normalize();let y=Lu.copy(i).invert();_.applyQuaternion(y);let b=Dt.clamp(_.y*.42+.12,-.05,.5)*v,x=Dt.clamp(_.z*.38+Math.max(0,-a*_.x)*.55,-.3,.72)*v,S=this.wq[Q[`clav.${r}`]];S.setFromEuler(Hu.set(0,-a*x,a*b,`YZX`)).premultiply(i),this.child(`clav.${r}`,`ua.${r}`,this.wp[Q[`ua.${r}`]]);let C=f===1||f>.6&&!t?new q().copy(l):null,w=Nu[16].set(...o.pole),T=4*f*(1-f);T>0&&w.normalize().multiplyScalar(1-T).addScaledVector(Nu[19].set(a*.75,-.35,-.55).applyQuaternion(i),T),this.two(Ku[r],l,w,-1),C&&(C.sub(this.wp[Q[`hand.${r}`]]).multiplyScalar(Dt.smoothstep(f,.6,1)),C.lengthSq()>n.lengthSq()&&n.copy(C));let E=this.wq[Q[`ua.${r}`]],D=Nu[17].copy(Ku[r].d0).normalize(),O=this.wq[Q[`us.${r}`]];this.wp[Q[`us.${r}`]].copy(this.wp[Q[`ua.${r}`]]),O.setFromUnitVectors(Nu[18].copy(D).applyQuaternion(S),D.applyQuaternion(E)).multiply(S);let k=this.wq[Q[`fa.${r}`]],A=this.wq[Q[`hand.${r}`]];A.copy(k),f>0&&A.slerp(Pu,f),d>0&&f<1&&A.slerp(Vu(Fu,Ju[r].d,Ju[r].n,p,m),d*Dt.smoothstep(1-f,.5,1));let j=r===`L`?e.lc:e.rc,ee=e.bat&&r===(e.bat.top??`R`)?1:f,M=rd[r].q,N=Nu[17].copy(Ku[r].e0).normalize().applyQuaternion(k),te=Fu.copy(A).multiply(Iu.copy(k).invert()),P=2*Math.atan2(te.x*N.x+te.y*N.y+te.z*N.z,te.w);P>Math.PI&&(P-=2*Math.PI),P<-Math.PI&&(P+=2*Math.PI),this.wq[Q[`fb.${r}`]].setFromAxisAngle(N,P*.55).multiply(k),this.wp[Q[`fb.${r}`]].copy(Su[`fb.${r}`]).sub(Su[`fa.${r}`]).applyQuaternion(k).add(this.wp[Q[`fa.${r}`]]);let F=ed[r],I=Dt.smoothstep(j,.85,1);for(let{bones:e,rest:t,lead:n}of F.fingers){let i=Math.min(1,j+n*(1-j)),a=`hand.${r}`;for(let n=0;n<3;n++){let r=e[n];this.child(a,r,this.wp[Q[r]]),this.wq[Q[r]].setFromAxisAngle(F.axis,(Xu[n]+(Zu[n]-Xu[n])*I-t[n])*i),ee>0&&this.wq[Q[r]].slerp(M[r.slice(0,2)],ee),this.wq[Q[r]].premultiply(A),a=r}}for(let e=0,t=`hand.${r}`;e<3;e++){let n=`t${e+1}.${r}`;this.child(t,n,this.wp[Q[n]]),this.wq[Q[n]].identity().slerp(F.thumb[e],Math.min(1,j*1.05)),I>0&&this.wq[Q[n]].slerp(F.tight[e],I),ee>0&&this.wq[Q[n]].slerp(M[n.slice(0,2)],ee),this.wq[Q[n]].premultiply(A),t=n}let ne=Q[`el.${r}`];this.wp[ne].copy(this.wp[Q[`fa.${r}`]]),this.wq[ne].copy(E).slerp(k,.5),this.child(`hips`,`thigh.${r}`,this.wp[Q[`thigh.${r}`]]);let re=c.yaw,ie=Nu[16].set(Math.sin(re),.12,Math.cos(re));ie.applyAxisAngle(Nu[19].set(0,1,0),(e.hipR[0]-re)*.25);let ae=r===`L`?e.lk:e.rk;if(ae){let e=Math.min(1,Math.hypot(...ae));e>.02&&(ie.multiplyScalar(1-e),ie.x+=ae[0],ie.y+=ae[1],ie.z+=ae[2])}this.two(qu[r],Nu[7].set(...c.p),ie,-1);let oe=Q[`kn.${r}`];this.wp[oe].copy(this.wp[Q[`shin.${r}`]]),this.wq[oe].copy(this.wq[Q[`thigh.${r}`]]).slerp(this.wq[Q[`shin.${r}`]],.5),this.wq[Q[`foot.${r}`]].setFromEuler(Hu.set(c.pitch,re-a*.02,0,`YXZ`)),this.child(`foot.${r}`,`toe.${r}`,this.wp[Q[`toe.${r}`]]),this.wq[Q[`toe.${r}`]].setFromEuler(Hu.set(c.toe??Math.min(0,-Math.max(0,c.pitch)*0)+(c.pitch>0?c.pitch*.25:c.pitch),re,0,`YXZ`))}t<4&&n.length()>.001?this.pose({...e,hip:[e.hip[0]+n.x,e.hip[1]+n.y,e.hip[2]+n.z]},t+1):this.commit(e)}commit(e){let t=this.scale,n=Ru.makeRotationY(this.heading).scale(Nu[0].set(t,t,t)).setPosition(this.root);for(let e=0;e<Cu;e++){let t=this.wp[e],r=this.wq[e];this.bones[e].matrixWorld.compose(t,r,Nu[1].set(1,1,1)).premultiply(n)}if(this.bat&&e.bat){let t=Nu[2].set(...e.bat.d).normalize(),r=Nu[4].set(...e.bat.p),i=e.bat.hold;if(i<1){let n=e.bat.top??`R`,a=this.wq[Q[`hand.${n}`]],o=Nu[5].copy(rd[n].e).applyQuaternion(a),s=.75*(1-i),c=Nu[8].copy(rd[n].b).applyQuaternion(a),l=Nu[7].copy(rd[n].c).applyQuaternion(a).add(this.wp[Q[`hand.${n}`]]);c.multiplyScalar(Math.cos(s)).addScaledVector(o,Math.sin(s)).normalize(),l.addScaledVector(c,-Yu[1]-(e.bat.slide??0));let u=Dt.smoothstep(i,.8,1);r.lerp(l,1-u),t.lerp(c,1-u).normalize()}this.bat.matrixAutoUpdate=!1,Fu.setFromUnitVectors(Nu[3].set(0,1,0),t),this.bat.matrix.compose(r,Fu,Nu[1].set(1,1,1)).premultiply(n),this.bat.matrixWorldNeedsUpdate=!0}this.mesh.skeleton.update()}inHand(e,t,n,r,i=new q){return i.copy(Su[`hand.${e}`]).addScaledVector(Ju[e].d,t).addScaledVector(ed[e].side,n).addScaledVector(Ju[e].n,r).sub(Su[`hand.${e}`]).applyMatrix4(this.bones[Q[`hand.${e}`]].matrixWorld)}gripPoint(e,t=new q){return t.copy(rd[e].c).applyMatrix4(this.bones[Q[`hand.${e}`]].matrixWorld)}point(e,t,n=new q){return n.set(...t).add(Su[e]).sub(Su[e]).applyMatrix4(this.bones[Q[e]].matrixWorld)}};function ad(e){let t=e=>[-e[0],e[1],e[2]],n=e=>[-e[0],e[1],-e[2]],r=e=>({p:t(e.p),pole:t(e.pole)}),i=e=>e&&{d:t(e.d),n:t(e.n)},a=e=>({...e,p:t(e.p),yaw:-e.yaw});return{hip:t(e.hip),hipR:n(e.hipR),chestR:n(e.chestR),headR:n(e.headR),lh:r(e.rh),rh:r(e.lh),lhO:i(e.rhO),rhO:i(e.lhO),lf:a(e.rf),rf:a(e.lf),lc:e.rc,rc:e.lc,lk:e.rk&&t(e.rk),rk:e.lk&&t(e.lk),bat:e.bat&&{p:t(e.bat.p),d:t(e.bat.d),hold:e.bat.hold,slide:e.bat.slide,top:e.bat.top===`L`?`R`:`L`}}}function od(e=`#c99a5b`){let t=new ki(new ha([[0,0],[.024,.001],[.026,.012],[.0135,.026],[.0125,.12],[.0128,.26],[.0155,.38],[.022,.5],[.029,.6],[.0325,.7],[.0332,.8],[.031,.845],[.022,.86],[0,.862]].map(([e,t])=>new K(e,t)),14),new Oa({color:e,roughness:.35}));return t.castShadow=!0,t}var sd=e=>.299*e.r+.587*e.g+.114*e.b,cd=e=>`#${e.getHexString()}`;function ld(e){let t=new Y(e),n={h:0,s:0,l:0};t.getHSL(n);let r=n.h>.58&&n.h<.7?n.h-.012:n.h,i=new Y().setHSL(r,n.s*.72,Math.min(n.l,.34)*.54),a=new Y().setHSL(r,n.s*.76,Math.min(n.l,.4)*.72);return{main:cd(a),deep:cd(i),lum:sd(a)}}var ud=`"Arial Black", "Arial Narrow", Impact, "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;function dd(e){let t=0x811c9dc5;for(let n of e.id)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;let n=()=>(t=Math.imul(t^t>>>15,0x85ebca77)>>>0,t=(t^t>>>13)>>>0,t/4294967296);n();let r=n()*1.7-.7,i=n()*1.7-.7;return e.skin===3?{tile:3,w:[0,.6+n()*.4,r*.7,i*.6]}:e.foreign||e.skin===2?{tile:2,w:[.55+n()*.45,0,r*.7,i*.6]}:{tile:n()<.5?0:1,w:[n()*.35,n()*.2,r,i]}}function fd(e,t,n){let r=ld(e.color),i=document.createElement(`canvas`);i.width=i.height=512;let a=i.getContext(`2d`),o=t?r.main:r.deep;a.textAlign=`center`,a.textBaseline=`middle`,a.lineJoin=`round`;let s=(e,t,n,r,i,s,c)=>{a.font=`${s} ${r}px ${ud}`;let l=a.measureText(e).width,u=Math.min(1,i/l);a.save(),a.translate(t,n),a.scale(u,1),c&&(a.lineWidth=c,a.strokeStyle=`#ffffff`,a.strokeText(e,0,0)),a.fillStyle=o,a.fillText(e,0,0),a.restore()};s(n.name,128,84,50,196,`900`,0),s(String(n.no),128,262,196,176,`900`,10),s(e.word,384,322,104,216,`italic 900`,12),e.word.trim()&&s(String(n.no),446,446,92,76,`900`,8),a.save(),a.fillStyle=`#fff`,a.font=`900 92px ${ud}`,a.fillText(e.word[0],320,200),a.restore();let c=new la(i);return c.colorSpace=Le,c.anisotropy=4,{jersey:t?`#f2f1ec`:`#a3a8b0`,trim:r.main,pants:t?`#efeee9`:`#a0a5ad`,cap:r.deep,sleeve:n.sleeve?r.deep:void 0,skin:n.skin,face:dd(n),decal:c}}var pd={jersey:`#1c1f26`,trim:`#1c1f26`,pants:`#565b64`,cap:`#15171c`,skin:0},md=256,hd=512,gd=.6;function _d(e,t){let n=t=>{let n=Math.sin(e*12.9+t*78.2)*43758.5;return n-Math.floor(n)},r=-.04+n(1)*.16,i=(n(2)-.5)*.5,a=.13+n(3)*.09,o=e=>t?[e*.035,1.1+n(4)*.14,.34+r*.3]:n(5+e)<.35?[e*.05,.92,.36]:[e*(.12+n(6)*.08),.68,.36],s=e=>t?{d:[-e*.1,.92,.35],n:[-e,0,0]}:{d:[-e*.4,-.1,.9],n:[0,-1,0]};return{hip:[0,.56,.02],hipR:[i*.2,-.1,0],chestR:[i*.5,r,(n(7)-.5)*.08],headR:[i,.02+n(8)*.12,(n(9)-.5)*.14],lh:{p:o(1),pole:[.8,-.6,-.3]},rh:{p:o(-1),pole:[-.8,-.6,-.3]},lhO:s(1),rhO:s(-1),lf:{p:[a,.1,.44],yaw:.18,pitch:0},rf:{p:[-a,.1,.4],yaw:-.18,pitch:0},lc:.25,rc:.25}}function vd(e){let t=e%3!=1,n=[.3+e%2*.06,1.98-e%3*.07,.14],r=t?[-.34,1.92+e%2*.06,.12]:[-.12,1.22,.34];return{hip:[0,.96,0],hipR:[0,0,0],chestR:[(e%3-1)*.12,-.06,0],headR:[(e%3-1)*.2,-.1,0],lh:{p:n,pole:[.9,0,-.2]},rh:{p:r,pole:[-.9,-.2,-.2]},lhO:{d:[.1,1,0],n:[0,0,1]},rhO:t?{d:[-.1,1,0],n:[0,0,1]}:{d:[.3,.9,.2],n:[1,0,0]},lf:{p:[.13,.1,0],yaw:.15,pitch:0},rf:{p:[-.13,.1,.03],yaw:-.15,pitch:0},lc:.9,rc:.9}}function yd(e,t,n){let r=new Jt(md*8,hd*4,{samples:4,generateMipmaps:!0,minFilter:f,colorSpace:Le,anisotropy:4}),i=new In,a=new yo(-.6,gd,2.35,-.05,.1,10),o=ld(n);i.add(new ao(`#d5dcf0`,`#5c5862`,2.4));let s=new xo(`#fff4e4`,2.2),c=new xo(`#dfe8ff`,1.1);i.add(s,c);let l=new ki(new ma(.03,.03,.56,10),new Oa({color:`#f1f2f0`,roughness:.4}));i.add(l);let u=[[`#efeee9`,`#33405a`,o.main,!0],[o.main,`#23262e`,o.deep,!1],[`#26292f`,`#4a5a78`,`#26292f`,!1],[`#c9c5bb`,`#2b3140`,`#c9c5bb`,!0],[o.deep,`#8d8168`,`#efeee9`,!0],[`#7f8b9c`,`#20232a`,`#7f8b9c`,!1],[`#efeee9`,`#26324a`,o.main,!1],[`#5a3a38`,`#3b4353`,`#5a3a38`,!1]],d=new Y,p=e.getClearAlpha(),m=e.autoClear,h=e.shadowMap.enabled;return e.getClearColor(d),e.shadowMap.enabled=!1,e.setRenderTarget(r),e.setClearColor(`#000000`,0),e.clear(),e.autoClear=!1,r.scissorTest=!0,u.forEach(([n,u,d,f],p)=>{let m=ju(t,{jersey:n,trim:d,pants:u,cap:f?o.deep:`#23252b`,skin:+(p%3==1),face:dd({id:`fan`+p*7,skin:0}),decal:null}),h=new id(f?`bench`:`fan`,m);i.add(h.mesh);for(let t=0;t<4;t++){h.root.set(0,0,0),h.pose(t===2?vd(p):_d(p+1,t===1));let n=t===3?-1:1;a.position.set(0,.35,5*n),a.lookAt(0,0,0),a.updateMatrixWorld(),s.position.set(-2.5,5,3.5*n),c.position.set(3,3,-2*n),l.visible=t===1&&p%3==0||t===2&&p%2==0,l.visible&&(h.inHand(`L`,.09,0,.03,l.position),l.rotation.set(.2,0,t===2?-.25:.12),l.position.y+=.2),r.viewport.set(p*md,(3-t)*hd,md,hd),r.scissor.set(p*md+1,(3-t)*hd+1,254,510),e.setRenderTarget(r),e.render(i,a)}i.remove(h.mesh),h.mesh.skeleton.dispose(),m.dispose()}),e.setRenderTarget(null),e.setClearColor(d,p),e.autoClear=m,e.shadowMap.enabled=h,l.geometry.dispose(),l.material.dispose(),r.texture}var bd=new URL(`crowd-BQLpjSJd.webp`,import.meta.url).href,xd=new URL(`view-city-9jvfiDje.webp`,import.meta.url).href,Sd=new URL(`view-sea-BQT_LS9l.webp`,import.meta.url).href,Cd=new URL(`view-lake-z-GBXTqa.webp`,import.meta.url).href,wd=new URL(`crowd-mask-BsWEB-sF.webp`,import.meta.url).href,Td=Math.PI/180,Ed=27.43,Dd=Ed/Math.SQRT2,Od=-18.44,kd=[[0,0],[Dd,-Dd],[0,-2*Dd],[-Dd,-Dd],[0,0]];function Ad(e,t){let n=Math.hypot(e,t-Od+.46);return n>2.74?0:.254*Math.min(1,(2.74-n)/1.9)}var jd=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Md(t,n){let r=Math.abs(n);if(r<=45)return e(t,n);let i=e(t,n>0?45:-45),a=(6.5+11*((r-45)/135)**.55)/Math.max(.02,Math.sin((r-45)*Td)),o=r>135?Math.min(1,(r-135)/45):0,s=Math.min(i,(1-o)*a+o*17.5);return r<50?i+(s-i)*((r-45)/5):s}var Nd=128;function Pd(e,t,n){let r=jd(t),a=new Uint8Array(e*e*4),o=n.map(e=>({n:e,g:Float32Array.from({length:e*e},r)}));for(let t=0;t<e;t++)for(let n=0;n<e;n++)for(let r=0;r<4;r++){let i=0,s=0;o.forEach(({n:a,g:o},c)=>{let l=n/e*a,u=t/e*a,d=Math.floor(l),f=Math.floor(u),p=l-d,m=u-f,h=p*p*(3-2*p),g=m*m*(3-2*m),_=(e,t)=>o[(t+r*7)%a*a+(e+r*13)%a],v=1/(1+c*.35);i+=v*((_(d,f)*(1-h)+_(d+1,f)*h)*(1-g)+(_(d,f+1)*(1-h)+_(d+1,f+1)*h)*g),s+=v}),a[(t*e+n)*4+r]=Math.max(0,Math.min(255,(.5+(i/s-.5)*1.9)*255))}let s=new Ui(a,e,e);return s.wrapS=s.wrapT=i,s.generateMipmaps=!0,s.minFilter=f,s.magFilter=u,s.anisotropy=8,s.needsUpdate=!0,s}function Fd(e){let t=new Float32Array(512);for(let n=0;n<512;n++)t[n]=Md(e,n/512*360-180);let n=new Ui(t,512,1,j,y);n.wrapS=i,n.magFilter=n.minFilter=s,n.needsUpdate=!0;let r=Pd(256,7,[16,32,64,128,256]),a=new Y(e.grass),o={h:0,s:0,l:0};a.getHSL(o),a.setHSL(o.h*.25+.17,e.turf===`grass`?.66:.58,e.turf===`grass`?.062:.07);let c=new Oa({color:`#ffffff`,roughness:.95,metalness:0});return c.onBeforeCompile=t=>{Object.assign(t.uniforms,{uLut:{value:n},uFine:{value:r},uGrass:{value:a},uTurf:{value:e.turf===`grass`?0:1},uMow:{value:(e.dist[0]*2+e.dist[1]+e.dist[4])%3}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D uLut, uFine; uniform vec3 uGrass; uniform float uTurf, uMow;
float fenceAt(float a) { float x = a / 6.2831853 + .5; float f = x * 512. - .5, i = floor(f); return mix(texture2D(uLut, vec2((i + .5) / 512., .5)).r, texture2D(uLut, vec2((i + 1.5) / 512., .5)).r, f - i); }
float aa(float d, float w) { float f = max(fwidth(d), .004) * .75; return 1. - smoothstep(w - f, w + f, d); }
float box(vec2 p, vec2 c, vec2 h) { vec2 q = abs(p - c) - h; return max(q.x, q.y); }
float frame(vec2 p, vec2 c, vec2 h, float w) { return abs(box(p, c, h)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec2 p = vec2(vW.x, -vW.z); float r = length(p), ang = atan(p.x, p.y), fen = fenceAt(ang);
  vec4 n1 = texture2D(uFine, p * .9), n2 = texture2D(uFine, p * .11 + .3), n3 = texture2D(uFine, p * .013 + .7), n0 = texture2D(uFine, p * 4.3);
  float near = 1. - smoothstep(.004, .05, fwidth(p.y) + fwidth(p.x)); // 가까울 때만 보이는 잔결
  float wob = (n2.r - .5) * .16 + (n1.g - .5) * .07;
  float u = (p.y + p.x) * .70710678, v = (p.y - p.x) * .70710678, S = ${Ed.toFixed(3)};
  float dm = length(p - vec2(0., 18.44));
  // 흙: 내야 호, 베이스 길, 홈과 마운드 둘레
  float arc = max(dm - 28.96, max(-u - .95, -v - .95));
  float sq = max(max(.95 - u, u - (S - .95)), max(.95 - v, v - (S - .95)));
  float inner = max(sq, -min(min(length(vec2(u - S, v)) , length(vec2(u, v - S))), length(vec2(u - S, v - S))) + 3.96);
  float dirt = max(arc, -inner);
  dirt = min(dirt, r - 3.96); dirt = min(dirt, dm - 2.74 + ${.46.toFixed(2)} * 0.);
  float track = max(fen - 4.6 - r, 0.) > 0. ? fen - 4.6 - r : -1.; 
  dirt = min(dirt, track);
  float isDirt = 1. - smoothstep(-.05, .05, dirt + wob);
  if (uTurf > .5) isDirt = 1. - smoothstep(-.02, .02, dirt);
  // 잔디: 깎은 결이 번갈아 밝고 어둡다
  float cut = 5.6, sw = .06 + 1.2 * fwidth(p.x + p.y), s1 = smoothstep(-sw, sw, sin(p.y * 3.14159 / cut)), s2 = smoothstep(-sw, sw, sin((p.x + 2.8) * 3.14159 / cut));
  float infieldG = 1. - step(0., dm - 28.5); float d1 = smoothstep(-.08, .08, sin((u) * 3.14159 / 3.05)), d2 = smoothstep(-.08, .08, sin((v) * 3.14159 / 3.05));
  float diag = smoothstep(-sw, sw, sin((p.x + p.y) * .70710678 * 3.14159 / cut));
  float st = uMow < .5 ? s2 : uMow < 1.5 ? mix(s2 * .62 + s1 * .38, (d1 + d2) * .5, infieldG) : mix(diag * .62 + smoothstep(-sw, sw, sin((p.x - p.y) * .70710678 * 3.14159 / cut)) * .38, s2, infieldG); if (uTurf > .5) st = s1 * .35 + .3;
  // 누운 잔디는 보는 쪽에 따라 밝기가 갈린다: 밝은 줄은 조금 노랗고 어두운 줄은 푸르다
  vec3 grass = uGrass * mix(vec3(.66, .74, .72), vec3(1.16, 1.14, 1.02), st);
  grass *= .80 + .26 * n2.g + .16 * (n3.b); grass = mix(grass, grass * vec3(1.16, 1.06, .72), smoothstep(.55, .95, n3.r) * .35);
  vec4 n4 = texture2D(uFine, p * 1.9 + .13); grass *= 1. + (n0.r - .5) * .95 * near + (n4.b - .5) * .40 + (n1.b - .5) * .20; float blade = texture2D(uFine, p * vec2(23., 9.)).g; grass *= 1. + (blade - .5) * .8 * near;
  // 흙: 고른 자국, 젖은 얼룩
  vec3 dirtC = vec3(.285, .128, .066) * (.80 + .34 * n2.b) * (.92 + .2 * n3.g); dirtC *= 1. + (n0.g - .5) * .50 * near + (n1.r - .5) * .26;
  float grit = texture2D(uFine, p * 11.).r, peb = texture2D(uFine, p * 6.7 + .41).b; dirtC *= 1. + (grit - .5) * .7 * near; dirtC += vec3(.075, .042, .024) * smoothstep(.70, .82, peb) * near; dirtC *= 1. - .35 * smoothstep(.34, .22, peb) * near;
  float rake = sin((dm + (n1.a - .5) * .18) * 21.) * .045 * near; dirtC *= 1. + rake;
  float worn = smoothstep(1.5, .2, abs(length(p - vec2(0., 0.)) - 1.3)) * .1 + smoothstep(1.1, .2, length((p - vec2(0., 17.1)) * vec2(1.4, .7))) * .14; dirtC *= 1. - worn;
  // 밟아 파인 자리: 타석의 두 발, 포수, 투수의 앞발과 뒷발. 흙이 부스러져 어둡고 거칠다
  vec2 q1 = vec2(abs(p.x) - .99, p.y + .02); float dig = max(smoothstep(.46, .10, length((q1 - vec2(0., .46)) * vec2(1., .85) + (n1.rg - .5) * .5)), smoothstep(.50, .10, length((q1 + vec2(0., .40)) * vec2(1., .85) + (n1.gb - .5) * .5)));
  dig = max(dig, .75 * smoothstep(.85, .2, length((p - vec2(0., -1.42)) * vec2(.85, 1.1) + (n1.br - .5) * .7))); dig = max(dig, smoothstep(.50, .08, length((p - vec2(.05, 16.95)) * vec2(1.1, .7) + (n1.rb - .5) * .4))); dig = max(dig, .9 * smoothstep(.40, .10, length((p - vec2(0., 18.18)) * vec2(.8, 1.2) + (n1.gr - .5) * .35)));
  float clod = smoothstep(.50, .66, n0.r * .55 + n4.g * .45); dirtC *= 1. - dig * (.36 + .30 * clod * near); dirtC += vec3(.05, .026, .012) * dig * smoothstep(.56, .72, n0.b) * near;
  vec3 col = mix(grass, dirtC, isDirt);
  float edge = smoothstep(.22, .0, abs(dirt + wob)) * (1. - uTurf); col *= 1. - .16 * edge;
  float outside = smoothstep(.2, .6, r - fen); col = mix(col, vec3(.035, .037, .042) * (.8 + .4 * n2.r), outside);
  // 분필
  float chalk = 0.; float brk = .72 + .5 * n1.r;
  float fair = step(0., p.y);
  float boxL = min(frame(p, vec2(-1.01, .0), vec2(.60, .915), 0.), frame(p, vec2(1.01, .0), vec2(.60, .915), 0.));
  float used = smoothstep(.1, .75, abs(p.y)) * .75 + .25; chalk = max(chalk, aa(boxL, .05) * used * .85 * (1. - .75 * dig));
  float line = min(abs(u), abs(v)); float onLine = aa(line, .055) * fair * step(1.75, r) * (1. - step(fen - .02, r)); chalk = max(chalk, onLine);
  float cat = max(aa(abs(abs(p.x) - .55), .04) * step(p.y, -.92) * step(-2.6, p.y), aa(abs(p.y + 2.6), .04) * step(abs(p.x), .59)); chalk = max(chalk, cat * .7 * (1. - .6 * dig));
  float lane = max(aa(abs(v + .914 + .05), .05) * step(S * .5, u) * step(u, S), aa(abs(u - S * .5), .05) * step(-.96, v) * step(v, 0.)); chalk = max(chalk, lane * .8);
  vec2 cb = p.x > 0. ? vec2(u, v) : vec2(v, u); chalk = max(chalk, aa(frame(cb, vec2(S - 3.05, -6.1), vec2(3.05, 1.52), 0.), .05) * step(-7.5, cb.y) * .75); // 코치 박스
  col = mix(col, vec3(.86, .85, .82), clamp(chalk * brk, 0., 1.) * .95);
  // 홈플레이트, 투수판
  float hp = max(max(abs(p.x) - .216, p.y - .216), -(p.y + .216 - max(0., abs(p.x) - 0.)) ); hp = max(max(abs(p.x) - .216, p.y - .216), abs(p.x) - (p.y + .216));
  col = mix(col, vec3(.86), aa(hp, 0.)); col = mix(col, vec3(.86), aa(box(p, vec2(0., 18.44), vec2(.305, .076)), 0.));
  diffuseColor.rgb = col;
}`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColor *= .2; material.specularColorBlended *= .2; material.specularF90 = .1;`)},c}var Id=[[`HANGANG MILK`,`#0b4aa2`,`#ffffff`],[`NAMSAN COFFEE`,`#4a2c17`,`#f6e3c0`],[`TIGERLILY AIR`,`#b3122e`,`#ffffff`],[`MOONRISE PHONE`,`#101828`,`#8be0ff`],[`DOKDO WATER`,`#0a7d8c`,`#ffffff`],[`BARAM BICYCLES`,`#14532d`,`#e9ffd9`],[`KIMBAP HOUSE`,`#d97706`,`#1c1206`],[`STARFRUIT GAMES`,`#5b21b6`,`#ffffff`],[`ONNURI BANK`,`#e5e7eb`,`#0f2a5c`],[`SANDEUL TEA`,`#365314`,`#f7fee7`]];function Ld(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,g:n.getContext(`2d`)}}function Rd(e,t=!1){let n=new la(e);return n.colorSpace=Le,n.anisotropy=8,t&&(n.wrapS=i),n}function zd(e,t,n,r,i=!1){let a=[],o=[],s=[],c=0,l=e.length;for(let u=0;u<l+ +!!i;u++){let i=u%l;u&&(c+=e[i].distanceTo(e[(u-1)%l]));for(let[s,[l,u]]of[t(i),n(i)].entries())a.push(e[i].x+r[i].x*l,u,e[i].y+r[i].y*l),o.push(c,s);if(u){let e=(u-1)*2;s.push(e,e+1,e+2,e+1,e+3,e+2)}}let u=new Nr;return u.setAttribute(`position`,new yr(a,3)),u.setAttribute(`uv`,new yr(o,2)),u.setIndex(s),u.computeVertexNormals(),u}async function Bd(e,t,n,r,a=!1){let o=new On,s=jd(e.name.length*977+e.dist[0]),c=e.roof===`dome`,l=(e,t={})=>new Oa({color:e,roughness:.85,...t}),u=Fd(e),d=new ga(420,420);d.rotateX(-Math.PI/2);let f=new ki(d,u);f.receiveShadow=!0,o.add(f);{let e=[],t=[];for(let t=0;t<=14;t++)for(let n=0;n<48;n++){let r=t/14*2.76,i=n/48*Math.PI*2,a=Math.sin(i)*r,o=-18.900000000000002+Math.cos(i)*r+0;e.push(a,Ad(a,o)+.004,o)}for(let e=0;e<14;e++)for(let n=0;n<48;n++){let r=e*48+n,i=e*48+(n+1)%48;t.push(r,r+48,i,i,r+48,i+48)}let n=new Nr;n.setAttribute(`position`,new yr(e,3)),n.setIndex(t),n.computeVertexNormals();let r=new ki(n,u);r.receiveShadow=!0,o.add(r)}{let e=new pa(.38,.09,.38),t=l(`#f4f4f0`,{roughness:.6});for(let[n,r]of[[Dd-.27,-Dd],[0,-2*Dd],[-Dd+.27,-Dd]]){let i=new ki(e,t);i.position.set(n,.045,r),i.rotation.y=Math.PI/4,i.castShadow=i.receiveShadow=!0,o.add(i)}}let p=[];for(let e=-180;e<180;e+=Math.abs(e)<45?1.5:Math.abs(e)<60?1:2.5)p.push(e);let m=p.map(t=>{let n=Md(e,t);return new K(Math.sin(t*Td)*n,-Math.cos(t*Td)*n)});for(let e=0;e<6;e++)m=m.map((e,t)=>Math.abs(p[t])<=46?e:new K().addVectors(m[(t+m.length-1)%m.length],m[(t+1)%m.length]).multiplyScalar(.25).addScaledVector(e,.5));let h=m.map((e,t)=>{let n=m[(t+m.length-1)%m.length],r=m[(t+1)%m.length].clone().sub(n).normalize(),i=new K(-r.y,r.x);return i.dot(m[t])<0?i.negate():i}),g=t=>{let n=p[t],r=Math.abs(n);if(r>47)return 1.25+.3*Dt.smoothstep(r,118,132);let i=e.highWall;return i&&n>=i.from&&n<=i.to?i.h:e.wall},_=(e,t,n,r)=>{let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`rgba(255,255,255,.06)`),i.addColorStop(.12,`rgba(0,0,0,0)`),i.addColorStop(1,`rgba(0,0,0,.42)`),e.fillStyle=i,e.fillRect(0,0,t,n);for(let i=0;i<t;i+=r)e.fillStyle=`rgba(0,0,0,.22)`,e.fillRect(i,0,2,n),e.fillStyle=`rgba(255,255,255,.05)`,e.fillRect(i+2,0,2,n)},v=m.map((e,t)=>t).filter(e=>Math.abs(p[e])<=45.5),y=[...m.map((e,t)=>t).filter(e=>p[e]>=45),...m.map((e,t)=>t).filter(e=>p[e]<=-45)],b=v.slice(1).reduce((e,t,n)=>e+m[t].distanceTo(m[v[n]]),0);{let t=8192,{c:n,g:r}=Ld(t,128),i=t/b,c=Math.min(e.wall,2.8);r.fillStyle=e.wallColor,r.fillRect(0,0,t,128);let u=i/(128/c),d=v.map(()=>0);for(let e=1;e<v.length;e++)d[e]=d[e-1]+m[v[e]].distanceTo(m[v[e-1]]);let f=e=>{let t=0;for(;t<v.length-2&&p[v[t+1]]<e;)t++;return(d[t]+(d[t+1]-d[t])*((e-p[v[t]])/(p[v[t+1]]-p[v[t]])))*i},y=[-43,-22.5,0,22.5,43].map((t,n)=>({x:f(t),t:String(Math.round(a?e.dist[n]*3.28084:e.dist[n]))})),x=(e,t,n,i,a)=>{r.save(),r.translate(t,66),r.scale(u,1),r.font=`${i} ${n}px "Arial Narrow", Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,0,0,a/u),r.restore()};for(let e of y)r.fillStyle=`#ffffff`,x(e.t,e.x,92,`900`,6*i);let S=2*i,C=Math.floor(s()*9);for(;S<t;){let e=(11+s()*5)*i,[t,n,a]=Id[C%Id.length],o=y.find(t=>t.x+3.4*i>S&&t.x-3.4*i<S+e);o?S=o.x+3.4*i+1:(s()<.72&&(C++,r.fillStyle=n,r.fillRect(S+4,14,e-8,100),r.fillStyle=a,x(t,S+e/2,66,`italic 800`,e-1.2*i)),S+=e+i*.5)}_(r,t,128,1.83*i);let w=Rd(n,!0);w.repeat.set(1/b,1);let T=new ki(zd(v.map(e=>m[e]),()=>[0,0],e=>[0,g(v[e])],v.map(e=>h[e])),l(`#c9c9c9`,{map:w,roughness:.75,side:2}));T.receiveShadow=!0,o.add(T)}{let t=4096,{c:n,g:r}=Ld(t,384),i=t/6,a=new Y(e.wallColor),c={h:0,s:0,l:0};a.getHSL(c),a.setHSL(c.h,Math.min(c.s,.6),.026),r.fillStyle=`#${a.getHexString()}`,r.fillRect(0,0,t,384);for(let e=0;e<6e3;e++)r.fillStyle=s()<.5?`rgba(255,255,255,.018)`:`rgba(0,0,0,.03)`,r.fillRect(s()*t,s()*384,3+s()*26,1+s()*2);for(let e=0;e<6;e++){let t=e*i,n=r.createLinearGradient(t,0,t+i,0);n.addColorStop(0,`rgba(0,0,0,.55)`),n.addColorStop(.012,`rgba(0,0,0,.18)`),n.addColorStop(.035,`rgba(255,255,255,.07)`),n.addColorStop(.12,`rgba(255,255,255,0)`),n.addColorStop(.9,`rgba(0,0,0,0)`),n.addColorStop(1,`rgba(0,0,0,.32)`),r.fillStyle=n,r.fillRect(t,0,i,384)}{let e=r.createLinearGradient(0,0,0,384);e.addColorStop(0,`rgba(255,255,255,.16)`),e.addColorStop(.05,`rgba(255,255,255,.05)`),e.addColorStop(.5,`rgba(0,0,0,0)`),e.addColorStop(.83,`rgba(0,0,0,.26)`),e.addColorStop(.845,`rgba(0,0,0,.6)`),e.addColorStop(.86,`rgba(255,255,255,.05)`),e.addColorStop(1,`rgba(0,0,0,.45)`),r.fillStyle=e,r.fillRect(0,0,t,384)}{let[t]=Id[(Math.round(e.dist[0])+1)%Id.length],n=i*1.5,a=i*.74;r.textAlign=`center`,r.textBaseline=`middle`,r.font=`600 86px Georgia, "Times New Roman", serif`;let o=[...t].join(` `);r.fillStyle=`rgba(236,238,232,.86)`,r.fillText(o,n,384*.4,a),r.strokeStyle=`rgba(214,176,74,.9)`,r.lineWidth=5,r.beginPath(),r.moveTo(n-a*.36,384*.6),r.quadraticCurveTo(1049.2586666666666,203.52,1205.8624,384*.575),r.stroke()}let u=Rd(n,!0);u.repeat.set(1/24,1);{let e=y.map(e=>m[e]),t=y.findIndex(e=>p[e]<0),n=0;for(let r=1;r<=t;r++)n+=e[r].distanceTo(e[r-1]);u.offset.x=.25-(n-3)/24}let d=new ki(zd(y.map(e=>m[e]),()=>[0,0],e=>[0,g(y[e])],y.map(e=>h[e])),l(`#ffffff`,{map:u,roughness:.62,side:2}));d.receiveShadow=!0,o.add(d)}let x=new ki(zd(m,e=>[-.08,g(e)],e=>[.3,g(e)+.03],h,!0),l(`#ffffff`,{vertexColors:!0,roughness:.6,side:2}));{let e=x.geometry.getAttribute(`position`).count,t=new Float32Array(e*3),n=new Y(`#e8b90c`),r=new Y(`#20242c`);for(let i=0;i<e;i++)(Math.abs(p[Math.floor(i/2)%p.length])<=46?n:r).toArray(t,i*3);x.geometry.setAttribute(`color`,new gr(t,3))}o.add(x);for(let t of[-1,1]){let n=e.dist[t<0?0:4],r=Math.SQRT1_2*n*t,i=-Math.SQRT1_2*n,a=new ki(new ma(.09,.11,17,8),l(`#fde047`,{emissive:`#6b5a10`,emissiveIntensity:.5}));a.position.set(r,8.5,i),a.castShadow=!0,o.add(a);let s=new ki(new ga(.9,11),l(`#fde047`,{transparent:!0,opacity:.35,side:2}));s.position.set(r,10.5,i),s.rotation.y=-t*Math.PI/4,s.translateX(-.45*-t),o.add(s)}let S=[],C=[],w=e=>Math.abs(p[e])<47,T=e=>Math.abs(p[e])<10.5,E=(()=>{let{c:e,g:n}=Ld(64,512);n.fillStyle=`#3c4048`,n.fillRect(0,0,64,512);for(let e=0;e<24;e++){let r=e*512/24;n.fillStyle=`#23262c`,n.fillRect(0,r,64,6);for(let e=0;e<4;e++)n.fillStyle=t,n.globalAlpha=.18,n.fillRect(e*16+2,r+6,12,10),n.globalAlpha=1}let r=Rd(e,!0);return r.repeat.set(1/2.2,1),r})(),D=l(`#5d6068`,{side:2}),O=l(`#23262c`,{side:2}),k=l(`#ffffff`,{map:E,side:2}),A=(e,t,n=!1)=>{let r=new ki(e,t);return r.receiveShadow=!0,r.castShadow=n,o.add(r),r},j=e=>T(e)?0:w(e)?15:22,ee=.82,M=.42,N=e=>T(e)?g(e)+.02:g(e)+.15,te=e=>[1.1+j(e)*ee,N(e)+j(e)*M];A(zd(m,e=>[.3,g(e)+.03],e=>[1.1,N(e)],h,!0),D),A(zd(m,e=>[1.1,N(e)],te,h,!0),k);let P=m.map((e,t)=>t).filter(e=>Math.abs(p[e])>40),F=[...P.filter(e=>p[e]>0),...P.filter(e=>p[e]<0)],I=F.map(e=>m[e]),ne=F.map(e=>h[e]),re=14.2,ie=14.2,ae=te(P[8]);A(zd(m,te,e=>[te(e)[0]+(w(e)?5:.4),te(e)[1]+(w(e)?.1:2.6)],h,!0),D);{let{c:e,g:t}=Ld(512,64);t.fillStyle=`#15181f`,t.fillRect(0,0,512,64);for(let e=0;e<16;e++){let n=.55+s()*.45;t.fillStyle=`rgb(${255*n|0},${214*n|0},${150*n|0})`,t.fillRect(e*32+2,12,28,44),t.fillStyle=`rgba(20,16,12,.55)`;for(let n=0;n<3;n++)s()<.6&&t.fillRect(e*32+4+s()*20,34,5,22)}let n=Rd(e,!0);n.repeat.set(1/48,1),A(zd(I,()=>[ae[0]-2.2,10.1],()=>[ae[0]-2.2,12.7],ne),new Oa({map:n,emissiveMap:n,emissive:`#ffffff`,emissiveIntensity:.75,side:2})),A(zd(I,()=>[ae[0]-2.2,10.1],()=>[ae[0]+1,9.899999999999999],ne),O)}let oe=Ld(2048,32),L=Rd(oe.c,!0);L.repeat.set(1/70,1);{let e=oe.g;e.fillStyle=`#05070c`,e.fillRect(0,0,2048,32);let n=10,r=3;for(e.font=`800 24px Arial`,e.textBaseline=`middle`;n<2e3;){let[i]=Id[r++%Id.length];e.fillStyle=r%2?`#ffffff`:t===`#000000`?`#fff`:`#ffd34d`,e.fillText(i,n,17),n+=e.measureText(i).width+60}}A(zd(I,()=>[14.18,12.7],()=>[14.18,13.75],ne),new di({map:L,side:2,color:`#c9d4ea`})),A(zd(I,()=>[re,12.7],()=>[26.2,12.6],ne),O,!0),A(zd(I,()=>[re,13.75],()=>[re,14.799999999999999],ne),D),A(zd(I,()=>[re,14.799999999999999],()=>[15.1,ie],ne),D),A(zd(I,()=>[15.1,ie],()=>[29.72,23.72],ne),k);let R=19.2;A(zd(I,()=>[29.72,23.72],()=>[30.119999999999997,30.82],ne),l(`#3a3f49`,{side:2})),A(zd(I,()=>[R,32.12],()=>[32.82,30.919999999999998],ne),l(`#c9ccd2`,{side:2,roughness:.6})),A(zd(I,()=>[R,31.419999999999998],()=>[R,32.12],ne),l(`#eceef2`,{side:2}));for(let e of[0,I.length-1]){let t=I[e],n=ne[e],r=new Nr,i=(e,r)=>[t.x+n.x*e,r,t.y+n.y*e];r.setAttribute(`position`,new yr([...i(re,12.7),...i(re,14.799999999999999),...i(29.72,23.72),...i(29.72,9.2)],3)),r.setIndex([0,1,2,0,2,3]),r.computeVertexNormals(),A(r,D)}let se=m.map((e,t)=>t).filter(T);A(zd(se.map(e=>m[e]),e=>[.6,g(se[e])],()=>[2.6,10.5],se.map(e=>h[e])),l(`#0d2b1c`,{roughness:1,side:2}));let z=[];for(let e of[1,-1]){let n=m.map((e,t)=>t).filter(t=>p[t]*e>74&&p[t]*e<118),r=n.map(e=>m[e]),i=n.map(e=>h[e]),a=e=>g(n[e]);A(zd(r,()=>[-.04,0],e=>[-.04,a(e)-.06],i),l(`#0c0e13`,{side:2,roughness:1})),A(zd(r,e=>[-.75,a(e)-.02],e=>[.3,a(e)+.08],i),l(`#2b303a`,{side:2}),!0),A(zd(r,e=>[-.75,a(e)-.16],e=>[-.75,a(e)-.02],i),l(e>0?t:`#4a505c`,{side:2}));for(let e of[.5,.9])A(zd(r,()=>[-.72,e],()=>[-.72,e+.05],i),l(`#7d838d`,{side:2}));for(let t=0;t<r.length-1;t++)for(let n=0;n<2;n++)if(s()<.62){let a=(n+s()*.8)/2,o=-.3-s()*.25;z.push({x:r[t].x+(r[t+1].x-r[t].x)*a+i[t].x*o,y:-.42-s()*.12,z:r[t].y+(r[t+1].y-r[t].y)*a+i[t].y*o,home:e>0})}}let ce=r?.42:.74,le=.56,ue=(e,t,n,r,i,a,o)=>{let c=de(e),l=s()*le,u=e.length;for(let d=0;d<(o?u:u-1);d++){let o=e[d],f=e[(d+1)%u],p=t[d],m=t[(d+1)%u],h=o.x+p.x*r,g=o.y+p.y*r,_=f.x+m.x*r,v=f.y+m.y*r,y=Math.hypot(_-h,v-g);if(!n(d))continue;let b=l;for(;b<y;){let e=b/y;if((c[d]+o.distanceTo(f)*e)%11<1.05){b+=le;continue}let t=h+(_-h)*e,n=g+(v-g)*e;if(C.push(t+p.x*.3,i(d),n+p.y*.3,Math.atan2(-p.x,-p.y)),s()<ce){let e=Math.abs(Math.atan2(t,-n)/Td);S.push({x:t,y:i(d),z:n,tier:a,near:e>Nd})}b+=le*(.94+s()*.12)}l=b-y}},de=e=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+e[n].distanceTo(e[n-1]));return t};for(let e=0;e<22;e++)ue(m,h,t=>e<j(t)&&e<j((t+1)%m.length),1.1+(e+.45)*ee,t=>N(t)+(e+.35)*M,0,!0);for(let e=0;e<17;e++)ue(I,ne,()=>!0,15.1+(e+.45)*.86,()=>ie+(e+.35)*.56,1,!1);{let e=new So;e.setAttribute(`position`,new yr([-.23,.3,0,.23,.3,0,.23,.86,-.08,-.23,.86,-.08,-.23,.42,.4,.23,.42,.4,.23,.36,.02,-.23,.36,.02],3)),e.setAttribute(`sh`,new yr([.35,.35,1,1,.8,.8,.4,.4],1)),e.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),e.setAttribute(`iPos`,new qi(new Float32Array(C),4)),e.instanceCount=C.length/4;let n=new Y(t),r={h:0,s:0,l:0};n.getHSL(r),n.setHSL(r.h,r.s*.6,Math.min(r.l,.34)*.42);let i=new ki(e,new Ea({side:2,uniforms:{uC:{value:n}},vertexShader:`attribute vec4 iPos; attribute float sh; varying float vS; void main() { float c = cos(iPos.w), s = sin(iPos.w); vec3 p = vec3(position.x * c + position.z * s, position.y - .32, -position.x * s + position.z * c) + iPos.xyz; vS = sh * (.86 + .28 * fract(iPos.x * 7.31 + iPos.z * 3.7)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform vec3 uC; varying float vS; void main() { gl_FragColor = vec4(uC * vS, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));i.frustumCulled=!1,o.add(i)}let fe={value:.25},pe={value:1},me={value:0},he=[];{let e=new ro,[r,i]=await Promise.all([e.loadAsync(bd),e.loadAsync(wd)]);r.colorSpace=Le,r.anisotropy=4;let a=S.splice(0);he.push(...a.filter(e=>e.near)),S.push(...a.filter(e=>!e.near));let l=S.length,u=l+z.length,d=new So;d.setAttribute(`position`,new yr([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),d.setAttribute(`uv`,new yr([0,0,1,0,1,1,0,1],2)),d.setIndex([0,1,2,0,2,3]);let f=new Float32Array(u*4),p=new Float32Array(u*4),m=new Y(t),h=new Y(n),g=e=>{let t={h:0,s:0,l:0};return e.getHSL(t),e.setHSL(t.h,t.s*.74,Math.min(t.l,.42)*.82)},_=new Y,v=[`#e8e6e1`,`#d8d4cc`,`#2b2f38`,`#3d4654`,`#8a8f98`,`#b8473a`,`#c9b48a`,`#46607e`,`#6f7f5e`,`#1c1f26`,`#c7a0a8`,`#f3f1ec`];g(m),g(h);let y=0;S.forEach((e,t)=>{y=(y+1+Math.floor(s()*11))%12,f.set([e.x,e.y,e.z,s()],t*4);let n=e.x<-8&&e.z<25&&s()<.72,r=s();_.copy(n?r<.55?h:_.set(v[Math.floor(s()*v.length)]):r<.5?m:r<.62?_.set(`#f4f4f2`):_.set(v[Math.floor(s()*v.length)]));let i=.75+s()*.35;p.set([_.r*i,_.g*i,_.b*i,y+(n?.5:0)],t*4)}),z.forEach((e,t)=>{let n=l+t,r=e.home?.92:.55;f.set([e.x,e.y,e.z,s()*.5],n*4),p.set([r,r,r*1.02,[0,3,8][Math.floor(s()*3)]+(e.home?0:.5)],n*4)}),d.setAttribute(`iPos`,new qi(f,4)),d.setAttribute(`iCol`,new qi(p,4)),d.instanceCount=u;let b=new ki(d,new Ea({uniforms:{uMap:{value:r},uMask:{value:i},uExcite:fe,uCheer:pe,uTime:me,uHome:{value:m},uAway:{value:h},uLight:{value:new Y(c?`#d6dbe6`:`#c9bfc4`)}},side:2,vertexShader:`attribute vec4 iPos, iCol; uniform float uExcite, uTime, uCheer; uniform vec3 uHome, uAway; varying vec2 vUv; varying vec3 vC, vP, vCap; varying float vShade;
void main() { float h = iPos.w, h2 = fract(h * 57.3), pose = 0.;
  float beat = uTime * (1.6 + h2 * .5) + h * 6.28; float aw = step(.25, fract(iCol.w)), ex = uExcite; if ((aw > .5) != (uCheer < 0.)) ex = min(.3, ex) - max(0., ex - .4) * .5; float e = ex * 1.15 - h2 * .55;
  if (e > .52) pose = h > .55 ? 4. : 5.; else if (e > .2 ? sin(beat * .7 + h * 20.) > -.2 : sin(uTime * .35 + h * 80.) > .93) pose = sin(uTime * (17. + h2 * 6.) + h * 40.) > 0. ? 2. : 3.; else pose = sin(uTime * .11 + h * 53.) > .25 ? 1. : 0.;
  float jump = pose > 3.5 ? abs(sin(beat * 2.4)) * .13 : 0.;
  vUv = vec2((floor(iCol.w) + uv.x) / 12., 1. - (pose + 1. - uv.y) / 6.);
  vec3 c = iPos.xyz; vec3 d = normalize(vec3(cameraPosition.x - c.x, 0., cameraPosition.z - c.z)); vec3 r = vec3(d.z, 0., -d.x);
  float flip = h2 > .5 ? 1. : -1.; vec3 w = c + r * position.x * 1.28 * flip * (.93 + .14 * h) + vec3(0., position.y * 2.5 * (.93 + .14 * h) + (pose < 3.5 ? -.30 : -.10) + jump, 0.) + d * .1;
  vC = iCol.rgb; vCap = mix(aw > .5 ? uAway : uHome, vec3(.055, .06, .08), step(.7, h2)); float q = fract(h * 91.7); vP = q < .38 ? vec3(.17, .25, .40) : q < .56 ? vec3(.07, .09, .14) : q < .72 ? vec3(.055) : q < .88 ? vec3(.50, .42, .30) : vec3(.33, .34, .36); vShade = .74 + .3 * h + .10 * position.y; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`uniform sampler2D uMap, uMask; uniform vec3 uLight; varying vec2 vUv; varying vec3 vC, vP, vCap; varying float vShade;
void main() { vec4 t = texture2D(uMap, vUv); if (t.a < .5) discard; vec3 k = texture2D(uMask, vUv).rgb; vec3 c = t.rgb * mix(mix(mix(vec3(1.), vC * 1.12, k.r), vP * 1.6, k.g), vCap * 1.25, k.b) * uLight * vShade; c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, .80) * .88; /* 선수보다 튀지 않게 */ gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));b.frustumCulled=!1,o.add(b)}let ge=Ld(2048,768),_e=Rd(ge.c);_e.generateMipmaps=!0,ge.g.scale(2,2);{let t=Md(e,0)+16,n=new ki(new pa(35.6,14.35,1.4),l(`#14171d`));n.position.set(0,19.375,-t-.8),o.add(n);let r=new ki(new ga(34,12.75),new di({map:_e,color:`#d5dbe8`}));r.position.set(0,19.375,-t),o.add(r);for(let e of[-12,12]){let n=new ki(new pa(.9,14,.9),l(`#2a2e36`));n.position.set(e,6.5,-t-1),o.add(n)}}let ve=(()=>{let{c:e,g:t}=Ld(256,256),n=t.createRadialGradient(128,128,0,128,128,128);return n.addColorStop(0,`rgba(255,250,235,.85)`),n.addColorStop(.08,`rgba(255,246,225,.42)`),n.addColorStop(.3,`rgba(255,240,215,.10)`),n.addColorStop(1,`rgba(255,240,215,0)`),t.fillStyle=n,t.fillRect(0,0,256,256),Rd(e)})(),ye=(()=>{let{c:e,g:t}=Ld(256,160);t.fillStyle=`#20242b`,t.fillRect(0,0,256,160);for(let e=0;e<5;e++)for(let n=0;n<8;n++){let r=n*32+16,i=e*32+16,a=t.createRadialGradient(r,i,0,r,i,15);a.addColorStop(0,`#ffffff`),a.addColorStop(.55,`#fff6df`),a.addColorStop(.8,`#a59a84`),a.addColorStop(1,`#20242b`),t.fillStyle=a,t.beginPath(),t.arc(r,i,15,0,7),t.fill()}return Rd(e)})(),be=l(`#454b56`,{metalness:.35,roughness:.55}),xe=[[-58,118],[58,118],[-31,150],[31,150],[-112,92],[112,92]];if(!c)for(let[t,n]of xe){let r=Math.abs(t)<45?Md(e,t)+24:n,i=Math.sin(t*Td)*r,a=-Math.cos(t*Td)*r,s=Math.abs(t)<45?38:43,c=new On;c.position.set(i,0,a);let l=new ki(Vd(s),be);l.rotation.y=Math.atan2(-i,-30-a),c.add(l);let u=new ki(new ga(10.5,6.6),new di({map:ye,color:new Y(3.4,3.35,3.2),side:2}));u.position.y=s+3,u.lookAt(new q(-i,0,-30-a)),c.add(u);let d=new ki(new pa(10.9,7,.5),be);d.position.copy(u.position),d.quaternion.copy(u.quaternion),d.translateZ(-.32),c.add(d);let f=new ii(new Wr({map:ve,blending:2,depthWrite:!1,transparent:!0,fog:!1}));f.scale.setScalar(52),f.position.set(0,s+3,0),c.add(f),o.add(c)}let Se=new On;o.add(Se);{let e=[...m.map((e,t)=>t).filter(e=>p[e]>=124),...m.map((e,t)=>t).filter(e=>p[e]<=-124)],t=e.map(e=>m[e]),n=e.map(e=>h[e]),{c:r,g:a}=Ld(64,64);a.strokeStyle=`#fff`,a.lineWidth=5,a.strokeRect(0,0,64,64);let o=Rd(r,!0);o.wrapT=i,o.colorSpace=``;let s=zd(t,t=>[.12,g(e[t])],()=>[.12,10],n),c=s.getAttribute(`uv`);for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)/.11,c.getY(e)*8.5/.11);let u=new ki(s,new di({color:`#0b0e14`,alphaMap:o,transparent:!0,opacity:.5,depthWrite:!1,side:2}));u.renderOrder=2,Se.add(u);let d=new ma(.055,.07,10,10),f=l(`#1b1f27`,{metalness:.3,roughness:.5});for(let e=1;e<t.length-1;e+=6){let r=new ki(d,f);r.position.set(t[e].x+n[e].x*.2,5,t[e].y+n[e].y*.2),Se.add(r)}Se.add(A(zd(t,()=>[.1,10],()=>[.22,10.02],n),O))}c?o.add(...Gd(s)):o.add(Ud(),await Wd(e)),o.add(new ao(c?`#dfe6f2`:`#b9bfe2`,`#54523c`,c?1:.66));let Ce=new xo(`#fff8ec`,c?2.6:3.4);Ce.position.set(-46,78,34),Ce.castShadow=!0,Ce.shadow.mapSize.setScalar(r?1024:2048),Ce.shadow.normalBias=.03,Ce.shadow.bias=-4e-4,o.add(Ce,Ce.target);for(let[e,t,n,r]of[[60,50,40,.85],[50,45,-120,.75],[-55,45,-115,.7]]){let i=new xo(`#e6edff`,r);i.position.set(e,t,n),i.target.position.set(0,0,-30),o.add(i,i.target)}return{group:o,crowd:fe,cheer:pe,time:me,sun:Ce,backstop:Se,setBoard:e=>{e(ge.g,1024,384),_e.needsUpdate=!0},landSeat:(t,n)=>{let r=Math.atan2(t,-n)/Td,i=Math.hypot(t,n)-Md(e,r);return i<1.1?0:e.wall+.15+(i-1.1)/ee*M},fans:e=>{let t=he.length,n=new So,r=new Float32Array(t*4),i=new Float32Array(t*3);n.setAttribute(`position`,new yr([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);let a=0;he.forEach((e,t)=>{a=(a+1+Math.floor(s()*7))%8;let n=Math.hypot(e.x,e.z+20);r.set([e.x,e.y,e.z,s()],t*4),i.set([-e.x/n,-(e.z+20)/n,a],t*3)}),n.setAttribute(`iPos`,new qi(r,4)),n.setAttribute(`iDir`,new qi(i,3)),n.instanceCount=t;let l=new ki(n,new Ea({side:2,alphaToCoverage:!0,uniforms:{uMap:{value:e},uExcite:fe,uTime:me,uLight:{value:new Y(c?`#e6eaf2`:`#dcd6de`)}},vertexShader:`attribute vec4 iPos; attribute vec3 iDir; uniform float uExcite, uTime; varying vec2 vUv; varying float vK;
float uv2(float x) { return clamp(x, .01, .99); }
void main() { float h = iPos.w, h2 = fract(h * 57.3), e = uExcite * 1.15 - h2 * .55, beat = uTime * (1.6 + h2 * .5) + h * 6.28; vec3 c = iPos.xyz; vec3 d = normalize(vec3(cameraPosition.x - c.x, 0., cameraPosition.z - c.z)), r = vec3(d.z, 0., -d.x);
  float back = step(dot(d.xz, iDir.xy), 0.), row = back > .5 ? 3. : e > .52 ? 2. : (e > .2 ? sin(beat * .7 + h * 20.) > -.2 : sin(uTime * .35 + h * 80.) > .80) ? 1. : 0., s = .95 + .1 * h2;
  float bob = row > 1.5 && row < 2.5 ? abs(sin(beat * 2.4)) * .11 : row > .5 && row < 1.5 ? abs(sin(uTime * 9. + h * 40.)) * .015 : e > .52 ? abs(sin(beat * 2.4)) * .16 : 0.;
  vUv = vec2((iDir.z + (h > .5 ? uv2(position.x + .5) : uv2(.5 - position.x))) / 8., 1. - (row + 1. - position.y) / 4.); vK = .80 + .34 * h2;
  vec3 w = c + r * position.x * 1.2 * s + vec3(0., (position.y * 2.4 - .05) * s + (row > 1.5 && row < 2.5 ? -.12 : -.10) + bob, 0.) + d * .06; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uLight; varying vec2 vUv; varying float vK;
void main() { vec4 t = texture2D(uMap, vUv); float a = clamp((t.a - .5) / max(fwidth(t.a), .0001) + .5, 0., 1.); if (a < .02) discard; gl_FragColor = vec4(t.rgb / max(t.a, .3) * uLight * vK, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,o.add(l)},dispose:()=>o.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;if(n){for(let e of Object.values(n))e instanceof Gt&&e.dispose();n.dispose()}})}}function Vd(e){let t=[],n=[],r=new q,i=new q,a=new q,o=new q,s=new q,c=(e,c,l)=>{r.fromArray(e),i.fromArray(c),a.subVectors(i,r).normalize(),o.crossVectors(a,Math.abs(a.y)>.9?new q(1,0,0):new q(0,1,0)).normalize(),s.crossVectors(a,o);let u=t.length/3;for(let e of[r,i])for(let[n,r]of[[1,1],[-1,1],[-1,-1],[1,-1]])t.push(e.x+(o.x*n+s.x*r)*l,e.y+(o.y*n+s.y*r)*l,e.z+(o.z*n+s.z*r)*l);for(let e=0;e<4;e++){let t=(e+1)%4;n.push(u+e,u+t,u+4+t,u+e,u+4+t,u+4+e)}},l=Math.round(e/4),u=t=>1.9-t/e*.75,d=(t,n)=>{let r=n/l*e,i=u(r),[a,o]=[[1,1],[-1,1],[-1,-1],[1,-1]][t%4];return[a*i,r,o*i]};for(let e=0;e<4;e++){c(d(e,0),d(e,l),.17);for(let t=0;t<l;t++)c(d(e,t),d(e+1,t+1),.07),c(d(e+1,t),d(e,t+1),.07),c(d(e,t+1),d(e+1,t+1),.08)}let f=new Nr;f.setAttribute(`position`,new yr(t,3)),f.setIndex(n);let p=f.toNonIndexed();return p.computeVertexNormals(),f.dispose(),p}function Hd(e){let t=new In,n=(e,n,r,i,a,o)=>{let s=new ki(new ga(e,n),new di({color:r,side:2}));s.position.set(i,a,o),s.lookAt(0,0,0),t.add(s)};t.add(new ki(new _a(50,24,16),new Ea({side:1,vertexShader:`varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vD; void main() { float h = normalize(vD).y; vec3 c = ${e?`vec3(.55, .58, .64)`:`mix(vec3(.62, .38, .44), vec3(.16, .19, .42), smoothstep(.12, .7, h))`}; c = mix(vec3(.10, .10, .12), c, smoothstep(.08, .16, h)); c = mix(vec3(.13, .16, .07), c, smoothstep(-.10, -.02, h)); gl_FragColor = vec4(c, 1.); }`})));for(let[e,t]of[[-30,14],[30,14],[-18,-32],[18,-32],[-34,-10],[34,-10]])n(7,4.5,new Y(26,25,23),e,21,t);return t}function Ud(){let e=Pd(256,91,[4,8,16,32,64]);return new ki(new _a(900,48,24),new Ea({side:1,depthWrite:!1,uniforms:{uN:{value:e}},vertexShader:`varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uN; varying vec3 vD;
void main() { vec3 d = normalize(vD); float h = max(d.y, 0.), a = atan(d.x, -d.z); float west = .5 - .5 * sin(a + .5);
  vec3 top = vec3(.040, .055, .185), mid = vec3(.165, .150, .40), low = mix(vec3(.62, .27, .42), vec3(.98, .40, .34), west), rim = mix(vec3(.86, .40, .42), vec3(1.30, .60, .36), west);
  vec3 c = mix(rim, low, smoothstep(0., .06, h)); c = mix(c, mid, smoothstep(.05, .27, h)); c = mix(c, top, smoothstep(.22, .85, h));
  vec2 p = d.xz / (d.y + .14); float n = texture2D(uN, p * vec2(.055, .16)).r * .6 + texture2D(uN, p * vec2(.13, .31) + .4).g * .4; float cl = smoothstep(.50, .80, n) * smoothstep(.015, .16, h) * (1. - smoothstep(.5, .95, h));
  vec3 cc = mix(vec3(.46, .26, .44), vec3(1.05, .46, .40), west * .8 + .2) * (.62 + .5 * n); c = mix(c, cc, cl * .62);
  c = mix(vec3(.018, .022, .03), c, smoothstep(-.03, -.005, d.y)); // 구장 바닥 바깥
  gl_FragColor = vec4(c * .85, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
  gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 255.;
}`}))}async function Wd(e){let t=e.view===`sea`?Sd:e.view===`lake`?Cd:xd,n=await new ro().loadAsync(t);n.colorSpace=Le,n.anisotropy=4;let r=Math.tan(-7*Td)*640,i=Math.tan(18*Td)*640,a=[],o=[],s=[];for(let e=0;e<=12;e++)for(let t=0;t<=100;t++){let n=(-100+200*t/100)*Td,s=r+(i-r)*e/12;a.push(Math.sin(n)*640,24+s,-Math.cos(n)*640),o.push(t/100,(Math.atan(s/640)/Td+7)/25)}for(let e=0;e<12;e++)for(let t=0;t<100;t++){let n=e*101+t;s.push(n,n+1,n+100+2,n,n+100+2,n+100+1)}let c=new Nr;c.setAttribute(`position`,new yr(a,3)),c.setAttribute(`uv`,new yr(o,2)),c.setIndex(s);let l=new ki(c,new di({map:n,transparent:!0,dithering:!0,side:2,depthWrite:!1,fog:!1}));return l.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec3 c = diffuseColor.rgb; float l = smoothstep(.30, .62, c.g); diffuseColor.rgb = mix(pow(c, vec3(1.18)) * vec3(.62, .60, .84), c * vec3(3.2, 2.7, 2.0), l); }`)},l.renderOrder=-1,l}function Gd(e){let t=[],n=new _a(230,48,16,0,Math.PI*2,0,Math.PI*.42),{c:r,g:i}=Ld(1024,512);i.fillStyle=`#c9ced8`,i.fillRect(0,0,1024,512),i.strokeStyle=`#8d95a5`,i.lineWidth=3;for(let e=0;e<=32;e++)i.beginPath(),i.moveTo(e*32,0),i.lineTo(e*32,512),i.stroke();for(let e=0;e<=12;e++)i.beginPath(),i.moveTo(0,e*42),i.lineTo(1024,e*42),i.stroke();i.fillStyle=`#ffffff`;for(let e=0;e<32;e++)for(let t=3;t<10;t+=2)i.fillRect(e*32+8,t*42+12,16,9);let a=new ki(n,new di({map:Rd(r),side:1,color:`#8b93a3`}));return a.scale.y=.42,a.position.y=-12,t.push(a),t}var Kd={walk:1.656,jog:2.9,dash:3.276},qd={t:`AAAdADkAVgByAI8AqwDIAOUAAQEeAToBVwFzAZABrQHJAeYBAgIfAjsCWAJ1ApECrgLKAucCAwMgAz0DWQN2A5IDrwPLA+gD`,q:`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`},Jd={t:`AAAqAFMAfQCnANAA+gAkAU0BdwGhAcoB9AEeAkcCcQKbAsQC7gIYA0EDawOVA74D6AM=`,q:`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`},Yd={t:`AAAsAFkAhQCyAN4ACwE3AWQBkAG8AekBFQJCAm4CmwLHAvQCIANMA3kDpQPSAw==`,q:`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`},Xd={t:`3/8AACEAQwBkAIUAnACnALIAvQDIANMA3gDpAPQAAAELARYBIQEsATcBQgFNAVgBZAFvAXoBhQGQAZsBpgGxAbwByAHTAd4B6QH0Af8BCgIVAiACLAI3AkICTQJYAnkCmwK8At0C/wIgA0EDYwOEA6UDxwPoAwkEKwRMBG0EhAQ=`,q:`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wBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEmASChETD9MMpgrkCOkH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AHtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALv/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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`},Zd={t:`AACFAAsBkAEVApoCIAOlAyoEsAQ1BboFQAbFBkoH0AdVCNoIXwnlCWoK7wp1C/oLfwwEDYoNDw6UDhoPnw8kEKoQLxE=`,q:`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`},Qd={t:`AACFAAsBkAEVApsCIAOlAysEsAQ1BbsFQAbFBksH0AdVCNsIYAnlCWsK8Ap1C/sLgAwFDYsNEA6VDhsPoA8lEKsQMBG1ETsSwBJFE8sTUBTVFFsV4BU=`,q:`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Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/Uj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+AQABAAAAAAAAAAAAAAAAAP///////////P/8//7/AAD//wAAAgACAAIAAQAAAAAAAAACAAMAAQAAAAAA////////AAACAAIAAwADAAMAAwADAAMABAAQDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAODgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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`},$d={t:`AACFAAoBkAEVApoCHwOlAyoErwQ0BboFPwbEBkkHzwdUCNkIXgnjCWkK7go=`,q:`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`},ef={t:`6v8MAC0ATgBwAJEAsgDUAPUAFgE4AVkBegGcAb0B3gEAAiECQgJkAoUCpgLIAukCCgMsA00DbgOQA7ED0gP0AxUENgRYBHkEmgS8BN0E/gQgBUEFYgWEBaUFxgXdBegF8wX+BQkGFAYfBioGNQZBBkwGVwZiBm0GeAaDBo4GmQalBrAGuwbGBtEG3AbnBvIG/QYJBxQHHwcqBzUHQAdLB1YHYQdtB3gHgweOB5kHugfcB/0HHghACGEIggikCMUI5ggICSkJSglsCY0JrgnQCfEJEgo0ClUKdgqYCrkK2gr8Ch0LPgtgC4ELogvEC+UL+ws=`,q:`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7wXoBgEINAlwCqILtAyXDUYOwg4TD0MPWw9iD1sPSA8lD+8Oow5JDu0Nmw1cDTgNMA1DDWkNnQ3XDRQOug5RDwAQnxDoEMMQJRDZDtsMqQqtCPgGbwUGBPUCmgCBAGUASwA8ADgAOQA9AEIARgBHAEUAPwA4ADAAKAAgABoAGQBgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCcASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAErYS4BE3EBQO0QvJCVUI0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AHcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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`},tf={t:`AAAhAEMAZACFAKcAyADpAAsBLAFNAW8BkAGxAdMB9AEVAjcCWAJ5ApsCvALSAt0C6AL0Av8CCgMVAyADKwM2A0EDTANYA2MDbgN5A4QDjwOaA6UDsAO8A8cD0gPdA+gD8wP+AwkEFAQgBCsENgRBBEwEVwRiBG0EeASEBI8EmgSlBLAEuwTGBNEE3ATzBBQFNQVXBXgFmQW7BdwF/QUfBkAGYQaDBqQGxQbnBggHKQdLB2wHjQevB9AH8QcTCDQIVQh3CJgIuQjbCPEI`,q:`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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`},nf={t:`AABkAMgALAGQAfQBWAK8AiADhAPoA0wEsAQUBXgF`,q:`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`},rf=[`hip`,`hr`,`ch`,`hd`,`lh`,`lp`,`rh`,`rp`,`lf`,`rf`,`lc`,`rc`,`bp`,`bd`,`hold`,`slide`,`gd`,`gn`,`lk`,`rk`,`rd`,`rn`],af=[3,3,3,3,3,3,3,3,5,5,1,1,3,3,1,1,3,3,3,3,3,3],of=af.reduce((e,t,n)=>(e.push(n?e[n-1]+af[n-1]:0),e),[]),sf=af.reduce((e,t)=>e+t,0),cf=rf.flatMap((e,t)=>Array.from({length:af[t]},(t,n)=>[`hr`,`ch`,`hd`].includes(e)||(e===`lf`||e===`rf`)&&n>2)),lf={hip:[0,1,0],hr:[0,0,0],ch:[0,4,0],hd:[0,0,0],lh:[.3,.92,.12],lp:[.4,0,-1],rh:[-.3,.92,.12],rp:[-.4,0,-1],lf:[.16,.096,0,8,0],rf:[-.16,.096,0,-8,0],lc:.35,rc:.35,bp:[0,1,0],bd:[0,1,0],hold:0,slide:0,gd:[.1,-.7,.7],gn:[0,.6,.6],lk:[0,0,0],rk:[0,0,0],rd:[0,0,0],rn:[0,0,0]},uf=class e{t=[];k=[];m=[];bat;glove;constructor(e){let t={...lf};this.bat=e.some(e=>e.bp),this.glove=e.some(e=>e.gd);for(let{t:n,...r}of e){t={...t,...r};let e=new Float64Array(sf);rf.forEach((n,r)=>{let i=t[n];typeof i==`number`?e[of[r]]=i:i.forEach((t,n)=>{e[of[r]+n]=t})}),this.t.push(n),this.k.push(e)}let n=this.k.length;for(let e=0;e<n;e++){let t=new Float64Array(sf);if(e>0&&e<n-1)for(let n=0;n<sf;n++){let r=this.t[e]-this.t[e-1],i=this.t[e+1]-this.t[e],a=(this.k[e][n]-this.k[e-1][n])/r,o=(this.k[e+1][n]-this.k[e][n])/i;if(a*o>0){let e=2*i+r,s=i+2*r;t[n]=(e+s)/(e/a+s/o)}}this.m.push(t)}}static recorded(t){let n=e=>{let t=atob(e),n=new Int16Array(t.length/2);for(let e=0;e<n.length;e++)n[e]=t.charCodeAt(e*2)|t.charCodeAt(e*2+1)<<8;return n},r=Object.create(e.prototype),i=n(t.q),a=Array.from(n(t.t),e=>e/1e3),o=a.length;return r.t=a,r.bat=!0,r.glove=!0,r.k=a.map((e,t)=>{let n=new Float64Array(sf);for(let e=0;e<sf;e++)n[e]=i[e*o+t]/(cf[e]?40:8e3);return n}),r.m=a.map((e,t)=>{let n=new Float64Array(sf),i=Math.max(0,t-1),s=Math.min(o-1,t+1);for(let e=0;e<sf;e++)n[e]=(r.k[s][e]-r.k[i][e])/(a[s]-a[i]);return n}),r}get end(){return this.t[this.t.length-1]}at(e,t=new Float64Array(sf)){let{t:n,k:r,m:i}=this,a=n.length;if(e<=n[0])return t.set(r[0]),t;if(e>=n[a-1])return t.set(r[a-1]),t;let o=0;for(;n[o+1]<e;)o++;let s=n[o+1]-n[o],c=(e-n[o])/s,l=c*c,u=l*c,d=2*u-3*l+1,f=(u-2*l+c)*s,p=-2*u+3*l,m=(u-l)*s;for(let e=0;e<sf;e++)t[e]=d*r[o][e]+f*i[o][e]+p*r[o+1][e]+m*i[o+1][e];return t}},df=(e,t,n,r=new Float64Array(sf))=>{for(let i=0;i<sf;i++)r[i]=e[i]+(t[i]-e[i])*n;return r},ff=Math.PI/180;function pf(e,t={}){let n=(t,n=1)=>[e[of[t]]*n,e[of[t]+1]*n,e[of[t]+2]*n],r=t=>({p:n(t),yaw:e[of[t]+3]*ff,pitch:e[of[t]+4]*ff}),i={hip:n(0),hipR:n(1,ff),chestR:n(2,ff),headR:n(3,ff),lh:{p:n(4),pole:n(5)},rh:{p:n(6),pole:n(7)},lf:r(8),rf:r(9),lc:e[of[10]],rc:e[of[11]]};return t.bat&&(i.bat={p:n(12),d:n(13),hold:e[of[14]],slide:e[of[15]],top:`R`}),t.glove&&(i.lhO={d:n(16),n:n(17)}),i.lk=n(18),i.rk=n(19),i.rhO={d:n(20),n:n(21)},t.mirror?ad(i):i}var mf=Object.fromEntries(rf.map((e,t)=>[e,of[t]]));function hf(e,t,n,r=1){return n.forEach((n,i)=>{let a=mf[t]+i;e[a]+=(n-e[a])*r}),e}var gf=1.765,_f=uf.recorded(ef);_f.at(0);var vf=uf.recorded(tf),yf=uf.recorded(nf),bf=e=>yf.at(Qf(e,yf.end));function xf(e,t,n=0){for(let r of[`hip`,`lh`,`rh`,`lf`,`rf`,`bp`])e[mf[r]]+=t,e[mf[r]+2]+=n;return e}function Sf(e,t=0){let n={};return rf.forEach((r,i)=>{let a=Array.from(e.subarray(of[i],of[i]+af[i]));t&&[`hip`,`lh`,`rh`,`lf`,`rf`,`bp`].includes(r)&&(a[0]+=t),n[r]=af[i]===1?a[0]:a}),n}var Cf=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],wf=Sf(vf.at(.775)),Tf=new uf([...Array.from({length:13},(e,t)=>({t:t*.06,...Sf(vf.at(t*.06))})),{t:.84,...wf,hip:Cf(wf.hip,[.02,-.005,0]),hd:Cf(wf.hd,[-6,8,0])},{t:1.05,hip:Cf(wf.hip,[.01,0,0]),ch:Cf(wf.ch,[2,1,0]),hd:Cf(wf.hd,[-62,18,10])},{t:1.35,hip:Cf(wf.hip,[-.03,.015,0]),hd:Cf(wf.hd,[-96,14,14])},{t:2,hip:Cf(wf.hip,[-.02,.05,.02]),hr:Cf(wf.hr,[6,-8,0]),ch:Cf(wf.ch,[12,-18,6]),hd:Cf(wf.hd,[-40,-4,14]),bp:Cf(wf.bp,[.1,-.16,.02]),bd:[-.55,.8,.12]}]),Ef=.42,Df=Sf(vf.at(0),Ef),Of=[Df.lf[0],.096,Df.lf[2],14,0],kf=Df.rf,Af=[0,0,0],jf=new uf([{t:0,...Df},{t:.45,hip:[0,.88,-.02],hr:[30,16,0],ch:[44,26,0],hd:[70,8,0],bp:[.12,1.12,.32],bd:[-.1,.45,.88],slide:.2,lf:Of,lk:Af,rk:Af,rf:[kf[0]+.06,.12,kf[2]+.03,40,14],lp:[.8,-.6,0],rp:[-.7,-.7,0]},{t:.75,hip:[.02,.83,0],hr:[40,18,0],ch:[56,30,0],hd:[66,14,0],bp:[.2,1.06,.36],bd:[.02,.16,.98],slide:.36,rf:[kf[0]+.08,.13,kf[2]+.04,50,20]},{t:1,hip:[.02,.8,0],hd:[62,24,0],bp:[.2,.98,.38],bd:[.02,.1,.99]},{t:1.12,bp:[.15,.96,.37]},{t:1.5,hip:[.08,.88,0],bp:[.2,.95,.36],bd:[.3,-.3,.9]}]),Mf=new uf([{t:0,hip:[0,.97,0],hr:[0,6,0],ch:[0,12,0],hd:[0,0,0],lh:[.24,.98,.32],rh:[-.24,.98,.3],lf:[.24,.096,.02,12,0],rf:[-.24,.096,-.02,-12,0],gd:[-.15,-.5,.8],gn:[-.55,.45,.5],lp:[.8,-.2,-.6],rp:[-.8,-.2,-.6]},{t:.6,hip:[0,.76,-.1],hr:[0,32,0],ch:[0,50,0],hd:[0,-4,0],lh:[.2,.62,.42],rh:[-.22,.64,.4],lf:[.4,.096,.02,16,0],rf:[-.4,.096,-.02,-16,0],gd:[-.08,-.82,.5],gn:[-.12,.5,.85]}]),Nf=new uf([{t:0,hip:[0,.76,-.05],hr:[0,34,0],ch:[0,56,0],hd:[0,14,0],lh:[.16,.42,.5],rh:[-.2,.5,.45],lf:[.36,.096,.12,16,0],rf:[-.36,.096,-.16,-16,8],lp:[.8,.2,-.6],rp:[-.8,.2,-.6],gd:[0,-.86,.45],gn:[0,.4,.9],rd:[.1,-.6,.8],rn:[.7,.1,.4]},{t:.3,hip:[0,.56,-.12],hr:[0,44,0],ch:[0,74,0],hd:[0,34,0],lh:[.05,.27,.5],rh:[-.16,.36,.5],gd:[-.06,-.86,.42],gn:[-.05,.42,.9],rd:[.3,-.45,.85],rn:[.75,-.55,.1],lc:.1,rc:.15},{t:.42,hip:[0,.6,-.08],ch:[-4,68,0],lh:[.04,.32,.44],rh:[-.06,.4,.42]},{t:.66,hip:[0,.82,.02],hr:[-20,20,0],ch:[-34,24,0],hd:[0,6,0],lh:[-.02,1.08,.3],rh:[-.1,1.1,.26],rc:.7,gd:[-.45,.55,.6],gn:[-.75,.1,-.5],rd:[0,0,0],rn:[0,0,0]}]),Pf=.42,Ff=uf.recorded(Xd),If=new uf([{t:0,hip:[0,.96,0],hr:[0,2,0],ch:[0,0,0],hd:[0,-26,0],lh:[.26,1.1,.34],rh:[-.26,1.08,.32],lf:[.2,.096,.1,10,0],rf:[-.22,.096,-.12,-14,0],gd:[0,.6,.6],gn:[0,.4,.8],lp:[.8,-.7,0],rp:[-.8,-.7,0]},{t:.4,hip:[0,.95,0],ch:[0,-8,0],hd:[0,-40,0],lh:[.12,1.92,.26],rh:[-.14,1.78,.26],gd:[-.1,.95,.12],gn:[-.1,.35,.95],lc:.05,rc:.1},{t:.5,lh:[.1,1.93,.27]},{t:.66,hip:[0,.92,0],ch:[-6,2,0],hd:[0,-14,0],lh:[.06,1.62,.3],rh:[-.08,1.56,.3]},{t:1,hip:[0,.96,0],ch:[-10,6,0],hd:[0,0,0],lh:[.02,1.24,.3],rh:[-.1,1.22,.26],gd:[-.2,.7,.5],gn:[0,.2,-.9]}]),Lf=new uf([{t:0,hip:[0,.95,.08],hr:[0,8,0],ch:[0,14,0],hd:[0,0,0],lh:[.2,1.12,.46],rh:[-.24,1.05,.36],lf:[.2,.096,.12,8,0],rf:[-.14,.096,-.04,-30,0],gd:[-.05,.85,.45],gn:[-.1,-.2,.95],lp:[.8,-.5,0],rp:[-.8,-.4,-.4]},{t:.45,hip:[.06,.6,.55],hr:[-14,18,0],ch:[-22,26,0],hd:[0,-6,0],lh:[.12,1.02,1.2],rh:[-.34,.95,.4],lf:[.12,.096,1.02,0,0],rf:[-.1,.16,-.08,-50,30],gd:[-.08,.75,.6],gn:[-.05,-.35,.9]},{t:.6,lh:[.1,1,1.12]},{t:1.1,hip:[0,.93,.6],hr:[0,8,0],ch:[0,10,0],hd:[0,0,0],lh:[.16,1.2,.9],rh:[-.26,1,.8],rf:[-.2,.096,.35,-16,0],lf:[.16,.096,.85,4,0]}]),Rf=new uf([{t:0,hip:[0,.31,-.13],hr:[0,14,0],ch:[0,26,0],hd:[0,2,0],lh:[.14,.72,.42],rh:[-.4,.36,0],rd:[.15,-1,.1],rn:[.9,.1,.3],lf:[.3,.12,.05,32,14],rf:[-.3,.12,.03,-32,14],gd:[.35,.85,.3],gn:[0,.05,1],lp:[.9,-.4,0],rp:[-.9,.1,-.4],rc:.62,lc:.1},{t:.5,hip:[0,.35,-.15],ch:[0,31,0],lh:[.08,.68,.52],rh:[-.42,.4,-.02],rf:[-.32,.13,-.04,-34,18]}]),zf=new uf([{t:0,hip:[0,.35,-.15],hr:[0,14,0],ch:[0,31,0],hd:[0,0,0],lh:[.08,.76,.5],rh:[-.24,.55,.12],lf:[.3,.12,.05,32,14],rf:[-.32,.13,-.04,-34,18],gd:[.35,.85,.3],gn:[0,.05,1],lp:[.9,-.4,0],rp:[-.9,.1,-.4]},{t:.22,hip:[0,.68,.02],hr:[-40,14,0],ch:[-60,18,0],lh:[-.02,1.1,.26],rh:[-.12,1.12,.2],lf:[.12,.16,.26,-10,10],rf:[-.14,.1,-.04,-60,6]},{t:.36,hip:[0,.86,.1],hr:[-58,8,2],ch:[-88,6,-6],lh:[0,1.38,.5],lp:[.1,.4,.6],rh:[-.18,1.5,-.24],rp:[-.7,.4,-.6],lf:[.05,.14,.5,-16,0]}]),Bf=new uf([{t:0,hip:[0,.98,0],ch:[0,6,0],lh:[.26,.94,.16],rh:[-.26,.94,.16],lf:[.22,.096,0,14,0],rf:[-.22,.096,0,-14,0]},{t:.6,hip:[0,.76,-.16],hr:[0,26,0],ch:[0,40,0],hd:[0,6,0],lh:[.3,.66,.24],rh:[-.3,.66,.24],lp:[.9,0,-.5],rp:[-.9,0,-.5],lf:[.34,.096,.08,22,0],rf:[-.34,.096,-.1,-22,0]}]),Vf=new uf([{t:0,hip:[0,.8,-.12],hr:[0,22,0],ch:[0,34,0],lh:[.3,.7,.24],rh:[-.3,.7,.24],lf:[.32,.096,.08,20,0],rf:[-.32,.096,-.1,-20,0],lp:[.9,0,-.5],rp:[-.9,0,-.5]},{t:.25,hip:[0,.94,0],hr:[-12,6,0],ch:[-24,8,0],hd:[0,0,0],lh:[.28,1,.24],rh:[-.3,1.5,.1],rc:1,rp:[-.9,-.2,-.4]},{t:.42,hr:[6,8,0],ch:[14,12,0],rh:[-.24,1.46,.52],rp:[-.8,-.6,0]},{t:.6,hr:[-6,4,0],ch:[-14,6,0],rh:[-.34,1.2,.18],rp:[-.7,-.1,-.8]},{t:1,hip:[0,.98,0],hr:[0,2,0],ch:[0,4,0],rh:[-.28,.95,.12],lh:[.28,.93,.12],rc:.4}]),Hf=new uf([{t:0,hip:[0,.98,0],ch:[0,6,0],lh:[.3,.95,.14],rh:[-.3,.95,.14],lf:[.2,.096,.06,14,0],rf:[-.2,.096,-.04,-14,0],rc:.6},{t:.24,hip:[0,.97,0],ch:[-10,2,0],hd:[0,-2,0],lh:[.1,1.1,.35],lp:[.8,-.8,-.3],gd:[.25,.85,.35],gn:[-.95,.2,.05],rh:[-.3,1.2,.3],rp:[-.9,-.5,-.4],rc:.8},{t:.4,hip:[0,.93,0],ch:[8,12,0],hd:[0,6,0],lh:[.1,1.11,.37],rh:[.02,1.18,.41]},{t:.58,hip:[0,.95,0],ch:[-6,6,0],lh:[.11,1.11,.36],rh:[-.24,1.2,.34]},{t:.72,hip:[0,.92,0],ch:[8,13,0],hd:[2,8,0],lh:[.1,1.1,.37],rh:[.02,1.17,.41]},{t:.95,hip:[0,.94,0],ch:[4,10,0]},{t:1.45,hip:[0,.97,0],hr:[0,3,0],ch:[0,6,0],hd:[14,0,0],rh:[-.3,.94,.14],rp:[-.8,-.2,-.8],lh:[.3,.95,.14],gd:[.1,-.9,.3],gn:[-.4,.2,.8],lf:[.18,.096,.06,14,0],rf:[-.18,.096,-.04,-14,0]}]),Uf=new uf([{t:0,hip:[0,.95,0],ch:[0,4,0],lh:[.32,.93,.14],rh:[-.32,.93,.14],lf:[.34,.096,.16,34,0],rf:[-.3,.096,-.1,-24,0],lc:.7,rc:.8},{t:.28,hip:[.02,.87,0],ch:[12,14,0],hd:[4,0,0],rh:[-.24,1.02,.32],rp:[-.8,-.6,-.2],lh:[.34,.98,.16],lp:[.9,0,-.5],lc:1,rc:1},{t:.5,hip:[-.04,.9,0],ch:[-7,-14,4],hd:[-8,16,0],rh:[-.4,1.62,.28],rp:[-.9,-.6,0],lh:[.44,.94,.12]},{t:.72,hip:[-.03,.88,0],ch:[-1,-8,3],rh:[-.36,1.44,.36]},{t:.92,hip:[-.04,.9,0],ch:[-7,-14,4],rh:[-.4,1.62,.28]},{t:1.4,hip:[-.04,.905,0],ch:[-5,-10,4],hd:[-5,14,0],rh:[-.4,1.56,.3],lh:[.42,.93,.13]}]),Wf=new uf([{t:0,hip:[0,.98,0],ch:[2,4,0],lh:[.28,.9,.12],rh:[-.28,.9,.12],lf:[.17,.096,.06,12,0],rf:[-.17,.096,-.04,-12,0]},{t:.8,hip:[0,.965,-.02],ch:[18,3,0],hd:[36,8,0],lh:[.27,.86,.16],rh:[-.27,.86,.16]}]),Gf=new uf([{t:0,hip:[0,.98,0],ch:[0,4,0],lh:[.28,.98,.16],rh:[-.28,1.05,.2],rp:[-.8,-.6,0],lf:[.17,.096,.1,6,0],rf:[-.17,.096,-.06,-8,0],rc:.1},{t:.16,ch:[-14,-2,0],rh:[-.3,1.72,.12]},{t:.3,hip:[0,.99,.04],ch:[18,8,0],rh:[-.03,1.72,.5]},{t:.42,rh:[.02,1.5,.48]},{t:.75,hip:[0,.98,0],ch:[0,4,0],rh:[-.28,1,.2]}]),Kf=new uf([{t:0,hip:[0,.84,-.06],hr:[0,16,0],ch:[0,28,0],lh:[.12,1.1,.4],rh:[-.12,1.1,.4],lf:[.3,.096,.04,16,0],rf:[-.3,.096,-.04,-16,0],lp:[.9,-.2,-.2],rp:[-.9,-.2,-.2],lc:0,rc:0},{t:.22,lh:[.72,1.12,.26],rh:[-.72,1.12,.26],ch:[0,24,0]},{t:.7,lh:[.73,1.1,.24],rh:[-.73,1.1,.24]},{t:1.1,hip:[0,.98,0],hr:[0,2,0],ch:[0,4,0],lh:[.28,.93,.12],rh:[-.28,.93,.12]}]),qf=new uf([{t:0,hip:[0,.84,-.04],hr:[0,24,0],ch:[0,36,0],hd:[0,-4,0],lh:[.24,.72,.34],rh:[-.24,.72,.34],lf:[.4,.096,0,14,0],rf:[-.4,.096,0,-14,0],lp:[.8,0,-.6],rp:[-.8,0,-.6],lc:.2,rc:.2}]),Jf=new uf([{t:0,hip:[0,.86,0],hr:[0,6,0],ch:[0,10,0],hd:[0,0,0],lh:[.3,1.1,.2],rh:[-.3,1.1,-.1],lf:[.1,.3,.5,0,0],rf:[-.1,.3,-.3,0,40]},{t:.22,hip:[-.05,.3,-.25],hr:[-22,-38,-14],ch:[-20,-34,-8],hd:[0,10,0],lh:[.44,.75,-.35],rh:[-.42,.55,-.7],lf:[.1,.26,.55,0,-30],rf:[.08,.13,-.02,-70,20]},{t:.5,hip:[-.05,.17,-.3],hr:[-26,-52,-14],ch:[-24,-46,-8],hd:[0,14,0],lh:[.5,.62,-.4],rh:[-.42,.22,-.78],lf:[.1,.2,.6,0,-34],rf:[.1,.1,.02,-80,20]},{t:.95,hip:[-.05,.17,-.3]},{t:1.5,hip:[0,.92,.1],hr:[0,4,0],ch:[0,8,0],hd:[0,0,0],lh:[.28,.95,.25],rh:[-.28,.95,.25],lf:[.14,.096,.2,0,0],rf:[-.16,.096,0,0,0]}]),Yf=e=>{let t=mf.hd,n=(e,t)=>t*Math.tanh(e/t);for(let r of e.k){r[t]=n(r[t],26),r[t+1]=3+n(r[t+1]-3,8),r[t+2]=n(r[t+2],5);for(let e of[`lk`,`rk`])r.fill(0,mf[e],mf[e]+3)}return e},Xf=[Zd,Qd,$d].map(e=>Yf(uf.recorded(e))),Zf=Xf.map(e=>{let t=new Float64Array(sf);for(let n of e.k)for(let r=0;r<sf;r++)t[r]+=n[r]/e.k.length;return t}),Qf=(e,t)=>{let n=e-2*t*Math.floor(e/(2*t)),r=(n<t?n:2*t-n)/t,i=.12;return t*(r<i?i*.5+r*r/(2*i):r>.88?1-i*.5-(1-r)*(1-r)/(2*i):r)};function $f(e,t=0){let n=Xf[Math.floor(t*7.31)%3];return n.at(Qf(e+t*11,n.end))}function ep(e,t,n,r){if(r<=0)return e;let i=(Math.floor(n*7.31)+1)%3,a=Xf[i].at(Qf(t*.9+n*17,Xf[i].end)),o=Zf[i];for(let[t,n]of tp)for(let i=of[t];i<of[t]+3;i++)e[i]+=(a[i]-o[i])*n*r;return e}var tp=[[0,.8],[1,.8],[2,.8],[3,.35],[4,.8],[6,.8]],np=new uf([{t:0,hip:[0,.86,0],hr:[0,10,0],ch:[0,14,0],hd:[0,-6,0],lh:[.36,1.18,.34],rh:[-.34,1.26,.36],lp:[.9,-.5,0],rp:[-.9,-.5,0],lf:[.18,.096,.02,8,0],rf:[-.18,.096,-.02,-8,0],lc:.9,rc:.9},{t:.24,hip:[0,1.28,0],hr:[0,0,0],ch:[0,-4,0],hd:[0,-12,0],lh:[.42,2.12,.16],rh:[-.3,2.35,.1],lf:[.17,.33,-.06,6,40],rf:[-.17,.33,-.1,-6,40]},{t:.48,hip:[0,.86,0],hr:[0,10,0],ch:[0,14,0],hd:[0,-6,0],lh:[.36,1.18,.34],rh:[-.34,1.26,.36],lf:[.18,.096,.02,8,0],rf:[-.18,.096,-.02,-8,0]}]),rp=new uf([{t:0,hip:[0,.98,0],ch:[0,0,0],hd:[0,-6,0],lh:[.3,1,.1],rh:[-.4,2.1,.12],rp:[-.9,-.4,0],rc:1}]),ip=[qd,Jd,Yd].map(e=>uf.recorded(e)),ap=[Kd.walk,Kd.jog,Kd.dash],op=(e,t,n)=>{if(e<=t[0])return n[0];for(let r=1;r<t.length;r++)if(e<t[r])return n[r-1]+(n[r]-n[r-1])*(e-t[r-1])/(t[r]-t[r-1]);return n[n.length-1]},sp=e=>op(e,[0,1.4,1.9,2.8,3.65,4.5,9],[1.15,1.6,1.8,2.45,2.85,3.25,4.5]);function cp(e,t,n=new Float64Array(sf)){let r=e-Math.floor(e),i=(e,n)=>{let r=Math.max(0,Math.min(1,(t-e)/(n-e)));return r*r*(3-2*r)},a=i(1.8,2.8),o=i(3.6,4.6),s=i(4.4,8);ip[a<1?0:1].at(r,n);let c=ap[a<1?0:1];a>0&&a<1&&(df(n,ip[1].at(r),a,n),c+=(ap[1]-c)*a),o>0&&(df(n,ip[2].at(r),o,n),c+=(ap[2]-c)*o);let l=sp(t)/c,u=n[of[0]+2];for(let e of[8,9])n[of[e]+2]=u+(n[of[e]+2]-u)*l,n[of[e]+1]=.096+(n[of[e]+1]-.096)*(1+.22*s);for(let e of[4,6])n[of[e]+2]=u+.06*s+(n[of[e]+2]-u)*(1+.2*s);return n[of[0]+1]-=.02*s,n[of[1]+1]+=4*s,n[of[2]+1]+=9*s,n[of[3]+1]+=3*s,n}var lp=60,up=9.81,dp=Math.PI/180,fp=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),pp=(e,t,n)=>{let r=fp((n-e)/(t-e));return r*r*(3-2*r)},mp=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),hp=(e,t,n)=>{let r=mp(e,t)||1;return[e[0]+(t[0]-e[0])/r*n,e[1]+(t[1]-e[1])/r*n]},gp=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),_p=e=>[(e.x-300)/t,(e.y-480)/t],vp=41.5;function yp(e){let t=e*0x9e3779b1>>>0;return t^=t>>>15,t=Math.imul(t,0x85ebca77)>>>0,t^=t>>>13,t=Math.imul(t,0xc2b2ae3d)>>>0,((t^t>>>16)>>>0)/4294967296}var bp=class{segs=[];fly(e,t,n){return this.segs.push({t0:e,t1:t,at:n}),t}hold(e,t,n,r){this.segs.push({t0:e,t1:t,held:{key:n,hand:r}})}toss(e,t,n,r){let i=Math.hypot(n[0]-t[0],n[2]-t[2])/r;return this.fly(e,e+i,r=>{let a=r-e,o=a/i;return[t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o+up/2*a*(i-a),t[2]+(n[2]-t[2])*o]})}at(e){for(let t=this.segs.length-1;t>=0;t--){let n=this.segs[t];if(e>=n.t0)return e>n.t1&&t===this.segs.length-1&&!n.held&&n.t1<900?{p:n.at(n.t1)}:n.held?{held:n.held}:{p:n.at(Math.min(e,n.t1))}}return{}}},xp=class{key;id;start;ways=[];acts=[];idle;seed=0;face=()=>null;faceH=0;hide=[];s;aside=null;mood=e=>{let t=0;for(let n of this.acts)(n.clip===Uf||n.clip===Gf)&&(t=Math.max(t,pp(n.t0+.05,n.t0+.4,e)*(1-pp(n.t1-.2,n.t1+.5,e))));return[t*.9,(1-t)*(this.key===`B`||this.key===`P`||this.key===`C`?.5:.2),this.dirt]};dirt=0;mirror=!1;bat=!1;glove=!1;carry=!1;constructor(e,t,n,r){this.key=e,this.id=t,this.start=n,this.idle=r,this.seed=yp(e.charCodeAt(0)*7+e.length*3+n[0]*11+n[1]*5),this.ways.push({t:0,p:n})}go(e,t,n){let r=this.ways[this.ways.length-1];return e>r.t&&this.ways.push({t:e,p:r.p}),this.ways.push({t:Math.max(n,this.ways[this.ways.length-1].t+.05),p:t}),this}run(e,t,n){let r=this.ways[this.ways.length-1],i=Math.max(e,r.t)+mp(r.p,t)/n;return this.go(e,t,i),i}get end(){return this.ways[this.ways.length-1].p}act(e){return this.acts.push(e),this.acts.sort((e,t)=>e.t0-t.t0),this}bake(e){let t=Math.ceil(e*lp)+2,n=new Float32Array(t),r=new Float32Array(t),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t),s=this.ways,c=0;for(let e=0;e<t;e++){let t=e/lp;for(;c<s.length-2&&s[c+1].t<=t;)c++;let i=s[c],a=s[c+1]??i,o=a===i?0:fp((t-i.t)/(a.t-i.t));n[e]=i.p[0]+(a.p[0]-i.p[0])*o,r[e]=i.p[1]+(a.p[1]-i.p[1])*o}let l=(e,n)=>{let r=e.slice(),i=0,a=e=>r[Math.max(0,Math.min(t-1,e))];for(let e=-n;e<=n;e++)i+=a(e);for(let r=0;r<t;r++)e[r]=i/(2*n+1),i+=a(r+n+1)-a(r-n)};if(s.length>1)for(let e of[n,r])l(e,11),l(e,11);let u=Math.sin(this.faceH),d=Math.cos(this.faceH),f=yp(this.key.charCodeAt(0)*31+this.key.length+this.id.length)*3,p=0;for(let e=0;e<t;e++){let s=Math.min(t-1,e+1),c=Math.max(0,e-1),l=(n[s]-n[c])*lp/(s-c||1),m=(r[s]-r[c])*lp/(s-c||1),h=Math.hypot(l,m);i[e]=h;let g=u,_=d;if(h>1.1)g=l/h,_=m/h;else{let t=this.face(e/lp);if(t){let i=Math.hypot(t[0]-n[e],t[1]-r[e]);i>.6&&(g=(t[0]-n[e])/i,_=(t[1]-r[e])/i)}}let v=Math.atan2(u,d),y=Math.atan2(g,_)-v;y=Math.atan2(Math.sin(y),Math.cos(y)),e===0?v+=y:(p=fp(p+(y*196-p*28)/lp,-8,8),v+=p/lp),u=Math.sin(v),d=Math.cos(v),o[e]=v,f+=h/lp/sp(h),a[e]=f}this.s={x:n,z:r,v:i,ph:a,h:o,n:t}}g(e,t){let n=fp(t*lp,0,this.s.n-1.001),r=Math.floor(n);return e[r]+(e[r+1]-e[r])*(n-r)}ang(e){let t=fp(e*lp,0,this.s.n-1.001),n=Math.floor(t),r=this.s.h[n],i=this.s.h[n+1]-r;return i=Math.atan2(Math.sin(i),Math.cos(i)),r+i*(t-n)}pos(e){return[this.g(this.s.x,e),this.g(this.s.z,e)]}pose0(e){let t=this.idle(e,this.seed).slice();return this.bat?t:ep(t,e,this.seed,.7)}static shiftOf(e,t){let n=e.at(t);return[n[mf.hip],n[mf.hip+2]]}frame(e){let t=this.g(this.s.x,e),n=this.g(this.s.z,e),r=this.ang(e),i=this.g(this.s.v,e),a=pp(.25,1.1,i),o=a<1?this.pose0(e):cp(this.g(this.s.ph,e),i);a>0&&a<1&&(o=df(o,cp(this.g(this.s.ph,e),i),a,o));let s=!1;for(let i of this.acts){if(e<i.t0)break;let a=i.face??r,c=i.shift,l=i.out??.2,u=i.t1-l;if(c&&e>u){let r=this.mirror?-c[0]:c[0],i=1-pp(0,6,mp(this.pos(e),this.pos(u)));t+=(Math.sin(a)*c[1]+Math.cos(a)*r)*i,n+=(Math.cos(a)*c[1]-Math.sin(a)*r)*i}if(e>=i.t1)continue;let d=i.in??.15,f=Math.min(d>0?pp(i.t0,i.t0+d,e):1,l>0?1-pp(i.t1-l,i.t1,e):1),p=(i.from??0)+(e-i.t0)*(i.rate??1);i.loop&&(p%=i.loop);let m=i.clip.at(p);if(i.edit?.(m,e),c&&e>u)for(let e of[`hip`,`lh`,`rh`,`lf`,`rf`,`bp`])m[mf[e]]-=c[0],m[mf[e]+2]-=c[1];if(i.bat&&o[mf.hold]<.01)for(let e of[`bp`,`bd`])for(let t=0;t<3;t++)o[mf[e]+t]=m[mf[e]+t];o=df(o,m,f);let h=a-r;h=Math.atan2(Math.sin(h),Math.cos(h)),r+=h*f,i.bat&&(f>.02||e<u)&&(s=!0)}return this.aside&&(t+=this.g(this.aside.x,e),n+=this.g(this.aside.z,e)),{x:t,z:n,y:Ad(t,n),h:r,vec:o,bat:s||this.carry||this.bat&&!this.acts.some(e=>e.bat),glove:this.glove,visible:!this.hide.some(([t,n])=>e>=t&&e<n)}}},Sp={p:[-6.7,2.8,-54.5],l:[1,.9,0],fov:4.4,near:24},Cp={p:[0,24.9,46],l:[0,0,-34],fov:49,near:7};function wp(e,t,n,r,i=.32){let a=Math.ceil((n-t)*lp)+2,o=new Float32Array(a*4),s=[0,0,0,0],c=r(t),l=[...c.l,c.w];for(let e=0;e<a;e++){let n=r(t+e/lp),a=[...n.l,n.w];for(let t=0;t<4;t++){let n=2/(t===3?i*1.8:i),r=l[t]-a[t],c=Math.exp(-n/lp),u=(s[t]+n*r)/lp;s[t]=(s[t]-n*u)*c,l[t]=a[t]+(r+u)*c,o[e*4+t]=l[t]}}return n=>{let r=fp((n-t)*lp,0,a-1.001),i=Math.floor(r),s=r-i,c=e=>o[i*4+e]+(o[i*4+4+e]-o[i*4+e])*s,l=[c(0),c(1),c(2)],u=Math.hypot(l[0]-e[0],l[1]-e[1],l[2]-e[2]);return{p:e,l,fov:2*Math.atan(c(3)/2/u)/dp}}}var Tp=(e,t)=>$f(e,t),Ep=e=>{let t=e.at(0);return()=>t},$=kd.map(([e,t])=>[e,t]),Dp=(e,t=3.6)=>hp($[e],$[e+1],t);function Op(e,t=.9,r=[]){let i=!!r[0]&&!r[1]&&e.det?.fielder!==`1B`,a=n(e.park),o={};for(let n of[`P`,`C`,`1B`,`2B`,`3B`,`SS`,`LF`,`CF`,`RF`]){let r=_p(a[n]);n===`C`&&(r=[0,1.35]),n===`P`&&(r=[0,Od]),e.infieldIn&&[`1B`,`2B`,`3B`,`SS`].includes(n)&&(r=hp(r,[0,0],9)),n===`1B`&&i&&(r=[Dd-1.15,-Dd-.35]);let s=yp(e.seed*7+n.length*31+n.charCodeAt(0)),c=e=>Mf.at(pp(t-.5,t+.35,e+s*.3)*.6),l=n===`LF`||n===`CF`||n===`RF`,u=new xp(n,e.field[n],r,n===`P`?Ep(_f):n===`C`?e=>Rf.at(pp(.6,1.3,e)*.5):e=>{let t=c(e);return l?df(Mf.at(0),t,.55):t});u.faceH=gp(r,n===`1B`&&i?[0,Od]:[0,0]),u.glove=!0,u.mirror=n!==`C`&&!!e.field[n]&&e.hand(e.field[n]).throws===`L`,n===`P`&&(u.faceH=0),n===`C`&&(u.faceH=Math.PI),o[n]=u}return o}function kp(){let e=(e,t,n,r)=>{let i=new xp(e,``,t,r);return i.faceH=gp(t,n),i},t=e=>Bf.at(pp(.7,1.3,e)*.6),n=e=>Bf.at(pp(.9,1.4,e)*.38);return[e(`UH`,[.32,2.35],[.1,-10],t),e(`U1`,[Dd+4.6,-Dd-3.2],[0,-8],n),e(`U2`,[7.5,-2*Dd-5.5],[0,0],n),e(`U3`,[-Dd-4.6,-Dd-3.2],[0,-8],n)]}function Ap(){let e=(e,t)=>df($f(e,t),Mf.at(.6),.2);return[[21.6,-13.4],[-21.6,-13.4]].map((t,n)=>{let r=new xp(`X`+(n?3:1),`coach`+(n?3:1),t,e);return r.faceH=gp(t,[0,-12]),r})}function jp(e,t,n){let r=[e[0]-.27,e[1]],i=gp(r,t),a=Math.sin(i),o=Math.cos(i),s=n?-.18:.18;return[r[0]+a*.15+o*s,r[1]+o*.15-a*s]}function Mp(e,t){return hp(hp($[e%4],$[e-1],-.62),t,.3)}var Np=gf,Pp=(()=>{let e=_f.at(Np),t=mf.rh,n=mf.rd;return[e[t]+e[n]*.1,e[t+1]+e[n+1]*.1,e[t+2]+e[n+2]*.1]})(),Fp=e=>[e?-Pp[0]:Pp[0],Pp[1]+Ad(0,Od),Od+Pp[2]],Ip=e=>[e[0],e[2]];function Lp(e,t,n,r=.2){let i=n?-1:1;e.C.start=[i*r,1.38],e.C.ways=[{t:0,p:e.C.start}],t[0].start=[i*.62,2.35],t[0].ways=[{t:0,p:t[0].start}]}var Rp=e=>t=>{let n=Math.sin(t*.13)*.05;return{p:[e*.02+n,1.72,4.7],l:[e*.12+.24+n*.5,.96,0],fov:39,near:.6}};function zp(e,t,n,r=!1){let i=Op(e,-9,t),a=new bp,o=[...Object.values(i),...kp(),...Ap()];if(a.hold(0,9e9,`P`,`glove`),t.forEach((e,t)=>{if(!e)return;let n=new xp(`R`+(t+1),e,Dp(t+1,1.2),Ep(qf));n.faceH=gp($[t+1],[0,Od]),n.idle=(e,t)=>df($f(e,t),qf.at(0),.35),o.push(n)}),n){let t=Hp(e,n);t.idle=e=>bf(e),t.bat=!0,o.push(t);let a=o.find(e=>e.key===`UH`);Lp(i,[a],t.mirror,r?.3:.2),r&&(a.start=[t.mirror?-3.4:3.4,3.6],a.ways=[{t:0,p:a.start}])}i.P.idle=Ep(_f);for(let e of o)e.bake(1);return{dur:1e9,actors:o,ball:a,cam:e=>{let t=Math.sin(e*.12)*2.2;return{p:[Cp.p[0]+t,Cp.p[1],Cp.p[2]],l:[Cp.l[0]+t*.25,Cp.l[1],Cp.l[2]],fov:Cp.fov,near:Cp.near}},cutAt:[0],crowd:()=>.34,sounds:[],hit:9e9,result:9e9}}function Bp(e,t){let n=e.after.indexOf(e.batter),r=n>=0||e.scored.includes(e.batter)||e.scored.length>0,i=[`1B`,`2B`,`3B`,`HR`].includes(e.outcome),a=i&&n>=0,o=zp(t,e.after.map(t=>t===e.batter?null:t),null),s=n===0?[Dd-.27,-Dd]:n===1?[0,-2*Dd]:n===2?[-Dd+.27,-Dd]:[2.7,-1.6],c=n<0?[-.16,-1]:[fp(s[0]/34,-.55,.55),-1],l=Math.hypot(c[0],c[1]),u=7.4,d=[s[0]-c[0]/l*u,1.3,s[1]-c[1]/l*u],f=new xp(`B`,e.batter,n<0?s:[s[0]-c[0]/l*.42,s[1]-c[1]/l*.42],n<0&&!r?(e,t)=>df($f(e,t),Wf.at(pp(.2,1.3,e)*.8),.9):Tp);if(f.faceH=gp(f.start,[d[0],d[2]])+.3,f.mirror=t.hand(e.batter).bats===`L`,f.dirt=r?n>=1?.9:.3:.12,n<0&&!r&&(f.mood=()=>[0,.55,.12]),n<0&&e.outcome===`K`&&(f.carry=!0),(i||e.sf||e.outcome===`BB`&&e.scored.length>0)&&f.act({clip:Uf,t0:.15,t1:1e9,in:.2,out:0,edit:(e,t)=>{e[mf.rh+1]+=Math.sin(t*2.1)*.012,e[mf.ch+1]+=Math.sin(t*1.3)*2,a&&(e[mf.lf+1]+=.085*pp(.05,.4,t))}}),a){let e=f.faceH,t=.34*(f.mirror?-1:1),n=.16;f.start=[s[0]-Math.cos(e)*t-Math.sin(e)*n,s[1]+Math.sin(e)*t-Math.cos(e)*n],f.ways[0].p=f.start}f.bake(1);let p=[...o.actors.filter(e=>mp(e.start,f.start)>1.6||e.key===`C`),f];return{...o,actors:p,away:e.top===r,crowd:()=>r?.72:.3,cam:e=>{let t=Math.sin(e*.16)*.14;return{p:[d[0]+t,d[1],d[2]],l:[f.start[0]+t*.1,1,f.start[1]],fov:19.5,near:.8}}}}function Vp(e,t){let n=zp(e,[null,null,null],t),r=n.actors.find(e=>e.key===`P`);return r&&(r.faceH=0),{...n,cam:e=>{let t=Math.sin(e*.11),n=Math.sin(e*.073+1);return{p:[-4.7+t*.35,1.12+n*.1,4.1+t*.15],l:[-1.85+t*.12,2.3+n*.05,-3.2],fov:37}},crowd:()=>.38}}function Hp(e,t,n=`B`){let r=e.hand(t).bats===`L`,i=new xp(n,t,[r?.98:-.98,.04],Ep(vf));return i.mirror=r,i.faceH=r?-Math.PI/2:Math.PI/2,i.bat=!0,i}function Up(e,t){return e.t===`pa`?{...e.note===`ibb`?Qp(e,t):Jp(e,t),away:e.top===([`1B`,`2B`,`3B`,`HR`,`BB`].includes(e.outcome)||e.scored.length>0)}:e.t===`sb`?{...tm(e,t),away:e.top===e.success}:nm(e,t)}function Wp(e,t){let n=.6,r=1/30,i=Math.ceil(t/r)+1,a=Math.ceil(t*lp)+2,o=e=>e.key[0]===`U`?3:e.key[0]===`B`||e.key[0]===`R`?2:1,s=(e,t)=>{let n=e.frame(t*r);if(!n.visible)return null;let i=n.vec[mf.hip]*(e.mirror?-1:1),a=n.vec[mf.hip+2];return[n.x+Math.cos(n.h)*i+Math.sin(n.h)*a,n.z-Math.sin(n.h)*i+Math.cos(n.h)*a]},c=(e,r,i,o)=>{let s=e.aside??={x:new Float32Array(a),z:new Float32Array(a)};for(let e=0;e<a;e++){let a=e/lp,c=pp(i-n,i,a)*(o>t-.1?1:1-pp(o,o+n,a));s.x[e]+=r[0]*c,s.z[e]+=r[1]*c}};for(let t=0;t<2;t++)for(let t=0;t<e.length;t++)for(let n=0;n<t;n++){let a=e[t],l=e[n],u=a.key===`B`&&l.key===`C`||a.key===`C`&&l.key===`B`?.95:.58,d=-1,f=9,p=0;for(let e=0;e<=i;e++){let t=e*r,n=9;if(e<i&&mp(a.pos(t),l.pos(t))<2){let t=s(a,e),r=s(l,e);t&&r&&(n=mp(t,r))}if(n<u){d<0&&(d=e,f=9),n<f&&(f=n,p=e);continue}if(d<0)continue;let m=s(a,p),h=s(l,p),g=Math.min(i-1,p+2),_=Math.max(0,p-2),v=s(a,g)??m,y=s(l,g)??h,b=s(a,_)??m,x=s(l,_)??h,S=[m[0]-h[0],m[1]-h[1]],C=[(v[0]-b[0]-y[0]+x[0])/((g-_)*r),(v[1]-b[1]-y[1]+x[1])/((g-_)*r)],w=Math.hypot(...C),T=w>.6?[-C[1]/w,C[0]/w]:f>.05?[S[0]/f,S[1]/f]:[1,0],E=T[0]*S[0]+T[1]*S[1];E<0&&(T=[-T[0],-T[1]],E=-E);let D=u+.04-E,O=o(a),k=o(l),A=O>k?1:O<k?0:.5;D>0&&(A>0&&c(a,[T[0]*D*A,T[1]*D*A],d*r,e*r),A<1&&c(l,[-T[0]*D*(1-A),-T[1]*D*(1-A)],d*r,e*r)),d=-1}}}function Gp(e){let t=(t,n)=>(r,i)=>{let a=pp(e.result+.25+n,e.result+1.05+n,r);return a<=0?t(r,i):df(t(r,i),$f(r,i),a*.95)};if(e.result<1e8)for(let n of e.actors)(n.glove||n.key[0]===`U`)&&(n.idle=t(n.idle,yp(n.key.charCodeAt(0)*7+n.key.length*3+n.start[0]*11)*.5));for(let t of e.actors)t.bake(e.dur);Wp(e.actors,e.dur);let n=e.shots;return{...e,cutAt:n.map(e=>e.t),cam:e=>{let t=0;for(;t<n.length-1&&n[t+1].t<=e;)t++;return n[t].at(e)}}}function Kp(e,t,n){let r=new Map;return e.forEach((e,i)=>{if(!e)return;let a=new xp(`R`+(i+1),e,Dp(i+1,i===2?2.6:3.4),Ep(qf));a.faceH=gp($[i+1],[0,Od]),a.go(n-.5,Dp(i+1,i===2?4.2:5.2),n+.25),a.face=()=>[0,Od/2],t.push(a),r.set(e,a)}),r}function qp(e,t,n){let r=[],i=n;for(let n=e+1;n<=t;n++){let e=$[n%4];if(n<t){let t=mp(i,e),n=hp(i,e,t*.72),a=+e[0],o=e[1]+Dd,s=Math.hypot(a,o)||1;r.push([n[0]+a/s*2.6,n[1]+o/s*2.6]),r.push(e)}else r.push(e);i=e}return r}function Jp(t,r){let i=e=>yp(r.seed*13+e),a=r.det,o=t.outcome,s=t.note===`bunt`||o===`SH`||o===`FC`,c=Op(r,.9,t.before),l=new bp,u=kp(),d=[...Object.values(c),...u,...Ap()],f=[],p=[{t:0,at:e=>{let t=pp(0,2.6,e);return{...Sp,fov:Sp.fov*(1.03-.03*t)}}}],m=Kp(t.before,d,Np),h=Hp(r,t.batter);d.push(h),Lp(c,u,h.mirror);let g=c.C.start[0],_=c.P.mirror,v=h.mirror?-1:1;c.P.idle=e=>e<Np?_f.at(0):Mf.at(y(e));let y=e=>o===`K`||o===`BB`?.1:.5-.3*pp(Np+1.4,Np+2.4,e),b=36.5+i(1)*4.5,x=Np,S=[`K`,`BB`].includes(o)?2.95:2.7;c.P.act({clip:_f,t0:0,t1:S,in:0,out:.3,shift:xp.shiftOf(_f,S-.15),face:0}),l.hold(0,x,`P`,`throw`);let C=Fp(_),w=o===`K`&&!/looking|루킹/.test(a.text),T=[(i(2)-.5)*.34,.62+i(3)*.5];T=o===`BB`?[v*(.5+i(2)*.12),.6+i(3)*.75]:o===`K`?w?[v*(.16+i(2)*.18),.36+i(3)*.24]:[v*.17,.62+i(3)*.35]:[(i(2)-.5)*.2+.02*v,.8+i(3)*.2];let E=o!==`K`&&o!==`BB`,D=E?-.32:1,O=x+(D-C[2])/b,k=(_?-1:1)*(.08+i(4)*.22)*(i(5)<.35?-1:1),A=E?O:9e9,j=Math.round(b*3.6);l.fly(x,O,e=>{let t=(e-x)/(O-x),n=O-x,r=e-x;return[C[0]+(T[0]-C[0])*t+k*4*t*(1-t)*.35*(1-t*.4),C[1]+(T[1]-C[1])*t+.5*up*.72*r*(n-r),C[2]+(D-C[2])*t]}),f.push({t:x,k:`whoosh`,v:.25});let ee=h.faceH;if(s&&E?h.act({clip:jf,t0:0,t1:A+.35,from:0,rate:1,in:0,out:.22,face:ee,bat:!0,shift:xp.shiftOf(jf,1.25)}):E||w?h.act({clip:vf,t0:O-1+(E?0:.03),t1:E?A+(o===`HR`?1.15:.62):99,in:0,out:E?.34:.2,face:ee,bat:!0,shift:xp.shiftOf(vf,E?1+(o===`HR`?.98:.45):2.2)}):h.act({clip:Tf,t0:O-1,t1:99,in:0,face:ee,bat:!0,shift:xp.shiftOf(Tf,2)}),s&&E){let e=h.acts[0];e.from=0,e.t0=.35,e.rate=1/(A-.35)}h.idle=(e,t)=>{if(e>=O)return $f(e,t);let n=bf(e+r.seed%7);return s&&E&&xf(n,Ef),n},h.bat=!1;let M=h.acts[0];h.acts.unshift({clip:vf,t0:0,t1:M.t0,in:0,out:.001,face:ee,bat:!0,edit:(e,t)=>{e.set(bf(t+r.seed%7)),s&&E&&xf(e,Ef)}}),M.in=.18;let N=(e,t,n,r)=>{hf(e,`lh`,[fp(-t,-.55,.55)+.02,fp(n,.22,1.5)-.12,.5],r)},te={clip:Rf,t0:0,t1:E?A+.5:O+1.3,from:.5,rate:0,in:0,out:.35,face:Math.PI,edit:(e,t)=>{let n=pp(x+.05,O-.02,t);if(N(e,T[0]-g,T[1],n),t>O&&!E){let n=Math.exp(-(t-O)*9)*Math.sin((t-O)*30)*.05;e[mf.lh+2]-=n+.03}}};if(c.C.act(te),!E){if(l.hold(O,99,`C`,`glove`),f.push({t:O,k:`mitt`,v:1}),o===`K`){if(f.push({t:O+.12,k:t.top?`roar`:`groan`,v:.75}),u[0].act({clip:Vf,t0:O+.35,t1:O+1.7,in:.12,out:.3}),t.outRunners.length)return $p(t,{D:c,U:u,RUN:m,ball:l,actors:d,sounds:f,shots:p,plateT:O});let e=O+.95;c.P.act({clip:Hf,t0:e-.12,t1:99,in:.25,face:_?.3:-.3});let n=_?[6.5,1.75,2.5]:[-6.5,1.75,2.5];return(t.outsAfter>=3||i(8)<.6)&&p.push({t:e,at:t=>({p:n,l:[0,1.5,Od+1.5],fov:5.6-.4*pp(e,e+1.8,t)})}),h.run(O+1.3,[h.start[0]*2.6,3.2],1.3),M.t1=O+1.7,M.out=.5,Gp({kmh:j,dur:O+2.7,actors:d,ball:l,shots:p,sounds:f,hit:9e9,result:O+.45,crowd:e=>.3+.5*pp(O,O+.5,e)})}f.push({t:O+.5,k:t.top?`groan`:`applause`,v:.5}),M.t1=O+.95,M.out=.45;let e=O+.75;h.run(e,[v*.2+1.2,-1.3],1.6),h.run(e,$[1],2.9),Zp(t,m,e+.2,2.9);let n=wp([3,15,33],O+.9,e+4,t=>{let n=hp([.5,-.5],$[1],fp((t-e)*2.6,0,26));return{l:[n[0]*.8,.8,n[1]*.8-.8],w:7+fp((t-e)*.9,0,3)}},.5);return p.push({t:O+.95,at:n}),Gp({kmh:j,dur:e+2.9,actors:d,ball:l,shots:p,sounds:f,hit:9e9,result:O+.45,batDrop:{t:e+.05,key:`B`},crowd:()=>t.top?.26:.42})}f.push({t:A,k:s?`bunt`:`crack`,v:o===`HR`?1.25:1});let P=[T[0],T[1],D],F=a.land?_p(a.land):[0,-30],I=e=>Math.atan2(e[0],-e[1])/dp,ne=e=>Math.hypot(e[0],e[1]),re=(e,t)=>[Math.sin(e*dp)*t,-Math.cos(e*dp)*t],ie=!s&&o===`GO`,ae=o===`FO`;if(ie){let e=_p(n(r.park)[a.fielder]);F=a.fielder===`P`?[.9*(i(9)-.5)*2,Od+2.2]:re(fp(I(e)+(i(9)-.5)*([`1B`,`3B`].includes(a.fielder)?13:7),-41.5,vp),ne(e)-1.5-i(10)*2.5)}else if(ae&&!s){let n=fp(I(F)+(i(9)-.5)*13,-41,41),a=e(r.park,n);F=re(n,fp(ne(F)+(i(10)-(t.sf?.15:.5))*17,24,a-5))}else[`1B`,`2B`,`3B`].includes(o)&&!s&&(F=re(fp(I(F)+(i(9)-.5)*5,-41.5,vp),ne(F)*(.97+i(10)*.04)));let oe=ne(F),L=I(F),R=a.fielder??(Math.abs(L)<13?`CF`:L<0?`LF`:`RF`);s&&o===`1B`&&(R=`3B`);let se=c[R],z,ce=F,le=e=>[P[0]+(F[0]-P[0])*e,P[2]+(F[1]-P[2])*e],ue=(e,t)=>n=>(1-Math.exp(-e*n))/(1-Math.exp(-e*t)),de=(e,t,n)=>P[1]+(n-P[1])*e/t+up/2*e*(t-e);if(o===`HR`){let t=e(r.park,L),n=5+i(11)*5,a=re(L,t+n),o=4.3+i(12)*.6,s=r.park.wall+.6+(n-1.1)*.51,c=ue(.2,o);F=a,l.fly(A,A+o,e=>{let t=e-A,n=le(c(t));return[n[0],de(t,o,s),n[1]]}),z=A+o,ce=re(L,t-2.2)}else if(ae){let e=s?1.6:oe>60?4+i(12)*.7:4.4,t=ue(oe>60?.28:.1,e);l.fly(A,A+e,n=>{let r=n-A,i=le(t(r));return[i[0],de(r,e,s?.5:2.02),i[1]]}),z=A+e}else if(s){let e=o===`1B`?2.2:1.75;l.fly(A,A+e,t=>{let n=t-A,r=1-(1-n/e)**1.7,i=le(r),a=n<.33?P[1]-.5*up*n*n*1.55:Math.abs(Math.sin((n-.33)*13))*.16*Math.exp(-(n-.33)*4);return[i[0],Math.max(.037,a)+Ad(i[0],i[1]),i[1]]}),z=A+e}else if(ie){let e=oe/(23+i(12)*4),t=ue(.35,e),n=.24+i(13)*.14,r=.3+i(14)*.05;l.fly(A,A+e,e=>{let i=e-A,a=le(t(i)),o;if(i<n)o=P[1]*(1-i/n)+2.4*i*(n-i);else{let e=i-n,t=r,a=.5;for(;e>t;)e-=t,t*=.8,a*=.52;o=4*a*(e/t)*(1-e/t)}return[a[0],Math.max(.037,o)+Ad(a[0],a[1]),a[1]]}),z=A+e}else{let t=o!==`1B`,n=t?2.7+i(12)*.5:1.5+i(12)*.35,a=oe/n*.72,s=e(r.park,L),c=[F[0]/oe,F[1]/oe],u=ue(.3,n),d=e=>a*.62/.95*(1-Math.exp(-.95*e)),f=s-.5,p=e=>{let t=oe+d(e);return t<=f?t:f-Math.min(4.2,(t-f)*.32)},m=e=>{let r=e-A;if(r<n){let e=le(u(r));return[e[0],de(r,n,.037),e[1]]}let i=r-n,a=t?.72:.5,o=t?1.35:.75,s=p(i);for(;i>a&&o>.01;)i-=a,a*=.66,o*=.42;return[c[0]*s,.037+(o>.01?4*o*(i/a)*(1-i/a):0),c[1]*s]},h=A+n+.25;for(;h<A+9;h+=.05){let e=m(h);if(e[1]<1&&mp(se.start,Ip(e))-.5<7.4*(h-A-.35))break}z=h,ce=Ip(m(h)),l.fly(A,h,m)}let fe=e=>{let t=l.at(e);if(t.p)return Ip(t.p);let n=t.held&&d.find(e=>e.key===t.held.key);return n?n.end:[0,-20]};for(let e of[...Object.values(c),...u])e.face=e=>e<A+.1?null:fe(e);let pe=(e,t,n)=>{let r=mp(e.end,t),i=fp(r/Math.max(.3,n-A-.32),0,8.2);r>.25&&e.run(Math.max(A+.28,n-r/Math.max(i,3.2)),t,Math.max(i,3.2))},me=z+.75,he=[0,0];if(o===`HR`){let t=se.start,n=re(L,e(r.park,L)-2.4);se.run(A+.4,n,fp(mp(t,n)/3.6,3,7.4));for(let e of[`LF`,`CF`,`RF`])e!==R&&c[e].run(A+.6,hp(c[e].start,n,9),3.4);l.hold(z,99,`X`,`glove`)}else if(ae){let e=hp(F,he,.32);pe(se,e,z-.35),se.act({clip:If,t0:z-.5,t1:z+.95,in:.3,out:.3,face:gp(e,he),edit:s?e=>hf(e,`lh`,[.08,.75,.42]):void 0}),l.hold(z,99,R,`glove`),f.push({t:z,k:`glove`,v:.5})}else{let e=hp(ce,se.start,0),t=fe(z-.15),n=gp(e,ie||s?he:t);pe(se,[ce[0]-Math.sin(n)*.55,ce[1]-Math.cos(n)*.55],z-.12),se.act({clip:Nf,t0:z-.34,t1:z+.42,in:.24,out:.16,face:n}),l.hold(z,99,R,`glove`),f.push({t:z,k:`glove`,v:.45})}let ge=e=>e===1?R===`1B`?`P`:`1B`:e===2?[`SS`,`3B`,`P`,`LF`,`C`].includes(R)?`2B`:`SS`:e===3?R===`3B`?`SS`:`3B`:`C`,_e=(e,t,n,r)=>{let i=c[e],a=i.end,o=c[ge(n)],s=n===0?[0,-.4]:$[n],d=gp(a,s);mp(a,s)/r,i.act({clip:Ff,t0:t-Pf,t1:t+.75,in:.16,out:.3,face:d,shift:xp.shiftOf(Ff,Pf+.6)}),l.hold(t-.34,t,e,`throw`);let p=[a[0]+Math.sin(d)*1-Math.cos(d)*.4,1.86,a[1]+Math.cos(d)*1+Math.sin(d)*.4],m=n===0?[.25,-1]:n===1?jp(s,a,o.mirror):Mp(n,a),h=n===1?1.35:.85,g=[m[0]+Math.sin(gp(m,a))*h,n===1?1.05:1.15,m[1]+Math.cos(gp(m,a))*h],_=l.toss(t,p,g,r);return mp(o.end,m)>.3&&o.run(A+.35,m,fp(mp(o.end,m)/Math.max(.5,_-.45-A-.35),2.6,8)),n===0&&u[0].run(Math.max(A+.4,_-2.2),[2.7,1.5],3),o.act({clip:Lf,t0:_-.45,t1:_+.65,in:.2,out:.25,face:gp(m,a),rate:1,edit:n===1?void 0:e=>{df(e,Mf.at(.12),.55,e),hf(e,`lh`,[.12,1.12,.85],.9)}}),l.hold(_,99,ge(n),`glove`),f.push({t:_,k:`glove`,v:.6}),_},ve=(e,t)=>{(e===1?u[1]:e===2?u[2]:e===3?u[3]:u[0]).act({clip:Vf,t0:t+.12,t1:t+1.5,in:.12,out:.3})},ye=(e,t)=>{(e===1?u[1]:e===2?u[2]:e===3?u[3]:u[0]).act({clip:Kf,t0:t+.1,t1:t+1.2,in:.12,out:.3})},be=7.35+fp((r.speed(t.batter)-50)/30,-1,1)*.55,xe=A+(s?.12:o===`HR`?.75:.34),Se=t.scored.includes(t.batter)?4:t.after.includes(t.batter)?t.after.indexOf(t.batter)+1:0,Ce=(e,t,n,r,i,a=!1)=>{let o=qp(t,n,e.end),s=r;for(let t of o)s=e.run(s,t,i);return a&&e.run(s,hp($[1],hp($[0],$[1],40),5),i*.72),s},we=A+3.4,Te=.45,Ee=9e9,De=e=>{let n=t.before.indexOf(e)+1;return t.scored.includes(e)?{from:n,to:4,out:!1}:t.after.includes(e)?{from:n,to:t.after.indexOf(e)+1,out:!1}:{from:n,to:n+1,out:t.outRunners.includes(e)}};if(o===`HR`){let e=z,n=e+.8,i=n+1.9;Te=1,we=i+3.6,h.run(xe,hp([.6,-.8],$[1],5),2.6),h.run(0,hp($[0],$[1],22),4.6),h.hide=[[n,99]];let a=new xp(`R9`,t.batter,hp($[3],$[0],5.5),Tp);a.hide=[[0,n],[i,99]],a.run(n,[0,0],4.1),d.push(a),a.act({clip:rp,t0:n+.25,t1:n+1.8,in:.35,out:.4,edit:(e,t)=>{let r=cp((t-n)*4.1/sp(4.1),4.1),i=e.slice();e.set(r),hf(e,`rh`,[...i.slice(mf.rh,mf.rh+3)]),hf(e,`rp`,[-.9,-.4,0]),hf(e,`rc`,[1])}});let o=new xp(`R8`,t.batter,hp($[0],$[3],5.4),Tp);o.hide=[[0,i]],d.push(o);let s=o.run(i,[-.1,.05],3.5),g=t.before.filter(e=>!!e);g.forEach(e=>{let r=m.get(e);Ce(r,t.before.indexOf(e)+1,4,A+1.2,5.2),r.hide=[[n,99]]});let _=[...g,...(r.mates??[]).filter(e=>e!==t.batter&&!g.includes(e))].slice(0,4),v=Math.atan2(1.3,2),y=e=>[Math.sin(v)*e,.35+Math.cos(v)*e],b=s;_.forEach((e,t)=>{let n=new xp(`R`+(4+t),e,y(1.75+t*1.05),(e,n)=>df($f(e,n),np.at((e*1.1+t*.17)%.48),.35));n.hide=[[0,i]],n.faceH=v+Math.PI;let r=t%2?.34:-.34;if(n.start=[n.start[0]+Math.cos(v)*r*(t?1.6:.3),n.start[1]-Math.sin(v)*r*(t?1.6:.3)],n.ways=[{t:0,p:n.start}],n.face=e=>e<i?null:Yp(o,e),d.push(n),t===0){let e=y(.72);b=o.run(b,e,2.4)+.1,n.act({clip:Gf,t0:b-.12,t1:b+.65,in:.08,out:.25}),n.act({clip:np,t0:b+.7,t1:99,loop:.48,in:.25}),o.act({clip:Gf,t0:b-.12,t1:b+.65,in:.08,out:.25,face:v})}else n.act({clip:np,t0:i+.1*t,t1:99,loop:.48,in:.2})}),o.act({clip:np,t0:b+.75,t1:99,loop:.48,in:.25,face:v}),_.length||o.act({clip:np,t0:s+.3,t1:99,loop:.48,in:.2,face:0});let x=wp([0,17,33],A+.42,n,t=>{let n=l.at(Math.min(t,e-.02)).p;return{l:[n[0]*.96,fp(n[1]*.74,1.5,60),n[2]*.96],w:24-9*pp(e-1.4,e,t)}},.26);p.push({t:A+.42,at:x});let S=wp([-4.5,1.9,9.5],n,i,e=>{let t=hp(hp($[3],$[0],5.5),[0,0],fp((e-n)*4.1,0,18));return{l:[t[0],1.15,t[1]],w:3.3}},.25);p.push({t:n,at:S});let C=wp([7.6,1.85,-4.6],i,we,e=>({l:[.45,1.12,.75+.35*pp(i,i+1.6,e)],w:3.5-.35*pp(i+1,we,e)}),.4);return p.push({t:i,at:C}),f.push({t:A+.35,k:(t.top,`ooh`),v:.8},{t:e-.7,k:t.top?`groan`:`roar`,v:1.3},{t:i+1.4,k:t.top?`groan`:`cheer`,v:t.top?.3:1}),c.C.run(n-.8,[-3.4,4.2],3.4),u[0].run(n-.8,[-2.6,1.4],2.4),Gp({big:!0,kmh:j,dur:we,actors:d,ball:l,shots:p,sounds:f,hit:A,result:e+.15,batDrop:{t:A+.95,key:`B`,until:n},crowd:t=>.32+.9*pp(A+.8,e+.2,t)})}let Oe=7.1,ke=0;if(ie||s&&!ae){let e=t.outRunners[0];h.run(xe,hp([.4,-.9],$[1],1),4.6);let n=Ce(h,0,1,xe,be,!0);Ee=n;let r=n;s&&R===`1B`||u[1].run(A+.3,[Dd-2.6,-Dd-5.6],4.6);for(let[e,t]of m){let n=De(e);if(n.to===n.from){t.run(A+.4,$[n.from],3.2);continue}let i=Ce(t,n.from,n.to===4?4:n.to,A+.15,Oe);n.out?B(t,i):n.to===4&&t.run(i,[.6,3],5),r=Math.max(r,n.to===4?i:0)}if(me=z+(s?.62:.72),!t.dp&&o===`GO`&&a.fielder!==`1B`&&(me=fp(n-.45-mp(se.end,$[1])/33,me,me+.55)),t.dp||e&&o!==`FC`){let i=Math.min(3,t.before.indexOf(e)+2),a=i===4?0:i,o=_e(R,me,a,29);ke=o,ve(a,o);let s=ge(a),c=o+.58,l=R,u;R=s===`1B`?`1B`:R,u=_e(s,c,1,33),R=l;let d=u+.22-n;d>0&&Xp(h,n,n+d+.12),Ee=Math.max(n,n+d+.12),ve(1,u),r=Math.max(r,u)}else if(o===`FC`){let n=t.before.indexOf(e)+2,i=n===4?0:n,a=_e(R,me,i,30);ve(i,a);let o=m.get(e),s=o.ways[o.ways.length-1].t;s<a+.12&&Xp(o,s,a+.14),r=Math.max(r,a)}else if(o===`1B`)l.segs[l.segs.length-1].t1=99,ye(1,n);else if(a.fielder===`1B`&&!s){let e=se.run(z+.45,hp($[1],se.end,.3),5.4);ve(1,e),n<e+.2&&Xp(h,n,e+.35),Ee=Math.max(n,e+.35)}else{let e=fp(mp(se.end,$[1])/Math.max(.55,n-.42-me),24,37),t=_e(R,me,1,e);ve(1,t),n<t+.18&&(Xp(h,n,t+.3),Ee=t+.3),r=Math.max(r,t)}we=Math.max(r,Ee)+1.5,Te=t.top?.55:t.scored.length?.6:.24,f.push({t:Math.max(Ee,r)+.05,k:(t.top?!t.scored.length:t.scored.length||o===`1B`)?`cheer`:`groan`,v:t.dp?.95:.55})}else if(ae){let e=hp($[0],$[1],21);h.run(xe,e,fp(mp([0,0],e)/Math.max(1.2,z-xe),2.6,be));let n=z;for(let[e,t]of m){let r=De(e),i=r.to>r.from;if(t.run(A+.4,i||!i?hp($[r.from],$[(r.from+1)%4],i?.2:r.from===3?.4:6):$[r.from],3.4),i){let e=Ce(t,r.from,r.to,z+.08,Oe);n=Math.max(n,e),r.to===4&&B(t,e)}else t.run(z+.1,$[r.from],4.2)}if(t.sf||n>z){let e=_e(R,z+1,t.scored.length?0:2,31);t.scored.length&&ye(0,Math.max(e,n)),n=Math.max(n,e)}we=n+1.35,Te=t.top?.5:t.sf?.62:.22,f.push({t:A+.3,k:`ooh`,v:oe>85?.7:.35},{t:z+.08,k:t.top||t.sf?`cheer`:`groan`,v:.6})}else{let e=Math.max(1,Se),n=e===1?Ce(h,0,1,xe,be*.96):Ce(h,0,e,xe,be+.25),r=e===1?n-.4:n;e===1&&(h.run(n,hp($[1],[6,-40],3.4),4.4),h.run(n+1,$[1],2.2));for(let[e,t]of m){let n=De(e);if(n.to===n.from){t.run(A+.3,$[n.from],3);continue}let i=Ce(t,n.from,n.to,A+.12,7.449999999999999);n.out&&B(t,i),r=Math.max(r,i),n.to===4&&t.run(i,[.8,4],4.6)}let i=e>=3?3:2,a=_e(R,z+.85,i,32);if(e>=2){(Math.abs(a-n)<1.4||e===3)&&B(h,Math.max(n,0)),a<n+.15&&n+.25-a,ye(e,Math.max(n,a));let t=c[ge(e)],r=$[e%4];t.run(Math.max(n,a)+.6,e===3?[r[0]+2.4,r[1]-2.4]:[r[0]+(t.start[0]<0?-3:3),r[1]+1],2.4)}we=Math.max(r,e===1?a-.2:a,z+.8)+1.2,Te=t.top?.2:t.scored.length?.95:.66,f.push({t:A+.25,k:`ooh`,v:.5},{t:A+.95,k:t.top?`groan`:`cheer`,v:t.scored.length?1:.7}),t.scored.length&&!t.top&&f.push({t:r-.2,k:`roar`,v:1})}function B(e,t){e.act({clip:Jf,t0:t-.42,t1:t+1.35,in:.14,out:.25}),f.push({t:t-.3,k:`slide`,v:.5})}let Ae=e=>{let n=null,r=-1;for(let[i,a]of m)if(De(i).to===4&&t.scored.includes(i)){let t=a.ways[a.ways.length-1].t;t>r&&(r=t,n=Yp(a,e))}return n},je=ie||s||ae&&oe<60?[L>0?4:-4,13.5,30]:[0,19,36],Me=t.scored.length&&!ie&&Se<3?z+1.2:9e9;t.scored.length&&ge(0)===`C`&&R!==`C`&&(u[0].ways.some(e=>e.t>A)||u[0].run(A+1,[2.7,1.5],2.6),c.C.ways.some(e=>e.t>A)||c.C.run(A+1,[.9,-1.2],2.6));let V=wp(je,A+(s?.45:.32),we,e=>{let n=l.at(e),r=n.p??(()=>{let t=d.find(e=>e.key===n.held.key),r=t?Yp(t,e):[0,-20];return[r[0],1,r[1]]})(),i=[r[0],fp(r[1]*.75,.9,40),r[2]],a=ie||s?14-7.4*pp(z+.2,z+1.5,e):ae?19-9*pp(z-1.2,z+.1,e):20-8.5*pp(z-1.1,z+.1,e),o=Yp(h,e);if((ie||s)&&e>z+.3){let t=pp(z+.3,z+1.1,e),n=[$[1][0]*.94,$[1][1]*.97];if(ke){let t=pp(ke+.28,ke+.75,e);n=[n[0]*t,-2*Dd+.6+(n[1]+2*Dd-.6)*t]}i[0]+=(n[0]-i[0])*t*.92,i[2]+=(n[1]-i[2])*t*.92,i[1]=1}if(!ie&&!s&&!ae&&e>z+.4){let t=pp(z+.4,z+1.5,e),n=(e>Me?Ae(e):null)??o;i[0]+=(n[0]-i[0])*t*.8,i[2]+=(n[1]-i[2])*t*.8,i[1]=1,a=11.5-2*t}if(ae&&t.scored.length&&e>z+.5){let t=pp(z+.5,z+1.6,e);i[0]*=1-t*.92,i[2]=i[2]*(1-t)-3*t,i[1]=1.2,a=10-2*t}return{l:i,w:a}},.3);return p.push({t:A+(s?.45:.32),at:V}),Gp({kmh:j,dur:we,actors:d,ball:l,shots:p,sounds:f,hit:A,result:Math.min(we-1.15,ie||s?Math.max(Ee,0)+.15:ae?z+.3:Math.min(z,A+2.6)),batDrop:{t:xe+.12,key:`B`},crowd:e=>.3+(Math.max(Te,.58)-.3)*pp(A+.4,A+2,e)})}function Yp(e,t){let n=e.ways,r=0;for(;r<n.length-1&&n[r+1].t<=t;)r++;let i=n[r],a=n[r+1];if(!a)return i.p;let o=fp((t-i.t)/(a.t-i.t));return[i.p[0]+(a.p[0]-i.p[0])*o,i.p[1]+(a.p[1]-i.p[1])*o]}function Xp(e,t,n){let r=e.ways.find((t,n)=>n>0&&mp(t.p,e.ways[n-1].p)>.01),i=r?e.ways[e.ways.indexOf(r)-1].t:0,a=(n-i)/(t-i);if(a>.4)for(let t of e.ways)t.t>i&&(t.t=i+(t.t-i)*a)}function Zp(e,t,n,r){for(let[i,a]of t){let t=e.before.indexOf(i)+1,o=e.scored?.includes(i)?4:e.after.includes(i)?e.after.indexOf(i)+1:t;a.face=()=>null,o>t?a.run(n,$[o%4],r):a.run(n,$[t],2)}}function Qp(e,t){let n=Op(t,9,e.before),r=new bp,i=[...Object.values(n),...kp(),...Ap()],a=Kp(e.before,i,9),o=Hp(t,e.batter);i.push(o),r.hold(0,99,`P`,`glove`),n.C.idle=Tp,o.act({clip:vf,t0:0,t1:.9,from:0,rate:0,in:0,out:.4,face:o.faceH,bat:!0,edit:(e,t)=>e.set(bf(t)),shift:xp.shiftOf(vf,0)}),o.bat=!1,o.idle=Tp;let s=.8;return o.run(s,[1.2,-1.3],1.6),o.run(s,$[1],2.8),Zp(e,a,1,2.8),Gp({dur:4.2,actors:i,ball:r,shots:[{t:0,at:wp([3,15,33],0,5,e=>({l:[2+e*2,.8,-4-e*2],w:13}),.6)}],sounds:[{t:.3,k:`groan`,v:.4}],hit:9e9,result:.6,batDrop:{t:.85,key:`B`},crowd:()=>.3})}function $p(e,t){let n=e.outRunners[0],r=e.before.indexOf(n)+1;return em({...t,id:n,from:r,ok:!1,cheer:e.top})}function em(e){let{D:t,U:n,RUN:r,ball:i,actors:a,sounds:o,shots:s,plateT:c}=e,l=e.from+1,u=$[l%4],d=t.C,f=r.get(e.id);f.ways.length=1;let p=f.run(1.2999999999999998,hp(u,f.start,.35),7.7),m=c+.72,h=l===2?`SS`:l===3?`3B`:`P`,g=t[h],_=d.end,v=gp(_,u);if(d.acts[0].t1=c+.16,d.acts[0].out=.12,l===4)return f.act({clip:Jf,t0:p-.42,t1:p+1.4,in:.14,out:.25}),d.act({clip:Rf,t0:c+.1,t1:p+1.2,from:.4,rate:0,in:.3,face:gp(_,$[3])}),w(p);{let e=d.idle;d.idle=(t,n)=>t<c+.3?e(t,n):Tp(t,n)}d.act({clip:zf,t0:c+.05,t1:m-.1,in:.1,out:.12,face:v,rate:.9}),d.act({clip:Ff,t0:m-.24,t1:m+.8,from:.18,in:.12,out:.3,face:v,shift:xp.shiftOf(Ff,Pf+.65)}),i.segs=i.segs.filter(e=>!(e.held&&e.held.key===`C`)),i.hold(c,m-.3,`C`,`glove`),i.hold(m-.3,m,`C`,`throw`);let y=[_[0]+Math.sin(v)-Math.cos(v)*.4,1.85,_[1]+Math.cos(v)+Math.sin(v)*.4],b=Mp(l,_),x=m+mp([y[0],y[2]],b)/34,S=(e.ok?p+.1:p-.2)-x;(S>0||S<0)&&Xp(f,p,p-S);let C=f.ways[f.ways.length-1].t;i.toss(m,y,[b[0],.62,b[1]],34),i.hold(x,99,h,`glove`),g.run(c-.3,hp(b,g.start,.1),fp(mp(g.start,b)/Math.max(.6,x-.3-c+.3),3,8)),g.act({clip:Nf,t0:x-.3,t1:x+1,from:.02,rate:.35,in:.2,out:.35,face:gp(b,_),edit:(e,t)=>{hf(e,`lh`,[.12+.4*pp(x,x+.2,t),.62-.42*pp(x,x+.2,t),.52-.12*pp(x,x+.2,t)])}}),f.act({clip:Jf,t0:C-.42,t1:C+1.45,in:.14,out:.35}),o.push({t:C-.3,k:`slide`,v:.6},{t:x,k:`glove`,v:.7});for(let e of n)e.face=()=>Ip([b[0],0,b[1]]);return w(Math.max(C,x));function w(t){let r=n[l===2?2:l===3?3:0];r.act({clip:e.ok?Kf:Vf,t0:t+.2,t1:t+1.6,in:.12,out:.3}),l===2&&r.run(c+.1,[3.7,-2*Dd-2.4],4.2);let d=[u[0]+(l===2?.9:0),1.05,u[1]];return s.push({t:c+.55,at:wp([l===3?9:3,9,24],c+.55,t+2.2,e=>{let t=i.at(e).p,n=pp(m,m+.5,e);return{l:[d[0]*n+(t?t[0]*(1-n):0),1,d[2]*n+(t?t[2]*(1-n):-4*(1-n))],w:15-9.8*n}},.2)}),o.push({t:t+.2,k:e.cheer?`cheer`:`groan`,v:.8}),l<4&&(e.ok?(f.idle=Tp,f.face=e=>e>t+1?[0,0]:null,g.run(t+.95,[u[0]-3.2,u[1]+1.2],2.4)):(f.idle=Tp,f.run(t+1.35,hp(u,[16,-8],6),2.4),g.act({clip:Hf,t0:t+1.1,t1:t+2.4,in:.25,out:.3}))),Gp({dur:t+2.3,actors:a,ball:i,shots:s,sounds:o,hit:9e9,result:t+.35,crowd:e=>.32+.45*pp(t,t+.5,e)})}}function tm(e,t){let n=Op(t,.9,e.before),r=new bp,i=kp(),a=[...Object.values(n),...i,...Ap()],o=[],s=[{t:0,at:()=>Sp}],c=Kp(e.before,a,Np),l=n.P.mirror;if(t.batterNow){let e=Hp(t,t.batterNow);e.idle=e=>bf(e),e.bat=!1,e.act({clip:Tf,t0:1.2,t1:99,in:.15,face:e.faceH,bat:!0}),e.acts.unshift({clip:vf,t0:0,t1:1.35,in:0,out:.15,face:e.faceH,bat:!0,edit:(e,t)=>e.set(bf(t))}),a.push(e)}let u=Np+.44,d=Fp(l),f=[.3,1.05];n.P.act({clip:_f,t0:0,t1:2.95,in:0,out:.3,shift:xp.shiftOf(_f,2.8),face:0}),r.hold(0,Np,`P`,`throw`),r.fly(Np,u,e=>{let t=(e-Np)/(u-Np),n=e-Np;return[d[0]+(f[0]-d[0])*t,d[1]+(f[1]-d[1])*t+3.5*n*(u-Np-n),d[2]+(1-d[2])*t]}),r.hold(u,99,`C`,`glove`),o.push({t:u,k:`mitt`}),n.C.act({clip:Rf,t0:0,t1:u+.2,from:.5,rate:0,in:0,out:.15,face:Math.PI,edit:(e,t)=>hf(e,`lh`,[-f[0],f[1]-.12,.5],pp(Np,u,t))}),s.push({t:.95,at:wp([e.from===2?-2:6,13,34],.95,u+.6,()=>({l:[e.from===1?9:-6,.8,e.from===1?-22:-26],w:24}))}),s.splice(1,0);for(let[t,n]of c)if(t!==e.runner&&(n.ways.length=1,e.after.includes(t))){let r=e.after.indexOf(t)+1;r>e.before.indexOf(t)+1?n.run(1.3,$[r],7.4):n.run(u+1,$[r],2.5)}return em({D:n,U:i,RUN:c,ball:r,actors:a,sounds:o,shots:s,plateT:u,id:e.runner,from:e.from,ok:e.success,cheer:e.top?!e.success:e.success})}function nm(e,t){let n=Op(t,99),r=new bp,i=[...Object.values(n),...kp()];r.hold(0,99,`P`,`glove`),Kp(e.after,i,99);let a=3.2,o;if(e.t===`pc`)n.P.start=[-1.6,Od-9],n.P.ways=[{t:0,p:[-1.6,Od-8]}],n.P.id=e.in,n.P.run(0,[0,Od],3.4),n.P.idle=Tp,n.P.faceH=0,o=[{t:0,at:wp([5.5,1.7,-6],0,a,e=>{let t=hp([-1.6,Od-8],[0,Od],fp(e*3.2,0,8.1));return{l:[t[0],1.28,t[1]],w:3.6}},.2)}];else if(e.kind===`ph`){let n=Hp(t,e.in),r=n.mirror?1:-1;n.start=[r*4.5,4.3],n.ways=[{t:0,p:n.start}],n.bat=!1,n.carry=!0,n.idle=Tp;let s=xp.shiftOf(vf,0),c=[r*(.98-s[1]),.04-s[0]],l=n.run(0,c,2.1);n.act({clip:vf,t0:Math.min(2.6,l-.2),t1:99,from:0,rate:0,in:.5,face:n.faceH,bat:!0,edit:(e,t)=>{e.set(bf(t)),xf(e,-s[0],-s[1])}}),i.push(n),o=[{t:0,at:wp([r*-2.6,1.5,-7.5],0,a,e=>{let t=Yp(n,e);return{l:[t[0],1.2,t[1]],w:3.3}},.2)}]}else{let t=e.in,r=e.after.indexOf(t),s=e.kind===`pr`&&r>=0?$[r+1]:Object.values(n).find(e=>e.id===t)?.start??[0,-20],c=[s[0]*.45,2.4,s[1]*.45+2],l=i.find(e=>e.id===t);l&&(l.ways=[{t:0,p:[s[0]*.8,s[1]*.8+3]}],l.start=l.ways[0].p,l.run(0,s,3.6),l.idle=Tp,l.face=()=>[0,0]),o=[{t:0,at:wp(c,0,a,e=>{let t=l?Yp(l,e):s;return{l:[t[0],1.1,t[1]],w:4.4}},.25)}]}return Gp({dur:a,actors:i,ball:r,shots:o,sounds:[{t:.4,k:`applause`,v:.35}],hit:9e9,result:.35,crowd:()=>.34})}var rm=.037,im=72,am=new Zt,om=new Y;function sm(){let e=new ga(1,1);e.rotateX(-Math.PI/2);let t=new ta(e,new Ea({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 vP; varying float vK; void main() { vP = uv * 2. - 1.; vK = instanceColor.r; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; varying float vK; void main() { float a = smoothstep(1., .15, length(vP)); gl_FragColor = vec4(.03, .025, .02, a * a * .62 * vK); }`}),im);return t.setColorAt(0,om.setScalar(1)),t.frustumCulled=!1,t.count=0,t.renderOrder=1,t}var cm=class{o;r;scene=new In;cam=new vo(30,1.6,1,1600);st;bodies=new Map;mats=new Map;used=new Set;play=null;ball;rim;blobs;trail;trailPos;buf;drop=null;dropMesh;topBatting=!0;h=720;hh=720;noise=0;crowdLevel=.3;lastT=0;low;disposed=!1;fans=null;env=null;w=1280;inset={right:0,bottom:0};want={right:0,bottom:0};constructor(e,t){this.o=t,this.low=!!t.low,this.r=new iu({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.toneMapping=4,this.r.toneMappingExposure=.78,this.ball=new ki(new _a(1,16,12),new Oa({color:`#ffffff`,emissive:`#8a8a86`,roughness:.6})),this.ball.castShadow=!0,this.rim=new ki(this.ball.geometry,new di({color:`#1b2030`,transparent:!0,opacity:.5,side:1,depthWrite:!1})),this.blobs=sm(),this.scene.add(this.rim,this.blobs),this.trailPos=new Float32Array(84);let n=new Nr;n.setAttribute(`position`,new gr(this.trailPos,3));let r=new Float32Array(28);for(let e=0;e<14;e++)r[e*2]=r[e*2+1]=1-e/13;n.setAttribute(`a`,new gr(r,1));let i=[];for(let e=0;e<13;e++)i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);n.setIndex(i),this.trail=new ki(n,new Ea({transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute float a; varying float vA; void main() { vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float vA; void main() { gl_FragColor = vec4(1., 1., .96, vA * vA * .62); }`})),this.trail.frustumCulled=!1,this.dropMesh=od(),this.dropMesh.visible=!1,this.scene.add(this.ball,this.trail,this.dropMesh)}async load(){let[e,t]=await Promise.all([Du(),Bd(this.o.park,this.o.home.color,this.o.away.color,this.low,this.o.feet)]);if(this.disposed){t.dispose();return}this.buf=e,this.st=t,this.scene.add(t.group),this.fans=yd(this.r,e,this.o.home.color),t.fans(this.fans);let n=new ys(this.r),r=Hd(this.o.park.roof===`dome`);this.env=n.fromScene(r,.02),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.55,n.dispose(),r.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()})}get ready(){return!!this.st}setBoard(e){this.st.setBoard(e)}cover(e,t,n=!1){this.want={right:e,bottom:t},n&&(this.inset={...this.want})}resize(e,t,n){this.w=e,this.hh=t,this.h=t*n,this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.play&&this.st&&(this.cam.updateProjectionMatrix(),this.r.render(this.scene,this.cam))}material(e,t,n=0){let r=e+(t?`h`:`a`)+n,i=this.mats.get(r);return i||(i=ju(this.buf,e===``?pd:{...fd(t?this.o.home:this.o.away,t,this.o.who(e)),lead:n}),this.mats.set(r,i)),i}body(e){let t=e.key[0]===`U`,n=e.key[0]===`X`,r=n||e.key[0]===`B`||e.key[0]===`R`&&e.key!==`RF`,i=t?!0:r!==this.topBatting,a=t?e.key===`UH`?`umpire`:`baseump`:n?`baseump`:r?`batter`:e.key===`C`?`catcher`:e.mirror?`fielderL`:`fielder`,o=`${e.key}|${e.id}|${a}|${i}|${e.mirror}`,s=this.bodies.get(o);if(!s){let c=new id(a,this.material(e.id,i,r&&!n?e.mirror?-1:1:0));t||(c.scale=this.o.who(e.id).scale);let l=r&&!n?od():null;l&&(c.bat=l,this.scene.add(l)),this.scene.add(c.mesh),s={rig:c,bat:l,key:o},this.bodies.set(o,s)}return this.used.add(o),s}setPlay(e,t){this.play=e,this.topBatting=t,this.used.clear();for(let t of e.actors)this.body(t);for(let[e,t]of this.bodies)this.used.has(e)||(this.scene.remove(t.rig.mesh),t.rig.mesh.skeleton.dispose(),t.bat&&(this.scene.remove(t.bat),t.bat.geometry.dispose(),t.bat.material.dispose()),this.bodies.delete(e));if(this.drop=null,this.dropMesh.visible=!1,this.lastT=0,this.blobs.count=0,e.batDrop){let t=e.actors.find(t=>t.key===e.batDrop.key),n=e.batDrop.t,r=this.poseActor(t,n-1/60).clone(),i=this.poseActor(t,n),a=new q,o=new Ot,s=new q,c=new q,l=new Ot;r.decompose(c,l,s),i.decompose(a,o,s);let u=o.clone().multiply(l.invert()),d=2*Math.acos(Math.min(1,Math.abs(u.w))),f=new q(u.x,u.y,u.z).multiplyScalar(u.w<0?-1:1);f.lengthSq()<1e-8&&f.set(1,0,0),f.normalize(),this.drop={t:n,m:this.dropMesh,p:a,q:o,v:a.clone().sub(c).multiplyScalar(60).clampLength(0,2.2),ax:f,w:Math.min(d*60,4)}}}poseActor(e,t){let n=e.frame(t),{rig:r}=this.body(e);return this.place(r,e,n),r.bat?.matrix??new Zt}place(e,t,n){e.root.set(n.x,n.y,n.z),e.heading=n.h;let r=pf(n.vec,{bat:n.bat,glove:n.glove,mirror:t.mirror}),i=Math.sin(n.h),a=Math.cos(n.h),o=e.scale,s=0;for(let e of[r.lf,r.rf]){let t=n.x+(e.p[0]*a+e.p[2]*i)*o,r=n.z+(e.p[2]*a-e.p[0]*i)*o,c=Ad(t,r),l=c-n.y;e.p[1]+=l,s+=l/2;let u=e.p[1]*o+n.y-c-.096,d=this.blobs.count;if(d>=im||u>.5)continue;let f=1+u*1.6,p=Math.cos(n.h+e.yaw),m=Math.sin(n.h+e.yaw);am.set(p*.34*f,0,m*.52*f,t+m*.06,0,1,0,c+.012,-m*.34*f,0,p*.52*f,r+p*.06,0,0,0,1),this.blobs.setMatrixAt(d,am),this.blobs.setColorAt(d,om.setScalar(Math.max(0,1-u*2))),this.blobs.count=d+1}r.hip[1]+=s,e.pose(r);let c=e.mesh.material.userData.u,l=t.mood(this.lastT);c.uExpr.value.set(l[0],l[1]),c.uDirt.value=l[2]}ballAt(e,t){let n=this.play.ball.at(e);if(n.p)return t.set(...n.p),!0;if(!n.held)return!1;let r=this.play.actors.find(e=>e.key===n.held.key);if(!r)return!1;let{rig:i}=this.body(r),a=n.held.hand===`glove`,o=a!==r.mirror;return i.inHand(o?`L`:`R`,...a?[.135,.02,.04]:[.125,.012,.036],t),!a||e>this.play.hit||!0}render(e,t=e){let n=this.play;if(!n||!this.st)return;this.blobs.count=0;let r=Math.max(0,Math.min(e,n.dur));for(let e of n.actors){let t=e.frame(r),{rig:i,bat:a}=this.body(e);i.mesh.visible=t.visible,a&&(a.visible=t.visible&&t.bat&&!(this.drop&&e.key===n.batDrop.key&&r>=this.drop.t)),t.visible&&this.place(i,e,t)}this.blobs.instanceMatrix.needsUpdate=!0;let i=n.cam(r);if(i.near===Cp.near&&this.cam.aspect<.8){let e=.27;i={...i,p:[i.p[0],i.p[1]*(1-e*.55),i.p[2]-(i.p[2]-i.l[2])*e],near:1.5}}this.cam.position.set(...i.p),this.cam.up.set(0,1,0),this.cam.lookAt(...i.l);let a=this.inset,o=this.want;a.right+=(o.right-a.right)*.14,a.bottom+=(o.bottom-a.bottom)*.14;let s=(this.hh/Math.max(120,this.hh-a.bottom))**.55;this.cam.fov=i.fov*s*Math.min(1.75,Math.max(1,(i.fov<4?1.17:1)/this.cam.aspect)),a.right+a.bottom>1?this.cam.setViewOffset(this.w,this.hh,a.right/2,a.bottom/2,this.w,this.hh):this.cam.view&&this.cam.clearViewOffset();let c=Math.hypot(i.p[0]-i.l[0],i.p[1]-i.l[1],i.p[2]-i.l[2]);this.cam.near=i.near??Math.max(.3,Math.min(40,c*.3)),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.st.backstop.visible=!(i.p[2]>19);let l=this.ball.position,u=e=>2*Math.tan(this.cam.fov*Math.PI/360)*e.distanceTo(this.cam.position)/this.h,d=this.ballAt(r,l);this.ball.visible=d;let f=!!n.ball.at(r).p;d&&this.ball.scale.setScalar(Math.max(rm,f?u(l)*this.h*(r>n.hit?.0046+(n.big?.0036*Math.min(1,(r-n.hit)/.6):0):.0036):0)),this.rim.visible=d&&f&&r>n.hit,this.rim.position.copy(l),this.rim.scale.copy(this.ball.scale).multiplyScalar(1.45),this.trail.visible=f&&d,this.trail.visible&&this.drawTrail(r,this.ball.scale.x),this.drop&&this.drawDrop(r);let p=this.st.sun,m=Math.max(6,Math.min(70,Math.tan(i.fov*Math.PI/360)*c*Math.max(1.2,this.cam.aspect)*1.35)),h=p.shadow.camera,g=Math.round(i.l[0]/2)*2,_=Math.round(i.l[2]/2)*2;p.position.set(g-46,78,_+34),p.target.position.set(g,0,_),p.target.updateMatrixWorld(),Math.abs(h.right-m)>m*.1&&(h.left=h.bottom=-m,h.right=h.top=m,h.near=20,h.far=220,h.updateProjectionMatrix());let v=Math.min(.1,Math.abs(r-this.lastT));this.lastT=r;let y=n.crowd(r);this.crowdLevel=v===0?y:this.crowdLevel+(y-this.crowdLevel)*(1-Math.exp(-v*4)),this.st.crowd.value=this.crowdLevel,this.st.cheer.value=n.away?-1:1,this.st.time.value=t,this.noise,this.r.render(this.scene,this.cam)}drawTrail(e,t){let n=this.trailPos.length/6,r=new q,i=new q,a=new q,o=new q,s=this.play.ball.segs.filter(t=>t.at&&e>=t.t0).pop(),c=[];for(let t=0;t<n;t++){let n=e-t*(e>this.play.hit?this.play.big?.034:.018:.0085);c.push(s?.at?s.at(Math.max(s.t0,Math.min(s.t1,n))):[0,0,0])}for(let e=0;e<n;e++){r.set(...c[e]),i.set(...c[Math.min(n-1,e+1)]);let s=c[Math.max(0,e-1)];a.set(s[0]-i.x,s[1]-i.y,s[2]-i.z),o.copy(this.cam.position).sub(r),a.cross(o),a.lengthSq()<1e-12?a.set(0,0,0):a.normalize().multiplyScalar(t*(1-e/n)*.85),this.trailPos.set([r.x+a.x,r.y+a.y,r.z+a.z,r.x-a.x,r.y-a.y,r.z-a.z],e*6)}this.trail.geometry.getAttribute(`position`).needsUpdate=!0}drawDrop(e){let t=this.drop,n=t.m;if(n.visible=e>=t.t&&e<(this.play.batDrop.until??1e9),!n.visible)return;let r=e-t.t,i=Math.min(r,.55),a=new Ot().setFromAxisAngle(t.ax,t.w*i).multiply(t.q),o=new q(0,1,0).applyQuaternion(a),s=new q(o.x<0?-.92:.92,.012,.39),c=Dt.smoothstep(r,.12,.5),l=t.p.clone().addScaledVector(t.v,Math.min(r,.6)+Math.min(.3,Math.max(0,r-.6))*.4);o.lerp(s,c).normalize();let u=Math.min(0,o.y*.84),d=t.p.y+t.v.y*r-4.9*r*r,f=Ad(l.x,l.z)+.034-u;d<f&&(d=f+Math.max(0,.05*Math.sin((r-.45)*14)*Math.exp(-(r-.45)*7))),l.y=d,n.position.copy(l),n.quaternion.setFromUnitVectors(new q(0,1,0),o)}spot(e){let t=this.play?.actors.find(t=>t.key===e);if(!t)return null;let{rig:n}=this.body(t);if(!n.mesh.visible)return null;let r=n.point(`head`,[0,.2,0]).project(this.cam);return Math.abs(r.x)>1.05||Math.abs(r.y)>1.05?null:{x:r.x/2+.5,y:.5-r.y/2}}dispose(){this.disposed=!0;for(let e of this.mats.values())e.userData.u.uDecal.value?.dispose(),e.dispose();this.st?.dispose(),this.fans?.dispose(),this.env?.dispose(),this.r.dispose(),this.r.forceContextLoss()}};export{cm as MatchView,Rp as boxCam,Up as buildPlay,Vp as heroPlay,zp as idlePlay,Bp as momentPlay};