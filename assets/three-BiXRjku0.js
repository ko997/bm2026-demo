import{J as e,d as t,p as n}from"./index-D6rFL6Y5.js";var r=`attached`,i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,E=1021,D=1022,O=1023,k=1026,A=1027,ee=1028,j=1029,M=1030,N=1031,te=1033,P=33776,F=33777,I=33778,ne=33779,re=35840,ie=35841,ae=35842,oe=35843,L=36196,R=37492,se=37496,z=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,B=36285,Ae=36286,je=2300,Me=2301,V=2302,Ne=2303,Pe=2400,Fe=2401,Ie=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,H(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ut(e,t,n){return e===t?0:(n-e)/(t-e)}function dt(e,t,n){return(1-n)*e+n*t}function ft(e,t,n,r){return dt(e,t,1-Math.exp(-n*r))}function pt(e,t=1){return t-Math.abs(ct(e,t*2)-t)}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _t(e,t){return e+Math.random()*(t-e)}function vt(e){return e*(.5-Math.random())}function yt(e){e!==void 0&&(rt=e);let t=rt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bt(e){return e*it}function xt(e){return e*at}function St(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ct(e){return 2**Math.ceil(Math.log2(e))}function wt(e){return 2**Math.floor(Math.log2(e))}function Tt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ot(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var kt={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:st,euclideanModulo:ct,mapLinear:lt,inverseLerp:ut,lerp:dt,damp:ft,pingpong:pt,smoothstep:mt,smootherstep:ht,randInt:gt,randFloat:_t,randFloatSpread:vt,seededRandom:yt,degToRad:bt,radToDeg:xt,isPowerOfTwo:St,ceilPowerOfTwo:Ct,floorPowerOfTwo:wt,setQuaternionFromProperEuler:Tt,normalize:Ot,denormalize:Dt},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new G,Mt=new At,Nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Pt.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Pt.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Pt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pt=new Nt,Ft=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),It=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lt(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var Rt=Lt();function zt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Vt,Ht=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vt===void 0&&(Vt=qe(`canvas`)),Vt.width=e.width,Vt.height=e.height;let t=Vt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Vt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=zt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(zt(t[e]/255)*255):t[e]=zt(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ut=0,Wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Gt(r[t].image)):e.push(Gt(r[t]))}else e=Gt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Gt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ht.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Kt=0,qt=new G,Jt=class e extends tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=O,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=ot(),this.name=``,this.source=new Wt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qt).x}get height(){return this.source.getSize(qt).y}get depth(){return this.source.getSize(qt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=300,Jt.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Wt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zt=class extends Xt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qt=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$t=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},en=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tn.set(r[0],r[1],r[2]).length(),o=tn.set(r[4],r[5],r[6]).length(),s=tn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nn.copy(this);let c=1/a,l=1/o,u=1/s;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new G,nn=new en,rn=new G(0,0,0),an=new G(1,1,1),on=new G,sn=new G,cn=new G,ln=new en,un=new At,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pn=0,mn=new G,hn=new At,gn=new en,_n=new G,vn=new G,yn=new G,bn=new At,xn=new G(1,0,0),Sn=new G(0,1,0),Cn=new G(0,0,1),wn={type:`added`},Tn={type:`removed`},En={type:`childadded`,child:null},Dn={type:`childremoved`,child:null},On=!0,kn=!0,An=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new dn,r=new At,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new en},normalMatrix:{value:new Nt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=On,this.matrixWorldAutoUpdate=kn,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(Cn,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(Cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),On}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),On=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),kn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),kn=e}};An.DEFAULT_UP=new G(0,1,0);var jn=class extends An{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Mn={type:`move`},Nn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Fn={h:0,s:0,l:0},In={h:0,s:0,l:0};function Ln(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ln(i,r,e+1/3),this.g=Ln(i,r,e),this.b=Ln(i,r,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=Pn[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}copyLinearToSRGB(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Rt.workingToColorSpace(Rn.copy(this),e),Math.round(st(Rn.r*255,0,255))*65536+Math.round(st(Rn.g*255,0,255))*256+Math.round(st(Rn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,r=Rn.g,i=Rn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Re){Rt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,r=Rn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(In),Fn.s===0&&(Fn.h=In.h),In.s===0&&(In.h=Fn.h);let n=dt(Fn.h,In.h,t),r=dt(Fn.s,In.s,t),i=dt(Fn.l,In.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new K;K.NAMES=Pn;var zn=class extends An{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new G,Vn=new G,Hn=new G,Un=new G,Wn=new G,Gn=new G,Kn=new G,qn=new G,Jn=new G,Yn=new G,Xn=new Yt,Zn=new Yt,Qn=new Yt,$n=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Bn.subVectors(r,t),Vn.subVectors(n,t),Hn.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(Vn),s=Bn.dot(Hn),c=Vn.dot(Vn),l=Vn.dot(Hn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)!==null&&Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Un)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Un.x),s.addScaledVector(a,Un.y),s.addScaledVector(o,Un.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xn.setScalar(0),Zn.setScalar(0),Qn.setScalar(0),Xn.fromBufferAttribute(e,t),Zn.fromBufferAttribute(e,n),Qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xn,i.x),a.addScaledVector(Zn,i.y),a.addScaledVector(Qn,i.z),a}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),Vn.subVectors(e,t),Bn.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wn.subVectors(r,n),Gn.subVectors(i,n),qn.subVectors(e,n);let s=Wn.dot(qn),c=Gn.dot(qn);if(s<=0&&c<=0)return t.copy(n);Jn.subVectors(e,r);let l=Wn.dot(Jn),u=Gn.dot(Jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wn,a);Yn.subVectors(e,i);let f=Wn.dot(Yn),p=Gn.dot(Yn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Gn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wn,a).addScaledVector(Gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},er=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nr):nr.fromBufferAttribute(r,t),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ur),dr.subVectors(this.max,ur),ir.subVectors(e.a,ur),ar.subVectors(e.b,ur),or.subVectors(e.c,ur),!hr(mr,ir,ar,or,dr)))return!1;sr.subVectors(ar,ir),cr.subVectors(or,ar),lr.subVectors(ir,or);let t=[0,-sr.z,sr.y,0,-cr.z,cr.y,0,-lr.z,lr.y,sr.z,0,-sr.x,cr.z,0,-cr.x,lr.z,0,-lr.x,-sr.y,sr.x,0,-cr.y,cr.x,0,-lr.y,lr.x,0];return hr(t,ir,ar,or,dr)?(fr.crossVectors(sr,cr),t=[fr.x,fr.y,fr.z],hr(t,ir,ar,or,dr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new G,new G,new G,new G,new G,new G,new G,new G],nr=new G,rr=new er,ir=new G,ar=new G,or=new G,sr=new G,cr=new G,lr=new G,ur=new G,dr=new G,fr=new G,pr=new G,mr=[1,0,0,0,1,0,0,0,1];function hr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pr.fromArray(e,a);let o=i.x*Math.abs(pr.x)+i.y*Math.abs(pr.y)+i.z*Math.abs(pr.z),s=t.dot(pr),c=n.dot(pr),l=r.dot(pr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gr=new G,_r=new W,vr=0,yr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=y,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix4(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyNormalMatrix(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.transformDirection(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.round(e*t)}},br=class extends yr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xr=class extends yr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sr=class extends yr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cr=new er,wr=new G,Tr=new G,Er=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Tr)),this.expandByPoint(wr.copy(e.center).sub(Tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dr=0,Or=new en,kr=new An,Ar=new G,jr=new er,Mr=new er,Nr=new G,Pr=new G,Fr=new G,Ir=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?xr:br)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Nt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Or.makeRotationFromQuaternion(e),this.applyMatrix4(Or),this}rotateX(e){return Or.makeRotationX(e),this.applyMatrix4(Or),this}rotateY(e){return Or.makeRotationY(e),this.applyMatrix4(Or),this}rotateZ(e){return Or.makeRotationZ(e),this.applyMatrix4(Or),this}translate(e,t,n){return Or.makeTranslation(e,t,n),this.applyMatrix4(Or),this}scale(e,t,n){return Or.makeScale(e,t,n),this.applyMatrix4(Or),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,jr.min),Fr.addVectors(this.boundingBox.max,jr.max),this.boundingBox.expandByPoint(Pr),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(jr.min),this.boundingBox.expandByPoint(jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(jr.min,Mr.min),Fr.addVectors(jr.max,Mr.max),jr.expandByPoint(Pr),jr.expandByPoint(Fr)):(jr.expandByPoint(Mr.min),jr.expandByPoint(Mr.max))}jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nr.fromBufferAttribute(a,t),o&&(Ar.fromBufferAttribute(e,t),Nr.add(Ar)),r=Math.max(r,n.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yr(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var zr=new G,Br=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Et(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix4(e),this.setXYZ(t,zr.x,zr.y,zr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyNormalMatrix(e),this.setXYZ(t,zr.x,zr.y,zr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.transformDirection(e),this.setXYZ(t,zr.x,zr.y,zr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.round(e*t)}},Vr=new G,Hr=new G,Ur=new Nt,Wr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vr.subVectors(n,t).cross(Hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Vr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ur.getNormalMatrix(e),r=this.coplanarPoint(Vr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gr=0,Kr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},qr=class extends Kr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,Yr=new G,Xr=new G,Zr=new G,Qr=new W,$r=new W,ei=new en,ti=new G,ni=new G,ri=new G,ii=new W,ai=new W,oi=new W,si=class extends An{constructor(e=new qr){if(super(),this.isSprite=!0,this.type=`Sprite`,Jr===void 0){Jr=new Ir;let e=new Lr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute(`position`,new Br(e,3,0,!1)),Jr.setAttribute(`uv`,new Br(e,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Xr.setFromMatrixScale(this.matrixWorld),ei.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-Zr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ci(ti.set(-.5,-.5,0),Zr,a,Xr,r,i),ci(ni.set(.5,-.5,0),Zr,a,Xr,r,i),ci(ri.set(.5,.5,0),Zr,a,Xr,r,i),ii.set(0,0),ai.set(1,0),oi.set(1,1);let o=e.ray.intersectTriangle(ti,ni,ri,!1,Yr);if(o===null&&(ci(ni.set(-.5,.5,0),Zr,a,Xr,r,i),ai.set(0,1),o=e.ray.intersectTriangle(ti,ri,ni,!1,Yr),o===null))return;let s=e.ray.origin.distanceTo(Yr);s<e.near||s>e.far||t.push({distance:s,point:Yr.clone(),uv:$n.getInterpolation(Yr,ti,ni,ri,ii,ai,oi,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ci(e,t,n,r,i,a){Qr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?$r.copy(Qr):($r.x=a*Qr.x-i*Qr.y,$r.y=i*Qr.x+a*Qr.y),e.copy(t),e.x+=$r.x,e.y+=$r.y,e.applyMatrix4(ei)}var li=new G,ui=new G,di=new G,fi=new G,pi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ui.copy(e).add(t).multiplyScalar(.5),di.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(ui);let i=e.distanceTo(t)*.5,a=-this.direction.dot(di),o=fi.dot(this.direction),s=-fi.dot(di),c=fi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ui).addScaledVector(di,d),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,F=T-N*D,I=E-te*D,ne=O-N*A,re=k-te*A,ie=ee-N*M,ae=j-te*M,oe=ie*re-ae*ne,L=F*ae-I*ie,R=ne*I-re*F;if(r){if(oe<0||L<0||R<0)return null}else if((oe<0||L<0||R<0)&&(oe>0||L>0||R>0))return null;let se=oe+L+R;if(se===0)return null;let z=P*(oe*D+L*A+R*M);return(se>0?z<0:z>0)?null:this.at(z/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends Kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hi=new en,gi=new pi,_i=new Er,vi=new G,yi=new G,bi=new G,xi=new G,Si=new G,Ci=new G,wi=new G,Ti=new W,Ei=new W,Di=new W,Oi=new Yt,ki=new Yt,Ai=new G,ji=new G,q=class extends An{constructor(e=new Ir,t=new mi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ki.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Oi.fromBufferAttribute(a[e],t),o?ki.addScaledVector(Oi,r):ki.addScaledVector(Oi.sub(n),r))}n.add(ki)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_i.copy(n.boundingSphere),_i.applyMatrix4(i),gi.copy(e.ray).recast(e.near),_i.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_i,vi)===null||gi.origin.distanceToSquared(vi)>(e.far-e.near)**2)||(hi.copy(i).invert(),gi.copy(e.ray).applyMatrix4(hi),(n.boundingBox===null||gi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ni(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ni(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ni(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ni(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Mi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ji.copy(s),ji.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ji);return l<n.near||l>n.far?null:{distance:l,point:ji.clone(),object:e}}function Ni(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,yi),e.getVertexAttribute(`position`,c,bi),e.getVertexAttribute(`position`,l,xi);let u=Mi(e,t,n,r,yi,bi,xi,Ai);if(u){let t=new G;$n.getBarycoord(Ai,yi,bi,xi,t),i&&(e.getVertexAttribute(`uv`,s,Ti),e.getVertexAttribute(`uv`,c,Ei),e.getVertexAttribute(`uv`,l,Di),u.uv=new W().addScaledVector(Ti,t.x).addScaledVector(Ei,t.y).addScaledVector(Di,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ti),e.getVertexAttribute(`uv1`,c,Ei),e.getVertexAttribute(`uv1`,l,Di),u.uv1=new W().addScaledVector(Ti,t.x).addScaledVector(Ei,t.y).addScaledVector(Di,t.z)),o&&(e.getVertexAttribute(`normal`,s,Si),e.getVertexAttribute(`normal`,c,Ci),e.getVertexAttribute(`normal`,l,wi),u.normal=new G().addScaledVector(Si,t.x).addScaledVector(Ci,t.y).addScaledVector(wi,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};$n.getNormal(yi,bi,xi,n.normal),u.face=n,u.barycoord=t}return u}var Pi=new Yt,Fi=new Yt,Ii=new Yt,Li=new Yt,Ri=new Yt,zi=new G,Bi=new Er,Vi=new en,Hi=new pi,Ui=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=r,this.bindMatrix=new en,this.bindMatrixInverse=new en,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new er),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,zi),this.boundingBox.expandByPoint(zi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Er),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,zi),this.boundingSphere.expandByPoint(zi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bi.copy(this.boundingSphere),Bi.applyMatrix4(r),e.ray.intersectsSphere(Bi)!==!1&&(Vi.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Vi),(this.boundingBox===null||Hi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Hi)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Ri.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ri),n.x=Ri.x,n.y=Ri.y,n.z=Ri.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Fi.fromBufferAttribute(r.attributes.skinIndex,e),Ii.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Pi.copy(t),t.set(0,0,0,0)):(Pi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ii.getComponent(e);if(r!==0){let i=Fi.getComponent(e);Li.copy(Pi).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Li,r)}}return t.isVector4&&(t.w=Pi.w),t.applyMatrix4(this.bindMatrixInverse)}},Wi=class extends An{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Gi=class extends Jt{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ki=new en,qi=new en,Ji=class e{constructor(e=[],t=[]){this.uuid=ot(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new en)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new en;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:qi;Ki.multiplyMatrices(i,t[r]),Ki.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gi(t,e,e,O,y);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new Wi),this.bones.push(i),this.boneInverses.push(new en().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Yi=class extends yr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new en,Zi=new en,Qi=[],$i=new er,ea=new en,ta=new q,na=new Er,ra=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ea)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),$i.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union($i)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),na.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Xi),Zi.multiplyMatrices(n,Xi),ta.matrixWorld=Zi,ta.raycast(e,Qi);for(let e=0,n=Qi.length;e<n;e++){let n=Qi[e];n.instanceId=i,n.object=this,t.push(n)}Qi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(r*this.count),r,this.count,ee,y));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ia=new Er,aa=new W(.5,.5),oa=new G,sa=class{constructor(e=new Wr,t=new Wr,n=new Wr,r=new Wr,i=new Wr,a=new Wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ia)}intersectsSprite(e){return ia.center.set(0,0,0),ia.radius=.7071067811865476+aa.distanceTo(e.center),ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(ia)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oa.x=r.normal.x>0?e.max.x:e.min.x,oa.y=r.normal.y>0?e.max.y:e.min.y,oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ca=new en,la=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ca.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sa),n[e].setFromProjectionMatrix(ca,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ua=class extends Jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends Jt{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends fa{constructor(e,t=v,n=301,r,i,a=s,o=s,c,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ha=class e extends Ir{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ga=class e extends Ir{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`normal`,new Sr(o,3)),this.setAttribute(`uv`,new Sr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_a=class e extends Ir{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class e extends Ir{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Sr(i,3)),this.setAttribute(`normal`,new Sr(i.slice(),3)),this.setAttribute(`uv`,new Sr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ya=class e extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ba=class e extends Ir{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`uv`,new Sr(o,2)),this.setAttribute(`normal`,new Sr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xa=class e extends Ir{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class e extends Ir{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ca(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ta(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ta(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wa(e){let t={};for(let n=0;n<e.length;n++){let r=Ca(e[n]);for(let e in r)t[e]=r[e]}return t}function Ta(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ea(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Da(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rt.workingColorSpace}var Oa={clone:Ca,merge:wa},ka=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Aa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ja=class extends Kr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ka,this.fragmentShader=Aa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=Ea(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Yt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Nt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new en().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends ja{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Na=class extends Kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pa=class extends Na{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fa=class extends Kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ra(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var za=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ba=class extends za{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fe:i=e,o=2*t-n;break;case Ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fe:a=e,s=2*n-t;break;case Ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Va=class extends za{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ha=class extends za{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends za{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ka(n,t,g,y,r);i[p]=Wa(x,o,_,b,m)}return i}};function Wa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ga(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ka(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Wa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ga(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var qa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ra(e.settings)&&(n.settings={inTangents:La(e.settings.inTangents,Array),outTangents:La(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case V:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return V;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ra(this.settings)&&(Ja(this.settings.inTangents,e),Ja(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ra(this.settings)&&(Ya(this.settings.inTangents,e),Ya(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===V,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ra(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ja(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ya(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}qa.prototype.ValueTypeName=``,qa.prototype.TimeBufferType=Float32Array,qa.prototype.ValueBufferType=Float32Array,qa.prototype.DefaultInterpolation=Me;var Xa=class extends qa{constructor(e,t,n){super(e,t,n)}};Xa.prototype.ValueTypeName=`bool`,Xa.prototype.ValueBufferType=Array,Xa.prototype.DefaultInterpolation=je,Xa.prototype.InterpolantFactoryMethodLinear=void 0,Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}};Za.prototype.ValueTypeName=`color`;var Qa=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName=`number`;var $a=class extends za{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},eo=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName=`quaternion`,eo.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends qa{constructor(e,t,n){super(e,t,n)}};to.prototype.ValueTypeName=`string`,to.prototype.ValueBufferType=Array,to.prototype.DefaultInterpolation=je,to.prototype.InterpolantFactoryMethodLinear=void 0,to.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}};no.prototype.ValueTypeName=`vector`;var ro={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(io(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!io(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function io(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ao=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},oo=class{constructor(e){this.manager=e===void 0?ao:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var so=new WeakMap,co=class extends oo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ro.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=so.get(a);e===void 0&&(e=[],so.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=qe(`img`);function s(){l(),t&&t(this);let n=so.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}so.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ro.remove(`image:${e}`);let n=so.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}so.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ro.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},lo=class extends oo{constructor(e){super(e)}load(e,t,n,r){let i=new Jt,a=new co(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},uo=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fo=class extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},po=new en,mo=new G,ho=new G,go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=p,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mo.setFromMatrixPosition(e.matrixWorld),t.position.copy(mo),ho.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ho),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(po,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_o=new G,vo=new At,yo=new G,bo=class extends An{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,vo,yo),yo.x===1&&yo.y===1&&yo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,yo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_o,vo,yo),yo.x===1&&yo.y===1&&yo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,yo.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xo=new G,So=new W,Co=new W,wo=class extends bo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xo.x,xo.y).multiplyScalar(-e/xo.z),xo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xo.x,xo.y).multiplyScalar(-e/xo.z)}getViewSize(e,t){return this.getViewBounds(e,So,Co),t.subVectors(Co,So)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},To=class extends bo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eo=class extends go{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Eo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Oo=class extends Ir{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ko=-90,Ao=1,jo=class extends An{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wo(ko,Ao,e,t);r.layers=this.layers,this.add(r);let i=new wo(ko,Ao,e,t);i.layers=this.layers,this.add(i);let a=new wo(ko,Ao,e,t);a.layers=this.layers,this.add(a);let o=new wo(ko,Ao,e,t);o.layers=this.layers,this.add(o);let s=new wo(ko,Ao,e,t);s.layers=this.layers,this.add(s);let c=new wo(ko,Ao,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mo=class extends wo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},No=`\\[\\]\\.:\\/`,Po=RegExp(`[\\[\\]\\.:\\/]`,`g`),Fo=`[^\\[\\]\\.:\\/]`,Io=`[^`+No.replace(`\\.`,``)+`]`,Lo=`((?:WC+[\\/:])*)`.replace(`WC`,Fo),Ro=`(WCOD+)?`.replace(`WCOD`,Io),zo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Fo),Bo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Fo),Vo=RegExp(`^`+Lo+Ro+zo+Bo+`$`),Ho=[`material`,`materials`,`bones`,`map`],Uo=[`__proto__`,`constructor`,`prototype`],Wo=class{constructor(e,t,n){let r=n||Go.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Go=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Po,``)}static parseTrackName(e){let t=Vo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ho.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Uo.includes(r)||Uo.includes(n.objectIndex)||Uo.includes(i)||Uo.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Go.Composite=Wo,Go.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Go.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Go.prototype.GetterByBindingType=[Go.prototype._getValue_direct,Go.prototype._getValue_array,Go.prototype._getValue_arrayElement,Go.prototype._getValue_toArray],Go.prototype.SetterByBindingTypeAndVersioning=[[Go.prototype._setValue_direct,Go.prototype._setValue_direct_setNeedsUpdate,Go.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_array,Go.prototype._setValue_array_setNeedsUpdate,Go.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_arrayElement,Go.prototype._setValue_arrayElement_setNeedsUpdate,Go.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_fromArray,Go.prototype._setValue_fromArray_setNeedsUpdate,Go.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ko(e,t,n,r){let i=qo(r);switch(n){case E:return e*t;case ee:case j:return e*t/i.components*i.byteLength;case M:case N:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case O:case te:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case L:case R:case z:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case B:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function qo(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Jo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Yo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var Xo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Zo=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ha(5,5,5),i=new ja({name:`CubemapFromEquirect`,uniforms:Ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jo(1,10,null),this._boxMesh=new q(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ns(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ts(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ns(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ts(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $o(e,t,n){return new Zo(e,{minFilter:f,generateMipmaps:t,type:b,colorSpace:ze,depthBuffer:n})}function es(e,t,n){return new ja({name:e,uniforms:t,vertexShader:Xo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ts(e){return es(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ns(e){return es(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rs=256,is=256,as=512,os=class{constructor(e){this._cubeMapGenerator=new Qo(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(wt(6/i),16),rs),o=Math.min(2*a,is),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$o(a,!1,!1),n.texture.minFilter=u);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ss());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wt(n),is),as);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$o(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ss(){return es(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},cs={basic:{uniforms:wa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Xo.meshbasic_vert,fragmentShader:Xo.meshbasic_frag},lambert:{uniforms:wa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Xo.meshlambert_vert,fragmentShader:Xo.meshlambert_frag},phong:{uniforms:wa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xo.meshphong_vert,fragmentShader:Xo.meshphong_frag},standard:{uniforms:wa([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xo.meshphysical_vert,fragmentShader:Xo.meshphysical_frag},toon:{uniforms:wa([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:Xo.meshtoon_vert,fragmentShader:Xo.meshtoon_frag},matcap:{uniforms:wa([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Xo.meshmatcap_vert,fragmentShader:Xo.meshmatcap_frag},points:{uniforms:wa([J.points,J.fog]),vertexShader:Xo.points_vert,fragmentShader:Xo.points_frag},dashed:{uniforms:wa([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xo.linedashed_vert,fragmentShader:Xo.linedashed_frag},depth:{uniforms:wa([J.common,J.displacementmap]),vertexShader:Xo.depth_vert,fragmentShader:Xo.depth_frag},normal:{uniforms:wa([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Xo.meshnormal_vert,fragmentShader:Xo.meshnormal_frag},sprite:{uniforms:wa([J.sprite,J.fog]),vertexShader:Xo.sprite_vert,fragmentShader:Xo.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xo.background_vert,fragmentShader:Xo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Xo.backgroundCube_vert,fragmentShader:Xo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xo.cube_vert,fragmentShader:Xo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xo.equirect_vert,fragmentShader:Xo.equirect_frag},distance:{uniforms:wa([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xo.distance_vert,fragmentShader:Xo.distance_frag},shadow:{uniforms:wa([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Xo.shadow_vert,fragmentShader:Xo.shadow_frag}};cs.physical={uniforms:wa([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Xo.meshphysical_vert,fragmentShader:Xo.meshphysical_frag};var ls={r:0,b:0,g:0},us=new en,ds=new Nt;ds.set(-1,0,0,0,1,0,0,0,1);function fs(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new os(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new ha(1,1,1),new ja({name:`BackgroundCubeMaterial`,uniforms:Ca(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(us.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ds),l.material.toneMapped=Rt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new xa(2,2),new ja({name:`BackgroundMaterial`,uniforms:Ca(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(ls,Da(e)),n.buffers.color.setClear(ls.r,ls.g,ls.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function ps(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ms(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function gs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wr,s=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _s=256,vs=3,ys=20,bs=256,xs=16,Ss=3,Cs=new G,ws=new K,Ts=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ws));let h=new jo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_s,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_s:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$o(e,!1,!1),n=Math.log2(e)-vs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$o(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Es(),this._integrationMaterial=Ds());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ss)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Os());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Es(){return es(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bs}u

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
	`)}function Ds(){return es(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xs}},`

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
	`)}function Os(){return es(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ys}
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
	`)}function ks(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ts(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ts(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function As(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function js(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xr:br)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ms(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ns(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ps(e,t,n){let r=new WeakMap,i=new Yt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Qt(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Fs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Is={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ls(e,t,n,r,i,a){let o=new Zt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ir;u.setAttribute(`position`,new Sr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sr([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new To(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Zt(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}),c=new Zt(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fa(t,n),a===!0&&(l.format=A,l.type=C)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Rt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Is[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Rs=new Jt,zs=new fa(1,1),Bs=new pa(1),Vs=new Qt,Hs=new $t,Us=new ua,Ws=[],Gs=[],Ks=new Float32Array(16),qs=new Float32Array(9),Js=new Float32Array(4);function Ys(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ws[i];if(a===void 0&&(a=new Float32Array(i),Ws[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Xs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Zs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Qs(e,t){let n=Gs[t];n===void 0&&(n=new Int32Array(t),Gs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function $s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xs(n,t))return;e.uniform2fv(this.addr,t),Zs(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Xs(n,t))return;e.uniform3fv(this.addr,t),Zs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xs(n,t))return;e.uniform4fv(this.addr,t),Zs(n,t)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Zs(n,t)}else{if(Xs(n,r))return;Js.set(r),e.uniformMatrix2fv(this.addr,!1,Js),Zs(n,r)}}function ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Zs(n,t)}else{if(Xs(n,r))return;qs.set(r),e.uniformMatrix3fv(this.addr,!1,qs),Zs(n,r)}}function ac(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Zs(n,t)}else{if(Xs(n,r))return;Ks.set(r),e.uniformMatrix4fv(this.addr,!1,Ks),Zs(n,r)}}function oc(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xs(n,t))return;e.uniform2iv(this.addr,t),Zs(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xs(n,t))return;e.uniform3iv(this.addr,t),Zs(n,t)}}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xs(n,t))return;e.uniform4iv(this.addr,t),Zs(n,t)}}function uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xs(n,t))return;e.uniform2uiv(this.addr,t),Zs(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xs(n,t))return;e.uniform3uiv(this.addr,t),Zs(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xs(n,t))return;e.uniform4uiv(this.addr,t),Zs(n,t)}}function mc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?mc(zs):Rs,n.setTexture2D(t||a,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Hs,i)}function _c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?mc(Bs):Us,n.setTextureCube(t||a,i)}function vc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Vs,i)}function yc(e){switch(e){case 5126:return $s;case 35664:return ec;case 35665:return tc;case 35666:return nc;case 35674:return rc;case 35675:return ic;case 35676:return ac;case 5124:case 35670:return oc;case 35667:case 35671:return sc;case 35668:case 35672:return cc;case 35669:case 35673:return lc;case 5125:return uc;case 36294:return dc;case 36295:return fc;case 36296:return pc;case 35678:case 36198:case 36298:case 36306:case 35682:return hc;case 35679:case 36299:case 36307:return gc;case 35680:case 36300:case 36308:case 36293:return _c;case 36289:case 36303:case 36311:case 36292:return vc}}function bc(e,t){e.uniform1fv(this.addr,t)}function xc(e,t){let n=Ys(t,this.size,2);e.uniform2fv(this.addr,n)}function Sc(e,t){let n=Ys(t,this.size,3);e.uniform3fv(this.addr,n)}function Cc(e,t){let n=Ys(t,this.size,4);e.uniform4fv(this.addr,n)}function wc(e,t){let n=Ys(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tc(e,t){let n=Ys(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ec(e,t){let n=Ys(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Dc(e,t){e.uniform1iv(this.addr,t)}function Oc(e,t){e.uniform2iv(this.addr,t)}function kc(e,t){e.uniform3iv(this.addr,t)}function Ac(e,t){e.uniform4iv(this.addr,t)}function jc(e,t){e.uniform1uiv(this.addr,t)}function Mc(e,t){e.uniform2uiv(this.addr,t)}function Nc(e,t){e.uniform3uiv(this.addr,t)}function Pc(e,t){e.uniform4uiv(this.addr,t)}function Fc(e,t,n){let r=this.cache,i=t.length,a=Qs(n,i);Xs(r,a)||(e.uniform1iv(this.addr,a),Zs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?mc(zs):Rs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ic(e,t,n){let r=this.cache,i=t.length,a=Qs(n,i);Xs(r,a)||(e.uniform1iv(this.addr,a),Zs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Hs,a[e])}function Lc(e,t,n){let r=this.cache,i=t.length,a=Qs(n,i);Xs(r,a)||(e.uniform1iv(this.addr,a),Zs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?mc(Bs):Us;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Rc(e,t,n){let r=this.cache,i=t.length,a=Qs(n,i);Xs(r,a)||(e.uniform1iv(this.addr,a),Zs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Vs,a[e])}function zc(e){switch(e){case 5126:return bc;case 35664:return xc;case 35665:return Sc;case 35666:return Cc;case 35674:return wc;case 35675:return Tc;case 35676:return Ec;case 5124:case 35670:return Dc;case 35667:case 35671:return Oc;case 35668:case 35672:return kc;case 35669:case 35673:return Ac;case 5125:return jc;case 36294:return Mc;case 36295:return Nc;case 36296:return Pc;case 35678:case 36198:case 36298:case 36306:case 35682:return Fc;case 35679:case 36299:case 36307:return Ic;case 35680:case 36300:case 36308:case 36293:return Lc;case 36289:case 36303:case 36311:case 36292:return Rc}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yc(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zc(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Wc(e,t){e.seq.push(t),e.map[t.id]=t}function Gc(e,t,n){let r=e.name,i=r.length;for(Uc.lastIndex=0;;){let a=Uc.exec(r),o=Uc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Wc(n,l===void 0?new Bc(s,e,t):new Vc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Hc(s),Wc(n,e)),n=e}}}var Kc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Gc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function qc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Jc=37297,Yc=0;function Xc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Zc=new Nt;function Qc(e){Rt._getMatrix(Zc,Rt.workingColorSpace,e);let t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(Rt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function $c(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Xc(e.getShaderSource(t),r)}return i}function el(e,t){let n=Qc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var tl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function nl(e,t){let n=tl[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var rl=new G;function il(){return Rt.getLuminanceCoefficients(rl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rl.x.toFixed(4)}, ${rl.y.toFixed(4)}, ${rl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function al(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cl).join(`
`)}function ol(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cl(e){return e!==``}function ll(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ul(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dl=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(e){return e.replace(dl,pl)}function pl(e,t){let n=Xo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fl(n)}var ml=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(e){return e.replace(ml,gl)}function gl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _l(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var vl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function yl(e){return vl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var bl={302:`ENVMAP_MODE_REFRACTION`};function xl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:bl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Sl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Cl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Sl[e.combine]||`ENVMAP_BLENDING_NONE`}function wl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=yl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=xl(n),d=Cl(n),f=al(n),p=ol(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cl).join(`
`),g.length>0&&(g+=`
`)):(h=[_l(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cl).join(`
`),g=[_l(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Xo.tonemapping_pars_fragment,n.toneMapping===0?``:nl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Xo.colorspace_pars_fragment,el(`linearToOutputTexel`,n.outputColorSpace),il(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cl).join(`
`)),o=fl(o),o=ll(o,n),o=ul(o,n),s=fl(s),s=ll(s,n),s=ul(s,n),o=hl(o),s=hl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=qc(i,i.VERTEX_SHADER,v),x=qc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=$c(i,b,`vertex`),n=$c(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Kc(i,m),w=sl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Jc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Tl=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dl(e),t.set(e,n)),n}},Dl=class{constructor(e){this.id=Tl++,this.code=e,this.usedTimes=0}};function Ol(e){return e===1030||e===37490||e===36285}function kl(e,t,n,r,i,a){let o=new fn,s=new El,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=cs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,z=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,he=z&&!!i.clearcoatMap,ge=z&&!!i.clearcoatNormalMap,_e=z&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?V.length-1:null,envMapSize:F?V[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&Ol(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:me,clearcoat:z,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Rt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=cs[t];n=Oa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new wl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Al(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function jl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ml(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Nl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||jl),r.length>1&&r.sort(t||Ml),i.length>1&&i.sort(t||Ml)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Pl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Nl,e.set(t,[i])):n>=r.length?(i=new Nl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Fl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Il(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ll=0;function Rl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function zl(e){let t=new Fl,n=Il(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new en,o=new en;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Rl);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Ll++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Bl(e){let t=new zl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Vl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Bl(e),t.set(n,[a])):r>=i.length?(a=new Bl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ul=`uniform sampler2D shadow_pass;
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
}`,Wl=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Gl=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Kl=new en,ql=new G,Jl=new G;function Yl(e,t,n){let r=new sa,i=new W,a=new W,o=new Yt,c=new Fa,l=new Ia,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ja({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Hl,fragmentShader:Ul}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ir;g.setAttribute(`position`,new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new q(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Zt(i.x,i.y,{format:M,type:b,minFilter:u,magFilter:u,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new fa(i.x,i.y,y),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else d.isPointLight?(p.map=new Zo(i.x),p.map.depthTexture=new pa(i.x,v)):(p.map=new Zt(i.x,i.y),p.map.depthTexture=new fa(i.x,i.y,v)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ql.setFromMatrixPosition(d.matrixWorld),e.position.copy(ql),Jl.copy(e.position),Jl.add(Wl[t]),e.up.copy(Gl[t]),e.lookAt(Jl),e.updateMatrixWorld(),n.makeTranslation(-ql.x,-ql.y,-ql.z),Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Kl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Zt(i.x,i.y,{format:M,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Xl(e,t){function n(){let t=!1,n=new Yt,r=null,i=new Yt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,F={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Yt().fromArray(I),ie=new Yt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,!0)}function z(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(M&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function be(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function B(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function V(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,getBoundFramebuffer:z,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:B,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:V,viewport:Ne,reset:Ie}}function Zl(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function D(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Be:Rt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,F),P(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),P(e),oe(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},le={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,i){let a=i.magFilter,o=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||o!==1003&&o!==1004)&&Qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=s,o=o!==1003&&o!==1006&&i.mipmaps.length>0?c:s),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[o]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=R(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Rt.getPrimaries(Rt.workingColorSpace),r=i.colorSpace===``?null:Rt.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=D(i.image,!1,p.maxTextureSize);r=Te(i,r);let u=m.convert(i.format,i.colorSpace),d=m.convert(i.type),f=j(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,x=N(i,r);if(i.isDepthTexture)f=M(i.format===A,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height),y&&me(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(y){if(i.layerUpdates.size>0){let r=Ko(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,r.width,r.height,r.depth),y){if(i.layerUpdates.size>0){let t=Ko(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,f,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,f,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),b.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}let o;try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,r);O(i)&&i.mipmapsAutoUpdate===!0&&k(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Rt.getPrimaries(Rt.workingColorSpace),r=i.colorSpace===``?null:Rt.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=Te(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=j(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=N(i,h);de(e.TEXTURE_CUBE_MAP,i);let C;if(i.isDepthTexture){if(v=M(i.format===A,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ee(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(i)&&i.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function _e(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=j(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,Se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=Se(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Rt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,I),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),_e(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function Ql(e,t){function n(n,r=``){let i,a=Rt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var $l=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eu=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ja({vertexShader:$l,fragmentShader:eu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new tu,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new W,E=null,D=null,ee=new wo;ee.viewport=new Yt;let j=new wo;j.viewport=new Yt;let M=[ee,j],N=new Mo,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Nn,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Nn,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Nn,S[e]=t),t.getHandSpace()};function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}te=null,P=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?A:k,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Zt(d.textureWidth,d.textureHeight,{format:O,type:p,depthTexture:new fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Zt(f.framebufferWidth,f.framebufferHeight,{format:O,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(e){return _[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=M[n];o===void 0&&(o=new wo,o.layers.enable(n),o.viewport=new Yt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ma,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let L=new Jo;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},ru=new en,iu=new Nt;iu.set(-1,0,0,0,1,0,0,0,1);function au(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Da(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ru.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(iu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ou(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var su=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cu=null;function lu(){return cu===null&&(cu=new Gi(su,16,16,M,b),cu.name=`DFG_LUT`,cu.minFilter=u,cu.magFilter=u,cu.wrapS=a,cu.wrapT=a,cu.generateMipmaps=!1,cu.needsUpdate=!0),cu}var uu=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=p}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let _=m,y=new Set([te,N,j]),w=new Set([p,v,g,C,x,S]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],ee=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Re;let ae=0,oe=0,L=null,R=-1,se=null,z=new Yt,ce=new Yt,le=null,ue=new K(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Yt(0,0,fe,pe),ve=new Yt(0,0,fe,pe),ye=!1,be=new sa,xe=new la,Se=!1,Ce=!1,we=new en,Te=new G,Ee=new Yt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return L===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,Pe,Fe,Ie,Le,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),U(`WebGLRenderer: `+e.message),e}function it(){je=new As(B),je.init(),tt=new Ql(B,je),Me=new hs(B,je,e,tt),V=new Xl(B,je),Me.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),ne=B.createFramebuffer(),re=B.createFramebuffer(),ie=B.createFramebuffer(),Ne=new Ns(B),Pe=new Al,Fe=new Zl(B,je,V,Pe,Me,tt,Ne),Ie=new ks(P),Le=new Yo(B),nt=new ps(B,Le),ze=new js(B,Le,Ne,nt),Be=new Fs(B,ze,Le,nt,Ne),Ze=new Ps(B,Me,Fe),Ke=new gs(Pe),Ve=new kl(P,Ie,je,Me,nt,Ke),He=new au(P,Pe),Ue=new Pl,Ge=new Vl(je),Ye=new fs(P,Ie,V,Be,h,s),qe=new Yl(P,Be,Me),rt=new ou(B,Ne,Me,V),Qe=new ms(B,je,Ne),et=new Ms(B,je,Ne),Ne.programs=Ve.programs,P.capabilities=Me,P.extensions=je,P.properties=Pe,P.renderLists=Ue,P.shadowMap=qe,P.state=V,P.info=Ne}_!==1009&&(M=new Ls(_,t.width,t.height,o,r,i));let at=new nu(P,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&e!==me&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){at.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(z.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=y.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),M!==null&&M.dispose(),Ye.dispose(),Ue.dispose(),Ge.dispose(),Fe.dispose(),Pe.dispose(),Ie.dispose(),Be.dispose(),ze.dispose(),nt.dispose(),rt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),F=!0}function st(){Xe(`WebGLRenderer: Context Restored.`),F=!1;let e=Ne.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;it(),Ne.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function ct(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),Pe.remove(e)}function dt(e){let t=Pe.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Le.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=Pe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Se===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),k=Ge.get(n),k.init(t),ee.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),I!==null&&I.updateLights(k.state.lightsArray),Ce=this.localClippingEnabled,Se=Ke.init(this.clippingPlanes,Ce),Se===!0&&Ke.setGlobalState(this.clippingPlanes,t),I!==null&&qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),k=ee.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Pe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Jo;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),k=Ge.get(e,ee.length),k.init(t),k.state.textureUnits=Fe.getTextureUnits(),ee.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,We,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ke.init(this.clippingPlanes,Ce),O=Ue.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,P.sortObjects)}vt(e,t,0,P.sortObjects),O.finish(),I!==null&&I.updateLights(k.state.lightsArray),P.sortObjects===!0&&O.sort(he,ge),Oe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Oe&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ke.beginShadows();let i=k.state.shadowsArray;if(qe.render(i,e,t),Se===!0&&Ke.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Oe&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(O,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Oe&&Ye.render(e),yt(O,e,t)}L!==null&&oe===0&&(Fe.updateMultisampleRenderTarget(L),Fe.updateRenderTargetMipmap(L)),r&&M.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),nt.resetDefaultState(),R=-1,se=null,ee.pop(),ee.length>0?(k=ee[ee.length-1],Fe.setTextureUnits(k.state.textureUnits),Se===!0&&Ke.setGlobalState(P.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,I!==null&&I.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=Be.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Se===!0&&Ke.setGlobalState(P.clippingPlanes,n),r&&V.viewport(z.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Zt(1,1,{generateMipmaps:!0,type:e?b:p,minFilter:f,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||z;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ue),de=P.getClearAlpha(),de<1&&P.setClearColor(0xffffff,.5),P.clear(),Oe&&Ye.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Se===!0&&Ke.setGlobalState(P.clippingPlanes,r),xt(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(ue,de),d!==void 0&&(r.viewport=d),P.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=De);let r=Pe.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Ve.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Dt(e,s),r.needsLights=W(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=Pe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Kc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=Pe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=De),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Rt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Pe.get(r),y=k.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===R;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==R&&(R=r.id,w=!0),C||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Fe),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Fe),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Fe),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Fe)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,Fe),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,Fe),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,Fe));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=lu()),w){if(E.setValue(B,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&He.refreshFogUniforms(O,a),He.refreshMaterialUniforms(O,r,me,pe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Kc.upload(B,Et(v),O,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Kc.upload(B,Et(v),O,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function W(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=Pe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Pe.get(e.texture).__webglTexture=t,Pe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Pe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Pe.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(z),V.scissor(ce),V.setScissorTest(le),R=-1;return}if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,Pe.get(e.texture).__webglTexture,Pe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Pe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Pe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?Pe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else z.copy(_e).multiplyScalar(me).round(),ce.copy(ve).multiplyScalar(me).round(),le=ye;if(n!==0&&(r=ne),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(z),V.scissor(ce),V.setScissorTest(le),i){let r=Pe.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Pe.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Pe.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}R=-1};function At(e){let t=Pe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=At(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,tt.convert(u),tt.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await $e(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Pe.get(e),r=Pe.get(t),h=Pe.get(n.__renderTarget),g=Pe.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Pe.has(e)){let n=Pe.get(e),r=Pe.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,re),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){Pe.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,V.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}},du=new URL(`player-m6kGBJmd.bin`,import.meta.url).href,fu={guard:[[.1275,.2057,.0035,.0589],[.1875,.2023,-.0043,.0492],[.2475,.1967,-.0076,.0529],[.3075,.1891,-.0154,.0668],[.3675,.1773,-.0193,.082],[.4275,.1716,-.0183,.0846],[.4875,.1671,-.0075,.0807],[.5475,.1519,.0074,.0784]],nv:55781,nt:75220,off:[0,334688,557812,609748,832872,1055996,1111780,1124228,1136676,1149124,1161572,1174020,1186468,1637788,1713008],ms:.012792925866594468,me:.021319850432038764,bones:[{n:`hips`,p:-1,j:[-0,1.0408,-.0036]},{n:`spine`,p:0,j:[0,1.1319,-.0368]},{n:`chest`,p:1,j:[0,1.2692,-.0366]},{n:`neck`,p:2,j:[0,1.6311,.0053]},{n:`head`,p:3,j:[0,1.7328,.048]},{n:`clav.L`,p:2,j:[.0236,1.5537,.0176]},{n:`ua.L`,p:5,j:[.2196,1.5231,.0118]},{n:`fa.L`,p:6,j:[.4106,1.308,.0145]},{n:`fb.L`,p:7,j:[.4813,1.2406,.1151]},{n:`hand.L`,p:8,j:[.5519,1.1731,.2156]},{n:`t1.L`,p:9,j:[.5522,1.1649,.2675]},{n:`t2.L`,p:10,j:[.5287,1.156,.2927]},{n:`t3.L`,p:11,j:[.5144,1.1406,.3298]},{n:`a1.L`,p:9,j:[.5834,1.1285,.3281]},{n:`a2.L`,p:13,j:[.5875,1.112,.3531]},{n:`a3.L`,p:14,j:[.587,1.0938,.373]},{n:`b1.L`,p:9,j:[.6017,1.1144,.3078]},{n:`b2.L`,p:16,j:[.611,1.0857,.3329]},{n:`b3.L`,p:17,j:[.6144,1.0615,.3539]},{n:`c1.L`,p:9,j:[.6109,1.105,.288]},{n:`c2.L`,p:19,j:[.6227,1.0777,.3057]},{n:`c3.L`,p:20,j:[.6278,1.0538,.3214]},{n:`d1.L`,p:9,j:[.6134,1.0946,.2656]},{n:`d2.L`,p:22,j:[.6204,1.0725,.2756]},{n:`d3.L`,p:23,j:[.622,1.0559,.2826]},{n:`thigh.L`,p:0,j:[.1128,1.0353,-.0147]},{n:`shin.L`,p:25,j:[.1565,.5598,.0212]},{n:`foot.L`,p:26,j:[.2004,.095,.0029]},{n:`toe.L`,p:27,j:[.1969,.0477,.1557]},{n:`clav.R`,p:2,j:[-.0236,1.5537,.0176]},{n:`ua.R`,p:29,j:[-.2196,1.5231,.0118]},{n:`fa.R`,p:30,j:[-.4106,1.308,.0145]},{n:`fb.R`,p:31,j:[-.4813,1.2406,.1151]},{n:`hand.R`,p:32,j:[-.5519,1.1731,.2156]},{n:`t1.R`,p:33,j:[-.5522,1.1649,.2675]},{n:`t2.R`,p:34,j:[-.5287,1.156,.2927]},{n:`t3.R`,p:35,j:[-.5144,1.1406,.3298]},{n:`a1.R`,p:33,j:[-.5834,1.1285,.3281]},{n:`a2.R`,p:37,j:[-.5875,1.112,.3531]},{n:`a3.R`,p:38,j:[-.587,1.0938,.373]},{n:`b1.R`,p:33,j:[-.6017,1.1144,.3078]},{n:`b2.R`,p:40,j:[-.611,1.0857,.3329]},{n:`b3.R`,p:41,j:[-.6144,1.0615,.3539]},{n:`c1.R`,p:33,j:[-.6109,1.105,.288]},{n:`c2.R`,p:43,j:[-.6227,1.0777,.3057]},{n:`c3.R`,p:44,j:[-.6278,1.0538,.3214]},{n:`d1.R`,p:33,j:[-.6134,1.0946,.2656]},{n:`d2.R`,p:46,j:[-.6204,1.0725,.2756]},{n:`d3.R`,p:47,j:[-.622,1.0559,.2826]},{n:`thigh.R`,p:0,j:[-.1128,1.0353,-.0147]},{n:`shin.R`,p:49,j:[-.1565,.5598,.0212]},{n:`foot.R`,p:50,j:[-.2004,.095,.0029]},{n:`toe.R`,p:51,j:[-.1969,.0477,.1557]},{n:`us.L`,p:5,j:[.2196,1.5231,.0118]},{n:`us.R`,p:29,j:[-.2196,1.5231,.0118]},{n:`kn.L`,p:25,j:[.1565,.5598,.0212]},{n:`kn.R`,p:49,j:[-.1565,.5598,.0212]},{n:`el.L`,p:6,j:[.4106,1.308,.0145]},{n:`el.R`,p:30,j:[-.4106,1.308,.0145]}],ex:{t4:[.5076,1.122,.3551],a4:[.5831,1.0714,.3944],b4:[.6145,1.0361,.3722],c4:[.6307,1.0263,.3355],d4:[.6255,1.035,.2916]},nb:12984,nm:3112},pu=new URL(`player-base-Cr9gxYGR.webp`,import.meta.url).href,mu=new URL(`player-mask-DfwqXZ6l.webp`,import.meta.url).href,hu=new URL(`player-normal-Cm6T2Cpc.webp`,import.meta.url).href,gu=new URL(`player-face-ZUB8_zM5.webp`,import.meta.url).href,_u=[.225,.082,.027],vu=[.135,.042,.014],yu=[.4,.2,.075],bu=[.02,.01,.007],xu=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Su=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Cu=(e,t,n)=>e+(t-e)*n,wu=18.5;function Tu(e,t,n){let r=t-1,i=r>0?10.2:11.6,a=r/i,o=Math.max(0,e-8),s=o/wu,c=Math.min(s,10/wu),l=c+Math.max(0,o-10)/11;return[Math.min(e,8)+wu*Math.sin(c)+11*(Math.sin(l)-Math.sin(c))-n*Math.sin(l),1+(i-n)*Math.sin(a),-.7+i*(1-Math.cos(a))+wu*(1-Math.cos(c))+11*(Math.cos(c)-Math.cos(l))+n*Math.cos(a)*Math.cos(l)]}function Eu(e=!1){let t=[],n=[],r=[],i=(e,r)=>(t.push(...e),n.push(...r),t.length/3-1),a=(e,n,a,o,s=.62)=>{let c=t.length/3;for(let t=0;t<=e;t++){let r=.5-.5*Math.cos(t/e*Math.PI),[c,l,u,d,f,p]=a(r),m=a(Math.max(0,r-.01)),h=a(Math.min(1,r+.01)),g=h[0]-m[0],_=h[1]-m[1],v=Math.hypot(g,_)||1;for(let e=0;e<n;e++){let t=e/n*Math.PI*2,a=Math.cos(t),m=Math.sin(t),h=Math.sign(a)*Math.abs(a)**s*u;i(Tu(c-_/v*h,l+g/v*h,p+(m>0?d:f)*m),o(r,t))}}for(let t=0;t<e;t++)for(let e=0;e<n;e++){let i=c+t*n+e,a=c+t*n+(e+1)%n;r.push(i,a,a+n,i,a+n,i+n)}},o=(e,n,a,o=6)=>{let s=e.map(e=>Tu(...e)),c=t.length/3;s.forEach((e,t)=>{let r=s[Math.max(0,t-1)],c=s[Math.min(s.length-1,t+1)],l=[c[0]-r[0],c[1]-r[1],c[2]-r[2]],u=Math.hypot(...l)||1;l.forEach((e,t)=>{l[t]/=u});let d=Math.abs(l[2])<.8?[0,0,1]:[1,0,0],f=[l[1]*d[2]-l[2]*d[1],l[2]*d[0]-l[0]*d[2],l[0]*d[1]-l[1]*d[0]],p=Math.hypot(...f);f.forEach((e,t)=>{f[t]/=p});let m=[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],h=t===0||t===s.length-1?n*.35:n;for(let t=0;t<o;t++){let n=t/o*Math.PI*2;i([0,1,2].map(t=>e[t]+h*(f[t]*Math.cos(n)+m[t]*Math.sin(n))),a)}});for(let e=0;e<s.length-1;e++)for(let t=0;t<o;t++){let n=c+e*o+t,i=c+e*o+(t+1)%o;r.push(n,i,i+o,n,i+o,n+o)}},s=(e,t,n)=>Math.sqrt(Math.max(4e-4,1-(e<t?(1-e/t)**2:e>1-n?(1-(1-e)/n)**2:0)));a(16,34,e=>{let t=Cu(-4,17,e),n=s(e,.22,.2),r=Cu(-6.6,-9.4,xu(e*1.5)),i=Cu(6.6,11.4,xu(e*1.4));return[t,(r+i)/2,(i-r)/2*(.35+.65*n),1.15*n,2.1*n,0]},(e,t)=>Math.sin(t)>.1?Su(_u,vu,xu(1.5-Math.abs(Math.cos(t))*1.6)):_u,.7);let c=(e,t,n,r,i,c)=>{let l=a=>{let o=s(a,.1,.12),l=xu(a/.42),u=l*l*(3-2*l);return[Cu(e[0],t[0],a),Cu(e[1],t[1],a)+i*Math.sin(a*Math.PI),Cu(n,r,a)*o,c*Cu(.4,.56,u)*o,c*Cu(.95,.7,u)*o,Cu(.35,.2,u)]};a(18,16,l,(e,t)=>{let n=Math.abs(Math.cos(t));return Su(Math.sin(t)>0?Su(vu,_u,xu(e*1.3-.2)):_u,bu,xu((n-.78)/.16)*.9)},.8);for(let e of[-.62,.62])o(Array.from({length:12},(t,n)=>{let r=l(.34+n/11*.56);return[r[0],r[1]+r[2]*e,r[5]-r[4]*.92]}),.16,Su(_u,bu,.55),5);return l},l=e?[c([7,3.7],[29.4,4.4],2.5,3.1,.15,2),c([7,.15],[30.6,.3],2.5,3.1,0,2),c([7,-3.4],[29.6,-3.8],2.5,3.1,-.1,2),c([2,-7],[27,-8],2.7,3.4,-.5,2.1)]:[c([7,3.7],[27.5,5.1],1.74,1.78,.5,1.8),c([7,.15],[29.9,.7],1.8,1.98,-.1,2),c([7,-3.4],[28.2,-4.1],1.72,1.8,-.42,1.7),c([2,-7],[23.8,-9.7],2.05,2.12,-.95,1.7)],u=e?c([.5,7.6],[27,16],2.8,3.4,.9,2.3):c([.5,7.6],[24.8,16.1],2.55,2.75,.7,2.15),d=(e,t,n)=>{let r=0;for(;r<1&&e(r)[0]<t;)r+=.01;let i=e(Math.min(.9,r));return i[1]+n*i[2]*.75},f=e?28:26;for(let e of[1,-1]){let n=t.length/3;for(let t=0;t<=24;t++)for(let n=0;n<=20;n++){let r=t/24,a=n/20,o=Cu(10.5,f-1.5*a+.8*Math.sin(a*Math.PI),r),s=d(l[0],o,1),c=d(u,o,-1),p=Math.sin(a*Math.PI*5)*Math.sin(r*Math.PI*6),m=a<.04||a>.96||r>.97;i(Tu(o,Cu(s,c,a),.1-1.1*Math.sin(a*Math.PI)*Math.sin(xu(r,0,.92)*Math.PI)+e*(.22+(m?0:.16*p))),m?_u:Math.abs(p)<.12?bu:p>0?Su(_u,yu,.45):vu)}for(let t=0;t<24;t++)for(let i=0;i<20;i++){let a=n+t*21+i,o=a+1,s=o+20+1,c=a+20+1;e>0?r.push(a,o,s,a,s,c):r.push(a,s,o,a,c,s)}}o(Array.from({length:13},(e,t)=>{let n=t/12,r=f-1.5*n+.8*Math.sin(n*Math.PI);return[r,Cu(d(l[0],r,1)-.5,d(u,r,-1)+.5,n),.15]}),.62,_u,8);for(let e=1;e<10;e++){let t=e/10,n=f-1.5*t+.8*Math.sin(t*Math.PI),r=Cu(d(l[0],n,1)-.5,d(u,n,-1)+.5,t);o([[n-.75,r,.35],[n-.2,r+.12,.88],[n+.55,r+.25,.55]],.13,yu,5)}for(let e=0;e<3;e++)for(let t of[.8,.87]){let n=l[e](t),r=l[e+1](e===2?t+.06:t);o([[n[0],n[1]-n[2]*.25,1.1],[n[0],n[1]-n[2]*.8,1.15],[(n[0]+r[0])/2,(n[1]-n[2]+r[1]+r[2])/2,.75],[r[0],r[1]+r[2]*.8,1.15],[r[0],r[1]+r[2]*.25,1.1]],.27,yu,6)}for(let[e,t,n]of[[[4.5,-7.6],[9.5,-3.6],[15.5,-1.6]],[[3.2,7.2],[7.6,3.4],[15.8,1.9]]])o(Array.from({length:12},(r,i)=>{let a=i/11,o=r=>(1-a)**2*e[r]+2*a*(1-a)*t[r]+a*a*n[r];return[o(0),o(1),1.12]}),.14,bu,5);let p=e=>{let t=Cu(-1,1,e);return[-3.7+7*Math.abs(t)**2.6,t<0?t*7.7:t*8.6]};o(Array.from({length:21},(e,t)=>{let[n,r]=p(t/20);return[n,r,.35]}),.6,bu,8);for(let e=1;e<15;e++){let[t,n]=p(e/15);o([[t-.35,n,.85],[t+.4,n*.97,1.15],[t+1.7,n*.9,1.1]],.17,yu,5)}o(Array.from({length:13},(e,t)=>{let n=t/12;return[6.6+1.1*Math.sin(n*Math.PI),Cu(-5.2,5.6,n),-2.1]}),.42,bu,7),a(8,18,e=>{let t=s(e,.3,.3);return[Cu(.4,5.2,e),.2,6.4*(.75+.25*t),.4*t,.85*t,-1.95]},e=>e<.12||e>.88?bu:Su(_u,yu,.38),.6);{let e=[[-5.6,0,bu],[-5.7,.35,bu],[-5.2,.55,Su(_u,bu,.35)],[-3.6,.62,_u],[-2,.75,_u],[-.6,.55,Su(_u,bu,.35)],[-.6,0,bu],[-3.2,-.1,bu]],n=t.length/3;for(let[t,n,r]of e)for(let e=0;e<26;e++){let a=e/26*Math.PI*2,o=1+.1*xu((t+5.6)/5);i([t,(3.45*o+n)*Math.cos(a),-.35+(2.75*o+n)*Math.sin(a)],r)}let o=e.length;for(let e=0;e<o;e++)for(let t=0;t<26;t++){let i=n+e*26+t,a=n+e*26+(t+1)%26,s=n+(e+1)%o*26+t,c=n+(e+1)%o*26+(t+1)%26;r.push(i,a,c,i,c,s)}a(6,10,e=>{let t=s(e,.25,.25);return[Cu(-4.6,-1.7,e),2,1.5*t,.12,.42*t,-3.25]},()=>Su(_u,yu,.3),.6)}return{pos:t,col:n,idx:r}}var Du=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ou=(e,t,n)=>{let r=Du((n-e)/(t-e));return r*r*(3-2*r)},ku=1.906,Au=.05,ju=.0874,Mu=.1185,Nu=.111,Pu=e=>{let t=Math.abs(Math.atan2(Math.sin(e),Math.cos(e)));return 1.812-.011*Ou(.7,1.7,t)-.018*Ou(1.9,3,t)};function Fu(e,t,n=0){let r=t*Math.PI/2,i=Pu(e),a=Math.cos(e),o=Math.sin(e),s=Math.max(0,Math.cos(r))**.8,c=Math.sin(r)**.84,l=-.01*Math.max(0,a)*Ou(.1,.9,c)*s,u=ju*s*o,d=Au+(a>0?Mu:Nu)*s*a+l,f=i+(ku-i)*c,p=u/ju**2,m=(f-i)*(f-i)/.0011*1.1+.4*c,h=(d-Au)/.0128,g=Math.hypot(p,m,h)||1;return[u+p/g*n,f+m/g*n,d+h/g*n]}function Iu(){let e=[],t=[],n=[],r=(n,r)=>(e.push(...n),t.push(r),t.length-1),i=(e,t,r,i)=>n.push(e,t,r,e,r,i),a=e=>+(e%12==0);for(let e=0;e<=16;e++)for(let t=0;t<72;t++)r(Fu(t/72*Math.PI*2,e/16,a(t)?-.0017:4e-4*Math.sin(t%12/12*Math.PI)),e===0?.8:1);for(let e=0;e<16;e++)for(let t=0;t<72;t++){let n=e*72+t,r=e*72+(t+1)%72;i(n,r,r+72,n+72)}let o=[0,.02].map((e,t)=>Array.from({length:72},(n,i)=>{let a=Fu(i/72*Math.PI*2,e,-.003-.003*t);return r([a[0],a[1]+.012*t,a[2]],.25)}));for(let e=0;e<72;e++){let t=(e+1)%72;i(e,o[0][e],o[0][t],t),i(o[0][e],o[1][e],o[1][t],o[0][t])}let s=(e,n,a,o=5,s=!1)=>{let c=e.length,l=t.length;e.forEach((t,i)=>{let l=e[s?(i+c-1)%c:Math.max(0,i-1)],u=e[s?(i+1)%c:Math.min(c-1,i+1)],d=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],f=Math.hypot(...d)||1,p=d.map(e=>e/f),m=[t[0],t[1]-1.8,t[2]-Au],h=m[0]*p[0]+m[1]*p[1]+m[2]*p[2],g=m.map((e,t)=>e-p[t]*h),_=Math.hypot(...g)||1,v=g.map(e=>e/_),y=[p[1]*v[2]-p[2]*v[1],p[2]*v[0]-p[0]*v[2],p[0]*v[1]-p[1]*v[0]];for(let e=0;e<o;e++){let i=e/o*Math.PI*2;r([0,1,2].map(e=>t[e]+n*(v[e]*Math.cos(i)+y[e]*Math.sin(i))),a)}});for(let e=0;e<(s?c:c-1);e++)for(let t=0;t<o;t++){let n=l+e*o+t,r=l+e*o+(t+1)%o,a=l+(e+1)%c*o+(t+1)%o,s=l+(e+1)%c*o+t;i(n,r,a,s)}};for(let e=0;e<6;e++)for(let t of[-1,1])s(Array.from({length:11},(n,r)=>Fu(e/6*Math.PI*2+t*(.026+.05*Ou(.6,1,r/10)),.03+r/10*.93,2e-4)),5e-4,.72,4);for(let e=0;e<6;e++){let t=(e/6+1/12)*Math.PI*2;s(Array.from({length:9},(e,n)=>Fu(t+.07*Math.cos(n/9*Math.PI*2),.66+.032*Math.sin(n/9*Math.PI*2),4e-4)),.0011,.6,5,!0)}{let e=t.length;for(let e=0;e<=3;e++)for(let t=0;t<12;t++){let n=e/3*Math.PI/2,i=t/12*Math.PI*2;r([.0075*Math.cos(n)*Math.sin(i),1.9047999999999998+.0045*Math.sin(n),Au+.0075*Math.cos(n)*Math.cos(i)],.92)}for(let t=0;t<3;t++)for(let n=0;n<12;n++){let r=e+t*12+n,a=e+t*12+(n+1)%12;i(r,a,a+12,r+12)}}let c=(e,t,n)=>{let r=e*2-1,i=Fu(r*1.16,.02,-.0015),a=.078*(1-Math.abs(r)**2.7)**.6,o=i[0]*(1-.05*t),s=(.008-.038*r*r)*t**.8;return[o,i[1]+.001-.27*a*t+s+.05*a*t*t+n,i[2]+a*t]},l=(e,n)=>{let a=t.length;for(let t=0;t<=10;t++)for(let i=0;i<=36;i++){let a=t/10,o=t===10||i===0||i===36;r(c(i/36,a,o?e*.25:e),n?o?.86:1:.32)}for(let e=0;e<10;e++)for(let t=0;t<36;t++){let r=a+e*37+t;n?i(r,r+36+1,r+36+2,r+1):i(r,r+1,r+36+2,r+36+1)}return a},u=l(.0016,!0),d=l(-.0016,!1);for(let e=0;e<36;e++){let t=u+370+e,n=d+370+e;i(t,n,n+1,t+1)}for(let e of[.28,.46,.64,.82])s(Array.from({length:25},(t,n)=>c(.06+n/24*.88,e,.0017)),4e-4,.78,3);return{pos:e,tone:t,idx:n}}var Y={skin:0,eyes:1,shirt:2,pants:3,belt:4,shoes:5,cap:6,helmet:7,chelmet:8,mask:9,chest:10,shin:11,glove:12,handL:13,handR:14,mitt:15,guard:16,ucap:17,umask:18,elbow:19,collar:20,bag:21,helmetR:22,ballcap:23},Lu=[Y.skin,Y.eyes,Y.shirt,Y.pants,Y.belt,Y.shoes],Ru={fielder:[...Lu,Y.ballcap,Y.handR],fielderL:[...Lu,Y.ballcap,Y.handL],first:[...Lu,Y.ballcap,Y.handR],firstL:[...Lu,Y.ballcap,Y.handL],batter:[...Lu,Y.helmet,Y.helmetR,Y.handL,Y.handR,Y.guard,Y.elbow],catcher:[...Lu,Y.chelmet,Y.mask,Y.chest,Y.shin,Y.mitt,Y.handR],umpire:[...Lu,Y.ucap,Y.umask,Y.handL,Y.handR,Y.collar,Y.bag],baseump:[...Lu,Y.ballcap,Y.handL,Y.handR,Y.collar],coach:[...Lu,Y.ballcap,Y.handL,Y.handR],bench:[...Lu,Y.ballcap,Y.handL,Y.handR],fan:[...Lu,Y.handL,Y.handR]},zu={},X={};fu.bones.forEach((e,t)=>{zu[e.n]=new G(...e.j),X[e.n]=t});var Bu=fu.bones.length;zu.hips.y;var Vu=fu.guard;function Hu(e){let t=e.y,n=Vu.length;if(t>Vu[n-1][0]+.06)return e;let r=0;for(;r<n-2&&t>Vu[r+1][0];)r++;let i=Vu[r],a=Vu[r+1],o=kt.clamp((t-i[0])/(a[0]-i[0]),0,1),s=Math.sign(e.x)*(i[1]+(a[1]-i[1])*o),c=i[2]+(a[2]-i[2])*o,l=i[3]+(a[3]-i[3])*o,u=e.x-s,d=e.z-c,f=Math.hypot(u,d),p=kt.smoothstep(Vu[n-1][0]+.06-t,0,.06);if(f<=l)return e;let m=1+(l/f-1)*p;return e.x=s+u*m,e.z=c+d*m,e}var Uu=null;async function Wu(){if(Uu)return Uu;let e=new lo,[t,n,r,i,a]=await Promise.all([fetch(du).then(e=>e.arrayBuffer()),e.loadAsync(pu),e.loadAsync(mu),e.loadAsync(hu),e.loadAsync(gu)]);n.colorSpace=a.colorSpace=Re;for(let e of[n,r,i,a])e.anisotropy=8;let{nv:o,nt:s,off:c}=fu,l=new Float32Array(o*3),u=new Int16Array(t,c[0],o*3);for(let e=0;e<l.length;e++)l[e]=u[e]/16384;let{nb:d,nm:f}=fu,p=(e,t,n=0)=>(e.set(t,n),e),m={position:new yr(l,3),normal:new yr(new Int8Array(t,c[1],o*4),4,!0),uv:new yr(p(new Uint16Array(o*2),new Uint16Array(t,c[2],d*2)),2,!0),skinIndex:new yr(new Uint8Array(t,c[3],o*4),4),skinWeight:new yr(new Uint8Array(t,c[4],o*4),4,!0),aPart:new yr(new Uint8Array(t,c[5],o),1),aLea:new yr(p(new Uint8Array(o*4),new Uint8Array(t,c[14],(o-d)*4),d*4),4,!0),...Object.fromEntries([0,1,2,3,4,5].map(e=>[`aFace${e}`,new yr(p(new Int8Array(o*4),new Int8Array(t,c[6+e],f*4)),4,!0)]))},h=new Uint16Array(t,c[12],s*3),g=new Uint8Array(t,c[13],s),_={},v=new Ir;for(let[e,t]of Object.entries(m))v.setAttribute(e,t);{let e=m.skinIndex.array,t=m.skinWeight.array,n=kt.smoothstep;for(let r=0;r<o;r++)if(m.aPart.getX(r)===Y.shirt){let i=Math.abs(l[r*3]),a=l[r*3+1],o=l[r*3+2],s=n(a,1.53,1.62)*(1-n(i,.09,.15))*(1-n(o,0,.06))*.85;if(s<.02)continue;let c=r*4,u=0;for(let e=0;e<4;e++)t[c+e]=Math.round(t[c+e]*(1-s)),t[c+e]<t[c+u]&&(u=e);let d=t[c+u],f=-1;for(let n=0;n<4;n++)e[c+n]===X.neck&&t[c+n]>0&&(f=n);if(f<0)f=u,e[c+u]=X.neck;else if(d<0)continue;let p=0;for(let e=0;e<4;e++)e!==f&&(p+=t[c+e]);t[c+f]=255-p}}Gu(m.skinIndex.array,m.skinWeight.array,l,h,e=>m.aPart.getX(e)===Y.shirt),qu(v,!1);let y=Yu(v,f),b=v.clone();qu(v,!0),qu(b,null);for(let[e,t]of Object.entries(Ru)){let n=[];for(let e=0;e<s;e++)t.includes(g[e])&&n.push(h[e*3],h[e*3+1],h[e*3+2]);let r=new Ir;for(let[t,n]of Object.entries((e===`umpire`||e===`baseump`?b:v).attributes))r.setAttribute(t,n);t.includes(Y.ballcap)&&n.push(...y);let i=/^(fielder|first)L?$/.test(e);if(i||t.includes(Y.mitt)){let t=e===`fielderL`||e===`firstL`,n=r.getAttribute(`position`).clone(),a=r.getAttribute(`skinIndex`).clone(),s=r.getAttribute(`skinWeight`).clone(),c=t?`R`:`L`,l=zu[`hand.${c}`],u=l.clone().sub(zu[`fa.${c}`]).normalize(),d=new G,f=new G;for(let e=0;e<o;e++)if(m.aPart.getX(e)===Y.skin&&m.position.getX(e)*(t?-1:1)>.3){let t=f.set(m.position.getX(e),m.position.getY(e),m.position.getZ(e)).sub(l).dot(u);if(t<-.05)continue;d.copy(l).addScaledVector(u,t),f.add(l).sub(d).multiplyScalar(1-(i?.26:.5)*kt.smoothstep(t,-.05,-.015)).add(d).addScaledVector(u,-Math.max(0,t+(i?.002:.015))),n.setXYZ(e,f.x,f.y,f.z),a.array.set([X[`fb.${c}`],0,0,0],e*4),s.array.set([255,0,0,0],e*4)}r.setAttribute(`position`,n),r.setAttribute(`skinIndex`,a),r.setAttribute(`skinWeight`,s)}if(e===`catcher`){let e=r.getAttribute(`position`).clone(),t=r.getAttribute(`skinIndex`).clone(),n=r.getAttribute(`skinWeight`).clone(),i=new G,a=kt.smoothstep,s=zu[`hand.L`],c=new G,l=r.getAttribute(`normal`).clone(),u=r.getAttribute(`aLea`).clone(),{d,n:f}=vd.L,p=wd.L.side,h=(e,t)=>(Math.atan2(t,e)*180/Math.PI+360)%360,g=e=>.8*Math.exp(-(((e-176)/8)**2))+.7*Math.exp(-(((e-122)/7)**2)),_=e=>a(e,70,100)*(1-a(e,235,275)),v=(e,t)=>{let n=Math.hypot(e,t),r=h(e,t);return 4.1*_(r)*(1-g(r))*a(n,6.2,9.4)*(1-.6*a(n,11,13.6))},y=(e,t)=>{let n=Math.hypot(e,t),r=h(e,t);return _(r)*Math.max(g(r)*a(n,6,9),Math.exp(-(((n-6.2)/1.1)**2))*.8)};for(let r=0;r<o;r++){let o=m.aPart.getX(r);if(i.fromBufferAttribute(e,r),o===Y.pants)Hu(i);else if(o===Y.shin&&i.y>.5){let e=a(i.y,.5,.64);i.z-=.03*e,i.x+=(Math.sign(i.x)*.157-i.x)*.06*e;let o=Math.round(255*a(i.y,.5,.575)),s=Math.round(70*a(i.y,.57,.63));if(i.y+=.024*e,o>0){let e=i.x>0?`L`:`R`;t.array.set([X[`shin.${e}`],X[`kn.${e}`],X[`thigh.${e}`],0],r*4),n.array.set([255-o,o-Math.min(o,s),Math.min(o,s),0],r*4)}}else if(o===Y.chest&&Math.abs(i.x)>.2&&i.y>1.49&&i.z<.09){let e=Math.sign(i.x),o=Math.min(1,(.345-Math.abs(i.x))/.145),s=o*o*(3-2*o);{let t=Math.max(0,Math.abs(i.x)-.215),n=.27*a(t,0,.06),r=i.y-1.53;i.x=e*(.215+(Math.abs(i.x)>.215?t*Math.cos(n)+r*Math.sin(n)*a(t,0,.03):Math.abs(i.x)-.215)+.005*a(t,0,.05)),i.y-=t*Math.sin(n)-.008*a(t,0,.05)}{let e=1.5;i.y=e+(i.y-e)*(1-.1*(1-s))}i.x-=e*.092*s,i.y+=.02*s;let c=Math.round(s*200);t.array.set([X[`us.${e>0?`L`:`R`}`],X[`clav.${e>0?`L`:`R`}`],0,0],r*4),n.array.set([255-c,c,0,0],r*4)}else if(o===Y.mitt){i.sub(s);let e=i.dot(d)*100,t=i.dot(p)*100,n=i.dot(f)*100,o=1-a(e,1,9);i.addScaledVector(p,.024*a(t,5,12)).addScaledVector(d,-.016*o).addScaledVector(f,(n>1?.015:-.006)*o+.012*a(t,6,12));{let n=c.fromBufferAttribute(m.normal,r).normalize(),o=n.dot(f),s=e-13.6,g=t-2.4,b=Math.hypot(s,g),x=h(s,g),S=a(b,9,12),C=a(x,62,82)*(1-a(x,108,135)),w=a(x,30,42)*(1-a(x,54,66)),T=a(x,150,172)*(1-a(x,205,232)),E=a(x,268,290)*(1-a(x,318,340)),D=S*(.012*_(x)+.038*C-.026*w-.024*T+.008*E)/Math.max(1,b);if(i.addScaledVector(d,s*D).addScaledVector(p,g*D),o<0&&i.addScaledVector(f,-.014*_(x)*S),o>0){let e=a(o,0,.5),t=v(s,g);i.addScaledVector(f,.01*t*e),n.addScaledVector(d,(v(s-.2,g)-v(s+.2,g))*2.5*e).addScaledVector(p,(v(s,g-.2)-v(s,g+.2))*2.5*e).normalize(),l.setXYZ(r,n.x,n.y,n.z);let c=r*4,m=1-.55*e*y(s,g);for(let e=0;e<3;e++)u.array[c+e]=Math.round(u.array[c+e]*m)}}i.add(s)}else continue;e.setXYZ(r,i.x,i.y,i.z)}r.setAttribute(`normal`,l),r.setAttribute(`aLea`,u),r.setAttribute(`position`,e),r.setAttribute(`skinIndex`,t),r.setAttribute(`skinWeight`,n)}if(e===`batter`||e===`umpire`){let e=r.getAttribute(`position`).clone(),t=new G,n=kt.smoothstep,i=new G,a=new G;for(let r=0;r<o;r++){let o=m.aPart.getX(r);if(o!==Y.elbow&&o!==Y.bag)continue;t.fromBufferAttribute(e,r);let s=Math.sign(t.x);if(o===Y.elbow){let e=s>0?`L`:`R`,r=t.y>zu[`fa.${e}`].y;i.copy(zu[r?`ua.${e}`:`fa.${e}`]),a.copy(zu[r?`fa.${e}`:`hand.${e}`]).sub(i).normalize();let o=t.clone().sub(i).dot(a);i.addScaledVector(a,o),t.sub(i);let c=t.length();t.multiplyScalar(1-.05*n(c,.052,.075)).add(i)}else{let e=1-n(t.y,.885,.955),r=.078;t.z=r+(t.z-r)*(1-.4*e*e),t.y-=.014*e*(1-Math.min(1,Math.abs(t.z-r)/.07)),t.x+=s*.008*e*(1-e)*4*n(Math.abs(t.x),.19,.22),t.x+=s*.006*Math.sin((t.y-.88)*24)*n(Math.abs(t.x),.19,.22),s<0&&(t.y-=.011*(1-n(t.y,.98,1.06)))}e.setXYZ(r,t.x,t.y,t.z)}r.setAttribute(`position`,e)}if(e===`umpire`){let e=r.getAttribute(`position`).clone(),t=e.array,n=kt.smoothstep;for(let e=0;e<o;e++)if(m.aPart.getX(e)===Y.shirt){let r=Math.abs(t[e*3]),i=t[e*3+1],a=t[e*3+2];a>0&&(t[e*3+2]+=.024*n(a,.02,.09)*n(i,1.14,1.24)*(1-n(i,1.44,1.54))*(1-n(r,.12,.19)))}r.setAttribute(`position`,e)}if(e===`baseump`){let e=r.getAttribute(`position`).clone(),t=e.array,n=kt.smoothstep;for(let e=0;e<o;e++){let r=m.aPart.getX(e);if(r!==Y.shirt&&r!==Y.pants&&r!==Y.belt)continue;let i=Math.abs(t[e*3]),a=t[e*3+1],o=t[e*3+2],s=n(a,.9,1.08)*(1-n(a,1.2,1.42))*(1-n(i,.17,.24));t[e*3+2]+=s*(.045*n(o,-.04,.09)+.008*Math.sign(o)),t[e*3]*=1+.07*s}r.setAttribute(`position`,e)}i&&Xu(r,n,e.endsWith(`L`)?`R`:`L`,e.startsWith(`first`)),r.setIndex(new yr(new Uint16Array(n),1)),r.boundingSphere=new Er(new G,1e4),_[e]=r}return Uu={geo:_,base:n,mask:r,normal:i,face:a},Uu}function Gu(e,t,n,r,i){let a=kt.smoothstep,o=new Map,s=new Map,c=[],l=[],u=[],d=e=>{let t=s.get(e);if(t!==void 0)return t;let r=n[e*3],d=n[e*3+1],f=n[e*3+2],p=Math.abs(r);if(!i(e)||p<.1||p>.34||d<1.18||d>1.56)return s.set(e,-1),-1;let m=[r,d,f].map(e=>Math.round(e*2e3)).join();return t=o.get(m),t===void 0&&(t=c.length,o.set(m,t),c.push([]),u.push(new Set),l.push(a(p,.12,.17)*(1-a(p,.27,.33))*a(d,1.2,1.28)*(1-a(d,1.47,1.54)))),c[t].push(e),s.set(e,t),t};for(let e=0;e<r.length;e+=3){let t=[d(r[e]),d(r[e+1]),d(r[e+2])];for(let e=0;e<3;e++){let n=t[e],r=t[(e+1)%3];n>=0&&r>=0&&n!==r&&(u[n].add(r),u[r].add(n))}}let f=c.map(n=>{let r=new Float32Array(Bu);for(let i=0;i<4;i++)r[e[n[0]*4+i]]+=t[n[0]*4+i];return r});c.forEach((e,t)=>{let r=n[e[0]*3],i=n[e[0]*3+1],o=n[e[0]*3+2],s=l[t]*.6*(1-a(o,-.01,.05))*(1-a(i,1.4,1.5))*(1-a(Math.abs(r),.235,.29)),c=r>0?`L`:`R`;for(let e of[`us.${c}`,`ua.${c}`]){let n=f[t][X[e]]*s;f[t][X[e]]-=n,f[t][X.chest]+=n}});for(let e=0;e<10;e++)f=f.map((e,t)=>{let n=u[t].size;if(!n||l[t]<.01)return e;let r=new Float32Array(Bu),i=l[t]*.7;for(let e of u[t])for(let t=0;t<Bu;t++)r[t]+=f[e][t]/n;for(let t=0;t<Bu;t++)r[t]=e[t]+(r[t]-e[t])*i;return r});c.forEach((n,r)=>{if(l[r]<.01)return;let i=Array.from(f[r],(e,t)=>[e,t]).sort((e,t)=>t[0]-e[0]).slice(0,4),a=i.reduce((e,t)=>e+t[0],0),o=i.map(e=>Math.round(e[0]/a*255));o[0]+=255-o.reduce((e,t)=>e+t,0);for(let r of n)for(let n=0;n<4;n++)e[r*4+n]=i[n][1],t[r*4+n]=o[n]})}var Ku=[[0,.115,1.513],[15,.106,1.539],[30,.096,1.559],[45,.093,1.573],[60,.09,1.598],[75,.089,1.61],[90,.091,1.629],[105,.099,1.645],[120,.107,1.649],[135,.105,1.641],[150,.097,1.632],[165,.096,1.626],[180,.095,1.614]];function qu(e,t){let n=e.getAttribute(`position`).clone(),r=e.getAttribute(`aPart`),i=kt.smoothstep,a=new G;if(t===!1)for(let e of[`L`,`R`]){let t=zu[`ua.${e}`],o=zu[`fa.${e}`].clone().sub(t).normalize(),s=new G(o.y,-o.x,0).normalize(),c=new G().crossVectors(o,s),l=Math.sign(t.x),u=[];for(let e=0;e<n.count;e++)if(r.getX(e)===Y.shirt&&n.getX(e)*l>.25){a.fromBufferAttribute(n,e).sub(t);let r=a.dot(o);r>.08&&u.push([e,r,Math.atan2(a.dot(c),a.dot(s)),Math.hypot(a.dot(c),a.dot(s))])}for(let[e,r,l,d]of u){let u=d*(1-.05*i(r,.09,.2))+.012*i(-Math.cos(l),.1,.85)*i(r,.1,.2),f=r-.036*i(r,.09,.247);a.copy(t).addScaledVector(o,f).addScaledVector(s,Math.cos(l)*u).addScaledVector(c,Math.sin(l)*u),n.setXYZ(e,a.x,a.y,a.z)}}else for(let e=0;e<n.count;e++){if(r.getX(e)!==(t?Y.shirt:Y.collar)||(a.fromBufferAttribute(n,e),a.y<1.36))continue;let o=a.z-.022,s=Math.hypot(a.x,o),c=Math.atan2(Math.abs(a.x),o)*180/Math.PI,l=Math.min(11,Math.floor(c/15)),u=c/15-l,d=Ku[l][1]+(Ku[l+1][1]-Ku[l][1])*u,f=Ku[l][2]+(Ku[l+1][2]-Ku[l][2])*u,p=1-i(c,20,75);if(t){let t=1-i(Math.hypot(s-d,a.y-f),.004,.085),r=1-t*(.15-.09*p+.095*i(c,78,112));n.setXYZ(e,a.x*r,a.y+t*(.01+.022*p),.022+o*r)}else if(a.y>1.54){let t=1+.02*i(a.y,1.56,1.62);n.setXYZ(e,a.x*t,a.y>f?f+(a.y-f)*.55:a.y,.022+o*t)}}if(t===!1){for(let e=0;e<n.count;e++)if(r.getX(e)===Y.shirt){let t=n.getX(e),r=n.getY(e),a=n.getZ(e),o=Math.abs(t),s=i(-a,0,.09)*i(r,1.1,1.22)*(1-i(r,1.46,1.54))*(1-i(o,.16,.21)),c=i(o,.17,.225)*(1-i(o,.29,.35))*i(r,1.42,1.5);n.setXYZ(e,t-Math.sign(t)*.009*c,r-.009*c,a+.011*s)}}e.setAttribute(`position`,n)}function Ju(e,t){let n=e.getAttribute(`position`).count;return(r,i)=>{let a=e.getAttribute(r),o=a.itemSize,s=new a.array.constructor((n+t)*o);s.set(a.array.subarray(0,n*o));for(let e=0;e<t;e++)i(s,(n+e)*o,e);e.setAttribute(r,new yr(s,o,a.normalized))}}function Yu(e,t){let n=Iu(),r=n.tone.length,i=e.getAttribute(`position`).count,a=new Ir;a.setAttribute(`position`,new yr(new Float32Array(n.pos),3)),a.setIndex(n.idx),a.computeVertexNormals();let o=a.getAttribute(`normal`),s=Ju(e,r),c=e.getAttribute(`position`),l=e.getAttribute(`aPart`),u=[];for(let e=0;e<t;e++)l.getX(e)===Y.skin&&c.getY(e)>1.765&&u.push(e);let d=Array.from({length:r},(e,t)=>{let r=n.pos[t*3],i=n.pos[t*3+1],a=Math.min(n.pos[t*3+2],.17);return u.map(e=>[(c.getX(e)-r)**2+(c.getY(e)-i)**2+(c.getZ(e)-a)**2,e]).sort((e,t)=>e[0]-t[0]).slice(0,6).map(([e,t])=>[1/(e+1e-5),t])});s(`position`,(e,t,r)=>{for(let i=0;i<3;i++)e[t+i]=n.pos[r*3+i]}),s(`normal`,(e,t,n)=>{e[t]=o.getX(n)*127,e[t+1]=o.getY(n)*127,e[t+2]=o.getZ(n)*127}),s(`uv`,()=>{}),s(`skinIndex`,(e,t)=>{e[t]=X.head}),s(`skinWeight`,(e,t)=>{e[t]=255}),s(`aPart`,(e,t)=>{e[t]=Y.ballcap});for(let e=0;e<6;e++)s(`aFace${e}`,(t,n,r)=>{if(e>3)return;let i=d[r].reduce((e,t)=>e+t[0],0);for(let e=0;e<3;e++)t[n+e]=d[r].reduce((n,r)=>n+r[0]*t[r[1]*4+e],0)/i});return s(`aLea`,(e,t,r)=>{for(let i=0;i<3;i++)e[t+i]=Math.sqrt(n.tone[r])*255;e[t+3]=234}),n.idx.map(e=>e+i)}function Xu(e,t,n,r=!1){let i=Eu(r),{d:a,n:o}=vd[n],s=wd[n].side,c=zu[`hand.${n}`],l=i.pos.length/3,u=e.getAttribute(`position`).count,d=new G,f=new Float32Array(l*3);for(let e=0;e<l;e++)d.copy(c).addScaledVector(a,i.pos[e*3]/100).addScaledVector(s,i.pos[e*3+1]/100).addScaledVector(o,i.pos[e*3+2]/100).toArray(f,e*3);let p=new G().crossVectors(a,s).dot(o)<0,m=i.idx.slice();if(p)for(let e=0;e<m.length;e+=3)[m[e],m[e+1]]=[m[e+1],m[e]];let h=new Ir;h.setAttribute(`position`,new yr(f,3)),h.setIndex(m),h.computeVertexNormals();let g=h.getAttribute(`normal`),_=Ju(e,l);_(`position`,(e,t,n)=>{for(let r=0;r<3;r++)e[t+r]=f[n*3+r]}),_(`normal`,(e,t,n)=>{e[t]=g.getX(n)*127,e[t+1]=g.getY(n)*127,e[t+2]=g.getZ(n)*127}),_(`uv`,()=>{});let v=e=>{let t=i.pos[e*3],n=i.pos[e*3+1],r=kt.smoothstep,a=r(t,-1,9);return n<3?[`c1`,r(-n,-2.5,6)*a]:[`t1`,r(n,5,13)*a]};_(`skinIndex`,(e,t,r)=>{e[t]=X[`hand.${n}`],e[t+1]=X[`${v(r)[0]}.${n}`]}),_(`skinWeight`,(e,t,n)=>{let r=Math.round(v(n)[1]*255);e[t]=255-r,e[t+1]=r}),_(`aPart`,(e,t)=>{e[t]=Y.glove});for(let e=0;e<6;e++)_(`aFace${e}`,()=>{});_(`aLea`,(e,t,n)=>{for(let r=0;r<3;r++)e[t+r]=Math.sqrt(i.col[n*3+r])*255;e[t+3]=70});for(let e of m)t.push(e+u)}var Zu=e=>new K(e);function Qu(e){let t=Zu(e.jersey),n=Zu(e.trim),r=Zu(e.pants),i=Zu(e.cap),a=Zu(`#ffffff`),o=[Zu(`#ffffff`).multiplyScalar(1.3),Zu(`#fff0e4`).multiplyScalar(1.12),Zu(`#ead0ba`),Zu(`#8f6a54`)][e.skin??0],s=Array.from({length:51},()=>a.clone()),c=(e,t,n,r)=>{s[e*3]=t,s[e*3+1]=n,s[e*3+2]=r},l=e.gloves?Zu(e.gloves):o;c(Y.handL,o,o,l),c(Y.handR,o,o,l),c(Y.skin,e.sleeve?Zu(e.sleeve):o,o,e.gloves?Zu(e.gloves):o),c(Y.shirt,t,n,r),c(Y.pants,t,n,r),c(Y.belt,t,i,r);for(let e of[Y.shoes,Y.cap])c(e,i,i,i);return s}var $u=`
float rg(vec2 p) { float n = vn(p) * 2. - 1.; n = 1. - n * n; return n * n * .85; } // 둥근 마루
float pitOf(vec3 p) { float x = abs(p.x); return vPart > 2.5 ? 0. : smoothstep(.15, .20, x) * (1. - smoothstep(.27, .33, x)) * smoothstep(1.20, 1.30, p.y) * (1. - smoothstep(1.43, 1.50, p.y)); } // 겨드랑이: 옷감이 겹쳐 눌리는 자리
float foldH(vec3 p, float sd, float fz) { // sd와 fz(왼쪽, 앞쪽)는 화소마다 한 번만 정해, 경계에서 값이 튀지 않게 한다
  float ax = abs(p.x), h = 0.;
  if (vPart > 2.5) {
    float kn = mix(uBendL.y, uBendL.x, sd), hp = mix(uBendL.w, uBendL.z, sd), y = p.y, lx = ax - .113 - (1.035 - y) * .093, z = p.z, an = lx * 11. + fz * 5.;
    float wob = vn(vec2(lx * 14. + sd * 7., y * 9.)) * .05;
    float back = smoothstep(.05, -.05, z), front = 1. - back;
    h += .0075 * kn * back * exp(-pow((y - .56) / .085, 2.)) * rg(vec2(an * 1.1 + sd * 5., (y + wob + abs(lx) * .5) * 34.)); // 오금
    h += .0045 * kn * front * exp(-pow((y - .66) / .10, 2.)) * rg(vec2(lx * 26. + (y - .56) * 9. * sign(lx), y * 7. + sd * 3.)); // 무릎 위로 당겨진 주름
    vec2 c = vec2(ax - .02, y - .93); float r = length(c), a = atan(c.y, c.x);
    h += (.0025 + .0075 * hp) * smoothstep(-.03, .03, z) * smoothstep(.03, .07, r) * exp(-r * r / .026) * rg(vec2(a * 3.4 + sd * 4., r * 7.)); // 사타구니에서 퍼지는 주름
    h += (.002 + .003 * hp) * back * exp(-pow((y - .86) / .06, 2.)) * rg(vec2(ax * 7. + sd * 3., (y + ax * .5) * 30.)); // 엉덩이 밑
    h += .0050 * smoothstep(.40, .22, y) * smoothstep(.09, .13, y) * rg(vec2(an * 1.3 + sd * 9., (y + wob * .7) * 25.)); // 발목 위에 쌓인 천
    h += .0035 * smoothstep(.2, .5, y) * smoothstep(1.0, .8, y) * rg(vec2(an * 2.6 + sd * 11., y * 3.6)); // 늘어진 세로 주름
  } else {
    float up = mix(uBendB.y, uBendB.x, sd), y = p.y, z = p.z + .02, an = p.x * 6.5 + fz * 5., arm = smoothstep(.19, .25, ax);
    float body = 1. - arm, tw = uBendB.z, bd = uBendB.w, wob = vn(vec2(an * 3., y * 8.)) * .05;
    h += .0085 * body * smoothstep(1.25, 1.10, y) * smoothstep(1.035, 1.07, y) * rg(vec2(an * 4.2, y * 5.)); // 허리띠 위로 부푼 천
    h += .0070 * body * abs(tw) * smoothstep(1.04, 1.12, y) * smoothstep(1.52, 1.36, y) * rg(vec2(y * 5.5 - an * .5 * sign(tw) + 3., (y * .8 + p.x * sign(tw) * (fz * 1.6 - .8) + wob) * 17.)); // 비틀린 몸통의 빗금 주름
    h += .0075 * body * bd * smoothstep(-.01, .05, z) * exp(-pow((y - 1.18) / .09, 2.)) * rg(vec2(an * 1.6, (y + wob) * 24.)); // 숙인 배
    vec2 c = vec2(ax - .185, y - 1.40); float r = length(c), a = atan(c.y, -c.x);
    h += (.0035 + .0055 * up) * smoothstep(.02, .06, r) * exp(-r * r / .022) * rg(vec2(a * 2.3 + r * 5. + sd * 6. + fz * 3., r * 3.4 + wob * 14.)); // 겨드랑이에서 퍼지는 주름
    float al = dot(vec2(ax - .22, y - 1.523), vec2(.664, -.747)), ac = dot(vec2(ax - .22, y - 1.523), vec2(.747, .664));
    h += .0060 * arm * smoothstep(.02, .08, al) * smoothstep(.25, .17, al) * rg(vec2(ac * 9. + p.z * 7. + sd * 5., (al + ac * .4 + wob * .6) * 24.)); // 소매
    h += .0030 * body * smoothstep(1.2, 1.32, y) * smoothstep(1.56, 1.42, y) * rg(vec2(an * 2.4 + 2., y * 3.2)); // 가슴과 등의 옅은 주름
  }
  return h * (vPart > 2.5 ? 1.75 : 1.45);
}
vec3 drape(vec3 N, inout vec3 c) {
  vec3 dx = dFdx(vRest), dy = dFdy(vRest); float w = max(length(dx), length(dy)); if (w > .02) return N;
  float sd = step(0., vRest.x), fz = step(vPart > 2.5 ? -.005 : -.02, vRest.z), h0 = foldH(vRest, sd, fz), hx = foldH(vRest + dx, sd, fz) - h0, hy = foldH(vRest + dy, sd, fz) - h0, k = smoothstep(.02, .006, w) * smoothstep(.12, .40, abs(dot(N, normalize(vViewPosition)))) * (1. - .75 * pitOf(vRest)); hx *= step(abs(hx), 1.1 * w); hy *= step(abs(hy), 1.1 * w); hx = clamp(hx, -.7 * w, .7 * w); hy = clamp(hy, -.7 * w, .7 * w); // 앞뒤와 좌우가 바뀌는 자리의 끊긴 값은 버린다
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), a = cross(sy, N), b = cross(N, sx); float det = dot(sx, a) * (gl_FrontFacing ? 1. : -1.);
  c *= 1. - .16 * k * smoothstep(.0055, .0, h0);
  return normalize(abs(det) * N - sign(det) * k * (hx * a + hy * b));
}`;function ed(e,t){let n=new Na({map:e.base,normalMap:e.normal,normalScale:new W(.95,.95),roughness:.86,metalness:0,side:2}),r={uMask:{value:e.mask},uPal:{value:Qu(t)},uDecal:{value:t.decal??null},uHasDecal:{value:+!!t.decal},uSkin:{value:Qu(t)[1].multiplyScalar(t.face?.tone??1)},uFace:{value:e.face},uTile:{value:t.face?.tile??1},uFaceW:{value:new Yt(...t.face?.w??[0,0,0,0])},uExpr:{value:new W},uLook:{value:new Yt(...(t.face?.look??[0,0,0,0]).map((e,t)=>t<3?e*1.7:e))},uAge:{value:t.face?.age??0},uMore:{value:new Yt(...t.face?.more??[0,0,0,0])},uBrow:{value:t.face?.brow??0},uDirt:{value:0},uUnder:{value:Zu(t.sleeve??t.cap)},uPolo:{value:+!!t.polo},uSleeve:{value:+!!t.sleeve},uLead:{value:t.lead??0},uTeam:{value:Zu(t.cap)},uBendL:{value:new Yt},uBendB:{value:new Yt},uCross:{value:new W},uDrag:{value:new W},uReach:{value:new W},uGuard:{value:Vu.map(e=>new Yt(...e))}};return n.userData.u=r,n.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aPart; attribute vec4 aFace0; attribute vec4 aFace1; attribute vec4 aFace2; attribute vec4 aFace3; attribute vec4 aFace4; attribute vec4 aFace5; uniform vec4 uFaceW, uLook, uMore; uniform vec2 uExpr; attribute vec4 aLea; varying vec4 vLea; varying float vHead; uniform float uLead; varying vec3 vRestN;
uniform vec2 uCross, uReach, uDrag; uniform vec3 uPal[51]; uniform vec4 uGuard[8]; varying vec3 vRest; varying vec3 vR; varying vec3 vG; varying vec3 vB; varying float vPart; varying float vFold;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest = position; vRestN = normal; vPart = aPart; if (abs(aPart - 5.) < .5) transformed.y -= .16 * max(0., position.y - .035) * smoothstep(.10, .17, position.z); // 앞코를 낮춘다
vFold = 0.; if (abs(aPart - 2.) < .5) { float dw = smoothstep(1.03, 1.13, position.y) * (1. - smoothstep(1.28, 1.46, position.y)) * (1. - .7 * smoothstep(.19, .26, abs(position.x))), da = uDrag.x * dw; transformed.xz = vec2(transformed.x + transformed.z * da, transformed.z - transformed.x * da) * (1. + .22 * abs(da)); transformed.y += uDrag.y * dw; } if (abs(aPart - 2.) < .5) { float ax = abs(position.x), c = (position.x > 0. ? uCross.x : uCross.y) * smoothstep(.12, .21, ax) * (1. - smoothstep(.27, .33, ax)) * smoothstep(1.10, 1.30, position.y) * (1. - smoothstep(1.42, 1.52, position.y)); vFold = c * smoothstep(1.26, 1.34, position.y); c *= 1. - smoothstep(.02, .09, position.z); transformed.x -= sign(position.x) * .058 * c; transformed.z += .034 * c * smoothstep(.03, -.05, position.z); vec2 o = max(uCross, uReach); float r = (position.x > 0. ? o.x : o.y) * smoothstep(.02, .15, ax) * (1. - smoothstep(.25, .32, ax)) * smoothstep(1.07, 1.21, position.y) * (1. - smoothstep(1.27, 1.44, position.y)) * smoothstep(.10, -.04, position.z); transformed.x -= sign(position.x) * .060 * r; transformed.z += .040 * r * smoothstep(.04, -.06, position.z); } // 팔이 몸 앞을 가로지르면 겨드랑이 뒤쪽 옷이 등으로 당겨진다
if ((abs(aPart - 16.) < .5 || abs(aPart - 19.) < .5) && position.x * uLead <= 0.) transformed = vec3(0., .9, 0.); // 정강이와 팔꿈치 보호대는 투수 쪽에만 찬다
if (abs(aPart - 7.) < .5 && uLead < -.5 || abs(aPart - 22.) < .5 && uLead > -.5) transformed = vec3(0., 1.8, 0.); // 헬멧은 투수 쪽 귀만 덮는다
if (aPart < .5 && position.x * uLead > 0. && position.y > 1.7 && abs(position.x) < .12) transformed.x = clamp(transformed.x, -.077, .077); // 덮인 귀는 눌러 넣는다
if (aPart > 2.5 && aPart < 3.5 && position.x * uLead > 0. && position.y < uGuard[7].x + .06) {
  vec4 g = uGuard[0]; for (int i = 0; i < 7; i++) g = mix(g, uGuard[i + 1], clamp((position.y - uGuard[i].x) / (uGuard[i + 1].x - uGuard[i].x), 0., 1.));
  vec2 c = vec2(sign(position.x) * g.y, g.z), e = position.xz - c; float d = length(e); transformed.xz = c + e * mix(1., min(1., (g.w - .002) / max(d, 1e-4)), smoothstep(uGuard[7].x + .06, uGuard[7].x, position.y) * smoothstep(.115, .16, position.y));
}
 vLea = aLea; vHead = max(step(aPart, .5) * step(abs(position.x), .19) * step(1.30, position.y), step(abs(aPart - 1.), .5));
transformed += (aFace0.xyz * uFaceW.x + aFace1.xyz * uFaceW.y + aFace2.xyz * uFaceW.z + aFace3.xyz * uFaceW.w) * ${fu.ms.toFixed(4)} + (aFace4.xyz * uExpr.x + aFace5.xyz * uExpr.y) * ${fu.me.toFixed(4)}; if (vHead > .5 && position.y > 1.60) { // 선수마다 다른 턱, 광대, 코, 눈꺼풀, 입꼬리
  float y = 1.651 + (position.y - 1.6885) * .934, ax = abs(position.x), fr = smoothstep(.07, .13, position.z); bool sk = aPart < .5;
  if (sk) {
    transformed.x *= 1. + .085 * uLook.x * smoothstep(1.700, 1.655, y) * smoothstep(1.598, 1.622, y) + .035 * uLook.y * exp(-pow((y - 1.692) / .016, 2.)) * smoothstep(.045, .06, ax);
    float ns = exp(-pow(position.x / .017, 2.)) * smoothstep(1.664, 1.676, y) * smoothstep(1.728, 1.695, y) * smoothstep(.135, .15, position.z); transformed.z += .0032 * uLook.y * ns; transformed.x *= 1. + .16 * uLook.y * ns; transformed.y -= .0014 * uLook.x * ns;
    float ey = exp(-pow((ax - .032) / .017, 2.)) * fr; transformed.y -= ey * (.0019 + .0010 * uLook.z + .0009 * uLook.x * sign(position.x)) * exp(-pow((y - 1.729) / .0045, 2.)); // 윗눈꺼풀
    transformed.y -= (.0023 + .0015 * uLook.z) * exp(-pow((ax - .017) / .010, 2.)) * exp(-pow((y - 1.741) / .006, 2.)) * fr; // 눈썹 안쪽
    transformed.y += (.0012 * uMore.x + .0016 * uLook.y * sign(position.x)) * exp(-pow((ax - .040) / .012, 2.)) * exp(-pow((y - 1.743) / .007, 2.)) * fr; // 눈썹 바깥: 좌우가 조금 다르다
    transformed.y += (.0018 * uLook.z + .0012 * uLook.x * sign(position.x)) * exp(-pow((ax - .025) / .008, 2.)) * exp(-pow((y - 1.650) / .007, 2.)) * fr; // 입꼬리
    transformed.y -= .0060 * uMore.z * smoothstep(1.668, 1.628, y) * smoothstep(1.598, 1.618, y) * smoothstep(-.02, .06, position.z); // 턱 길이
    float ck = exp(-pow((y - 1.678) / .020, 2.)) * smoothstep(.028, .052, ax) * smoothstep(-.02, .05, position.z); transformed.x *= 1. + .050 * uMore.w * ck; // 볼살
    float lp = exp(-pow(ax / .024, 4.)) * exp(-pow((y - 1.651) / .010, 2.)) * fr; transformed.z += .0018 * uMore.y * lp; transformed.y += (y - 1.651) * .30 * uMore.y * lp; // 입술
    transformed.y += (y - 1.7235) * .20 * uMore.x * exp(-pow((ax - .032) / .016, 2.)) * exp(-pow((y - 1.7235) / .009, 2.)) * fr; // 눈 크기
  }
}
int pi = min(int(aPart + .5), 16) * 3; vR = uPal[pi]; vG = uPal[pi + 1]; vB = uPal[pi + 2];`),e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,Xo.shadowmap_pars_fragment.replaceAll(`interleavedGradientNoise( gl_FragCoord.xy ) * PI2`,`0.7`)).replace(`#include <common>`,`#include <common>
uniform sampler2D uFace; uniform float uBrow; uniform vec4 uLook; uniform float uAge; uniform float uTile; uniform float uDirt; float hs(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.55); } float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1.)), f.x), f.y); } uniform vec3 uUnder, uTeam; uniform float uLead, uPolo, uSleeve; uniform vec4 uBendL, uBendB; varying vec4 vLea; varying vec3 vRestN; varying float vHead; float gearGloss = 0.; uniform sampler2D uMask; uniform sampler2D uDecal; uniform float uHasDecal; uniform vec3 uSkin; varying vec3 vRest; varying vec3 vR; varying vec3 vG; varying vec3 vB; varying float vPart; varying float vFold;
${$u}`).replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 mk = texture2D(uMask, vMapUv).rgb; vec3 fc = texture2D(uFace, vec2((uTile + vMapUv.x) * .25, vMapUv.y)).rgb; bool head = vHead > .5; if (head) { diffuseColor.rgb = fc; mk = vec3(0.);
  if (vPart < .5 && vRest.y > 1.60) { // y는 이목구비 높이에 맞춘 값: 입 1.651, 눈 1.729
    float l = dot(fc, vec3(.333)), ax = abs(vRest.x), y = 1.651 + (vRest.y - 1.6885) * .934, hair = smoothstep(.075, .03, l), gr = vn(vec2(vRest.z * 900., y * 260.)) * .6 + vn(vec2(vRest.z * 300., y * 700.)) * .4;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .20, .205) * (.7 + .5 * gr), uAge * hair * smoothstep(.052, .064, ax) * smoothstep(.10, .06, vRest.z) * (.55 + .4 * gr)); // 희끗한 옆머리
    float bw = exp(-pow((y - 1.7425 - .10 * (ax - .03) + 3.2 * (ax - .034) * (ax - .034)) / .0042, 2.)) * smoothstep(.010, .016, ax) * smoothstep(.056, .046, ax) * step(.08, vRest.z); diffuseColor.rgb *= 1. + (uBrow > 0. ? -.42 : -.30) * uBrow * bw * (.7 + .6 * gr); // 눈썹 짙기
    float beard = smoothstep(1.672, 1.655, y + .10 * max(0., ax - .035)) * smoothstep(.02, .06, vRest.z) * smoothstep(1.600, 1.612, y) * smoothstep(.006, .012, length(vec2(ax * .45, y - 1.651))) + smoothstep(.026, .018, ax) * smoothstep(1.657, 1.660, y) * smoothstep(1.673, 1.667, y) * step(.1, vRest.z);
    diffuseColor.rgb *= mix(vec3(1.), vec3(.66, .70, .76) * (.86 + .28 * vn(vRest.xy * 1500.)), clamp(beard, 0., 1.) * uLook.w * .75); // 수염 자국
    float fold = abs(ax - .021 - (1.682 - y) * .42) / .0022; diffuseColor.rgb *= 1. - .20 * uAge * exp(-fold * fold) * smoothstep(1.650, 1.660, y) * smoothstep(1.686, 1.676, y) * step(.1, vRest.z); // 입가 주름
    float fr = smoothstep(.05, .10, vRest.z), sk = smoothstep(.05, .14, l), mx = max(fc.r, max(fc.g, fc.b)), sat = (mx - min(fc.r, min(fc.g, fc.b))) / max(mx, .01);
    diffuseColor.rgb *= mix(vec3(1.), vec3(.50, .47, .45), smoothstep(.42, .22, sat) * smoothstep(.10, .25, l) * smoothstep(.030, .024, ax) * smoothstep(.010, .006, abs(y - 1.651)) * step(.08, vRest.z)); // 입술 사이로 보이는 이는 입 안의 그늘에 있다
    float red = exp(-pow((ax - .046) / .020, 2.) - pow((y - 1.692) / .016, 2.)) + .8 * exp(-pow(ax / .013, 2.) - pow((y - 1.690) / .010, 2.)) + .9 * smoothstep(.070, .078, ax) * smoothstep(.06, .03, abs(vRest.z)); diffuseColor.rgb *= mix(vec3(1.), vec3(1.05, .90, .87), clamp(red, 0., 1.) * sk * .8); // 볼, 코끝, 귀의 붉은 기
    diffuseColor.rgb *= 1. + (vn(vRest.xy * 95. + vRest.z * 60.) - .5) * .09 * sk + (vn(vRest.xy * 420. + vRest.z * 260.) - .5) * .08 * sk; // 고르지 않은 살빛
    { float A = .24 * exp(-pow(ax / .016, 2.) - pow((y - 1.6405) / .0036, 2.)) + .16 * exp(-pow((ax - .0265) / .0045, 2.) - pow((y - 1.650) / .006, 2.)) + .20 * exp(-pow((ax - .034) / .015, 2.) - pow((y - 1.7195 + .10 * (ax - .034)) / .0024, 2.)) + .13 * exp(-pow((ax - .030) / .017, 2.) - pow((y - 1.7125) / .0036, 2.)) + .14 * exp(-pow((ax - .0165) / .0035, 2.) - pow((y - 1.6765) / .007, 2.)) + .10 * exp(-pow((ax - .0045) / .0022, 2.) - pow((y - 1.6625) / .005, 2.)); diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .30, .27), clamp(A, 0., .5) * fr * sk); } // 아랫입술 밑, 입꼬리, 눈 밑, 콧방울 옆, 인중의 옅은 그늘
    diffuseColor.rgb *= 1. - .40 * smoothstep(1.716, 1.758, y) * fr; // 챙이 이마와 눈두덩에 드리운 그늘
  }
  // 뒤통수와 목덜미: 짧게 깎은 머리카락을 결을 따라 칠한다
  float ang = abs(vRest.x) / max(.02, .045 - vRest.z), bk = smoothstep(1.5, .95, ang) * step(vRest.z, .03); if (bk > 0. && vPart < .5) { // 뒤쪽
    vec3 hr = texture2D(uFace, vec2((uTile + .30) * .25, .09)).rgb, sk = texture2D(uFace, vec2((uTile + .10) * .25, .09)).rgb;
    float line = 1.688 + .012 * ang * ang, n = vn(vec2(vRest.x * 420., vRest.y * 130.)) * .6 + vn(vec2(vRest.x * 1100., vRest.y * 260.)) * .4, h = smoothstep(-.013, .012, vRest.y - line + (n - .5) * .018);
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(sk, hr * (.8 + .5 * n), h * (.75 + .25 * smoothstep(0., .03, vRest.y - line))), bk);
  } }
if (uPolo > .5 && vPart > 1.5 && vPart < 3.5) mk = vPart < 2.5 ? vec3(1., 0., 0.) : vec3(0., 0., 1.); // 심판 옷은 한 가지 색이다
float rest = max(0., 1. - mk.r - mk.g - mk.b);
vec3 lit = (vPart < .5 || (vPart > 12.5 && vPart < 14.5)) ? uSkin : vec3(1.);
if (vPart > 1.5 && vPart < 3.5) diffuseColor.rgb = .40 + .60 * diffuseColor.rgb; // 천의 주름 그늘이 때처럼 보이지 않게
if (vPart > 3.5 && vPart < 4.5) { float bk = step(abs(vRest.x), .026) * step(0., vRest.z); diffuseColor.rgb = mix(vec3(.62), uPolo > .5 ? vec3(.20, .20, .21) : vec3(.46, .46, .47), bk); mk = vec3(0., 1. - bk, 0.); rest = bk; }
if (uSleeve > .5 && vPart < .5 && !head) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.82 + .25 * vn(vec2(vRest.x * 60., vRest.y * 22.))), mk.r); // 긴팔 속옷은 살결이 아니라 천의 밝기를 따른다
diffuseColor.rgb *= vR * mk.r + vG * mk.g + vB * mk.b + lit * rest; if (vPart > 1.5 && vPart < 2.5) diffuseColor.rgb *= 1. - .28 * smoothstep(.35, .95, vFold); // 팔에 눌려 겹친 천의 그늘
if (uDirt > .01 && vPart > 1.5 && vPart < 3.5) { // 슬라이딩하며 묻은 흙: 허벅지 앞과 무릎, 옆구리
  vec2 q = vec2(vRest.x * 9. + vRest.z * 6., vRest.y * 5.); float n = vn(q * 1.3) * .55 + vn(q * 4.1) * .3 + vn(q * 15.) * .15;
  float at = vPart > 2.5 ? smoothstep(-.03, .07, vRest.z + (vRest.x < 0. ? .05 : 0.)) * smoothstep(1.02, .86, vRest.y) * smoothstep(.14, .36, vRest.y) * (vRest.x < 0. ? 1. : .72) : smoothstep(1.26, 1.08, vRest.y) * smoothstep(.02, .10, vRest.z) * .55;
  float d = smoothstep(.62, .86, n * .95 + at * .30) * at * uDirt; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .165, .09) * (.75 + .5 * diffuseColor.r), d * .78);
}
if (vHead > .5 && vPart > .5 && vPart < 1.5) { float y = 1.651 + (vRest.y - 1.6885) * .934; diffuseColor.rgb *= vec3(.80, .775, .76) * (1. - .45 * smoothstep(1.727, 1.7345, y)); } // 흰자위는 살짝 누렇고, 위쪽은 눈꺼풀의 그늘에 있다
bool gear = vPart > 6.5 && abs(vPart - 13.5) > .9; if (gear) {
  float a = vLea.a * 255., tm = step(127.5, a); diffuseColor.rgb = vLea.rgb * vLea.rgb * mix(vec3(1.), uTeam, tm); gearGloss = max(.02, (a - 128. * tm) / 127.);
  if (abs(vPart - 12.) < .5 || abs(vPart - 15.) < .5) { // 가죽: 손때로 얼룩지고 잔주름이 간다
    vec2 g = vRest.xy * 70. + vRest.z * vec2(53., 31.); float blot = vn(g) * .6 + vn(g * 2.7) * .4, wr = abs(vn(g * vec2(3.1, 1.6)) - .5) * 2.; diffuseColor.rgb *= (.80 + .38 * blot) * mix(.80, 1., smoothstep(.0, .16, wr)); gearGloss = clamp(.60 + .22 * (blot - .5) + .08 * (1. - wr), .5, .78); }
  if (abs(vPart - 10.) < .5 && abs(vRest.x) > .195 && vRest.y > 1.40) { // 어깨 보호대: 가장자리의 검은 띠와 판을 나누는 골
    vec3 o = normalize(vec3(sign(vRest.x) * .62, .30, .72)); float d = dot(normalize(vRestN), o), v = vRest.y - (abs(vRest.x) - .25); float gr = max(smoothstep(.0052, .0026, abs(v - 1.548 - vRest.z * .12)), smoothstep(.0052, .0026, abs(v - 1.482 - vRest.z * .12))); diffuseColor.rgb *= 1. - .82 * max(gr, smoothstep(.30, .12, d)); }
  if (abs(vPart - 10.) < .5) { float wv = sin(vRest.x * 1900.) * sin(vRest.y * 1900.) * smoothstep(1.6, .5, fwidth(vRest.x * 1900.) + fwidth(vRest.y * 1900.)), n = vn(vRest.xy * 60. + vRest.z * 40.); diffuseColor.rgb *= (.88 + .22 * n) * (1. + .10 * wv); gearGloss = clamp(max(gearGloss, .80) + .08 * (n - .5), .7, .92); } // 가슴 보호대 겉은 질긴 천이다
  if (abs(vPart - 21.) < .5) { float n = vn(vRest.zy * vec2(46., 60.)) * .6 + vn(vRest.zy * 900.) * .4; diffuseColor.rgb = vec3(.016, .017, .020) * (.7 + .9 * n) * (1. - .6 * smoothstep(.0030, .0012, abs(vRest.y - .948))); gearGloss = .93; } // 공 주머니는 두꺼운 천이다
  if (abs(vPart - 15.) < .5) { vec3 q = vRest - vec3(${zu[`hand.L`].toArray().map(e=>e.toFixed(4)).join(`, `)}); float a = dot(q, vec3(${vd.L.d.toArray().map(e=>e.toFixed(4)).join(`, `)})) * 100. - 13.6, b = dot(q, vec3(${wd.L.side.toArray().map(e=>e.toFixed(4)).join(`, `)})) * 100. - 2.4, f = dot(normalize(vRestN), vec3(${vd.L.n.toArray().map(e=>e.toFixed(4)).join(`, `)}));
    float r = length(vec2(a, b)), h = atan(b, a), in0 = smoothstep(.1, .4, f), ln = max(smoothstep(1.1, .0, abs(r - 7.6 - .6 * sin(h * 3.))) * smoothstep(1.0, 1.6, abs(h)) * .8, smoothstep(.8, .0, abs(b - 1.2 - .012 * a * a)) * smoothstep(-11., -7., a) * smoothstep(-1., -5., a) * .9); diffuseColor.rgb *= (1. - .42 * ln * in0) * (1. - .50 * in0 * smoothstep(8.5, 2.5, length(vec2(a + 1.5, b - .6)))) * (1. + .16 * in0 * smoothstep(8.5, 10.5, r)); } // 미트 주머니가 접히는 금과 손때
  if (abs(vPart - 12.) < .5 || abs(vPart - 15.) < .5) diffuseColor.rgb *= .80 + .40 * (vn(vRest.xy * 170. + vRest.z * 90.) * .6 + vn(vRest.yz * 520.) * .4); // 가죽 결
}
if (vPart > 4.5 && vPart < 5.5) { // 스파이크: 검은 갑피, 흰 중창, 뒤축에 구단 색
  float y = vRest.y, tone = .55 + .45 * diffuseColor.g / max(vG.g, .02); vec3 up = mix(vec3(.022, .023, .027), uTeam * .9, smoothstep(-.012, -.020, vRest.z) * step(.045, y)); up = mix(up, vec3(.70), smoothstep(.006, .003, abs(vRest.z - .045 - (y - .05) * .9)) * step(.035, y) * step(y, .075));
  float fx = abs(vRest.x) - .198, fz = vRest.z, tg = smoothstep(.026, .020, abs(fx)) * smoothstep(.045, .055, fz) * smoothstep(.150, .138, fz) * step(.050, y); // 발등의 끈과 앞코 덧댐
  up = mix(up, vec3(.010), tg * .95); up = mix(up, vec3(.62, .63, .64), tg * smoothstep(.30, .42, abs(fract((fz + abs(fx) * .35) * 78.) - .5)));
  up *= 1. - .55 * smoothstep(.0022, .0008, abs(fz - .172 + fx * fx * 6.)); up = mix(up, up * 1.5 + .012, smoothstep(.172, .176, fz + fx * fx * 6.));
  diffuseColor.rgb = y < .012 ? vec3(.03) : mix(vec3(.72, .72, .70), up * clamp(tone, .5, 1.2), smoothstep(.030, .033, y)); gearGloss = .5;
}
if (abs(uLead) > .5) {
  vec3 q = vec3(abs(vRest.x), vRest.yz), w = q - vec3(.547, 1.173, .216); float a = dot(w, vec3(.41, -.486, .771)); bool hand = vPart > 12.5 && vPart < 14.5;
  if (hand || (vPart < .5 && q.x > .4 && a > -.034)) { // 타격 장갑: 흰 가죽, 구단 색 손목 띠와 손등 무늬
    float l = hand ? clamp(dot(diffuseColor.rgb / max(uSkin, vec3(.05)), vec3(.333)) * 2.1, .55, 1.05) : .92; float band = smoothstep(.012, .008, a), pal = smoothstep(.1, .5, vRestN.x * sign(vRest.x) * .6 + vRestN.y * .6) * smoothstep(.030, .034, a) * smoothstep(.078, .074, a);
    diffuseColor.rgb = mix(vec3(.74, .74, .72), uTeam * 1.15, max(band, pal)) * l; gearGloss = .52;
  }
}
if (head) { // 유니폼 안에 받쳐 입은 셔츠의 목선
  float cl = 1.594 - .26 * vRest.z + .6 * vRest.x * vRest.x - vRest.y; if (uPolo > .5) cl = 1.602 - .22 * vRest.z + .6 * vRest.x * vRest.x - vRest.y; float un = smoothstep(-.0012, .0012, cl);
  diffuseColor.rgb = mix(diffuseColor.rgb, uUnder * (.80 + .35 * smoothstep(.013, .016, cl)), un);
}
if (vPart > 1.5 && vPart < 2.5 && !gl_FrontFacing) diffuseColor.rgb = vRest.y > 1.30 && abs(vRest.x) > .32 ? uUnder * .85 : mix(vR * mix(1.25, 2.3, smoothstep(1.50, 1.56, vRest.y)), diffuseColor.rgb, pitOf(vRest)); // 목둘레와 소매 끝으로 들여다보이는 받쳐 입은 셔츠
if (uHasDecal > .5 && (gl_FrontFacing || vPart > 2.5)) {
  vec2 du = vec2(-1.);
  if (abs(vPart - 2.) < .5) {
    float ax = vRest.x * (1. + 7. * vRest.x * vRest.x); vec2 fold = (texture2D(normalMap, vMapUv).xy - .5) * .012; // 몸을 감싼 길이로 펴고, 천의 굴곡을 따라 일그러뜨린다
    if (vRest.z < -.005) du = vec2(.5 - ax / .42, (vRest.y - 1.18) / .40) + fold;
    else du = vec2(.5 + ax / .42, (vRest.y - 1.21) / .20) + fold;
    if (du.x > 0. && du.x < 1. && du.y > 0. && du.y < 1.) { du = vRest.z < -.005 ? vec2(du.x * .5, du.y) : vec2(.5 + du.x * .5, du.y * .5); } else du = vec2(-1.);
  } else if ((abs(vPart - 6.) < .5 || abs(vPart - 7.) < .5 || vPart > 21.5) && vRest.z > .08) {
    du = vPart > 22.5 ? vec2(.5 + vRest.x / .085, (vRest.y - 1.8225) / .072) : vec2(.5 + vRest.x / .085, (vRest.y - 1.862) / .075);
    if (du.x > 0. && du.x < 1. && du.y > 0. && du.y < 1.) du = vec2(.5 + du.x * .25, .5 + du.y * .25); else du = vec2(-1.);
  }
  if (du.x >= 0.) { vec4 dc = texture2D(uDecal, du); diffuseColor.rgb = mix(diffuseColor.rgb, dc.rgb * (gear ? 1. : texture2D(map, vMapUv).r), dc.a); }
}`).replace(`#include <normal_fragment_maps>`,`vec3 flatN = normal;
#include <normal_fragment_maps>
if (vPart > 1.5 && vPart < 2.5) normal = normalize(mix(normal, flatN, .9 * pitOf(vRest)));
if (vPart > 1.5 && vPart < 2.5) normal = normalize(mix(flatN, normal, mix(.40, .60, smoothstep(1.10, 1.26, vRest.y)))); else if (vPart > 2.5 && vPart < 3.5) normal = normalize(mix(flatN, normal, .55));
if (vPart > 1.5 && vPart < 3.5) normal = drape(normal, diffuseColor.rgb);
if (vHead > .5 || (vPart > 6.5 && abs(vPart - 13.5) > .9)) normal = flatN;
if (vPart < .5) { float px = length(fwidth(vRest)), cl = smoothstep(.0011, .0004, px); if (cl > 0.) { vec3 q = vRest * 760.; float h0 = vn(q.xy + q.z * .7) * .6 + vn(q.yz * .43 + q.x * .3) * .8; vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float d = dot(dx, r1); vec3 g = sign(d) * (dFdx(h0) * r1 + dFdy(h0) * r2); normal = normalize(abs(d) * normal - g * .00020 * cl); } } // 가까이서 보이는 살결의 잔 요철`).replace(`#include <opaque_fragment>`,`{ vec3 al = max(diffuseColor.rgb, vec3(.004)), q = outgoingLight / al; bool flesh = vPart < .5 && (vHead > .5 || uSleeve < .5); outgoingLight = al * sqrt(q * q + (flesh ? vec3(.066, .038, .034) : vec3(.036, .038, .045))); /* 살은 그늘에서 붉은 빛이 비친다 */ } // 사방의 조명탑이 비추는 야간 경기라 깊은 그늘도 까맣지 않다
#include <opaque_fragment>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness;
if (vPart < .5) roughnessFactor = mix(.95, .60, smoothstep(.02, .16, dot(diffuseColor.rgb, vec3(.333)))); if (vHead > .5 && vPart < .5) { float ax = abs(vRest.x); roughnessFactor -= (.13 * exp(-ax * ax / .0005) + .07) * step(.08, vRest.z) * smoothstep(.05, .14, dot(diffuseColor.rgb, vec3(.333))); } /* 이마와 콧등의 윤기 */ if (vPart < .5 && vHead < .5 && uSleeve > .5) roughnessFactor = .92; else if (vPart > 1.5 && vPart < 3.5) roughnessFactor = max(roughnessFactor, .84); else if (vPart > 3.5 && vPart < 4.5) roughnessFactor = .45; else if (vPart > .5 && vPart < 1.5) roughnessFactor = .15; if (gearGloss > .01) roughnessFactor = gearGloss;`)},n}var td=()=>new G,Z=Array.from({length:24},td),nd=Array.from({length:10},td),rd=new At,id=new At,ad=new At,od=new At,sd=new At,cd=new en,ld=new en;function ud(e,t,n){let r=Z[20].copy(t).normalize(),i=Z[21].copy(n).addScaledVector(r,-n.dot(r)).normalize(),a=Z[22].crossVectors(i,r);return e.makeBasis(r,a,i)}function dd(e,t,n,r,i){return ud(cd,t,n),ud(ld,r,i),cd.transpose(),ld.multiply(cd),e.setFromRotationMatrix(ld)}var fd=new dn,pd=(e,t)=>e.setFromEuler(fd.set(t[1],t[0],-t[2],`YXZ`)),md=(e,t,n,r)=>{let i=zu[t].clone().sub(zu[e]),a=zu[n].clone().sub(zu[t]);return{a:e,b:t,c:n,d0:i,e0:a,n0:r??new G().crossVectors(i,a).normalize(),la:i.length(),lb:a.length()}},hd=new G(1,0,0),gd={L:md(`ua.L`,`fa.L`,`hand.L`),R:md(`ua.R`,`fa.R`,`hand.R`)},_d={L:md(`thigh.L`,`shin.L`,`foot.L`,hd),R:md(`thigh.R`,`shin.R`,`foot.R`,hd)},vd=[`L`,`R`].reduce((e,t)=>{let n=zu[`b1.${t}`],r=zu[`hand.${t}`],i=new G(...fu.ex.b4);t===`R`&&(i.x*=-1);let a=n.clone().sub(r).normalize(),o=i.sub(n);return o.addScaledVector(a,-o.dot(a)).normalize(),e[t]={d:a,n:o},e},{}),yd=[.072,.158],bd=[1.3,2.75,4.05],xd=[1.62,3.55,5],Sd=[[.62,.3,.72],[.62,-.42,.66],[.12,-.98,.16]],Cd=[[.45,.66,.6],[.55,.1,.83],[.84,-.5,.2]],wd=[`L`,`R`].reduce((e,t)=>{let{d:n,n:r}=vd[t],i=new G().crossVectors(n,r),a=e=>{let n=new G(...fu.ex[e]);return t===`R`&&(n.x*=-1),n},o=e=>[1,2,3].map(n=>(n<3?zu[`${e}${n+1}.${t}`].clone():a(`${e}4`)).sub(zu[`${e}${n}.${t}`]).normalize()),s=[`a`,`b`,`c`,`d`].map((e,i)=>({bones:[1,2,3].map(n=>`${e}${n}.${t}`),rest:o(e).map(e=>Math.atan2(e.dot(r),e.dot(n))),lead:i*.05}));i.dot(zu[`t1.${t}`].clone().sub(zu[`d1.${t}`]))<0&&i.negate();let c=e=>o(`t`).map((t,a)=>{let[o,s,c]=e[a],l=new G().addScaledVector(n,o).addScaledVector(i,s).addScaledVector(r,c).normalize();return new At().setFromUnitVectors(t,l)}),l=c(Cd),u=c(Sd);for(let e of s){let t=o(e.bones[0][0])[0],i=t.clone().addScaledVector(r,-t.dot(r)).normalize();e.shut=new At().slerp(new At().setFromUnitVectors(i,n),.62)}return e[t]={fingers:s,thumb:l,tight:u,side:i,axis:new G().crossVectors(n,r).normalize()},e},{}),Td={c:[.112,0,.034],tilt:[.2,1,-.06],r:.0135,finger:[.0095,.0095,.009,.008],row:[.0215,0,-.0195,-.037]},Ed=[[66,48,22],[99,51,51],[133,31,56]],Dd=[`L`,`R`].reduce((e,t)=>{let{d:n,n:r}=vd[t],{side:i}=wd[t],a=zu[`hand.${t}`],o=e=>new G().addScaledVector(n,e[0]).addScaledVector(i,e[1]).addScaledVector(r,e[2]),s=o(Td.c),c=o(Td.tilt).normalize(),l=n.clone().addScaledVector(c,-n.dot(c)).normalize(),u=r.clone().addScaledVector(c,-r.dot(c));u.addScaledVector(l,-u.dot(l)).normalize();let d=e=>{let n=new G(...fu.ex[e]);return t===`R`&&(n.x*=-1),n},f={},p=(e,t,n,r)=>dd(new At,e,t,n,r);[`a`,`b`,`c`,`d`].forEach((e,i)=>{let o=[1,2,3].map(n=>zu[`${e}${n}.${t}`]).concat(d(`${e}4`)),m=o[0].clone().sub(a).sub(s),h=Td.r+Td.finger[i],g=m.dot(l),_=m.dot(u),v=m.dot(c);for(let t=0;t<3;t++){let a=o[t+1].clone().sub(o[t]),s=a.length(),d=Math.hypot(g,_),m=Math.atan2(-_,-g)-Math.asin(Math.min(1,h/d)),y=kt.clamp((Td.row[i]-v)/s,-.45,.45),b=Math.sqrt(1-y*y),x=new G().addScaledVector(l,Math.cos(m)*b).addScaledVector(u,Math.sin(m)*b).addScaledVector(c,y),S=new G().addScaledVector(l,-Math.sin(m)).addScaledVector(u,Math.cos(m)),C=Math.atan2(a.dot(r),a.dot(n)),w=new G().addScaledVector(n,-Math.sin(C)).addScaledVector(r,Math.cos(C));f[`${e}${t+1}`]=p(a,w,x,S),g+=x.dot(l)*s,_+=x.dot(u)*s,v+=y*s}});let m=zu[`t1.${t}`].clone().sub(a);for(let e=0;e<3;e++){let n=(e<2?zu[`t${e+2}.${t}`].clone():d(`t4`)).sub(zu[`t${e+1}.${t}`]),r=o(Ed[e]).multiplyScalar(.001).sub(m).normalize();f[`t${e+1}`]=new At().setFromUnitVectors(n.clone().normalize(),r),m=m.addScaledVector(r,n.length())}return e[t]={c:s,b:c,e:l,q:f},e},{}),Od=180/Math.PI,kd=(e,t)=>e>0?e/t*(e/t):0,Ad=e=>Math.acos(Math.max(-1,Math.min(1,e)))*Od,jd=40,Md=Array.from({length:jd},(e,t)=>{let n=t/jd*2*Math.PI;return[Math.cos(n),Math.sin(n),Math.min(n,2*Math.PI-n)*Od]});function Nd(e,t,n,r,i,a){let o=1/Math.max(.06,1-t),s=-e*n*o,c=n,l=1-n*n*o,u=-(1-e*e*o),d=-e,f=e*n*o;return Math.atan2(r*u+i*d+a*f,r*s+i*c+a*l)*Od}var Pd=(e,t,n)=>Math.atan2(n.dot(Z[22].crossVectors(e,t)),n.dot(t))*Od,Fd=(e,t)=>e<=t?e:t+(e-t)*.12,Id=class{outfit;material;mesh;bones=[];wp=Array.from({length:Bu},td);wq=Array.from({length:Bu},()=>new At);root=new G;heading=0;mirror=!1;scale=1;bat=null;clock=NaN;drag={t:NaN,y:0,h:0,w:0,v:0};ease={L:{t:NaN,phi:0,off:new G,q:new At},R:{t:NaN,phi:0,off:new G,q:new At}};shut=.35;constructor(e,t){this.outfit=e,this.material=t;for(let e=0;e<Bu;e++){let e=new Wi;e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.bones.push(e)}let n=fu.bones.map(e=>new en().makeTranslation(-e.j[0],-e.j[1],-e.j[2]));this.mesh=new Ui(Uu.geo[e],t),this.mesh.bindMode=`detached`,this.mesh.bind(new Ji(this.bones,n),new en),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}child(e,t,n){let r=X[e];return n.copy(zu[t]).sub(zu[e]).applyQuaternion(this.wq[r]).add(this.wp[r])}two(e,t,n,r){let i=this.wp[X[e.a]],a=Z[0].copy(t).sub(i),o=a.length(),s=(e.la+e.lb)*.998,c=Math.abs(e.la-e.lb)*1.05+.02;o>s&&(o=s),o<c&&(o=c),a.normalize();let l=(e.la*e.la+o*o-e.lb*e.lb)/(2*e.la*o),u=Math.sqrt(Math.max(0,1-l*l)),d=Z[1].copy(n).addScaledVector(a,-n.dot(a));d.lengthSq()<1e-6&&d.set(0,0,1),d.normalize();let f=Z[2].copy(i).addScaledVector(a,e.la*l).addScaledVector(d,e.la*u),p=Z[3].copy(i).addScaledVector(a,o),m=Z[4].crossVectors(a,d).multiplyScalar(r).normalize();dd(id,e.d0,e.n0,Z[5].copy(f).sub(i),m),dd(ad,e.e0,e.n0,Z[6].copy(p).sub(f),m),this.wq[X[e.a]].copy(id),this.wp[X[e.b]].copy(f),this.wq[X[e.b]].copy(ad),this.wp[X[e.c]].copy(p)}elbow(e,t,n,r,i,a,o,s,c,l,u){let d=this.wp[X[e.a]],f=nd[0].copy(t).sub(d),p=Math.min((e.la+e.lb)*.998,Math.max(Math.abs(e.la-e.lb)*1.05+.02,f.length()));f.normalize();let m=(e.la*e.la+p*p-e.lb*e.lb)/(2*e.la*p),h=Math.sqrt(Math.max(0,1-m*m));if(h<.02)return;let g=nd[1].copy(n).addScaledVector(f,-n.dot(f));g.lengthSq()<1e-6&&g.set(0,0,1),g.normalize();let _=nd[2].crossVectors(f,g),v=(p-e.la*m)/e.lb,y=e.la*h/e.lb,b=nd[3].copy(f).applyQuaternion(r),x=nd[4].copy(g).applyQuaternion(r),S=nd[5].copy(_).applyQuaternion(r);b.x*=i,x.x*=i,S.x*=i;let C=0,w=0;for(let[e,t,n]of Md){let r=x.x*e+S.x*t,c=x.y*e+S.y*t,l=x.z*e+S.z*t,u=b.x*m+r*h,d=b.y*m+c*h,p=b.z*m+l*h,T=b.x*v-r*y,E=b.y*v-c*y,D=b.z*v-l*y,O=kt.smoothstep(d,-.7,-.1),k=Nd(u,d,p,T,E,D),A=k>135?k-360:k,ee=Math.min(1,y*2.5),j=kd(n,55)+kd((-p-(.72-.34*O))*90,9)+ee*(kd(A-(82-14*O),14)+kd(-A-100-70*O,14))+kd((d-Math.max(.12,b.y+.1))*90,22)+kd((-u-.42)*90,12);if(s>0){let n=nd[6].copy(f).multiplyScalar(v).addScaledVector(g,-e*y).addScaledVector(_,-t*y),r=nd[7].copy(_).multiplyScalar(e).addScaledVector(g,-t).multiplyScalar(-i);j+=s*(kd(Ad(n.dot(a))-55,18)+kd(Math.abs(Pd(n,r,o))-80,20))}let M=Math.exp(-Math.min(60,j/.5));C+=M*e,w+=M*t}let T=C*C+w*w<1e-24?c.phi:Math.atan2(w,C);if(l<1){let e=T-c.phi;e-=2*Math.PI*Math.round(e/(2*Math.PI));let t=22*u;T=c.phi+kt.clamp(e*l,-t,t)}c.phi=T,n.copy(g).multiplyScalar(Math.cos(T)).addScaledVector(_,Math.sin(T))}reach(e,t,n,r,i,a,o=!1){let s=this.wp[X[e.a]],c=nd[0].copy(t).sub(s).applyQuaternion(r);c.x*=i,o&&c.z<.36&&(c.z+=(.36-c.z)*.9,c.y=Math.min(c.y,-.04),c.x=Math.max(c.x,-.16));let l=e.la+e.lb,u=kt.smoothstep,d=1-u(c.y,-.05,.12),f=u(-c.z,-.02,.16)*d,p=u(-c.z,-.04,.14),m=.05+.13*u(c.y,-.1,.2)-c.x;p>0&&m>0&&c.y>-.38&&(c.x+=m*p*.9);let h=c.length(),g=l*(.32+.63*f);h<g&&c.multiplyScalar(g/Math.max(.01,h)),c.x*=i,t.lerp(c.applyQuaternion(n).add(s),a)}wrist(e,t,n,r){let i=this.wp[X[`fa.${e}`]],a=this.wp[X[`hand.${e}`]],o=nd[1].copy(a).sub(i).normalize();if(t.lengthSq()<1e-7)return;t.normalize();let s=nd[3].copy(vd[e].d).applyQuaternion(n),c=Ad(s.dot(o)),l=nd[4].crossVectors(s,o);l.lengthSq()<1e-9&&l.copy(t),l.normalize();let u=(c-Fd(c,62))/Od;u>0&&n.premultiply(id.setFromAxisAngle(l,u*r));let d=Pd(o,t,nd[5].copy(vd[e].n).applyQuaternion(n).applyQuaternion(id.setFromAxisAngle(l,Math.min(c,Fd(c,62))/Od))),f=Math.abs(d),p=f>150?Fd(150,88)*(180-f)/30:Fd(f,88);p<f&&(s.copy(vd[e].d).applyQuaternion(n),n.premultiply(id.setFromAxisAngle(s,Math.sign(d)*(p-f)/Od*r)))}pose(e,t=0){let n=new G,r=pd(this.wq[X.hips],e.hipR),i=new At;pd(i,e.chestR),this.wp[X.hips].set(...e.hip),this.child(`hips`,`spine`,this.wp[X.spine]),this.wq[X.spine].copy(r).slerp(i,.45),this.child(`spine`,`chest`,this.wp[X.chest]),this.wq[X.chest].copy(i);let a=pd(new At,e.headR);this.child(`chest`,`neck`,this.wp[X.neck]),this.wq[X.neck].copy(i).slerp(a,.45),this.child(`neck`,`head`,this.wp[X.head]),this.wq[X.head].copy(a);for(let r of[`L`,`R`]){let a=r===`L`?1:-1,o=r===`L`?e.lh:e.rh,s=r===`L`?e.lhO:e.rhO,c=r===`L`?e.lf:e.rf;this.child(`chest`,`clav.${r}`,this.wp[X[`clav.${r}`]]);let l=Z[7],u=Z[8],d=0,f=0;if(e.bat&&e.bat.hold>0){let t=Z[10].set(...e.bat.d).normalize(),n=r===(e.bat.top??`R`),a=Z[11].set(...e.bat.p).addScaledVector(t,n?yd[1]+(e.bat.slide??0):yd[0]),s=Z[12].copy(zu[`ua.${r}`]).sub(zu.chest).applyQuaternion(i).add(this.wp[X.chest]);u.copy(a).sub(s),u.addScaledVector(t,-u.dot(t)).normalize(),dd(rd,Dd[r].e,Dd[r].b,u,t),l.copy(a).sub(Z[13].copy(Dd[r].c).applyQuaternion(rd)),f=Math.min(1,e.bat.hold),e.bat.hold<1&&l.lerp(Z[13].set(...o.p),1-e.bat.hold)}else l.set(...o.p);let p=Z[23],m=Z[13];s&&(p.set(...s.d),m.set(...s.n),d=Math.min(1,p.length()),d>.02&&m.lengthSq()>1e-4?(p.normalize(),m.normalize()):d=0);let h=this.wp[X[`clav.${r}`]],g=Z[14].copy(zu[`ua.${r}`]).sub(zu[`clav.${r}`]).applyQuaternion(i).add(h),_=Z[15].copy(l).sub(g),v=Math.min(1,_.length()/.5);_.normalize();let y=od.copy(i).invert();_.applyQuaternion(y);let b=kt.clamp(_.y*.42+.12,-.05,.5)*v,x=kt.clamp(_.z*.38+Math.max(0,-a*_.x)*.55,-.3,.72)*v,S=this.wq[X[`clav.${r}`]];S.setFromEuler(fd.set(0,-a*x,a*b,`YZX`)).premultiply(i),this.child(`clav.${r}`,`ua.${r}`,this.wp[X[`ua.${r}`]]);let C=f===1||f>.6&&!t?new G().copy(l):null,w=Z[16].set(...o.pole),T=4*f*(1-f);T>0&&w.normalize().multiplyScalar(1-T).addScaledVector(Z[19].set(a*.75,-.35,-.55).applyQuaternion(i),T);let E=this.ease[r],D=this.clock-E.t,O=D>=0&&D<.12?1-Math.exp(-D/.035):1;E.t=this.clock;{let e=Z[14].copy(l);f<1&&this.reach(gd[r],l,i,y,a,1-kt.smoothstep(f,.86,1),f>0),E.off.lerp(l.sub(e),O),l.copy(e).add(E.off)}{let e=f>0?f:d,t=f>0?nd[8].copy(vd[r].d).applyQuaternion(rd):nd[8].copy(p),n=f>0?nd[9].copy(vd[r].n).applyQuaternion(rd):nd[9].copy(m);this.elbow(gd[r],l,w,y,a,t,n,e,E,O,D)}this.two(gd[r],l,w,-1),C&&(C.sub(this.wp[X[`hand.${r}`]]).multiplyScalar(kt.smoothstep(f,.6,1)),C.lengthSq()>n.lengthSq()&&n.copy(C));let k=this.wq[X[`ua.${r}`]],A=Z[17].copy(gd[r].d0).normalize(),ee=this.wq[X[`us.${r}`]];this.wp[X[`us.${r}`]].copy(this.wp[X[`ua.${r}`]]),ee.setFromUnitVectors(Z[18].copy(A).applyQuaternion(S),A.applyQuaternion(k)).multiply(S);let j=this.wq[X[`fa.${r}`]],M=this.wq[X[`hand.${r}`]];M.copy(j),f>0&&M.slerp(rd,f),d>0&&f<1&&M.slerp(dd(id,vd[r].d,vd[r].n,p,m),d*kt.smoothstep(1-f,.5,1)),sd.copy(M),f<1&&this.wrist(r,Z[14].copy(l).sub(this.wp[X[`ua.${r}`]]).cross(w).multiplyScalar(-a),M,1-f),E.q.slerp(ad.copy(sd).invert().premultiply(M),O),M.copy(sd).premultiply(E.q);let N=r===`L`?e.lc:e.rc,te=e.bat&&r===(e.bat.top??`R`)?1:f,P=Dd[r].q,F=Z[17].copy(gd[r].e0).normalize().applyQuaternion(j),I=id.copy(M).multiply(ad.copy(j).invert()),ne=2*Math.atan2(I.x*F.x+I.y*F.y+I.z*F.z,I.w);ne>Math.PI&&(ne-=2*Math.PI),ne<-Math.PI&&(ne+=2*Math.PI),this.wq[X[`fb.${r}`]].setFromAxisAngle(F,ne*.55).multiply(j),this.wp[X[`fb.${r}`]].copy(zu[`fb.${r}`]).sub(zu[`fa.${r}`]).applyQuaternion(j).add(this.wp[X[`fa.${r}`]]);let re=wd[r],ie=kt.smoothstep(N,.85,1);for(let{bones:e,rest:t,lead:n,shut:i}of re.fingers){let a=Math.min(1,N+n*(1-N)),o=`hand.${r}`;for(let n=0;n<3;n++){let r=e[n];this.child(o,r,this.wp[X[r]]),this.wq[X[r]].setFromAxisAngle(re.axis,(bd[n]+(xd[n]-bd[n])*ie-t[n])*a).multiply(i),te>0&&this.wq[X[r]].slerp(P[r.slice(0,2)],te),this.wq[X[r]].premultiply(M),o=r}}for(let e=0,t=`hand.${r}`;e<3;e++){let n=`t${e+1}.${r}`;this.child(t,n,this.wp[X[n]]),this.wq[X[n]].identity().slerp(re.thumb[e],Math.min(1,N*1.05)),ie>0&&this.wq[X[n]].slerp(re.tight[e],ie),te>0&&this.wq[X[n]].slerp(P[n.slice(0,2)],te),this.wq[X[n]].premultiply(M),t=n}let ae=X[`el.${r}`];this.wp[ae].copy(this.wp[X[`fa.${r}`]]),this.wq[ae].copy(k).slerp(j,.5),this.child(`hips`,`thigh.${r}`,this.wp[X[`thigh.${r}`]]);let oe=c.yaw,L=Z[16].set(Math.sin(oe),.12,Math.cos(oe));L.applyAxisAngle(Z[19].set(0,1,0),(e.hipR[0]-oe)*.25);let R=r===`L`?e.lk:e.rk;if(R){let e=Math.min(1,Math.hypot(...R));e>.02&&(L.multiplyScalar(1-e),L.x+=R[0],L.y+=R[1],L.z+=R[2])}this.two(_d[r],Z[7].set(...c.p),L,-1);let se=X[`kn.${r}`];this.wp[se].copy(this.wp[X[`shin.${r}`]]),this.wq[se].copy(this.wq[X[`thigh.${r}`]]).slerp(this.wq[X[`shin.${r}`]],.5),this.wq[X[`foot.${r}`]].setFromEuler(fd.set(c.pitch,oe-a*.02,0,`YXZ`)),this.child(`foot.${r}`,`toe.${r}`,this.wp[X[`toe.${r}`]]),this.wq[X[`toe.${r}`]].setFromEuler(fd.set(c.toe??Math.min(0,-Math.max(0,c.pitch)*0)+(c.pitch>0?c.pitch*.25:c.pitch),oe,0,`YXZ`))}t<4&&n.length()>.001?this.pose({...e,hip:[e.hip[0]+n.x,e.hip[1]+n.y,e.hip[2]+n.z]},t+1):this.commit(e)}fold(e){let t=X[`hand.${e}`],{d:n,n:r}=vd[e],i=wd[e].side,a=Math.sign(Z[17].crossVectors(n,i).dot(r)),o=this.shut;for(let[r,s,c]of[[`c1`,1.5,-.08-.42*o],[`t1`,6.5,.1+.5*o]]){let o=X[`${r}.${e}`],l=Z[17].copy(zu[`hand.${e}`]).addScaledVector(i,s/100);id.setFromAxisAngle(n,(c+(r===`c1`?.2:-.24))*a),this.wp[o].copy(zu[`${r}.${e}`]).sub(l).applyQuaternion(id).add(l).sub(zu[`hand.${e}`]).applyQuaternion(this.wq[t]).add(this.wp[t]),this.wq[o].copy(this.wq[t]).multiply(id)}}commit(e){/^(fielder|first)/.test(this.outfit)&&this.fold(this.outfit.endsWith(`L`)?`R`:`L`);let t=this.scale,n=cd.makeRotationY(this.heading).scale(Z[0].set(t,t,t)).setPosition(this.root);for(let e=0;e<Bu;e++){let t=this.wp[e],r=this.wq[e];this.bones[e].matrixWorld.compose(t,r,Z[1].set(1,1,1)).premultiply(n)}if(this.bat&&e.bat){let t=Z[2].set(...e.bat.d).normalize(),r=Z[4].set(...e.bat.p),i=e.bat.hold;if(i<1){let n=e.bat.top??`R`,a=this.wq[X[`hand.${n}`]],o=Z[5].copy(Dd[n].e).applyQuaternion(a),s=.75*(1-i),c=Z[8].copy(Dd[n].b).applyQuaternion(a),l=Z[7].copy(Dd[n].c).applyQuaternion(a).add(this.wp[X[`hand.${n}`]]);c.multiplyScalar(Math.cos(s)).addScaledVector(o,Math.sin(s)).normalize(),l.addScaledVector(c,-yd[1]-(e.bat.slide??0));let u=kt.smoothstep(i,.8,1);r.lerp(l,1-u),t.lerp(c,1-u).normalize()}this.bat.matrixAutoUpdate=!1,id.setFromUnitVectors(Z[3].set(0,1,0),t),this.bat.matrix.compose(r,id,Z[1].set(1,1,1)).premultiply(n),this.bat.matrixWorldNeedsUpdate=!0}{let t=this.mesh.material.userData.u;if(t?.uBendL){let n=e=>this.wp[X[e]],r=(e,t,r)=>1-Z[0].copy(n(t)).sub(n(e)).normalize().dot(Z[1].copy(n(r)).sub(n(t)).normalize()),i=kt.smoothstep,a=Z[2].copy(n(`chest`)).sub(n(`hips`)).normalize(),o=e=>i(1+a.dot(Z[0].copy(n(`shin.${e}`)).sub(n(`thigh.${e}`)).normalize()),.02,.8),s=e=>i(1+a.dot(Z[0].copy(n(`fa.${e}`)).sub(n(`ua.${e}`)).normalize()),.3,1.3),c=Z[3].copy(n(`ua.L`)).sub(n(`ua.R`)).normalize(),l=e=>i(c.dot(Z[0].copy(n(`fa.${e}`)).sub(n(`ua.${e}`)).normalize())*(e===`R`?1:-1),.05,.7);t.uCross.value.set(l(`L`),l(`R`));{let r=Z[4].crossVectors(c,a).normalize(),o=i(e.chestR[1],.35,.95),s=e=>o*i(r.dot(Z[0].copy(n(`fa.${e}`)).sub(n(`ua.${e}`)).normalize()),.25,.85);t.uReach.value.set(s(`L`),s(`R`))}t.uBendL.value.set(i(r(`thigh.L`,`shin.L`,`foot.L`),.03,.8),i(r(`thigh.R`,`shin.R`,`foot.R`),.03,.8),o(`L`),o(`R`));{let n=this.drag,r=this.heading+e.chestR[0],i=this.clock-n.t;if(!(Math.abs(i)<.12))n.w=n.v=0,n.t=this.clock,n.y=r,n.h=e.hip[1];else if(i!==0){let t=1-Math.exp(-Math.abs(i)/.045),a=Math.atan2(Math.sin(r-n.y),Math.cos(r-n.y));n.w+=(kt.clamp(-a/i*.018,-.24,.24)-n.w)*t,n.v+=(kt.clamp(-(e.hip[1]-n.h)/i*.012,-.016,.016)-n.v)*t,n.t=this.clock,n.y=r,n.h=e.hip[1]}t.uDrag.value.set(n.w,n.v)}t.uBendB.value.set(s(`L`),s(`R`),kt.clamp((e.chestR[0]-e.hipR[0])*1.6-this.drag.w*2,-1,1),i(e.chestR[1]-e.hipR[1]*.3,.12,.6))}}this.mesh.skeleton.update()}inHand(e,t,n,r,i=new G){return i.copy(zu[`hand.${e}`]).addScaledVector(vd[e].d,t).addScaledVector(wd[e].side,n).addScaledVector(vd[e].n,r).sub(zu[`hand.${e}`]).applyMatrix4(this.bones[X[`hand.${e}`]].matrixWorld)}gripPoint(e,t=new G){return t.copy(Dd[e].c).applyMatrix4(this.bones[X[`hand.${e}`]].matrixWorld)}at(e){return this.bones[X[e]].matrixWorld}point(e,t,n=new G){return n.set(...t).add(zu[e]).sub(zu[e]).applyMatrix4(this.bones[X[e]].matrixWorld)}};function Ld(e){let t=e=>[-e[0],e[1],e[2]],n=e=>[-e[0],e[1],-e[2]],r=e=>({p:t(e.p),pole:t(e.pole)}),i=e=>e&&{d:t(e.d),n:t(e.n)},a=e=>({...e,p:t(e.p),yaw:-e.yaw});return{hip:t(e.hip),hipR:n(e.hipR),chestR:n(e.chestR),headR:n(e.headR),lh:r(e.rh),rh:r(e.lh),lhO:i(e.rhO),rhO:i(e.lhO),lf:a(e.rf),rf:a(e.lf),lc:e.rc,rc:e.lc,lk:e.rk&&t(e.rk),rk:e.lk&&t(e.lk),bat:e.bat&&{p:t(e.bat.p),d:t(e.bat.d),hold:e.bat.hold,slide:e.bat.slide,top:e.bat.top===`L`?`R`:`L`}}}var Rd=zu;function zd(e=`#c99a5b`){let t=new q(new ba([[0,0],[.024,.001],[.026,.012],[.0135,.026],[.0125,.12],[.0128,.26],[.0155,.38],[.022,.5],[.029,.6],[.0325,.7],[.0332,.8],[.031,.845],[.022,.86],[0,.862]].map(([e,t])=>new W(e,t)),14),new Na({color:e,roughness:.35}));return t.castShadow=!0,t}var Bd=e=>.299*e.r+.587*e.g+.114*e.b,Vd=e=>`#${e.getHexString()}`;function Hd(e){let t=new K(e),n={h:0,s:0,l:0};t.getHSL(n);let r=n.h>.58&&n.h<.7?n.h-.012:n.h,i=new K().setHSL(r,n.s*.72,Math.min(n.l,.34)*.54),a=new K().setHSL(r,n.s*.76,Math.min(n.l,.4)*.72);return{main:Vd(a),deep:Vd(i),lum:Bd(a)}}var Ud=`"Arial Black", "Arial Narrow", Impact, "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;function Wd(e){let t=0x811c9dc5;for(let n of e.id)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;let n=()=>(t=Math.imul(t^t>>>15,0x85ebca77)>>>0,t=(t^t>>>13)>>>0,t/4294967296);n();let r=n()*1.9-.8,i=n()*1.9-.8,a=()=>n()*2-1,o=Math.imul(t^0x5bd1e995,0x9e3779b1)>>>0,s=()=>(o=Math.imul(o^o>>>15,0x85ebca77)>>>0,o=(o^o>>>13)>>>0,o/4294967296*2-1);s();let c={more:[s(),s(),s(),s()],brow:s(),age:Math.max(0,s()-.35)};return e.skin===3?{tile:3,w:[0,.6+n()*.4,r*.7,i*.6],look:[a(),a(),a(),n()*.7],tone:1+.1*a(),...c}:e.foreign||e.skin===2?{tile:2,w:[.55+n()*.45,0,r*.7,i*.6],look:[a(),a(),a(),n()],tone:1+.06*a(),...c}:{tile:n()<.5?0:1,w:[n()*.35,n()*.2,r,i],look:[a(),a(),a(),Math.max(0,n()*1.5-.6)],tone:1+.13*a(),...c}}function Gd(e,t,n){let r=Hd(e.color),i=document.createElement(`canvas`);i.width=i.height=512;let a=i.getContext(`2d`),o=t?r.main:r.deep;a.textAlign=`center`,a.textBaseline=`middle`,a.lineJoin=`round`;let s=(e,t,n,r,i,s,c)=>{a.font=`${s} ${r}px ${Ud}`;let l=a.measureText(e).width,u=Math.min(1,i/l);a.save(),a.translate(t,n),a.scale(u,1),c&&(a.lineWidth=c,a.strokeStyle=`#ffffff`,a.strokeText(e,0,0)),a.fillStyle=o,a.fillText(e,0,0),a.restore()};s(n.name,128,84,50,196,`900`,0),s(String(n.no),128,262,196,176,`900`,10),s(e.word,384,322,104,216,`italic 900`,12),e.word.trim()&&s(String(n.no),446,446,92,76,`900`,8),a.save(),a.fillStyle=`#fff`,a.font=`900 92px ${Ud}`,a.fillText(e.word[0],320,200),a.restore();let c=new da(i);return c.colorSpace=Re,c.anisotropy=4,{jersey:t?`#f2f1ec`:`#a3a8b0`,trim:r.main,pants:t?`#efeee9`:`#a0a5ad`,cap:r.deep,sleeve:n.sleeve?r.deep:void 0,skin:n.skin,face:Wd(n),decal:c}}var Kd={jersey:`#343b48`,trim:`#343b48`,pants:`#5d626c`,cap:`#15171c`,skin:0,polo:!0};function qd(e){let t={UH:0,U1:1,U2:2,U3:3}[e]??0,n=document.createElement(`canvas`);n.width=n.height=512;let r=n.getContext(`2d`);r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#d5d8de`,r.font=`900 120px ${Ud}`,r.fillText(String([12,27,8,34][t]),128,236),r.fillStyle=`#e8eaee`,r.font=`900 50px ${Ud}`,r.fillText(`UMP`,320,200,112),r.strokeStyle=`rgba(10,12,16,.75)`,r.lineWidth=3,r.fillStyle=`rgba(10,12,16,.16)`,r.beginPath(),r.moveTo(414,300),r.lineTo(474,300),r.lineTo(474,372),r.lineTo(444,388),r.lineTo(414,372),r.closePath(),r.fill(),r.stroke(),r.beginPath(),r.moveTo(414,314),r.lineTo(474,314),r.stroke(),r.fillStyle=`#c9a24a`,r.beginPath(),r.arc(444,343,17,0,7),r.fill(),r.fillStyle=`#1b2433`,r.beginPath(),r.arc(444,343,13.5,0,7),r.fill(),r.fillStyle=`#f1f3f6`,r.font=`900 20px ${Ud}`,r.fillText(`U`,444,344);let i=new da(n);return i.colorSpace=Re,i.anisotropy=4,{...Kd,decal:i,face:{tile:t%2,w:[[.1,.1,.5,-.4],[.35,.05,.9,.5],[0,.2,-.6,.9],[.3,.15,.2,-.7]][t],look:[[.6,.5,-.8,.35],[1,.9,.3,.5],[-.45,-.6,-1,.1],[.3,-.9,.8,.6]][t],tone:[.95,.88,1,.92][t],age:[.7,1,.25,.85][t],more:[[-.5,-.4,.6,.9],[-.9,.3,1,-.6],[.6,.6,-.4,.3],[.1,-1,.2,1]][t],brow:[.6,-.9,.9,-.2][t]}}}var Jd=new G;function Yd(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Jd.copy(t),Jd[r]=0,Jd.normalize();let l=.5*o/(o+s),u=1-Jd.angleTo(e)/c;return Math.sign(Jd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Xd=class e extends ha{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Yd(m,c,`z`,`y`,i,n),f[a+1]=1-Yd(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Yd(m,c,`z`,`y`,i,n),f[a+1]=1-Yd(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Yd(m,c,`x`,`z`,i,e),f[a+1]=Yd(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Yd(m,c,`x`,`z`,i,e),f[a+1]=1-Yd(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Yd(m,c,`x`,`y`,i,e),f[a+1]=1-Yd(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Yd(m,c,`x`,`y`,i,e),f[a+1]=1-Yd(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Zd=256,Qd=512,$d=.6;function ef(e,t,n){let r=(e,t,r=.18,i=-.18)=>{let a=n>0?e:[-t[0],t[1],t[2]],o=n>0?t:[-e[0],e[1],e[2]];return{lf:{p:a,yaw:n>0?r:-i,pitch:0},rf:{p:o,yaw:n>0?i:-r,pitch:0}}};return e<.25?r([t,.1,.44],[-t,.1,.4]):e<.5?r([t+.15,.1,.42],[-t-.13,.1,.38],.5,-.45):e<.75?r([t+.02,.1,.52],[-t,.12,.26],.1,-.25):r([t-.03,.1,.36],[-t-.09,.1,.47],.08,-.4)}function tf(e,t,n=0){let r=t=>{let n=Math.sin(e*12.9+t*78.2)*43758.5;return n-Math.floor(n)},i=-.04+r(1)*.16,a=(r(2)-.5)*.8,o=.13+r(3)*.09,s=e=>t?[e*.035,.9+r(4)*.12,.36+i*.3]:r(5)<.4?[e*.035,.7,.3]:[e*(.12+r(6)*.08),.68,.36],c=e=>t?{d:[-e*.1,.92,.35],n:[-e,0,0]}:{d:[-e*.4,-.1,.9],n:[0,-1,0]},l=t?.055+r(10)*.1:0,u=[[s(1),s(-1),i,0],[[.05,.62,.45],[-.03,.64,.46],.42,.1],[[-.11,.93,.24],[.13,.89,.25],0,0],[[.06,.92,.36],[-.05,.9,.35],.12,.42],[[.12,.72,.3],[-.05,1.1,.27],.22,.12],[[.16,.88,.36],[-.17,.68,.36],-.06,0]],[d,f,p,m]=t?[[l,.88+r(4)*.2,.36+i*.3],[-l,.88+r(4)*.2,.36+i*.3],i,0]:u[n];return{hip:[0,.56,.02],hipR:[a*.2,-.1,0],chestR:[a*1.2,p,(r(7)-.5)*.12],headR:[a*1.3,.02+r(8)*.12+m-Math.max(0,p-.2)*.8,(r(9)-.5)*.14],lh:{p:d,pole:[.8,-.6,-.3]},rh:{p:f,pole:[-.8,-.6,-.3]},lhO:c(1),rhO:c(-1),...ef(r(11),o,r(12)<.5?1:-1),lc:.25,rc:.25}}function nf(e){let t=e%3!=1,n=[.3+e%2*.06,1.98-e%3*.07,.14],r=t?[-.34,1.92+e%2*.06,.12]:[-.12,1.22,.34];return{hip:[0,.96,0],hipR:[0,0,0],chestR:[(e%3-1)*.12,-.06,0],headR:[(e%3-1)*.2,-.1,0],lh:{p:n,pole:[.9,0,-.2]},rh:{p:r,pole:[-.9,-.2,-.2]},lhO:{d:[.1,1,0],n:[0,0,1]},rhO:t?{d:[-.1,1,0],n:[0,0,1]}:{d:[.3,.9,.2],n:[1,0,0]},lf:{p:[.13,.1,0],yaw:.15,pitch:0},rf:{p:[-.13,.1,.03],yaw:-.15,pitch:0},lc:.9,rc:.9}}function rf(e,t){let n=new jn,r=new Na({vertexColors:!0,roughness:.55,side:2}),i=new K(t),a=[],o=[],s=[],c=e===`bob`?1.625:e===`long`?1.44:1.7;for(let t=0;t<=12;t++)for(let n=0;n<=30;n++){let r=t/12,s=r<.45,l=s?1.905-.105*(r/.45)**1.6:1.8-(1.8-c)*((r-.45)/.55),u=s?.06+.85*(r/.45)**3:.91-.1*Math.min(1,(1.8-l)/.12)+1.15*Math.max(0,Math.min(1,(1.62-l)/.08)),d=u+(Math.PI*2-u*2)*(n/30),f=s?Math.sqrt(Math.max(1e-4,1-((l-1.8)/.107)**2)):1-.16*Math.sin(Math.min(1,(1.8-l)/.2)*Math.PI)*(e===`bob`?.4:1)+(l<1.58?(1.58-l)*.9:0),p=1+.02*Math.sin(n*2.7+t);a.push(.099*f*p*Math.sin(d),l,.045+(Math.cos(d)>0?.113:.122)*f*p*Math.cos(d)-(l<1.62?(1.62-l)*.12:0));let m=.75+.35*Math.abs(Math.sin(n*1.9))+.25*(s?1-r:0);o.push(i.r*m,i.g*m,i.b*m)}for(let e=0;e<12;e++)for(let t=0;t<30;t++){let n=e*31+t;s.push(n,n+30+1,n+30+2,n,n+30+2,n+1)}let l=new Ir;if(l.setAttribute(`position`,new Sr(a,3)),l.setAttribute(`color`,new Sr(o,3)),l.setIndex(s),l.computeVertexNormals(),n.add(new q(l,r)),e===`tail`){let e=new Sa(1,10,8),t=e.getAttribute(`position`).count;e.setAttribute(`color`,new Sr(Array.from({length:t},()=>[i.r,i.g,i.b]).flat(),3));let a=new q(e,r);a.scale.set(.03,.12,.035),a.position.set(.02,1.7,-.11),a.rotation.x=.25,n.add(a)}return n}function af(e,t,n){let r=new Zt(Zd*16,Qd*5,{samples:4,generateMipmaps:!0,minFilter:f,colorSpace:Re,anisotropy:4}),i=new zn,a=new To(-.6,$d,2.35,-.05,.1,10),o=Hd(n);i.add(new fo(`#d5dcf0`,`#5c5862`,2.4));let s=new Do(`#fff4e4`,2.2),c=new Do(`#dfe8ff`,1.1);i.add(s,c);let l=new q(new _a(.03,.03,.56,10),new Na({color:`#f1f2f0`,roughness:.4}));i.add(l);let u=[[`#efeee9`,`#33405a`,o.main,!0],[o.main,`#23262e`,o.deep,!1],[`#26292f`,`#4a5a78`,`#26292f`,!1],[`#c9c5bb`,`#2b3140`,`#c9c5bb`,!0],[o.deep,`#8d8168`,`#efeee9`,!0],[`#7f8b9c`,`#20232a`,`#7f8b9c`,!1],[`#efeee9`,`#26324a`,o.main,!1],[`#5a3a38`,`#3b4353`,`#5a3a38`,!1],[`#2f4a3c`,`#6d6350`,`#2f4a3c`,!0],[o.main,`#4a5a78`,`#efeee9`,!1],[`#d8c7a0`,`#2b3140`,`#d8c7a0`,!1],[`#3b3f63`,`#23262e`,`#3b3f63`,!0],[`#a8433c`,`#2b3140`,`#a8433c`,!1],[`#efeee9`,`#6d6350`,o.deep,!0],[`#8fa3b8`,`#3a4a66`,`#8fa3b8`,!1],[`#1f3b46`,`#8d8168`,`#1f3b46`,!1]],d=(e,t,n,r)=>{let a=new q(new ha(e,t,n),new Na({color:r,roughness:.6}));return a.visible=!1,i.add(a),a},p=d(.075,.15,.01,`#15171c`),m=d(.72,.17,.012,o.main),h=d(.6,.05,.016,`#f2f1ec`),g=new q(new _a(.042,.032,.13,14),new Na({color:`#c8322f`,roughness:.5}));i.add(g);let _=new G,v=new G,y={1:[`long`,`#2a1c16`],4:[`tail`,`#1d1714`],6:[`bob`,`#3b2416`],9:[`long`,`#17130f`],12:[`bob`,`#1b1512`],15:[`long`,`#4a2d1c`],3:[`bob`,`#17120f`]},b=[3,10],x={2:`#26292f`,5:`#e8e6df`,6:`#efeee9`,7:`#5a3a38`,11:`#3b3f63`,12:`#a8433c`,15:`#1f3b46`},S=new K,C=e.getClearAlpha(),w=e.autoClear,T=e.shadowMap.enabled;e.getClearColor(S),e.shadowMap.enabled=!1,e.setRenderTarget(r),e.setClearColor(`#000000`,0),e.clear(),e.autoClear=!1,r.scissorTest=!0,u.forEach(([n,u,d,f],S)=>{let C=ed(t,{jersey:n,trim:d,pants:u,cap:f?o.deep:`#23252b`,skin:+(S%3==1),face:Wd({id:`fan`+S*7,skin:0}),decal:null,...x[S]?{sleeve:x[S]}:{}}),w=new Id(f?`bench`:`fan`,C);i.add(w.mesh);let T=y[S]?rf(...y[S]):null,E=b.includes(S)?.76:y[S]?.93:1;if(T){T.matrixAutoUpdate=!1;for(let e of T.children)e.position.sub(Rd.head);i.add(T)}for(let t=0;t<5;t++){w.root.set(0,0,0),w.pose(t===2?nf(S):t===4?tf(S+31,!1,[2,1,3,5,0,4][S%6]):tf(S+1,t===1,t?0:[0,1,5,2,0,3,1,4,0,5,2,1,3,0,4,2][S]));let n=t===3?-1:1,o=$d*[1,.93,1.07,.96,1.1,.92,1.03,.97,1.09,.94,1.05,.99,.92,1.07,.95,1][(S+t*5)%16]/E*(y[S]?1.09:1);a.left=-o,a.right=o,a.top=.56+1.79/E,a.bottom=.56-.61/E,a.updateProjectionMatrix(),T&&(T.matrix.copy(w.at(`head`)),T.matrixWorldNeedsUpdate=!0),a.position.set(0,.35,5*n),a.lookAt(0,0,0),a.updateMatrixWorld(),s.position.set(-2.5,5,3.5*n),c.position.set(3,3,-2*n),l.visible=t===1&&S%3==0||t===2&&S%2==0,l.visible&&(w.inHand(`L`,.09,0,.03,l.position),l.rotation.set(.2,0,t===2?-.25:.12),l.position.y+=.2);let u=t===0?[0,1,5,2,0,3,1,4,0,5,2,1,3,0,4,2][S]:t===4?[2,1,3,5,0,4][S%6]:-1;w.inHand(`L`,.09,0,.03,_),w.inHand(`R`,.09,0,.03,v),p.visible=u===3,p.visible&&(p.position.lerpVectors(_,v,.5).add(new G(0,.05,.01)),p.rotation.x=-.5),g.visible=u===5,g.visible&&(g.position.copy(_),g.position.y+=.02,g.material.color.set([`#c8322f`,`#f0eee8`,`#2f6fb5`][S%3])),m.visible=h.visible=t===2&&S%4==1,m.visible&&(l.visible=!1,m.position.lerpVectors(_,v,.5),m.position.y-=.05,m.rotation.z=Math.atan2(_.y-v.y,_.x-v.x),h.position.copy(m.position),h.rotation.copy(m.rotation)),r.viewport.set(S*Zd,(4-t)*Qd,Zd,Qd),r.scissor.set(S*Zd+1,(4-t)*Qd+1,254,510),e.setRenderTarget(r),e.render(i,a)}if(T){i.remove(T);for(let e of T.children)e.geometry.dispose(),e.material.dispose()}p.visible=g.visible=m.visible=h.visible=!1,i.remove(w.mesh),w.mesh.skeleton.dispose(),C.dispose()}),e.setRenderTarget(null),e.setClearColor(S,C),e.autoClear=w,e.shadowMap.enabled=T;for(let e of[l,p,m,h,g])e.geometry.dispose(),e.material.dispose();return r.texture}var of=new URL(`crowd-BQLpjSJd.webp`,import.meta.url).href,sf=new URL(`view-city-9jvfiDje.webp`,import.meta.url).href,cf=new URL(`view-sea-BQT_LS9l.webp`,import.meta.url).href,lf=new URL(`view-lake-z-GBXTqa.webp`,import.meta.url).href,uf=new URL(`crowd-mask-BsWEB-sF.webp`,import.meta.url).href,df=Math.PI/180,ff=27.43,pf=ff/Math.SQRT2,mf=-18.44,hf=[[0,0],[pf,-pf],[0,-2*pf],[-pf,-pf],[0,0]],gf=[-60,74,-12],_f=.075,vf=[[hf[1][0]-.27,hf[1][1]],hf[2],[hf[3][0]+.27,hf[3][1]]];function yf(e,t){let n=0;for(let r of vf){let i=Math.abs(e-r[0])+Math.abs(t-r[1]);i<.36&&(n=_f*Math.min(1,(.36-i)/.1))}return n}function bf(e,t){let n=Math.hypot(e,t-mf+.46);return n>2.74?0:.254*Math.min(1,(2.74-n)/1.9)}function xf(){let{c:e,g:t}=Of(128,128),n=Sf(77);t.fillStyle=`#e6e4dc`,t.fillRect(0,0,128,128);for(let e=0;e<520;e++){let e=n()*6.283,r=30+42*Math.sqrt(n()),i=64+Math.cos(e)*r*1.2,a=64+Math.sin(e)*r*1.2;t.fillStyle=`rgba(150,92,58,${.03+n()*.09})`,t.beginPath(),t.ellipse(i,a,2+n()*8,1+n()*4,e,0,7),t.fill()}return t.strokeStyle=`rgba(120,112,100,.35)`,t.lineWidth=1.5,t.strokeRect(12,12,104,104),kf(e)}var Sf=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Cf(t,n){let r=Math.abs(n);if(r<=45)return e(t,n);let i=e(t,n>0?45:-45),a=(6.5+11*((r-45)/135)**.55)/Math.max(.02,Math.sin((r-45)*df)),o=r>135?Math.min(1,(r-135)/45):0,s=Math.min(i,(1-o)*a+o*17.5);return r<50?i+(s-i)*((r-45)/5):s}var wf=128;function Tf(e,t,n){let r=Sf(t),a=new Uint8Array(e*e*4),o=n.map(e=>({n:e,g:Float32Array.from({length:e*e},r)}));for(let t=0;t<e;t++)for(let n=0;n<e;n++)for(let r=0;r<4;r++){let i=0,s=0;o.forEach(({n:a,g:o},c)=>{let l=n/e*a,u=t/e*a,d=Math.floor(l),f=Math.floor(u),p=l-d,m=u-f,h=p*p*(3-2*p),g=m*m*(3-2*m),_=(e,t)=>o[(t+r*7)%a*a+(e+r*13)%a],v=1/(1+c*.35);i+=v*((_(d,f)*(1-h)+_(d+1,f)*h)*(1-g)+(_(d,f+1)*(1-h)+_(d+1,f+1)*h)*g),s+=v}),a[(t*e+n)*4+r]=Math.max(0,Math.min(255,(.5+(i/s-.5)*1.9)*255))}let s=new Gi(a,e,e);return s.wrapS=s.wrapT=i,s.generateMipmaps=!0,s.minFilter=f,s.magFilter=u,s.anisotropy=8,s.needsUpdate=!0,s}function Ef(e){let t=new Float32Array(512);for(let n=0;n<512;n++)t[n]=Cf(e,n/512*360-180);let n=new Gi(t,512,1,ee,y);n.wrapS=i,n.magFilter=n.minFilter=s,n.needsUpdate=!0;let r=Tf(256,7,[16,32,64,128,256]),a=new K(e.grass),o={h:0,s:0,l:0};a.getHSL(o),a.setHSL(o.h*.25+.17,e.turf===`grass`?.66:.58,e.turf===`grass`?.062:.07);let c=new Na({color:`#ffffff`,roughness:.95,metalness:0});return c.onBeforeCompile=t=>{Object.assign(t.uniforms,{uLut:{value:n},uFine:{value:r},uGrass:{value:a},uTurf:{value:e.turf===`grass`?0:1},uMow:{value:(e.dist[0]*2+e.dist[1]+e.dist[4])%3}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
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
  float wob = (n3.r - .5) * .22 + (n2.r - .5) * .05 + (n1.g - .5) * .03;
  float u = (p.y + p.x) * .70710678, v = (p.y - p.x) * .70710678, S = ${ff.toFixed(3)};
  float dm = length(p - vec2(0., 18.44));
  // 흙: 내야 호, 베이스 길, 홈과 마운드 둘레
  float arc = max(dm - 28.96, max(-u - .95, -v - .95));
  float sq = max(max(.95 - u, u - (S - .95)), max(.95 - v, v - (S - .95)));
  float inner = max(sq, -min(min(length(vec2(u - S, v)) , length(vec2(u, v - S))), length(vec2(u - S, v - S))) + 3.96);
  float dk = clamp(.5 - .5 * (arc + inner) / 2.2, 0., 1.), dirt = mix(arc, -inner, dk) + 2.2 * dk * (1. - dk); // 모서리는 뾰족하지 않게 둥글린다
  dirt = min(dirt, r - 3.96); dirt = min(dirt, dm - 2.74 + ${.46.toFixed(2)} * 0.);
  float track = max(fen - 4.6 - r, 0.) > 0. ? fen - 4.6 - r : -1.; 
  dirt = min(dirt, track);
  float isDirt = 1. - smoothstep(-.09, .09, dirt + wob + (n0.b - .5) * .24 * near + (n1.a - .5) * .15);
  if (uTurf > .5) isDirt = 1. - smoothstep(-.02, .02, dirt);
  // 잔디: 깎은 결이 번갈아 밝고 어둡다
  float cut = 5.6, sw = .06 + 1.2 * fwidth(p.x + p.y), s1 = smoothstep(-sw, sw, sin(p.y * 3.14159 / cut)), s2 = smoothstep(-sw, sw, sin((p.x + 2.8) * 3.14159 / cut));
  float infieldG = 1. - step(0., dm - 28.5); float d1 = smoothstep(-.08, .08, sin((u) * 3.14159 / 3.05)), d2 = smoothstep(-.08, .08, sin((v) * 3.14159 / 3.05));
  float diag = smoothstep(-sw, sw, sin((p.x + p.y) * .70710678 * 3.14159 / cut));
  float st = uMow < .5 ? s2 : uMow < 1.5 ? mix(s2 * .62 + s1 * .38, (d1 + d2) * .5, infieldG) : mix(diag * .62 + smoothstep(-sw, sw, sin((p.x - p.y) * .70710678 * 3.14159 / cut)) * .38, s2, infieldG); if (uTurf > .5) st = s1 * .35 + .3;
  // 누운 잔디는 보는 쪽에 따라 밝기가 갈린다: 밝은 줄은 조금 노랗고 어두운 줄은 푸르다
  vec3 grass = uGrass * mix(vec3(.735, .80, .78), vec3(1.115, 1.10, 1.0), st);
  grass *= .80 + .26 * n2.g + .16 * (n3.b); grass *= 1. + (texture2D(uFine, p * .0047 + .2).g - .5) * .34; grass = mix(grass, grass * vec3(1.16, 1.06, .72), smoothstep(.55, .95, n3.r) * .35);
  grass *= 1. + (texture2D(uFine, p * .0113 + .63).b - .5) * .30; grass = mix(grass, grass * vec3(.86, .94, .80), smoothstep(.52, .70, texture2D(uFine, p * .0171 + .37).r) * .45); // 3~5m 크기의 고르지 않은 색
  vec4 n4 = texture2D(uFine, p * 1.9 + .13); grass *= 1. + (n0.r - .5) * .95 * near + (n4.b - .5) * .40 + (n1.b - .5) * .20; float blade = texture2D(uFine, p * vec2(23., 9.)).g; grass *= 1. + (blade - .5) * .8 * near;
  // 흙: 고른 자국, 젖은 얼룩
  vec3 dirtC = vec3(.285, .128, .066) * (.80 + .34 * n2.b) * (.92 + .2 * n3.g); dirtC *= 1. + (n0.g - .5) * .50 * near + (n1.r - .5) * .26;
  float grit = texture2D(uFine, p * 11.).r, peb = texture2D(uFine, p * 6.7 + .41).b; dirtC *= 1. + (grit - .5) * .7 * near; dirtC += vec3(.075, .042, .024) * smoothstep(.70, .82, peb) * near; dirtC *= 1. - .35 * smoothstep(.34, .22, peb) * near;
  float rake = sin((dm + (n1.a - .5) * .18) * 21.) * .045 * near; dirtC *= 1. + rake;
  float worn = smoothstep(1.5, .2, abs(length(p - vec2(0., 0.)) - 1.3)) * .1 + smoothstep(1.1, .2, length((p - vec2(0., 17.1)) * vec2(1.4, .7))) * .14; dirtC *= 1. - worn;
  // 쓴 자국: 베이스 둘레의 발자국, 베이스를 잇는 다져진 길, 야수가 서는 자리, 물 뿌린 얼룩
  float blot = n3.r * .6 + n2.r * .4; dirtC *= .86 + .27 * smoothstep(.26, .76, blot); dirtC *= 1. + (n4.r - .5) * .16;
  vec2 bg = vec2(abs(p.x), p.y); float bd = min(length(bg - vec2(S * .7071 - .27, S * .7071)), length(p - vec2(0., S * 1.4142)));
  float scuff = smoothstep(2.3, .3, bd + (n1.r - .5) * 1.1 + (n2.g - .5) * .9); dirtC *= 1. - scuff * (.20 + .22 * smoothstep(.45, .65, n0.g * .5 + n1.b * .5));
  float walk = smoothstep(.75, .15, min(abs(u - (S - .9)) , abs(v - (S - .9))) + (n1.g - .5) * .5) + smoothstep(.62, .12, min(abs(v - .1), abs(u - .1)) + (n1.g - .5) * .4) * step(3.5, r); dirtC *= 1. + .10 * min(walk, 1.);
  float stand = min(length(bg - vec2(10.5, 33.5)), length(bg - vec2(17.2, 24.5))); dirtC *= 1. - .20 * smoothstep(1.9, .3, stand + (n1.b - .5) * 1.3);
  float mr = length(p - vec2(0., 17.98)); if (mr < 2.76) dirtC *= mix(1.10, .80, smoothstep(.75, 2.5, mr + (n2.r - .5) * .4)); // 마운드: 위는 다져져 밝고 비탈은 어둡다
  // 밟아 파인 자리: 타석의 두 발, 포수, 투수의 앞발과 뒷발. 흙이 부스러져 어둡고 거칠다
  vec2 q1 = vec2(abs(p.x) - .99, p.y + .02); float dig = max(smoothstep(.46, .10, length((q1 - vec2(0., .46)) * vec2(1., .85) + (n1.rg - .5) * .5)), smoothstep(.50, .10, length((q1 + vec2(0., .40)) * vec2(1., .85) + (n1.gb - .5) * .5)));
  dig = max(dig, .75 * smoothstep(.85, .2, length((p - vec2(0., -1.42)) * vec2(.85, 1.1) + (n1.br - .5) * .7))); dig = max(dig, smoothstep(.50, .08, length((p - vec2(.05, 16.95)) * vec2(1.1, .7) + (n1.rb - .5) * .4))); dig = max(dig, .9 * smoothstep(.40, .10, length((p - vec2(0., 18.18)) * vec2(.8, 1.2) + (n1.gr - .5) * .35)));
  float clod = smoothstep(.50, .66, n0.r * .55 + n4.g * .45); dirtC *= 1. - dig * (.36 + .30 * clod * near); dirtC += vec3(.05, .026, .012) * dig * smoothstep(.56, .72, n0.b) * near;
  vec3 col = mix(grass, dirtC, isDirt);
  { vec2 b1 = abs(vec2(abs(p.x) - (S * .7071 - .27), p.y - S * .7071)), b2 = abs(vec2(p.x, p.y - S * 1.4142)); float e = min(b1.x + b1.y, b2.x + b2.y); col *= 1. - .55 * smoothstep(.42, .25, e); } // 베이스 밑의 그늘
  float edge = smoothstep(.30, .0, abs(dirt + wob)) * (1. - uTurf); col *= 1. - .10 * edge; { float tuft = smoothstep(.56, .64, n0.b * .45 + n1.g * .55) * smoothstep(.34, .04, abs(dirt + wob)) * (1. - uTurf); col = mix(col, mix(dirtC, grass, .5), tuft * .75); float dust = smoothstep(.55, .0, abs(dirt + wob)) * smoothstep(.42, .66, n2.b * .5 + n1.r * .5) * (1. - uTurf); col = mix(col, mix(dirtC, grass, isDirt * .45 + .35), dust * .42); } // 경계에 드문드문 난 풀과 흩어진 흙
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
material.specularColor *= .2; material.specularColorBlended *= .2; material.specularF90 = .1;`)},c}var Df=[[`HANGANG MILK`,`#0b4aa2`,`#ffffff`],[`NAMSAN COFFEE`,`#4a2c17`,`#f6e3c0`],[`TIGERLILY AIR`,`#b3122e`,`#ffffff`],[`MOONRISE PHONE`,`#101828`,`#8be0ff`],[`DOKDO WATER`,`#0a7d8c`,`#ffffff`],[`BARAM BICYCLES`,`#14532d`,`#e9ffd9`],[`KIMBAP HOUSE`,`#d97706`,`#1c1206`],[`STARFRUIT GAMES`,`#5b21b6`,`#ffffff`],[`ONNURI BANK`,`#e5e7eb`,`#0f2a5c`],[`SANDEUL TEA`,`#365314`,`#f7fee7`]];function Of(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,g:n.getContext(`2d`)}}function kf(e,t=!1){let n=new da(e);return n.colorSpace=Re,n.anisotropy=8,t&&(n.wrapS=i),n}function Af(e,t,n,r,i=!1){let a=[],o=[],s=[],c=0,l=e.length;for(let u=0;u<l+ +!!i;u++){let i=u%l;u&&(c+=e[i].distanceTo(e[(u-1)%l]));for(let[s,[l,u]]of[t(i),n(i)].entries())a.push(e[i].x+r[i].x*l,u,e[i].y+r[i].y*l),o.push(c,s);if(u){let e=(u-1)*2;s.push(e,e+1,e+2,e+1,e+3,e+2)}}let u=new Ir;return u.setAttribute(`position`,new Sr(a,3)),u.setAttribute(`uv`,new Sr(o,2)),u.setIndex(s),u.computeVertexNormals(),u}async function jf(e,t,n,r,a=!1){let o=new jn,s=Sf(e.name.length*977+e.dist[0]),c=e.roof===`dome`,l=(e,t={})=>new Na({color:e,roughness:.85,...t}),u=Ef(e),d=new xa(420,420);d.rotateX(-Math.PI/2);let f=new q(d,u);f.receiveShadow=!0,o.add(f);{let e=[],t=[];for(let t=0;t<=14;t++)for(let n=0;n<48;n++){let r=t/14*2.76,i=n/48*Math.PI*2,a=Math.sin(i)*r,o=-18.900000000000002+Math.cos(i)*r+0;e.push(a,bf(a,o)+.004,o)}for(let e=0;e<14;e++)for(let n=0;n<48;n++){let r=e*48+n,i=e*48+(n+1)%48;t.push(r,r+48,i,i,r+48,i+48)}let n=new Ir;n.setAttribute(`position`,new Sr(e,3)),n.setIndex(t),n.computeVertexNormals();let r=new q(n,u);r.receiveShadow=!0,o.add(r)}{let e=new Xd(.38,.11,.38,3,.022),t=l(`#ffffff`,{roughness:.78,map:xf()});for(let[n,r]of[[pf-.27,-pf],[0,-2*pf],[-pf+.27,-pf]]){let i=new q(e,t);i.position.set(n,.019999999999999997,r),i.rotation.y=Math.PI/4,i.castShadow=i.receiveShadow=!0,o.add(i)}}let p=[];for(let e=-180;e<180;e+=Math.abs(e)<45?1.5:Math.abs(e)<60?1:2.5)p.push(e);let m=p.map(t=>{let n=Cf(e,t);return new W(Math.sin(t*df)*n,-Math.cos(t*df)*n)});for(let e=0;e<6;e++)m=m.map((e,t)=>Math.abs(p[t])<=46?e:new W().addVectors(m[(t+m.length-1)%m.length],m[(t+1)%m.length]).multiplyScalar(.25).addScaledVector(e,.5));let h=m.map((e,t)=>{let n=m[(t+m.length-1)%m.length],r=m[(t+1)%m.length].clone().sub(n).normalize(),i=new W(-r.y,r.x);return i.dot(m[t])<0?i.negate():i}),g=t=>{let n=p[t],r=Math.abs(n);if(r>47)return 1.25+.3*kt.smoothstep(r,118,132);let i=e.highWall;return i&&n>=i.from&&n<=i.to?i.h:e.wall},_=(e,t,n,r)=>{let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`rgba(255,255,255,.06)`),i.addColorStop(.12,`rgba(0,0,0,0)`),i.addColorStop(.86,`rgba(0,0,0,.20)`),i.addColorStop(.88,`rgba(0,0,0,.5)`),i.addColorStop(.9,`rgba(255,255,255,.05)`),i.addColorStop(1,`rgba(0,0,0,.30)`),e.fillStyle=i,e.fillRect(0,0,t,n);for(let i=0;i<t;i+=r)e.fillStyle=`rgba(0,0,0,.22)`,e.fillRect(i,0,2,n),e.fillStyle=`rgba(255,255,255,.05)`,e.fillRect(i+2,0,2,n)},v=m.map((e,t)=>t).filter(e=>Math.abs(p[e])<=45.5),y=[...m.map((e,t)=>t).filter(e=>p[e]>=45),...m.map((e,t)=>t).filter(e=>p[e]<=-45)],b=v.slice(1).reduce((e,t,n)=>e+m[t].distanceTo(m[v[n]]),0);{let t=8192,{c:n,g:r}=Of(t,128),i=t/b,c=Math.min(e.wall,2.8);r.fillStyle=e.wallColor,r.fillRect(0,0,t,128);let u=i/(128/c),d=v.map(()=>0);for(let e=1;e<v.length;e++)d[e]=d[e-1]+m[v[e]].distanceTo(m[v[e-1]]);let f=e=>{let t=0;for(;t<v.length-2&&p[v[t+1]]<e;)t++;return(d[t]+(d[t+1]-d[t])*((e-p[v[t]])/(p[v[t+1]]-p[v[t]])))*i},y=[-43,-22.5,0,22.5,43].map((t,n)=>({x:f(t),t:String(Math.round(a?e.dist[n]*3.28084:e.dist[n]))})),x=(e,t,n,i,a)=>{r.save(),r.translate(t,66),r.scale(u,1),r.font=`${i} ${n}px "Arial Narrow", Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,0,0,a/u),r.restore()};for(let e of y)r.fillStyle=`#ffffff`,x(e.t,e.x,92,`900`,6*i);let S=2*i,C=Math.floor(s()*9);for(;S<t;){let e=(11+s()*5)*i,[t,n,a]=Df[C%Df.length],o=y.find(t=>t.x+3.4*i>S&&t.x-3.4*i<S+e);o?S=o.x+3.4*i+1:(s()<.72&&(C++,r.fillStyle=n,r.fillRect(S+4,14,e-8,100),r.fillStyle=a,x(t,S+e/2,66,`italic 800`,e-1.2*i)),S+=e+i*.5)}_(r,t,128,1.83*i);let w=kf(n,!0);w.repeat.set(1/b,1);let T=new q(Af(v.map(e=>m[e]),()=>[0,0],e=>[0,g(v[e])],v.map(e=>h[e])),l(`#ffffff`,{map:w,roughness:.75,emissive:`#ffffff`,emissiveMap:w,emissiveIntensity:.1,side:2}));T.receiveShadow=!0,o.add(T)}{let t=4096,{c:n,g:r}=Of(t,384),i=t/6,a=new K(e.wallColor),c={h:0,s:0,l:0};a.getHSL(c),a.setHSL(c.h,Math.min(c.s,.6),.026),r.fillStyle=`#${a.getHexString()}`,r.fillRect(0,0,t,384);for(let e=0;e<6e3;e++)r.fillStyle=s()<.5?`rgba(255,255,255,.018)`:`rgba(0,0,0,.03)`,r.fillRect(s()*t,s()*384,3+s()*26,1+s()*2);for(let e=0;e<6;e++){let t=e*i,n=r.createLinearGradient(t,0,t+i,0);n.addColorStop(0,`rgba(0,0,0,.55)`),n.addColorStop(.012,`rgba(0,0,0,.18)`),n.addColorStop(.035,`rgba(255,255,255,.07)`),n.addColorStop(.12,`rgba(255,255,255,0)`),n.addColorStop(.9,`rgba(0,0,0,0)`),n.addColorStop(1,`rgba(0,0,0,.32)`),r.fillStyle=n,r.fillRect(t,0,i,384)}{let e=r.createLinearGradient(0,0,0,384);e.addColorStop(0,`rgba(255,255,255,.16)`),e.addColorStop(.05,`rgba(255,255,255,.05)`),e.addColorStop(.5,`rgba(0,0,0,0)`),e.addColorStop(.83,`rgba(0,0,0,.26)`),e.addColorStop(.845,`rgba(0,0,0,.6)`),e.addColorStop(.86,`rgba(255,255,255,.05)`),e.addColorStop(1,`rgba(0,0,0,.45)`),r.fillStyle=e,r.fillRect(0,0,t,384)}{let[t]=Df[(Math.round(e.dist[0])+1)%Df.length],n=i*1.5,a=i*.74;r.textAlign=`center`,r.textBaseline=`middle`,r.font=`600 86px Georgia, "Times New Roman", serif`;let o=[...t].join(` `);r.fillStyle=`rgba(236,238,232,.86)`,r.fillText(o,n,384*.4,a),r.strokeStyle=`rgba(214,176,74,.9)`,r.lineWidth=5,r.beginPath(),r.moveTo(n-a*.36,384*.6),r.quadraticCurveTo(1049.2586666666666,203.52,1205.8624,384*.575),r.stroke()}let u=kf(n,!0);u.repeat.set(1/24,1);{let e=y.map(e=>m[e]),t=y.findIndex(e=>p[e]<0),n=0;for(let r=1;r<=t;r++)n+=e[r].distanceTo(e[r-1]);u.offset.x=.25-(n-3)/24}let d=new q(Af(y.map(e=>m[e]),()=>[0,0],e=>[0,g(y[e])],y.map(e=>h[e])),l(`#ffffff`,{map:u,roughness:.62,side:2}));d.receiveShadow=!0,o.add(d)}let x=new q(Af(m,e=>[-.08,g(e)],e=>[.3,g(e)+.03],h,!0),l(`#ffffff`,{vertexColors:!0,roughness:.6,side:2}));{let e=x.geometry.getAttribute(`position`).count,t=new Float32Array(e*3),n=new K(`#e8b90c`),r=new K(`#20242c`);for(let i=0;i<e;i++)(Math.abs(p[Math.floor(i/2)%p.length])<=46?n:r).toArray(t,i*3);x.geometry.setAttribute(`color`,new yr(t,3))}o.add(x);for(let t of[-1,1]){let n=e.dist[t<0?0:4],r=Math.SQRT1_2*n*t,i=-Math.SQRT1_2*n,a=new q(new _a(.09,.11,17,8),l(`#fde047`,{emissive:`#6b5a10`,emissiveIntensity:.5}));a.position.set(r,8.5,i),a.castShadow=!0,o.add(a);let s=new q(new xa(.9,11),l(`#fde047`,{transparent:!0,opacity:.35,side:2}));s.position.set(r,10.5,i),s.rotation.y=-t*Math.PI/4,s.translateX(-.45*-t),o.add(s)}let S=[],C=[],w=e=>Math.abs(p[e])<47,T=e=>Math.abs(p[e])<10.5,E=(()=>{let{c:e,g:n}=Of(64,512);n.fillStyle=`#3c4048`,n.fillRect(0,0,64,512);for(let e=0;e<24;e++){let r=e*512/24;n.fillStyle=`#23262c`,n.fillRect(0,r,64,6);for(let e=0;e<4;e++)n.fillStyle=t,n.globalAlpha=.18,n.fillRect(e*16+2,r+6,12,10),n.globalAlpha=1}let r=kf(e,!0);return r.repeat.set(1/2.2,1),r})(),D=l(`#5d6068`,{side:2}),O=l(`#23262c`,{side:2}),k=l(`#ffffff`,{map:E,side:2}),A=(e,t,n=!1)=>{let r=new q(e,t);return r.receiveShadow=!0,r.castShadow=n,o.add(r),r},ee=e=>T(e)?0:w(e)?15:22,j=.82,M=.42,N=e=>T(e)?g(e)+.02:g(e)+.15,te=e=>[1.1+ee(e)*j,N(e)+ee(e)*M];A(Af(m,e=>[.3,g(e)+.03],e=>[1.1,N(e)],h,!0),D),A(Af(m,e=>[1.1,N(e)],te,h,!0),k);let P=m.map((e,t)=>t).filter(e=>Math.abs(p[e])>40),F=[...P.filter(e=>p[e]>0),...P.filter(e=>p[e]<0)],I=F.map(e=>m[e]),ne=F.map(e=>h[e]),re=14.2,ie=14.2,ae=te(P[8]);A(Af(m,te,e=>[te(e)[0]+(w(e)?5:.4),te(e)[1]+(w(e)?.1:2.6)],h,!0),D);{let{c:e,g:t}=Of(512,64);t.fillStyle=`#15181f`,t.fillRect(0,0,512,64);for(let e=0;e<16;e++){let n=.55+s()*.45;t.fillStyle=`rgb(${255*n|0},${214*n|0},${150*n|0})`,t.fillRect(e*32+2,12,28,44),t.fillStyle=`rgba(20,16,12,.55)`;for(let n=0;n<3;n++)s()<.6&&t.fillRect(e*32+4+s()*20,34,5,22)}let n=kf(e,!0);n.repeat.set(1/48,1),A(Af(I,()=>[ae[0]-2.2,10.1],()=>[ae[0]-2.2,12.7],ne),new Na({map:n,emissiveMap:n,emissive:`#ffffff`,emissiveIntensity:.75,side:2})),A(Af(I,()=>[ae[0]-2.2,10.1],()=>[ae[0]+1,9.899999999999999],ne),O)}let oe=Of(2048,32),L=kf(oe.c,!0);L.repeat.set(1/70,1);{let e=oe.g;e.fillStyle=`#05070c`,e.fillRect(0,0,2048,32);let n=10,r=3;for(e.font=`800 24px Arial`,e.textBaseline=`middle`;n<2e3;){let[i]=Df[r++%Df.length];e.fillStyle=r%2?`#ffffff`:t===`#000000`?`#fff`:`#ffd34d`,e.fillText(i,n,17),n+=e.measureText(i).width+60}}A(Af(I,()=>[14.18,12.7],()=>[14.18,13.75],ne),new mi({map:L,side:2,color:`#c9d4ea`})),A(Af(I,()=>[re,12.7],()=>[26.2,12.6],ne),O,!0),A(Af(I,()=>[re,13.75],()=>[re,14.799999999999999],ne),D),A(Af(I,()=>[re,14.799999999999999],()=>[15.1,ie],ne),D),A(Af(I,()=>[15.1,ie],()=>[29.72,23.72],ne),k);let R=19.2;A(Af(I,()=>[29.72,23.72],()=>[30.119999999999997,30.82],ne),l(`#3a3f49`,{side:2})),A(Af(I,()=>[R,32.12],()=>[32.82,30.919999999999998],ne),l(`#c9ccd2`,{side:2,roughness:.6})),A(Af(I,()=>[R,31.419999999999998],()=>[R,32.12],ne),l(`#eceef2`,{side:2}));for(let e of[0,I.length-1]){let t=I[e],n=ne[e],r=new Ir,i=(e,r)=>[t.x+n.x*e,r,t.y+n.y*e];r.setAttribute(`position`,new Sr([...i(re,12.7),...i(re,14.799999999999999),...i(29.72,23.72),...i(29.72,9.2)],3)),r.setIndex([0,1,2,0,2,3]),r.computeVertexNormals(),A(r,D)}let se=(()=>{let{c:e,g:t}=Of(1024,256);for(let e=0;e<16;e++){let n=.88+e*7%5*.055;t.fillStyle=`rgb(${24*n|0},${72*n|0},${48*n|0})`,t.fillRect(e*64,0,64,256),t.fillStyle=`rgba(0,0,0,.42)`,t.fillRect(e*64,0,3,256),t.fillStyle=`rgba(255,255,255,.07)`,t.fillRect(e*64+3,0,3,256)}for(let[e,n,r]of[[0,9,`rgba(255,255,255,.16)`],[9,5,`rgba(0,0,0,.5)`],[122,5,`rgba(0,0,0,.40)`],[127,4,`rgba(255,255,255,.09)`],[212,44,`rgba(0,0,0,.28)`],[208,4,`rgba(255,255,255,.10)`]])t.fillStyle=r,t.fillRect(0,e,1024,n);let n=kf(e,!0);return n.repeat.set(1/24,1),l(`#ffffff`,{map:n,roughness:.95,side:2,emissive:`#ffffff`,emissiveMap:n,emissiveIntensity:.12})})(),z=m.map((e,t)=>t).filter(T);A(Af(z.map(e=>m[e]),e=>[.6,g(z[e])],()=>[2.6,10.5],z.map(e=>h[e])),se);let ce=[];for(let e of[1,-1]){let n=m.map((e,t)=>t).filter(t=>p[t]*e>74&&p[t]*e<118),r=n.map(e=>m[e]),i=n.map(e=>h[e]),a=e=>g(n[e]);A(Af(r,()=>[-.04,0],e=>[-.04,a(e)-.06],i),l(`#0c0e13`,{side:2,roughness:1})),A(Af(r,e=>[-.75,a(e)-.02],e=>[.3,a(e)+.08],i),l(`#2b303a`,{side:2}),!0),A(Af(r,e=>[-.75,a(e)-.16],e=>[-.75,a(e)-.02],i),l(e>0?t:`#4a505c`,{side:2}));for(let e of[.5,.9])A(Af(r,()=>[-.72,e],()=>[-.72,e+.05],i),l(`#7d838d`,{side:2}));for(let t=0;t<r.length-1;t++)for(let n=0;n<2;n++)if(s()<.62){let a=(n+s()*.8)/2,o=-.3-s()*.25;ce.push({x:r[t].x+(r[t+1].x-r[t].x)*a+i[t].x*o,y:-.42-s()*.12,z:r[t].y+(r[t+1].y-r[t].y)*a+i[t].y*o,home:e>0})}}let le=r?.42:.74,ue=.56,de=(e,t,n,r,i,a,o)=>{let c=fe(e),l=s()*ue,u=e.length;for(let d=0;d<(o?u:u-1);d++){let o=e[d],f=e[(d+1)%u],p=t[d],m=t[(d+1)%u],h=o.x+p.x*r,g=o.y+p.y*r,_=f.x+m.x*r,v=f.y+m.y*r,y=Math.hypot(_-h,v-g);if(!n(d))continue;let b=l;for(;b<y;){let e=b/y;if((c[d]+o.distanceTo(f)*e)%11<1.05){b+=ue;continue}let t=h+(_-h)*e,n=g+(v-g)*e;if(C.push(t+p.x*.3,i(d),n+p.y*.3,Math.atan2(-p.x,-p.y)),s()<le){let e=Math.abs(Math.atan2(t,-n)/df);S.push({x:t,y:i(d),z:n,tier:a,near:e>wf})}b+=ue*(.94+s()*.12)}l=b-y}},fe=e=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+e[n].distanceTo(e[n-1]));return t};for(let e=0;e<22;e++)de(m,h,t=>e<ee(t)&&e<ee((t+1)%m.length),1.1+(e+.45)*j,t=>N(t)+(e+.35)*M,0,!0);for(let e=0;e<17;e++)de(I,ne,()=>!0,15.1+(e+.45)*.86,()=>ie+(e+.35)*.56,1,!1);{let e=new Oo;e.setAttribute(`position`,new Sr([-.23,.3,0,.23,.3,0,.23,.86,-.08,-.23,.86,-.08,-.23,.42,.4,.23,.42,.4,.23,.36,.02,-.23,.36,.02],3)),e.setAttribute(`sh`,new Sr([.35,.35,1,1,.8,.8,.4,.4],1)),e.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),e.setAttribute(`iPos`,new Yi(new Float32Array(C),4)),e.instanceCount=C.length/4;let n=new K(t),r={h:0,s:0,l:0};n.getHSL(r),n.setHSL(r.h,r.s*.6,Math.min(r.l,.34)*.42);let i=new q(e,new ja({side:2,uniforms:{uC:{value:n}},vertexShader:`attribute vec4 iPos; attribute float sh; varying float vS; void main() { float c = cos(iPos.w), s = sin(iPos.w); vec3 p = vec3(position.x * c + position.z * s, position.y - .32, -position.x * s + position.z * c) + iPos.xyz; vS = sh * (.86 + .28 * fract(iPos.x * 7.31 + iPos.z * 3.7)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform vec3 uC; varying float vS; void main() { gl_FragColor = vec4(uC * vS, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));i.frustumCulled=!1,o.add(i)}let pe={value:.25},me={value:1},he={value:0},ge=[];{let e=new lo,[r,i]=await Promise.all([e.loadAsync(of),e.loadAsync(uf)]);r.colorSpace=Re,r.anisotropy=4;let a=S.splice(0);ge.push(...a.filter(e=>e.near)),S.push(...a.filter(e=>!e.near));let l=S.length,u=l+ce.length,d=new Oo;d.setAttribute(`position`,new Sr([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),d.setAttribute(`uv`,new Sr([0,0,1,0,1,1,0,1],2)),d.setIndex([0,1,2,0,2,3]);let f=new Float32Array(u*4),p=new Float32Array(u*4),m=new K(t),h=new K(n),g=e=>{let t={h:0,s:0,l:0};return e.getHSL(t),e.setHSL(t.h,t.s*.74,Math.min(t.l,.42)*.82)},_=new K,v=[`#e8e6e1`,`#d8d4cc`,`#2b2f38`,`#3d4654`,`#8a8f98`,`#b8473a`,`#c9b48a`,`#46607e`,`#6f7f5e`,`#1c1f26`,`#c7a0a8`,`#f3f1ec`];g(m),g(h);let y=0;S.forEach((e,t)=>{y=(y+1+Math.floor(s()*11))%12,f.set([e.x,e.y,e.z,s()],t*4);let n=e.x<-8&&e.z<25&&s()<.72,r=s();_.copy(n?r<.55?h:_.set(v[Math.floor(s()*v.length)]):r<.5?m:r<.62?_.set(`#f4f4f2`):_.set(v[Math.floor(s()*v.length)]));let i=.75+s()*.35;p.set([_.r*i,_.g*i,_.b*i,y+(n?.5:0)],t*4)}),ce.forEach((e,t)=>{let n=l+t,r=e.home?.92:.55;f.set([e.x,e.y,e.z,s()*.5],n*4),p.set([r,r,r*1.02,[0,3,8][Math.floor(s()*3)]+(e.home?0:.5)],n*4)}),d.setAttribute(`iPos`,new Yi(f,4)),d.setAttribute(`iCol`,new Yi(p,4)),d.instanceCount=u;let b=new q(d,new ja({uniforms:{uMap:{value:r},uMask:{value:i},uExcite:pe,uCheer:me,uTime:he,uHome:{value:m},uAway:{value:h},uLight:{value:new K(c?`#d6dbe6`:`#c9bfc4`)}},side:2,vertexShader:`attribute vec4 iPos, iCol; uniform float uExcite, uTime, uCheer; uniform vec3 uHome, uAway; varying vec2 vUv; varying vec3 vC, vP, vCap; varying float vShade;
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
}`}));b.frustumCulled=!1,o.add(b)}let _e=Of(2048,768),ve=kf(_e.c);ve.generateMipmaps=!0,_e.g.scale(2,2);{let t=Cf(e,0)+16,n=new q(new ha(35.6,14.35,1.4),l(`#14171d`));n.position.set(0,19.375,-t-.8),o.add(n);let r=new q(new xa(34,12.75),new mi({map:ve,color:`#d5dbe8`}));r.position.set(0,19.375,-t),o.add(r);for(let e of[-12,12]){let n=new q(new ha(.9,14,.9),l(`#2a2e36`));n.position.set(e,6.5,-t-1),o.add(n)}}let ye=(()=>{let{c:e,g:t}=Of(256,256),n=t.createRadialGradient(128,128,0,128,128,128);return n.addColorStop(0,`rgba(255,250,235,.85)`),n.addColorStop(.08,`rgba(255,246,225,.42)`),n.addColorStop(.3,`rgba(255,240,215,.10)`),n.addColorStop(1,`rgba(255,240,215,0)`),t.fillStyle=n,t.fillRect(0,0,256,256),kf(e)})(),be=(()=>{let{c:e,g:t}=Of(256,160);t.fillStyle=`#20242b`,t.fillRect(0,0,256,160);for(let e=0;e<5;e++)for(let n=0;n<8;n++){let r=n*32+16,i=e*32+16,a=t.createRadialGradient(r,i,0,r,i,15);a.addColorStop(0,`#ffffff`),a.addColorStop(.55,`#fff6df`),a.addColorStop(.8,`#a59a84`),a.addColorStop(1,`#20242b`),t.fillStyle=a,t.beginPath(),t.arc(r,i,15,0,7),t.fill()}return kf(e)})(),xe=l(`#454b56`,{metalness:.35,roughness:.55}),Se=[[-58,118],[58,118],[-31,150],[31,150],[-112,92],[112,92]];if(!c)for(let[t,n]of Se){let r=Math.abs(t)<45?Cf(e,t)+24:n,i=Math.sin(t*df)*r,a=-Math.cos(t*df)*r,s=Math.abs(t)<45?38:43,c=new jn;c.position.set(i,0,a);let l=new q(Mf(s),xe);l.rotation.y=Math.atan2(-i,-30-a),c.add(l);let u=new q(new xa(10.5,6.6),new mi({map:be,color:new K(3.4,3.35,3.2),side:2}));u.position.y=s+3,u.lookAt(new G(-i,0,-30-a)),c.add(u);let d=new q(new ha(10.9,7,.5),xe);d.position.copy(u.position),d.quaternion.copy(u.quaternion),d.translateZ(-.32),c.add(d);let f=new si(new qr({map:ye,blending:2,depthWrite:!1,transparent:!0,fog:!1}));f.scale.setScalar(52),f.position.set(0,s+3,0),c.add(f),o.add(c)}let Ce=new jn;o.add(Ce);{let e=[...m.map((e,t)=>t).filter(e=>p[e]>=124),...m.map((e,t)=>t).filter(e=>p[e]<=-124)],t=e.map(e=>m[e]),n=e.map(e=>h[e]),{c:r,g:a}=Of(64,64);a.strokeStyle=`#fff`,a.lineWidth=5,a.strokeRect(0,0,64,64);let o=kf(r,!0);o.wrapT=i,o.colorSpace=``;let s=Af(t,t=>[.12,g(e[t])],()=>[.12,10],n),c=s.getAttribute(`uv`);for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)/.11,c.getY(e)*8.5/.11);let u=new q(s,new mi({color:`#0b0e14`,alphaMap:o,transparent:!0,opacity:.32,depthWrite:!1,side:2}));u.renderOrder=2,Ce.add(u);let d=new _a(.055,.07,10,10),f=l(`#1b1f27`,{metalness:.3,roughness:.5});for(let e=1;e<t.length-1;e+=6){let r=new q(d,f);r.position.set(t[e].x+n[e].x*.2,5,t[e].y+n[e].y*.2),Ce.add(r)}Ce.add(A(Af(t,()=>[.1,10],()=>[.22,10.02],n),O))}c?o.add(...If(s)):o.add(Pf(),await Ff(e)),o.add(new fo(c?`#dfe6f2`:`#b9bfe2`,`#54523c`,c?1:.66));let we=new Do(`#fff8ec`,c?2.8:3.65);we.position.set(...gf),we.castShadow=!0,we.shadow.intensity=.88,we.shadow.mapSize.setScalar(r?1024:2048),we.shadow.normalBias=.03,we.shadow.bias=-4e-4,o.add(we,we.target);for(let[e,t,n,r]of[[60,50,40,.68],[50,45,-120,.75],[-55,45,-115,.7]]){let i=new Do(`#e6edff`,r);i.position.set(e,t,n),i.target.position.set(0,0,-30),o.add(i,i.target)}return{group:o,crowd:pe,cheer:me,time:he,sun:we,backstop:Ce,setBoard:e=>{e(_e.g,1024,384),ve.needsUpdate=!0},landSeat:(t,n)=>{let r=Math.atan2(t,-n)/df,i=Math.hypot(t,n)-Cf(e,r);return i<1.1?0:e.wall+.15+(i-1.1)/j*M},fans:e=>{let t=ge.length,n=new Oo,r=new Float32Array(t*4),i=new Float32Array(t*3);n.setAttribute(`position`,new Sr([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);let a=0;ge.forEach((e,t)=>{a=(a+1+Math.floor(s()*15))%16;let n=Math.hypot(e.x,e.z+20);r.set([e.x,e.y,e.z,s()],t*4),i.set([-e.x/n,-(e.z+20)/n,a],t*3)}),n.setAttribute(`iPos`,new Yi(r,4)),n.setAttribute(`iDir`,new Yi(i,3)),n.instanceCount=t;let l=new q(n,new ja({side:2,alphaToCoverage:!0,uniforms:{uMap:{value:e},uExcite:pe,uTime:he,uLight:{value:new K(c?`#e6eaf2`:`#dcd6de`)}},vertexShader:`attribute vec4 iPos; attribute vec3 iDir; uniform float uExcite, uTime; varying vec2 vUv; varying float vK;
float uv2(float x) { return clamp(x, .01, .99); }
void main() { float h = iPos.w, h2 = fract(h * 57.3), h3 = fract(h * 23.7), e = uExcite * 1.15 - h2 * .55, beat = uTime * (1.6 + h2 * .5) + h * 6.28; vec3 c = iPos.xyz; vec3 d = normalize(vec3(cameraPosition.x - c.x, 0., cameraPosition.z - c.z)), r = vec3(d.z, 0., -d.x);
  float back = step(dot(d.xz, iDir.xy), 0.), row = back > .5 ? 3. : e > .52 ? 2. : (e > .2 ? sin(beat * .7 + h * 20.) > -.2 : sin(uTime * .35 + h * 80.) > .86) ? 1. : h3 > .5 ? 4. : 0., s = .90 + .17 * h2;
  float bob = row > 1.5 && row < 2.5 ? abs(sin(beat * 2.4)) * .11 : row > .5 && row < 1.5 ? abs(sin(uTime * 9. + h * 40.)) * .015 : e > .52 ? abs(sin(beat * 2.4)) * .16 : 0.;
  vUv = vec2((iDir.z + (h > .5 ? uv2(position.x + .5) : uv2(.5 - position.x))) / 16., 1. - (row + 1. - position.y) / 5.); vK = .74 + .42 * h2;
  vec3 w = c + r * (position.x * 1.1 * s * (.92 + .16 * fract(h * 91.3)) + (position.y - .25) * (fract(h * 47.1) - .5) * (row < 1.5 || row > 2.5 ? .34 : .16)) + vec3(0., (position.y * 2.4 - .05) * s + (row > 1.5 && row < 2.5 ? -.14 : -.15) + bob, 0.) + d * mix(.46, -.45, position.y); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uLight; varying vec2 vUv; varying float vK;
void main() { vec4 t = texture2D(uMap, vUv); float a = clamp((t.a - .5) / max(fwidth(t.a), .0001) + .5, 0., 1.); if (a < .02) discard; gl_FragColor = vec4(t.rgb / max(t.a, .3) * uLight * vK, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,o.add(l)},dispose:()=>o.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;if(n){for(let e of Object.values(n))e instanceof Jt&&e.dispose();n.dispose()}})}}function Mf(e){let t=[],n=[],r=new G,i=new G,a=new G,o=new G,s=new G,c=(e,c,l)=>{r.fromArray(e),i.fromArray(c),a.subVectors(i,r).normalize(),o.crossVectors(a,Math.abs(a.y)>.9?new G(1,0,0):new G(0,1,0)).normalize(),s.crossVectors(a,o);let u=t.length/3;for(let e of[r,i])for(let[n,r]of[[1,1],[-1,1],[-1,-1],[1,-1]])t.push(e.x+(o.x*n+s.x*r)*l,e.y+(o.y*n+s.y*r)*l,e.z+(o.z*n+s.z*r)*l);for(let e=0;e<4;e++){let t=(e+1)%4;n.push(u+e,u+t,u+4+t,u+e,u+4+t,u+4+e)}},l=Math.round(e/4),u=t=>1.9-t/e*.75,d=(t,n)=>{let r=n/l*e,i=u(r),[a,o]=[[1,1],[-1,1],[-1,-1],[1,-1]][t%4];return[a*i,r,o*i]};for(let e=0;e<4;e++){c(d(e,0),d(e,l),.17);for(let t=0;t<l;t++)c(d(e,t),d(e+1,t+1),.07),c(d(e+1,t),d(e,t+1),.07),c(d(e,t+1),d(e+1,t+1),.08)}let f=new Ir;f.setAttribute(`position`,new Sr(t,3)),f.setIndex(n);let p=f.toNonIndexed();return p.computeVertexNormals(),f.dispose(),p}function Nf(e){let t=new zn,n=(e,n,r,i,a,o)=>{let s=new q(new xa(e,n),new mi({color:r,side:2}));s.position.set(i,a,o),s.lookAt(0,0,0),t.add(s)};t.add(new q(new Sa(50,24,16),new ja({side:1,vertexShader:`varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vD; void main() { float h = normalize(vD).y; vec3 c = ${e?`vec3(.55, .58, .64)`:`mix(vec3(.62, .38, .44), vec3(.16, .19, .42), smoothstep(.12, .7, h))`}; c = mix(vec3(.10, .10, .12), c, smoothstep(.08, .16, h)); c = mix(vec3(.13, .16, .07), c, smoothstep(-.10, -.02, h)); gl_FragColor = vec4(c, 1.); }`})));for(let[e,t]of[[-30,14],[30,14],[-18,-32],[18,-32],[-34,-10],[34,-10]])n(7,4.5,new K(26,25,23),e,21,t);return t}function Pf(){let e=Tf(256,91,[4,8,16,32,64]);return new q(new Sa(900,48,24),new ja({side:1,depthWrite:!1,uniforms:{uN:{value:e}},vertexShader:`varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uN; varying vec3 vD;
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
}`}))}async function Ff(e){let t=e.view===`sea`?cf:e.view===`lake`?lf:sf,n=await new lo().loadAsync(t);n.colorSpace=Re,n.anisotropy=4;let r=Math.tan(-7*df)*640,i=Math.tan(18*df)*640,a=[],o=[],s=[];for(let e=0;e<=12;e++)for(let t=0;t<=100;t++){let n=(-100+200*t/100)*df,s=r+(i-r)*e/12;a.push(Math.sin(n)*640,24+s,-Math.cos(n)*640),o.push(t/100,(Math.atan(s/640)/df+7)/25)}for(let e=0;e<12;e++)for(let t=0;t<100;t++){let n=e*101+t;s.push(n,n+1,n+100+2,n,n+100+2,n+100+1)}let c=new Ir;c.setAttribute(`position`,new Sr(a,3)),c.setAttribute(`uv`,new Sr(o,2)),c.setIndex(s);let l=new q(c,new mi({map:n,transparent:!0,dithering:!0,side:2,depthWrite:!1,fog:!1}));return l.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec3 c = diffuseColor.rgb; float l = smoothstep(.30, .62, c.g); diffuseColor.rgb = mix(pow(c, vec3(1.18)) * vec3(.62, .60, .84), c * vec3(3.2, 2.7, 2.0), l); }`)},l.renderOrder=-1,l}function If(e){let t=[],n=new Sa(230,48,16,0,Math.PI*2,0,Math.PI*.42),{c:r,g:i}=Of(1024,512);i.fillStyle=`#c9ced8`,i.fillRect(0,0,1024,512),i.strokeStyle=`#8d95a5`,i.lineWidth=3;for(let e=0;e<=32;e++)i.beginPath(),i.moveTo(e*32,0),i.lineTo(e*32,512),i.stroke();for(let e=0;e<=12;e++)i.beginPath(),i.moveTo(0,e*42),i.lineTo(1024,e*42),i.stroke();i.fillStyle=`#ffffff`;for(let e=0;e<32;e++)for(let t=3;t<10;t+=2)i.fillRect(e*32+8,t*42+12,16,9);let a=new q(n,new mi({map:kf(r),side:1,color:`#8b93a3`}));return a.scale.y=.42,a.position.y=-12,t.push(a),t}var Lf={walk:1.656,jog:2.9,dash:3.276},Rf={t:`AAAdADkAVgByAI8AqwDIAOUAAQEeAToBVwFzAZABrQHJAeYBAgIfAjsCWAJ1ApECrgLKAucCAwMgAz0DWQN2A5IDrwPLA+gD`,q:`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`},zf={t:`AAAqAFMAfQCnANAA+gAkAU0BdwGhAcoB9AEeAkcCcQKbAsQC7gIYA0EDawOVA74D6AM=`,q:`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`},Bf={t:`AAAsAFkAhQCyAN4ACwE3AWQBkAG8AekBFQJCAm4CmwLHAvQCIANMA3kDpQPSAw==`,q:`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`},Vf={t:`3/8AACEAQwBkAIUAnACnALIAvQDIANMA3gDpAPQAAAELARYBIQEsATcBQgFNAVgBZAFvAXoBhQGQAZsBpgGxAbwByAHTAd4B6QH0Af8BCgIVAiACLAI3AkICTQJYAnkCmwK8At0C/wIgA0EDYwOEA6UDxwPoAwkEKwRMBG0EhAQ=`,q:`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wBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEmASChETD9MMpgrkCOkH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AHtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgG2AbYBtgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALv/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/u/+7/7v/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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`},Hf={t:`AACFAAsBkAEVApoCIAOlAyoEsAQ1BboFQAbFBkoH0AdVCNoIXwnlCWoK7wp1C/oLfwwEDYoNDw6UDhoPnw8kEKoQLxE=`,q:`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`},Uf={t:`AACFAAsBkAEVApsCIAOlAysEsAQ1BbsFQAbFBksH0AdVCNsIYAnlCWsK8Ap1C/sLgAwFDYsNEA6VDhsPoA8lEKsQMBG1ETsSwBJFE8sTUBTVFFsV4BU=`,q:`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Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/VL9Uv1S/Uj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+SP5I/kj+AQABAAAAAAAAAAAAAAAAAP///////////P/8//7/AAD//wAAAgACAAIAAQAAAAAAAAACAAMAAQAAAAAA////////AAACAAIAAwADAAMAAwADAAMABAAQDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAODgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+1P7U/tT+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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`},Wf={t:`AACFAAoBkAEVApoCHwOlAyoErwQ0BboFPwbEBkkHzwdUCNkIXgnjCWkK7go=`,q:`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`},Gf={t:`6v8MAC0ATgBwAJEAsgDUAPUAFgE4AVkBegGcAb0B3gEAAiECQgJkAoUCpgLIAukCCgMsA00DbgOQA7ED0gP0AxUENgRYBHkEmgS8BN0E/gQgBUEFYgWEBaUFxgXdBegF8wX+BQkGFAYfBioGNQZBBkwGVwZiBm0GeAaDBo4GmQalBrAGuwbGBtEG3AbnBvIG/QYJBxQHHwcqBzUHQAdLB1YHYQdtB3gHgweOB5kHugfcB/0HHghACGEIggikCMUI5ggICSkJSglsCY0JrgnQCfEJEgo0ClUKdgqYCrkK2gr8Ch0LPgtgC4ELogvEC+UL+ws=`,q:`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7wXoBgEINAlwCqILtAyXDUYOwg4TD0MPWw9iD1sPSA8lD+8Oow5JDu0Nmw1cDTgNMA1DDWkNnQ3XDRQOug5RDwAQnxDoEMMQJRDZDtsMqQqtCPgGbwUGBPUCmgCBAGUASwA8ADgAOQA9AEIARgBHAEUAPwA4ADAAKAAgABoAGQBgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCcASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAErYS4BE3EBQO0QvJCVUI0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AH0AfQB9AHcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw5zDnMOcw4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+Sv5K/kr+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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`},Kf={t:`AAAhAEMAZACFAKcAyADpAAsBLAFNAW8BkAGxAdMB9AEVAjcCWAJ5ApsCvALSAt0C6AL0Av8CCgMVAyADKwM2A0EDTANYA2MDbgN5A4QDjwOaA6UDsAO8A8cD0gPdA+gD8wP+AwkEFAQgBCsENgRBBEwEVwRiBG0EeASEBI8EmgSlBLAEuwTGBNEE3ATzBBQFNQVXBXgFmQW7BdwF/QUfBkAGYQaDBqQGxQbnBggHKQdLB2wHjQevB9AH8QcTCDQIVQh3CJgIuQjbCPEI`,q:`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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`},qf={t:`AABkAMgALAGQAfQBWAK8AiADhAPoA0wEsAQUBXgF`,q:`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`},Jf={t:`9f4X/zj/Wf97/5z/vf/f/wAAIQBDAGQAhQCnAMgA6QALASwBTQFvAZABsQHTAfQBFQI3AlgCeQKbArwC3QL/AiADQQNjA4QDpQM=`,q:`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`},Yf=[`hip`,`hr`,`ch`,`hd`,`lh`,`lp`,`rh`,`rp`,`lf`,`rf`,`lc`,`rc`,`bp`,`bd`,`hold`,`slide`,`gd`,`gn`,`lk`,`rk`,`rd`,`rn`],Xf=[3,3,3,3,3,3,3,3,5,5,1,1,3,3,1,1,3,3,3,3,3,3],Zf=Xf.reduce((e,t,n)=>(e.push(n?e[n-1]+Xf[n-1]:0),e),[]),Qf=Xf.reduce((e,t)=>e+t,0),$f=Yf.flatMap((e,t)=>Array.from({length:Xf[t]},(t,n)=>[`hr`,`ch`,`hd`].includes(e)||(e===`lf`||e===`rf`)&&n>2)),ep={hip:[0,1,0],hr:[0,0,0],ch:[0,4,0],hd:[0,0,0],lh:[.3,.92,.12],lp:[.4,0,-1],rh:[-.3,.92,.12],rp:[-.4,0,-1],lf:[.16,.096,0,8,0],rf:[-.16,.096,0,-8,0],lc:.35,rc:.35,bp:[0,1,0],bd:[0,1,0],hold:0,slide:0,gd:[.1,-.7,.7],gn:[0,.6,.6],lk:[0,0,0],rk:[0,0,0],rd:[0,0,0],rn:[0,0,0]},tp=class e{t=[];k=[];m=[];bat;glove;constructor(e){let t={...ep};this.bat=e.some(e=>e.bp),this.glove=e.some(e=>e.gd);for(let{t:n,...r}of e){t={...t,...r};let e=new Float64Array(Qf);Yf.forEach((n,r)=>{let i=t[n];typeof i==`number`?e[Zf[r]]=i:i.forEach((t,n)=>{e[Zf[r]+n]=t})}),this.t.push(n),this.k.push(e)}let n=this.k.length;for(let e=0;e<n;e++){let t=new Float64Array(Qf);if(e>0&&e<n-1)for(let n=0;n<Qf;n++){let r=this.t[e]-this.t[e-1],i=this.t[e+1]-this.t[e],a=(this.k[e][n]-this.k[e-1][n])/r,o=(this.k[e+1][n]-this.k[e][n])/i;if(a*o>0){let e=2*i+r,s=i+2*r;t[n]=(e+s)/(e/a+s/o)}}this.m.push(t)}}static recorded(t){let n=e=>{let t=atob(e),n=new Int16Array(t.length/2);for(let e=0;e<n.length;e++)n[e]=t.charCodeAt(e*2)|t.charCodeAt(e*2+1)<<8;return n},r=Object.create(e.prototype),i=n(t.q),a=Array.from(n(t.t),e=>e/1e3),o=a.length;return r.t=a,r.bat=!0,r.glove=!0,r.k=a.map((e,t)=>{let n=new Float64Array(Qf);for(let e=0;e<Qf;e++)n[e]=i[e*o+t]/($f[e]?40:8e3);return n}),r.m=a.map((e,t)=>{let n=new Float64Array(Qf),i=Math.max(0,t-1),s=Math.min(o-1,t+1);for(let e=0;e<Qf;e++)n[e]=(r.k[s][e]-r.k[i][e])/(a[s]-a[i]);return n}),r}get end(){return this.t[this.t.length-1]}at(e,t=new Float64Array(Qf)){let{t:n,k:r,m:i}=this,a=n.length;if(e<=n[0])return t.set(r[0]),t;if(e>=n[a-1])return t.set(r[a-1]),t;let o=0;for(;n[o+1]<e;)o++;let s=n[o+1]-n[o],c=(e-n[o])/s,l=c*c,u=l*c,d=2*u-3*l+1,f=(u-2*l+c)*s,p=-2*u+3*l,m=(u-l)*s;for(let e=0;e<Qf;e++)t[e]=d*r[o][e]+f*i[o][e]+p*r[o+1][e]+m*i[o+1][e];return t}};function np(e){let{t,k:n}=e,r=t.length;return e.m=t.map((e,i)=>{let a=new Float64Array(Qf),o=Math.max(0,i-1),s=Math.min(r-1,i+1);for(let e=0;e<Qf;e++)a[e]=(n[s][e]-n[o][e])/(t[s]-t[o]);return a}),e}function rp(e){let t=e=>Zf[Yf.indexOf(e)],n=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},r=[[.75,[-.34,.5,.1,-76,5]],[.9,[-.5,.68,.12,-78,8]],[1.05,[-.5,.72,.2,-74,6]],[1.2,[-.47,.6,.38,-62,0]],[1.35,[-.46,.42,.74,-44,-12]],[1.5,[-.44,.3,1.16,-20,-30]],[1.6,[-.28,.2,1.36,-1,-21]]];return e.t.forEach((i,a)=>{let o=n(.68,.86,i)*(1-n(1.42,1.58,i));if(o<=0)return;let s=e.k[a],c=0;for(;c<r.length-2&&r[c+1][0]<i;)c++;let l=n(r[c][0],r[c+1][0],i)*.5+.5*Math.max(0,Math.min(1,(i-r[c][0])/(r[c+1][0]-r[c][0])));fp(s,`lf`,r[c][1].map((e,t)=>e+(r[c+1][1][t]-e)*l),o),s[t(`hr`)+1]*=1-.6*o,s[t(`ch`)+1]*=1-.45*o}),np(e)}function ip(e,t){return e.t.forEach((n,r)=>{for(let[i,a,o,s,c]of t){let t=Math.max(0,1-(n<i?(i-n)/a:(n-i)/o)),l=t*t*(3-2*t),u=Zf[Yf.indexOf(s)];l>0&&c.forEach((t,n)=>{e.k[r][u+n]+=t*l})}}),np(e)}function ap(e,t,n){let r=Object.create(tp.prototype);return r.bat=e.bat,r.glove=e.glove,r.k=e.k,r.t=e.t.map(e=>e<t?n/t*e:e+n-t),np(r)}function op(e,t,n,r,i=.2){sp(e,t,n);let a=Q.hip,o=Q.hr+1,s=Q.ch+1;e[o]=Math.max(e[o],-4),e[s]+=9*r;for(let t of[`lh`,`rh`]){let n=[e[a],e[a+1]+.42,e[a+2]+.06];for(let a=0;a<3;a++)e[Q[t]+a]+=(n[a]-e[Q[t]+a])*i*r}return e[Q.lf+1]=.096+(e[Q.lf+1]-.096)*(1-.5*r),e[Q.hr]*=1-.18*r,e[Q.ch]*=1-.22*r,e}function sp(e,t,n=.08){let r=e[Q.hip+2]*(t-1);for(let t of[`hip`,`lh`,`rh`])e[Q[t]+2]+=r,e[Q[t]+1]+=n;for(let n of[`lf`,`rf`])e[Q[n]+2]*=t;return e}function cp(e,t,n){let r=e=>Zf[Yf.indexOf(e)],i=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},a=Math.PI/180;return e.t.forEach((o,s)=>{let c=i(t-.2,t+.03,o)*(n?1-i(n[0],n[1],o):1);if(c<=0)return;let l=e.k[s],[u,d,f]=[0,1,2].map(e=>l[r(`ch`)+e]*a),p=1,m=(e,t,n)=>{let r=f*p,i=d*p,a=e*Math.cos(r)-t*Math.sin(r),o=e*Math.sin(r)+t*Math.cos(r),s=o*Math.cos(i)-n*Math.sin(i),c=o*Math.sin(i)+n*Math.cos(i);return[a*Math.cos(u)+c*Math.sin(u),s,-a*Math.sin(u)+c*Math.cos(u)]},h=r(`hip`),g=m(.24,.3,.27);fp(l,`lh`,[l[h]+g[0],l[h+1]+g[1],l[h+2]+g[2]],c),p=.6,fp(l,`gd`,m(-.5,.72,.45),c),fp(l,`gn`,m(-.45,.05,-.85),c),fp(l,`lp`,m(.8,-.6,-.25),c),fp(l,`lc`,[.3],c)}),np(e)}var lp=(e,t,n,r=new Float64Array(Qf))=>{for(let i=0;i<Qf;i++)r[i]=e[i]+(t[i]-e[i])*n;return r},up=Math.PI/180;function dp(e,t={}){let n=(t,n=1)=>[e[Zf[t]]*n,e[Zf[t]+1]*n,e[Zf[t]+2]*n],r=t=>({p:n(t),yaw:e[Zf[t]+3]*up,pitch:e[Zf[t]+4]*up}),i={hip:n(0),hipR:n(1,up),chestR:n(2,up),headR:n(3,up),lh:{p:n(4),pole:n(5)},rh:{p:n(6),pole:n(7)},lf:r(8),rf:r(9),lc:e[Zf[10]],rc:e[Zf[11]]};return t.bat&&(i.bat={p:n(12),d:n(13),hold:e[Zf[14]],slide:e[Zf[15]],top:`R`}),t.glove&&(i.lhO={d:n(16),n:n(17)}),i.lk=n(18),i.rk=n(19),i.rhO={d:n(20),n:n(21)},t.mirror?Ld(i):i}var Q=Object.fromEntries(Yf.map((e,t)=>[e,Zf[t]]));function fp(e,t,n,r=1){return n.forEach((n,i)=>{let a=Q[t]+i;e[a]+=(n-e[a])*r}),e}var pp=1.765,mp=cp(ip(rp(tp.recorded(Gf)),[[pp,.08,.05,`rh`,[.03,-.05,.32]],[1.88,.09,.14,`rh`,[-.07,.07,.13]],[1.25,.3,.3,`hip`,[0,-.01,.11]],[1.86,.1,.16,`rh`,[.05,-.04,.2]],[2.02,.13,.24,`rh`,[.21,-.19,.08]],[1.95,.16,.3,`ch`,[0,7,0]],[pp,.14,.14,`ch`,[2,12,0]],[1.1,.35,.42,`lh`,[.17,-.17,-.06]],[1.93,.13,.4,`ch`,[9,0,0]],[2.08,.15,.24,`rh`,[.16,-.17,.1]]]),pp,[2.3,2.65]);mp.at(0);var hp=tp.recorded(Kf),gp=tp.recorded(qf),_p=e=>gp.at(tm(e,gp.end));function vp(e,t,n=0){for(let r of[`hip`,`lh`,`rh`,`lf`,`rf`,`bp`])e[Q[r]]+=t,e[Q[r]+2]+=n;return e}function yp(e,t=0){let n={};return Yf.forEach((r,i)=>{let a=Array.from(e.subarray(Zf[i],Zf[i]+Xf[i]));t&&[`hip`,`lh`,`rh`,`lf`,`rf`,`bp`].includes(r)&&(a[0]+=t),n[r]=Xf[i]===1?a[0]:a}),n}var bp=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],xp=yp(hp.at(.775)),Sp=new tp([...Array.from({length:13},(e,t)=>({t:t*.06,...yp(hp.at(t*.06))})),{t:.84,...xp,hip:bp(xp.hip,[.02,-.005,0]),hd:bp(xp.hd,[-6,8,0])},{t:1.05,hip:bp(xp.hip,[.01,0,0]),ch:bp(xp.ch,[2,1,0]),hd:bp(xp.hd,[-62,18,10])},{t:1.35,hip:bp(xp.hip,[-.03,.015,0]),hd:bp(xp.hd,[-96,14,14])},{t:2,hip:bp(xp.hip,[-.02,.05,.02]),hr:bp(xp.hr,[6,-8,0]),ch:bp(xp.ch,[12,-18,6]),hd:bp(xp.hd,[-40,-4,14]),bp:bp(xp.bp,[.1,-.16,.02]),bd:[-.55,.8,.12]}]),Cp=.42,wp=yp(hp.at(0),Cp),Tp=[wp.lf[0],.096,wp.lf[2],14,0],Ep=wp.rf,Dp=[0,0,0],Op=new tp([{t:0,...wp},{t:.45,hip:[0,.88,-.02],hr:[30,16,0],ch:[44,26,0],hd:[70,8,0],bp:[.12,1.12,.32],bd:[-.1,.45,.88],slide:.2,lf:Tp,lk:Dp,rk:Dp,rf:[Ep[0]+.06,.12,Ep[2]+.03,40,14],lp:[.8,-.6,0],rp:[-.7,-.7,0]},{t:.75,hip:[.02,.83,0],hr:[40,18,0],ch:[56,30,0],hd:[66,14,0],bp:[.2,1.06,.36],bd:[.02,.16,.98],slide:.36,rf:[Ep[0]+.08,.13,Ep[2]+.04,50,20]},{t:1,hip:[.02,.8,0],hd:[62,24,0],bp:[.2,.98,.38],bd:[.02,.1,.99]},{t:1.12,bp:[.15,.96,.37]},{t:1.5,hip:[.08,.88,0],bp:[.2,.95,.36],bd:[.3,-.3,.9]}]),kp=new tp([{t:0,hip:[0,.97,0],hr:[0,6,0],ch:[0,12,0],hd:[0,0,0],lh:[.24,.98,.32],rh:[-.24,.98,.3],lf:[.24,.096,.02,12,0],rf:[-.24,.096,-.02,-12,0],gd:[-.15,-.5,.8],gn:[-.55,.45,.5],lp:[.8,-.2,-.6],rp:[-.8,-.2,-.6]},{t:.6,hip:[0,.76,-.1],hr:[0,32,0],ch:[0,50,0],hd:[0,-4,0],lh:[.2,.62,.42],rh:[-.22,.64,.4],lf:[.4,.096,.02,16,0],rf:[-.4,.096,-.02,-16,0],gd:[-.08,-.82,.5],gn:[-.12,.5,.85]}]),Ap=new tp([{t:0,hip:[0,.76,-.05],hr:[0,34,0],ch:[0,56,0],hd:[0,14,0],lh:[.16,.42,.58],rh:[-.2,.5,.5],lf:[.44,.096,.1,22,0],rf:[-.44,.096,-.14,-24,6],lp:[.8,.2,-.6],rp:[-.8,.2,-.6],gd:[0,-.86,.45],gn:[0,.4,.9],rd:[.1,-.6,.8],rn:[.7,.1,.4]},{t:.3,hip:[0,.52,-.2],hr:[0,46,0],ch:[0,72,0],hd:[0,22,0],lh:[.05,.27,.62],rh:[-.16,.38,.6],gd:[-.06,-.86,.42],gn:[-.05,.42,.9],rd:[.3,-.45,.85],rn:[.75,-.55,.1],lc:.1,rc:.15},{t:.42,hip:[0,.58,-.14],ch:[-4,66,0],lh:[.04,.34,.52],rh:[-.06,.42,.5]},{t:.66,hip:[0,.82,.02],hr:[-20,20,0],ch:[-34,24,0],hd:[0,6,0],lh:[-.02,1.08,.3],rh:[-.1,1.1,.26],rc:.7,gd:[-.45,.55,.6],gn:[-.75,.1,-.5],rd:[0,0,0],rn:[0,0,0]}]),jp=(()=>{let e=tp.recorded(Jf),t=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};return e.t.forEach((n,r)=>{let i=e.k[r],a=Ap.at(n),o=e=>Array.from(a.slice(Q[e],Q[e]+3)),s=t(.42,.66,n),c=i[Q.hip]*t(.4,.7,n);for(let e of[`gd`,`gn`,`rd`,`rn`])fp(i,e,o(e));for(let e of[`hip`,`lh`,`rh`,`lf`,`rf`])i[Q[e]]-=c;for(let e of[`lp`,`rp`])fp(i,e,o(e),s);let l=t(-.05,.2,n)*(1-t(.44,.7,n));i[Q.hip+1]-=.06*l,i[Q.hip+2]-=.03*l,i[Q.lf]+=.05*l,i[Q.rf]-=.04*l,i[Q.ch+1]-=5*l;for(let e of[`lh`,`rh`]){let t=o(e);fp(i,e,[t[0],t[1],t[2]+i[Q.hip+2]*s],.15+.7*s)}}),np(e)})(),Mp=(()=>{let e=new tp([]);return e.t=Ap.t.slice(),e.k=Ap.k.map(e=>{let t=e.slice();return t[Q.lf]+=.05,t[Q.rf]-=.05,t[Q.hip+1]-=.06,t}),np(e)})(),Np=.42,Pp=new tp([{t:0,hip:[0,.86,-.2],hr:[-14,16,0],ch:[-24,22,0],hd:[0,4,0],lh:[-.02,1.12,.1],rh:[-.1,1.12,.06],lf:[.3,.096,-.1,4,0],rf:[-.3,.096,-.34,-30,0],lp:[.8,-.4,-.3],rp:[-.8,-.4,-.3],gd:[-.45,.55,.6],gn:[-.75,.1,-.5],lc:.3,rc:.6},{t:.2,hip:[.02,.86,-.08],hr:[-56,12,0],ch:[-62,12,0],hd:[0,2,0],lh:[-.12,1.17,.18],rh:[-.12,1.16,.05],lf:[.12,.096,.12,-20,0],rf:[.02,.2,-.24,-80,10]},{t:.42,hip:[.01,.89,0],hr:[-78,0,2],ch:[-82,4,0],lh:[-.1,1.26,.38],rh:[.04,1.14,-.24],lf:[-.4,.2,.42,-40,0],rf:[.07,.096,-.17,-92,0],gd:[-.4,.5,.7],gn:[.1,-.5,.6]}]),Fp=.42,Ip=cp(tp.recorded(Vf),Fp),Lp=ap(Ip,.25,.45),Rp=.62,zp=new tp([{t:0,hip:[0,.9,-.02],hr:[-8,8,0],ch:[-10,4,0],hd:[6,-26,0],lh:[.28,1.12,.36],rh:[-.28,1.06,.3],lf:[.2,.096,.2,14,0],rf:[-.24,.12,-.24,-30,12],gd:[0,.6,.6],gn:[0,.4,.8],lp:[.8,-.7,0],rp:[-.8,-.7,0]},{t:.22,hip:[0,.84,-.05],hr:[-10,10,0],ch:[-12,-2,0],hd:[8,-36,0],lh:[.24,1.42,.4],rh:[-.25,1.3,.34],gd:[-.05,.85,.35],gn:[-.05,.4,.9]},{t:.42,hip:[.02,.91,.02],hr:[-6,2,0],ch:[-6,-9,0],hd:[6,-40,0],lh:[.12,1.92,.26],rh:[-.14,1.76,.24],rf:[-.24,.13,-.24,-28,20],gd:[-.1,.95,.12],gn:[-.1,.35,.95],lc:.05,rc:.1},{t:.5,lh:[.1,1.92,.27]},{t:.58,hip:[.02,.85,.05],lh:[.09,1.76,.28]},{t:.68,hip:[.02,.82,.08],hr:[-14,8,0],ch:[-18,6,0],hd:[10,-14,0],lh:[.05,1.56,.3],rh:[-.09,1.5,.3],rf:[-.2,.2,.06,-44,14]},{t:.86,hip:[0,.9,.12],hr:[-26,6,0],ch:[-32,8,0],hd:[18,-4,0],lh:[-.02,1.3,.3],rh:[-.13,1.27,.25],rf:[-.13,.096,.3,-52,0],gd:[-.2,.7,.5],gn:[0,.2,-.9]},{t:1.1,hip:[0,.94,.14],hr:[-16,3,0],ch:[-20,6,0],hd:[10,0,0],lh:[.02,1.22,.36],rh:[-.11,1.2,.31],lf:[.19,.096,.16,6,0],rf:[-.18,.096,.2,-30,0]}]),Bp=new tp([{t:0,hip:[0,.87,.08],hr:[0,13,0],ch:[0,24,0],hd:[0,-4,0],lh:[.2,1.05,.5],rh:[-.46,.84,.34],lf:[.2,.096,.12,8,0],rf:[-.14,.096,-.04,-30,0],gd:[-.05,.85,.45],gn:[-.1,-.2,.95],lp:[.8,-.5,0],rp:[-.7,.1,-.6]},{t:.45,hip:[.06,.52,.68],hr:[-14,18,0],ch:[-22,26,0],hd:[0,-6,0],lh:[.12,1.02,1.46],rh:[-.6,.76,.5],lf:[.12,.096,1.24,0,0],rf:[-.1,.16,-.08,-50,30],gd:[-.08,.75,.6],gn:[-.05,-.35,.9]},{t:.58,lh:[.09,1.02,1.32]},{t:.88,hip:[.02,.74,.62],hr:[-6,15,0],ch:[-10,22,0],lh:[.12,1.08,1.02],rh:[-.34,.86,.84]},{t:1.15,hip:[0,.91,.6],hr:[0,8,0],ch:[0,13,0],hd:[0,0,0],lh:[.14,1.14,.9],rh:[-.22,1,.82],rf:[-.2,.096,.35,-16,0],lf:[.16,.096,.85,4,0]}]),Vp=new tp([{t:0,hip:[0,.31,-.13],hr:[0,14,0],ch:[0,26,0],hd:[0,2,0],lh:[.14,.72,.42],rh:[-.19,.46,-.34],rd:[.8,-.5,-.2],rn:[0,.2,-1],lf:[.3,.12,.05,32,14],rf:[-.3,.12,.03,-32,14],gd:[.35,.85,.3],gn:[0,.05,1],lp:[.9,-.4,0],rp:[-.9,.1,-.4],rc:.62,lc:.1},{t:.5,hip:[0,.35,-.15],ch:[0,31,0],lh:[.08,.68,.52],rh:[-.18,.5,-.36],rf:[-.32,.13,-.04,-34,18]}]),Hp=new tp([{t:0,hip:[0,.35,-.15],hr:[0,14,0],ch:[0,31,0],hd:[0,0,0],lh:[.08,.76,.5],rh:[-.24,.55,.12],lf:[.3,.12,.05,32,14],rf:[-.32,.13,-.04,-34,18],gd:[.35,.85,.3],gn:[0,.05,1],lp:[.9,-.4,0],rp:[-.9,.1,-.4]},{t:.22,hip:[0,.68,.02],hr:[-40,14,0],ch:[-60,18,0],lh:[-.04,1.06,.4],rh:[-.14,1.09,.33],lf:[.12,.16,.26,-10,10],rf:[-.14,.1,-.04,-60,6]},{t:.36,hip:[0,.79,.1],hr:[-58,10,2],ch:[-88,12,-6],lh:[.02,1.2,.5],lp:[.45,-.85,.15],gd:[.1,.72,.65],gn:[-.25,-.35,.85],rh:[-.26,1.33,-.2],rp:[-.75,.05,-.6],lf:[.05,.14,.5,-16,0]}]),Up=new tp([{t:0,hip:[0,.98,0],ch:[0,6,0],lh:[.26,.94,.16],rh:[-.26,.94,.16],lc:.3,rc:.3,lf:[.22,.096,0,14,0],rf:[-.22,.096,0,-14,0]},{t:.6,hip:[0,.76,-.16],hr:[0,26,0],ch:[0,40,0],hd:[0,6,0],lh:[.3,.66,.24],rh:[-.3,.66,.24],lp:[.9,0,-.5],rp:[-.9,0,-.5],lf:[.34,.096,.08,22,0],rf:[-.34,.096,-.1,-22,0]}]),Wp=new tp([{t:0,hip:[0,.8,-.12],hr:[0,22,0],ch:[0,34,0],lh:[.3,.7,.24],rh:[-.3,.7,.24],lf:[.32,.096,.08,20,0],rf:[-.32,.096,-.1,-20,0],lp:[.9,0,-.5],rp:[-.9,0,-.5]},{t:.25,hip:[0,.94,0],hr:[-12,6,0],ch:[-24,8,0],hd:[0,0,0],lh:[.28,1,.24],rh:[-.3,1.5,.1],rc:1,rp:[-.9,-.2,-.4]},{t:.42,hr:[6,8,0],ch:[14,12,0],rh:[-.24,1.46,.52],rp:[-.8,-.6,0]},{t:.6,hr:[-6,4,0],ch:[-14,6,0],rh:[-.34,1.2,.18],rp:[-.7,-.1,-.8]},{t:1,hip:[0,.98,0],hr:[0,2,0],ch:[0,4,0],rh:[-.28,.95,.12],lh:[.28,.93,.12],rc:.4}]),Gp=new tp([{t:0,hip:[0,.98,0],ch:[0,6,0],lh:[.3,.95,.14],rh:[-.3,.95,.14],lf:[.2,.096,.06,14,0],rf:[-.2,.096,-.04,-14,0],rc:.6},{t:.24,hip:[0,.97,0],ch:[-10,2,0],hd:[0,-2,0],lh:[.1,1.1,.35],lp:[.8,-.8,-.3],gd:[.25,.85,.35],gn:[-.95,.2,.05],rh:[-.3,1.2,.3],rp:[-.9,-.5,-.4],rc:.8},{t:.4,hip:[0,.93,0],ch:[8,12,0],hd:[0,6,0],lh:[.1,1.11,.37],rh:[.02,1.18,.41]},{t:.58,hip:[0,.95,0],ch:[-6,6,0],lh:[.11,1.11,.36],rh:[-.24,1.2,.34]},{t:.72,hip:[0,.92,0],ch:[8,13,0],hd:[2,8,0],lh:[.1,1.1,.37],rh:[.02,1.17,.41]},{t:.95,hip:[0,.94,0],ch:[4,10,0]},{t:1.45,hip:[0,.97,0],hr:[0,3,0],ch:[0,6,0],hd:[14,0,0],rh:[-.3,.94,.14],rp:[-.8,-.2,-.8],lh:[.3,.95,.14],gd:[.1,-.9,.3],gn:[-.4,.2,.8],lf:[.18,.096,.06,14,0],rf:[-.18,.096,-.04,-14,0]}]),Kp=new tp([{t:0,hip:[0,.95,0],ch:[0,4,0],lh:[.32,.93,.14],rh:[-.32,.93,.14],lf:[.34,.096,.16,34,0],rf:[-.3,.096,-.1,-24,0],lc:.7,rc:.8},{t:.28,hip:[.02,.87,0],ch:[12,14,0],hd:[4,0,0],rh:[-.24,1.02,.32],rp:[-.8,-.6,-.2],lh:[.34,.98,.16],lp:[.9,0,-.5],lc:1,rc:1},{t:.5,hip:[-.04,.9,0],ch:[-7,-14,4],hd:[-8,16,0],rh:[-.4,1.62,.28],rp:[-.9,-.6,0],lh:[.44,.94,.12]},{t:.72,hip:[-.03,.88,0],ch:[-1,-8,3],rh:[-.36,1.44,.36]},{t:.92,hip:[-.04,.9,0],ch:[-7,-14,4],rh:[-.4,1.62,.28]},{t:1.4,hip:[-.04,.905,0],ch:[-5,-10,4],hd:[-5,14,0],rh:[-.4,1.56,.3],lh:[.42,.93,.13]}]),qp=new tp([{t:0,hip:[0,.98,0],ch:[2,4,0],lh:[.28,.9,.12],rh:[-.28,.9,.12],lf:[.17,.096,.06,12,0],rf:[-.17,.096,-.04,-12,0]},{t:.8,hip:[0,.965,-.02],ch:[18,3,0],hd:[36,8,0],lh:[.27,.86,.16],rh:[-.27,.86,.16]}]),Jp=new tp([{t:0,hip:[0,.98,0],ch:[0,4,0],lh:[.28,.98,.16],rh:[-.28,1.05,.2],rp:[-.8,-.6,0],lf:[.17,.096,.1,6,0],rf:[-.17,.096,-.06,-8,0],rc:.1},{t:.16,ch:[-14,-2,0],rh:[-.3,1.72,.12]},{t:.3,hip:[0,.99,.04],ch:[18,8,0],rh:[-.03,1.72,.5]},{t:.42,rh:[.02,1.5,.48]},{t:.75,hip:[0,.98,0],ch:[0,4,0],rh:[-.28,1,.2]}]),Yp=new tp([{t:0,hip:[0,.84,-.06],hr:[0,16,0],ch:[0,28,0],lh:[.12,1.1,.4],rh:[-.12,1.1,.4],lf:[.3,.096,.04,16,0],rf:[-.3,.096,-.04,-16,0],lp:[.9,-.2,-.2],rp:[-.9,-.2,-.2],lc:0,rc:0},{t:.22,lh:[.72,1.12,.26],rh:[-.72,1.12,.26],ch:[0,24,0]},{t:.7,lh:[.73,1.1,.24],rh:[-.73,1.1,.24]},{t:1.1,hip:[0,.98,0],hr:[0,2,0],ch:[0,4,0],lh:[.28,.93,.12],rh:[-.28,.93,.12]}]),Xp=new tp([{t:0,hip:[0,.84,-.04],hr:[0,24,0],ch:[0,36,0],hd:[0,-4,0],lh:[.24,.72,.34],rh:[-.24,.72,.34],lf:[.4,.096,0,14,0],rf:[-.4,.096,0,-14,0],lp:[.8,0,-.6],rp:[-.8,0,-.6],lc:.2,rc:.2}]),Zp=new tp([{t:0,hip:[0,.86,0],hr:[0,6,0],ch:[0,10,0],hd:[0,0,0],lh:[.3,1.1,.2],rh:[-.3,1.1,-.1],lf:[.1,.3,.5,0,0],rf:[-.1,.3,-.3,0,40]},{t:.22,hip:[-.05,.3,-.25],hr:[-22,-38,-14],ch:[-20,-34,-8],hd:[0,10,0],lh:[.44,.75,-.35],rh:[-.42,.55,-.7],lf:[.1,.26,.55,0,-30],rf:[.08,.13,-.02,-70,20]},{t:.5,hip:[-.05,.17,-.3],hr:[-26,-52,-14],ch:[-24,-46,-8],hd:[0,14,0],lh:[.5,.62,-.4],rh:[-.42,.22,-.78],lf:[.1,.2,.6,0,-34],rf:[.1,.1,.02,-80,20]},{t:.95,hip:[-.05,.17,-.3]},{t:1.5,hip:[0,.92,.1],hr:[0,4,0],ch:[0,8,0],hd:[0,0,0],lh:[.28,.95,.25],rh:[-.28,.95,.25],lf:[.14,.096,.2,0,0],rf:[-.16,.096,0,0,0]}]),Qp=e=>{let t=Q.hd,n=(e,t)=>t*Math.tanh(e/t);for(let r of e.k){r[t]=n(r[t],26),r[t+1]=3+n(r[t+1]-3,8),r[t+2]=n(r[t+2],5);for(let e of[`lk`,`rk`])r.fill(0,Q[e],Q[e]+3)}return e},$p=[Hf,Uf,Wf].map(e=>Qp(tp.recorded(e))),em=$p.map(e=>{let t=new Float64Array(Qf);for(let n of e.k)for(let r=0;r<Qf;r++)t[r]+=n[r]/e.k.length;return t}),tm=(e,t)=>{let n=e-2*t*Math.floor(e/(2*t)),r=(n<t?n:2*t-n)/t,i=.12;return t*(r<i?i*.5+r*r/(2*i):r>.88?1-i*.5-(1-r)*(1-r)/(2*i):r)};function nm(e,t=0){let n=$p[Math.floor(t*7.31)%3];return n.at(tm(e+t*11,n.end))}function rm(e,t,n,r){if(r<=0)return e;let i=(Math.floor(n*7.31)+1)%3,a=$p[i].at(tm(t*.9+n*17,$p[i].end)),o=em[i];for(let[t,n]of im)for(let i=Zf[t];i<Zf[t]+3;i++)e[i]+=(a[i]-o[i])*n*r;return e}var im=[[0,.8],[1,.8],[2,.8],[3,.35],[4,.8],[6,.8]],am=new tp([{t:0,hip:[0,.86,0],hr:[0,10,0],ch:[0,14,0],hd:[0,-6,0],lh:[.36,1.18,.34],rh:[-.34,1.26,.36],lp:[.9,-.5,0],rp:[-.9,-.5,0],lf:[.18,.096,.02,8,0],rf:[-.18,.096,-.02,-8,0],lc:.9,rc:.9},{t:.24,hip:[0,1.28,0],hr:[0,0,0],ch:[0,-4,0],hd:[0,-12,0],lh:[.42,2.12,.16],rh:[-.3,2.35,.1],lf:[.17,.33,-.06,6,40],rf:[-.17,.33,-.1,-6,40]},{t:.48,hip:[0,.86,0],hr:[0,10,0],ch:[0,14,0],hd:[0,-6,0],lh:[.36,1.18,.34],rh:[-.34,1.26,.36],lf:[.18,.096,.02,8,0],rf:[-.18,.096,-.02,-8,0]}]),om=new tp([{t:0,hip:[0,.98,0],ch:[0,0,0],hd:[0,-6,0],lh:[.3,1,.1],rh:[-.4,2.1,.12],rp:[-.9,-.4,0],rc:1}]),sm=[Rf,zf,Bf].map(e=>tp.recorded(e)),cm=[Lf.walk,Lf.jog,Lf.dash],lm=(e,t,n)=>{if(e<=t[0])return n[0];for(let r=1;r<t.length;r++)if(e<t[r])return n[r-1]+(n[r]-n[r-1])*(e-t[r-1])/(t[r]-t[r-1]);return n[n.length-1]},um=e=>lm(e,[0,1.4,1.9,2.8,3.65,4.5,9],[1.15,1.6,1.8,2.45,2.85,3.25,4.5]);function dm(e,t,n=new Float64Array(Qf)){let r=e-Math.floor(e),i=(e,n)=>{let r=Math.max(0,Math.min(1,(t-e)/(n-e)));return r*r*(3-2*r)},a=i(1.8,2.8),o=i(3.6,4.6),s=i(4.4,8);sm[a<1?0:1].at(r,n);let c=cm[a<1?0:1];a>0&&a<1&&(lp(n,sm[1].at(r),a,n),c+=(cm[1]-c)*a),o>0&&(lp(n,sm[2].at(r),o,n),c+=(cm[2]-c)*o);let l=um(t)/c,u=n[Zf[0]+2];for(let e of[8,9])n[Zf[e]+2]=u+(n[Zf[e]+2]-u)*l,n[Zf[e]+1]=.096+(n[Zf[e]+1]-.096)*(1+.22*s);for(let e of[4,6])n[Zf[e]+2]=u+.06*s+(n[Zf[e]+2]-u)*(1+.2*s);return n[Zf[0]+1]-=.02*s,n[Zf[1]+1]+=4*s,n[Zf[2]+1]+=9*s,n[Zf[3]+1]+=3*s,n}var fm=60,pm=9.81,mm=Math.PI/180,hm=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),$=(e,t,n)=>{let r=hm((n-e)/(t-e));return r*r*(3-2*r)},gm=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),_m=(e,t,n)=>{let r=gm(e,t)||1;return[e[0]+(t[0]-e[0])/r*n,e[1]+(t[1]-e[1])/r*n]},vm=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),ym=e=>[(e.x-300)/t,(e.y-480)/t],bm=41.5;function xm(e){let t=e*0x9e3779b1>>>0;return t^=t>>>15,t=Math.imul(t,0x85ebca77)>>>0,t^=t>>>13,t=Math.imul(t,0xc2b2ae3d)>>>0,((t^t>>>16)>>>0)/4294967296}var Sm=class{segs=[];swaps=[];fly(e,t,n){return this.segs.push({t0:e,t1:t,at:n}),t}hold(e,t,n,r){this.segs.push({t0:e,t1:t,held:{key:n,hand:r}})}toss(e,t,n,r){let i=Math.hypot(n[0]-t[0],n[2]-t[2])/r;return this.fly(e,e+i,r=>{let a=r-e,o=a/i;return[t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o+pm/2*a*(i-a),t[2]+(n[2]-t[2])*o]})}meet(e){let t=(t,n)=>{let r=e.find(e=>e.key===t.key);if(!r)return null;let i=r.frame(n),a=i.vec,o=Q,s=t.hand===`glove`,c=s?o.lh:o.rh,l=s?o.gd:o.rd,u=s?o.gn:o.rn,d=Math.hypot(a[l],a[l+1],a[l+2])||1,f=Math.hypot(a[u],a[u+1],a[u+2])||1,p=[0,1,2].map(e=>a[c+e]+a[l+e]/d*(s?.135:.115)+a[u+e]/f*.04),m=r.mirror?-p[0]:p[0];return[i.x+Math.cos(i.h)*m+Math.sin(i.h)*p[2],i.y+p[1],i.z-Math.sin(i.h)*m+Math.cos(i.h)*p[2]]},n=this.segs.slice().sort((e,t)=>e.t0-t.t0);for(let r=1;r<n.length;r++){let i=n[r-1],a=n[r],o=i.held;if(!o||o.hand!==`glove`||a.held?.hand!==`throw`||a.held.key!==o.key)continue;let s=a.t0,c=9;for(let e=Math.max(i.t0+.06,a.t0-.7);e<=Math.min(a.t1-.12,a.t0+.12);e+=.02){let n=t(o,e),r=t(a.held,e);if(!n||!r)continue;let i=Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2]);i<c+.015&&(s=e,c=Math.min(c,i))}i.t1=a.t0=s,e.find(e=>e.key===o.key).swaps.push(s),this.swaps.push([o.key,s,c])}n.forEach((e,r)=>{if(!e.at)return;let i=e.at,a=e.t1-e.t0,o=n[r-1],s=n[r+1],c=(e,n)=>{if(!e?.held)return null;let r=t(e.held,n),a=i(n);if(!r)return null;let o=[r[0]-a[0],r[1]-a[1],r[2]-a[2]];return Math.hypot(...o)<1.6?o:null},l=c(o,e.t0),u=c(s,e.t1),d=Math.min(.4,a*.5);(l||u)&&(e.at=t=>{let n=i(t),r=l?1-$(e.t0,e.t0+d,t):0,a=hm((t-e.t1+d)/d),o=u?a*a:0;return[0,1,2].map(e=>n[e]+(l?l[e]*r:0)+(u?u[e]*o:0))})})}at(e){for(let t=this.segs.length-1;t>=0;t--){let n=this.segs[t];if(e>=n.t0)return e>n.t1&&t===this.segs.length-1&&!n.held&&n.t1<900?{p:n.at(n.t1)}:n.held?{held:n.held}:{p:n.at(Math.min(e,n.t1))}}return{}}},Cm=class{key;id;start;ways=[];acts=[];idle;seed=0;face=()=>null;faceH=0;hide=[];s;aside=null;strain(e){let t=0;for(let n of this.acts){let r=n.clip===Ip?Fp:n.clip===Lp?Rp:0;if(r){let i=n.t0+(r-(n.from??0))/(n.rate??1);t=Math.max(t,$(i-.28,i-.06,e)*(1-$(i+.06,i+.4,e)))}}return t}mood=e=>{let t=0;for(let n of this.acts)(n.clip===Kp||n.clip===Jp)&&(t=Math.max(t,$(n.t0+.05,n.t0+.4,e)*(1-$(n.t1-.2,n.t1+.5,e))));return[t*.9,(1-t)*(this.key===`B`||this.key===`P`||this.key===`C`?.75:.55),this.dirt]};look=()=>null;touch=null;swaps=[];catches=[];shut(e){let t=.35;for(let[n,r]of this.catches)e<n-.4||e>r+.35||(t=e<n?.35*(1-$(n-.4,n-.15,e)):e<=r?$(n,n+.09,e):1-.65*$(r,r+.35,e));return t}lean=null;relax=9e9;dirt=0;mirror=!1;bat=!1;glove=!1;carry=!1;constructor(e,t,n,r){this.key=e,this.id=t,this.start=n,this.idle=r,this.seed=xm(e.charCodeAt(0)*7+e.length*3+n[0]*11+n[1]*5),this.ways.push({t:0,p:n})}go(e,t,n){let r=this.ways[this.ways.length-1];return e>r.t&&this.ways.push({t:e,p:r.p}),this.ways.push({t:Math.max(n,this.ways[this.ways.length-1].t+.05),p:t}),this}run(e,t,n){let r=this.ways[this.ways.length-1],i=Math.max(e,r.t)+gm(r.p,t)/n;return this.go(e,t,i),i}get end(){return this.ways[this.ways.length-1].p}act(e){return this.acts.push(e),this.acts.sort((e,t)=>e.t0-t.t0),this}bake(e){let t=Math.ceil(e*fm)+2,n=new Float32Array(t),r=new Float32Array(t),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t),s=this.ways,c=0;for(let e=0;e<t;e++){let t=e/fm;for(;c<s.length-2&&s[c+1].t<=t;)c++;let i=s[c],a=s[c+1]??i,o=a===i?0:hm((t-i.t)/(a.t-i.t));n[e]=i.p[0]+(a.p[0]-i.p[0])*o,r[e]=i.p[1]+(a.p[1]-i.p[1])*o}let l=(e,n)=>{let r=e.slice(),i=0,a=e=>r[Math.max(0,Math.min(t-1,e))];for(let e=-n;e<=n;e++)i+=a(e);for(let r=0;r<t;r++)e[r]=i/(2*n+1),i+=a(r+n+1)-a(r-n)};if(s.length>1)for(let e of[n,r])l(e,11),l(e,11);let u=Math.sin(this.faceH),d=Math.cos(this.faceH),f=xm(this.key.charCodeAt(0)*31+this.key.length+this.id.length)*3,p=0;for(let e=0;e<t;e++){let s=Math.min(t-1,e+1),c=Math.max(0,e-1),l=(n[s]-n[c])*fm/(s-c||1),m=(r[s]-r[c])*fm/(s-c||1),h=Math.hypot(l,m);i[e]=h;let g=u,_=d;if(h>1.1)g=l/h,_=m/h;else{let t=this.face(e/fm);if(t){let i=Math.hypot(t[0]-n[e],t[1]-r[e]);i>.6&&(g=(t[0]-n[e])/i,_=(t[1]-r[e])/i)}}let v=Math.atan2(u,d),y=Math.atan2(g,_)-v;y=Math.atan2(Math.sin(y),Math.cos(y)),e===0?v+=y:(p=hm(p+(y*196-p*28)/fm,-8,8),v+=p/fm),u=Math.sin(v),d=Math.cos(v),o[e]=v,f+=h/fm/um(h),a[e]=f}this.s={x:n,z:r,v:i,ph:a,h:o,n:t}}g(e,t){let n=hm(t*fm,0,this.s.n-1.001),r=Math.floor(n);return e[r]+(e[r+1]-e[r])*(n-r)}ang(e){let t=hm(e*fm,0,this.s.n-1.001),n=Math.floor(t),r=this.s.h[n],i=this.s.h[n+1]-r;return i=Math.atan2(Math.sin(i),Math.cos(i)),r+i*(t-n)}pos(e){return[this.g(this.s.x,e),this.g(this.s.z,e)]}pose0(e){let t=this.idle(e,this.seed).slice();return this.bat?t:rm(t,e,this.seed,.7)}stay=null;ball(e,t){let n=Q[t],r=e.vec,i=this.mirror?-1:1,a=r[n+3]*mm,o=r[n+4]*mm,s=.13*Math.cos(o),c=(r[n]+Math.sin(a)*s)*i,l=r[n+2]+Math.cos(a)*s;return[e.x+Math.cos(e.h)*c+Math.sin(e.h)*l,r[n+1]-.13*Math.sin(o),e.z-Math.sin(e.h)*c+Math.cos(e.h)*l]}plant(e){if(this.stay=null,!this.acts.length&&this.ways.length<2)return;let t=Math.ceil(e*fm)+2,n={lf:[],rf:[]};for(let e=0;e<t+1;e+=2){let t=this.frame(e/fm),r={lf:this.ball(t,`lf`),rf:this.ball(t,`rf`)};if(e){let t=[`lf`,`rf`].some(t=>{let i=n[t][e-2],a=r[t];return Math.abs(i[0]-a[0])+Math.abs(i[1]-a[1])+Math.abs(i[2]-a[2])>.02})?this.frame((e-1)/fm):null;for(let i of[`lf`,`rf`]){let a=n[i][e-2],o=r[i];n[i].push(t?this.ball(t,i):[(a[0]+o[0])/2,(a[1]+o[1])/2,(a[2]+o[2])/2])}}n.lf.push(r.lf),n.rf.push(r.rf)}for(let e of[`lf`,`rf`])n[e].length=t;let r={};for(let e of[`lf`,`rf`]){let i=n[e],a=r[e]=new Float32Array(t*3),o=e=>{let n=i[Math.max(0,e-1)],r=i[Math.min(t-1,e+1)];return Math.hypot(r[0]-n[0],r[2]-n[2])*fm/2},s=i.map((e,t)=>e[1]<.128||e[1]<.3&&o(t)<.3),c=[];for(let e=0;e<t;e++){if(!s[e])continue;let n=e,r=0,a=0,o=0;for(;n<t&&s[n]&&Math.hypot(i[n][0]-i[e][0],i[n][2]-i[e][2])<.26;)r+=i[n][0],a+=i[n][2],o++,n++;o>=6&&c.push({a:e,b:n-1,x:r/o,z:a/o}),e=n-1}if(this.touch&&e===`rf`){let e=Math.round(this.touch.t*fm);for(let n of c)if(n.a<=e+6&&n.b>=e-2){let r=hm(e,0,t-1);n.x=i[r][0],n.z=i[r][2]}}for(let e=1;e<c.length;e++){let t=c[e-1],n=c[e],r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.round(hm(.08+r*.3,.08,.18)*fm)-(n.a-t.b);r>.03&&i>0&&(t.b=Math.max(t.a,t.b-Math.ceil(i/2)),n.a=Math.min(n.b,n.a+Math.floor(i/2)))}for(let e of c)for(let t=e.a;t<=e.b;t++)a[t*3]=e.x-i[t][0],a[t*3+2]=e.z-i[t][2];for(let e=0;e<=c.length;e++){let n=c[e-1],r=c[e],o=n?n.b:0,s=r?r.a:t-1,l=Math.max(1,s-o),u=!!n&&!!r&&l<.3*fm,d=n&&r?Math.hypot(r.x-n.x,r.z-n.z):0;for(let e=o+1;e<s;e++){let t=(e-o)/l,c=t*t*(3-2*t);if(u)a[e*3]=n.x+(r.x-n.x)*c-i[e][0],a[e*3+2]=n.z+(r.z-n.z)*c-i[e][2],a[e*3+1]=Math.max(0,Math.sin(Math.PI*t)*Math.min(.07,d*.3)-Math.max(0,i[e][1]-.096));else{let t=n?1-$(0,Math.min(.2*fm,l),e-o):0,i=r?$(Math.max(o,s-.2*fm),s,e):0;for(let c of[0,2])a[e*3+c]=(n?a[o*3+c]*t:0)+(r?a[s*3+c]*i:0)}}}}for(let e of[`lf`,`rf`]){let i=r[e],a=n[e].map((e,t)=>[e[0]+i[t*3],e[1]+i[t*3+1],e[2]+i[t*3+2]]),o=a.map((e,n)=>{let r=a[Math.max(0,n-1)],i=a[Math.min(t-1,n+1)],o=Math.hypot(i[0]-r[0],i[2]-r[2])*fm/2;return Math.max(0,.096+.07*$(.8,3,o)-e[1])});for(let e=0;e<t;e++){let n=0;for(let r=-2;r<=2;r++)n+=o[hm(e+r,0,t-1)];i[e*3+1]+=n/5}}this.stay=r}static shiftOf(e,t){let n=e.at(t);return[n[Q.hip],n[Q.hip+2]]}frame(e){let t=this.g(this.s.x,e),n=this.g(this.s.z,e),r=this.ang(e),i=this.g(this.s.v,e),a=$(.25,1.1,i),o=a<1?this.pose0(e):dm(this.g(this.s.ph,e),i);a>0&&a<1&&(o=lp(o,dm(this.g(this.s.ph,e),i),a,o));let s=!1;for(let i of this.acts){if(e<i.t0)break;let a=i.face??r,c=i.shift,l=i.out??.2,u=i.t1-l;if(c&&e>u){let r=this.mirror?-c[0]:c[0],i=1-$(0,6,gm(this.pos(e),this.pos(u)));t+=(Math.sin(a)*c[1]+Math.cos(a)*r)*i,n+=(Math.cos(a)*c[1]-Math.sin(a)*r)*i}if(e>=i.t1)continue;let d=i.in??.15,f=Math.min(d>0?$(i.t0,i.t0+d,e):1,l>0?1-$(i.t1-l,i.t1,e):1),p=(i.from??0)+(e-i.t0)*(i.rate??1);i.loop&&(p%=i.loop);let m=i.clip.at(p);if(i.edit?.(m,e),c&&e>u)for(let e of[`hip`,`lh`,`rh`,`lf`,`rf`,`bp`])m[Q[e]]-=c[0],m[Q[e]+2]-=c[1];if(i.bat&&o[Q.hold]<.01)for(let e of[`bp`,`bd`])for(let t=0;t<3;t++)o[Q[e]+t]=m[Q[e]+t];o=lp(o,m,f);let h=this.ang(i.t0),g=e=>Math.atan2(Math.sin(e),Math.cos(e));r+=(g(a-h)-g(r-h))*f,i.bat&&(f>.02||e<u)&&(s=!0)}for(let t of this.swaps){let n=$(t-.17,t-.03,e)*(1-$(t+.02,t+.17,e));if(n<=0)continue;let r=Q,i=Math.hypot(o[r.gd],o[r.gd+1],o[r.gd+2])||1,a=Math.hypot(o[r.gn],o[r.gn+1],o[r.gn+2])||1;for(let e=0;e<3;e++){let t=(o[r.lh+e]+o[r.gd+e]/i*.06+o[r.gn+e]/a*.1-o[r.rh+e])*n;o[r.rh+e]+=t*.62,o[r.lh+e]-=t*.38}}if(this.lean){let t=$(this.lean[0],this.lean[0]+.3,e)*(1-$(this.lean[1]-.45,this.lean[1],e));o[Q.hip+1]-=.13*t,o[Q.ch+1]+=15*t,o[Q.hr+1]+=6*t,o[Q.hd+1]-=6*t;for(let e of[`lh`,`rh`])o[Q[e]+1]-=.1*t,o[Q[e]+2]+=.1*t}if(this.touch){let{t:i,p:a}=this.touch,s=$(i-.12,i+.06,e)*(1-$(i+.4,i+.8,e));o[Q.hip+1]-=.12*s,o[Q.ch+1]+=8*s;for(let e of[`lh`,`rh`])o[Q[e]+1]-=.1*s;let c=$(i-.24,i-.02,e)*(1-$(i+.14,i+.34,e));if(c>0){let e=a[0]-t,i=a[1]-n,s=this.mirror?-1:1,l=(e*Math.cos(r)-i*Math.sin(r))*s,u=e*Math.sin(r)+i*Math.cos(r),d=Q;{let e=d.rf,t=c*(1-$(.55,1.15,Math.hypot(l,u)));o[e]+=(l-o[e])*t,o[e+1]+=(.19-o[e+1])*t,o[e+2]+=(u-.05-o[e+2])*t,o[e+4]*=1-t}}}let c=this.look(e);if(c){let e=c[0]-t,i=c[2]-n,a=Math.hypot(e,i)||1,s=Q.hd,l=o[Q.ch],u=Math.atan2(e,i)-r;u=Math.atan2(Math.sin(u),Math.cos(u))/mm;let d=this.mirror?-1:1,f=1-$(95,150,Math.abs(u));o[s]+=(hm(u*d,l-62,l+62)-o[s])*f,o[s+1]+=(hm(-Math.atan2(c[1]-1.65,a)/mm,-46,24)-o[s+1])*f}if(this.aside&&(t+=this.g(this.aside.x,e),n+=this.g(this.aside.z,e)),this.stay){let t=hm(e*fm,0,this.stay.lf.length/3-1.001),n=Math.floor(t),i=t-n,a=this.mirror?-1:1,s=Math.cos(r),c=Math.sin(r);for(let e of[`lf`,`rf`]){let t=this.stay[e],r=e=>t[n*3+e]+(t[n*3+3+e]-t[n*3+e])*i,l=r(0),u=r(2),d=Q[e];o[d]+=(l*s-u*c)*a,o[d+1]+=r(1),o[d+2]+=l*c+u*s}}return{x:t,z:n,y:bf(t,n),h:r,vec:o,bat:s||this.carry||this.bat&&!this.acts.some(e=>e.bat),glove:this.glove,visible:!this.hide.some(([t,n])=>e>=t&&e<n)}}},wm=[[.62,0,.27,.33,-.7,-.6,-.4],[.46,-.12,.26,.3,-.7,-.6,-.4],[.36,-.27,.2,.12,-.7,-.4,-.6],[.27,-.38,.4,-.03,-.8,-.1,-.6],[.19,-.4,.62,-.06,-.9,-.2,-.2],[.13,-.41,.74,-.08,-.9,-.3,.1],[.09,-.43,.75,-.14,-.8,-.3,.4],[.055,-.42,.73,-.1,-.7,-.3,.7],[.027,-.41,.85,.06,-.7,-.4,.6],[0,-.36,.94,.28,-.7,-.6,.3],[-.035,-.24,.8,.43,-.7,-.6,0],[-.07,-.08,.55,.45,-.8,-.4,0],[-.11,.08,.3,.36,-.8,-.2,0]],Tm=(e,t=.5,n=.38,r=1)=>(i,a)=>{let o=e-a,s=$(t,n,o)*$(-.11,-.04,o);{let e=$(.32,.14,o)*$(-.03,.06,o);i[Q.hr]+=24*e,i[Q.ch]-=17*e,i[Q.ch+1]-=13*r*$(.24,.09,o)*$(-.02,.06,o)}if(o<-.1){let e=hm((-o-.13)/.36),t=e*e*(3-2*e),n=Q.lf,r=Q.rf,a=[i[n]-.24,.096,i[n+2]+.4],s=$(.32,.85,-o);i[r]+=(a[0]-i[r])*t,i[r+1]+=(a[1]-i[r+1])*t+.1*Math.sin(Math.PI*e)*e,i[r+2]+=(a[2]-i[r+2])*t;{let t=$(.25,.85,e);i[r+3]+=(-12-i[r+3])*t,i[r+4]+=(-10*(1-$(.85,1,e))-i[r+4])*t}i[Q.hip+2]+=.15*t;for(let e of[`lh`,`rh`])i[Q[e]+2]+=.15*t;i[Q.ch+1]*=1-.55*s,i[Q.hip+1]-=.035*Math.sin(Math.PI*hm((-o-.38)/.45))}if(s<=0)return;let c=0;for(;c<wm.length-2&&wm[c+1][0]>o;)c++;let l=e=>wm[hm(e,0,wm.length-1)],u=l(c),d=l(c+1),f=l(c-1),p=l(c+2),m=hm((u[0]-o)/(u[0]-d[0])),h=e=>.5*(2*u[e]+(d[e]-f[e])*m+(2*f[e]-5*u[e]+4*d[e]-p[e])*m*m+(3*u[e]-f[e]-3*d[e]+p[e])*m*m*m),g=Q,_=i[g.ch]*mm,v=i[g.ch+1]*mm,y=(e,t,n)=>{let r=t*Math.cos(v)-n*Math.sin(v),i=n*Math.cos(v)+t*Math.sin(v);return[e*Math.cos(_)+i*Math.sin(_),r,-e*Math.sin(_)+i*Math.cos(_)]},b=y(h(1),h(2),h(3)<0?h(3)*(1-(1-r)*$(.3,.15,o)):h(3)),x=y(h(4),h(5),h(6));fp(i,`rh`,[i[g.hip]+b[0],i[g.hip+1]+b[1],i[g.hip+2]+b[2]],s),fp(i,`rp`,x,s)},Em={p:[-6.7,2.8,-54.5],l:[1,.9,0],fov:4.4,near:24},Dm={p:[0,24.9,46],l:[0,0,-34],fov:49,near:7};function Om(e,t,n,r,i=.32){let a=Math.ceil((n-t)*fm)+2,o=new Float32Array(a*4),s=[0,0,0,0],c=r(t),l=[...c.l,c.w];for(let e=0;e<a;e++){let n=r(t+e/fm),a=[...n.l,n.w];for(let t=0;t<4;t++){let n=2/(t===3?i*1.8:i),r=l[t]-a[t],c=Math.exp(-n/fm),u=(s[t]+n*r)/fm;s[t]=(s[t]-n*u)*c,l[t]=a[t]+(r+u)*c,o[e*4+t]=l[t]}}return n=>{let r=hm((n-t)*fm,0,a-1.001),i=Math.floor(r),s=r-i,c=e=>o[i*4+e]+(o[i*4+4+e]-o[i*4+e])*s,l=[c(0),c(1),c(2)],u=Math.hypot(l[0]-e[0],l[1]-e[1],l[2]-e[2]);return{p:e,l,fov:2*Math.atan(c(3)/2/u)/mm}}}var km=(e,t)=>nm(e,t),Am=e=>{let t=e.at(0);return()=>t},jm=hf.map(([e,t])=>[e,t]),Mm=(e,t=3.6)=>_m(jm[e],jm[e+1],t);function Nm(e,t=.9,r=[]){let i=!!r[0]&&!r[1]&&e.det?.fielder!==`1B`,a=n(e.park),o={};for(let n of[`P`,`C`,`1B`,`2B`,`3B`,`SS`,`LF`,`CF`,`RF`]){let r=ym(a[n]);n===`C`&&(r=[0,1.35]),n===`P`&&(r=[0,mf]),e.infieldIn&&[`1B`,`2B`,`3B`,`SS`].includes(n)&&(r=_m(r,[0,0],9)),n===`1B`&&i&&(r=[pf-1.15,-pf-.35]);let s=xm(e.seed*7+n.length*31+n.charCodeAt(0)),c=e=>kp.at($(t-.5,t+.35,e+s*.3)*.6),l=n===`LF`||n===`CF`||n===`RF`,u=new Cm(n,e.field[n],r,n===`P`?Am(mp):n===`C`?e=>Vp.at($(.6,1.3,e)*.5):e=>{let t=c(e);return l?lp(kp.at(0),t,.55):t});u.faceH=vm(r,n===`1B`&&i?[0,mf]:[0,0]),u.glove=!0,u.mirror=n!==`C`&&!!e.field[n]&&e.hand(e.field[n]).throws===`L`,n===`P`&&(u.faceH=0),n===`C`&&(u.faceH=Math.PI),o[n]=u}return o}function Pm(){let e=(e,t,n,r)=>{let i=new Cm(e,``,t,r);return i.faceH=vm(t,n),i},t=e=>Up.at($(.7,1.3,e)*.6),n=e=>Up.at($(.9,1.4,e)*.38);return[e(`UH`,[.32,2.35],[.1,-10],t),e(`U1`,[pf+4.6,-pf-3.2],[0,-8],n),e(`U2`,[7.5,-2*pf-5.5],[0,0],n),e(`U3`,[-pf-4.6,-pf-3.2],[0,-8],n)]}function Fm(){let e=(e,t)=>lp(nm(e,t),kp.at(.6),.2);return[[21.6,-13.4],[-21.6,-13.4]].map((t,n)=>{let r=new Cm(`X`+(n?3:1),`coach`+(n?3:1),t,e);return r.faceH=vm(t,[0,-12]),r})}function Im(e,t,n){let r=[e[0]-.27,e[1]],i=vm(r,t),a=Math.sin(i),o=Math.cos(i),s=n?-.18:.18;return[r[0]+a*.15+o*s,r[1]+o*.15-a*s]}function Lm(e,t,n,r){let i=jm[e%4],a=vm(i,t),o=r[Q.rf]*(n?-1:1),s=r[Q.rf+2]+.06;return[i[0]+Math.sin(a)*.08-Math.cos(a)*o-Math.sin(a)*s,i[1]+Math.cos(a)*.08+Math.sin(a)*o-Math.cos(a)*s]}function Rm(e,t){return _m(_m(jm[e%4],jm[e-1],-.62),t,.3)}var zm=pp,Bm=(()=>{let e=mp.at(zm),t=Q.rh,n=Q.rd;return[e[t]+e[n]*.1,e[t+1]+e[n+1]*.1,e[t+2]+e[n+2]*.1]})(),Vm=e=>[e?-Bm[0]:Bm[0],Bm[1]+bf(0,mf),mf+Bm[2]],Hm=e=>[e[0],e[2]];function Um(e,t,n,r=.2){let i=n?-1:1;e.C.start=[i*r,1.38],e.C.ways=[{t:0,p:e.C.start}],t[0].start=[i*.62,2.35],t[0].ways=[{t:0,p:t[0].start}]}var Wm=e=>t=>{let n=Math.sin(t*.13)*.05;return{p:[e*.02+n,1.72,4.7],l:[e*.12+.24+n*.5,.96,0],fov:39,near:.6}};function Gm(e,t,n,r=!1){let i=Nm(e,-9,t),a=new Sm,o=[...Object.values(i),...Pm(),...Fm()];if(a.hold(0,9e9,`P`,`glove`),t.forEach((e,t)=>{if(!e)return;let n=new Cm(`R`+(t+1),e,Mm(t+1,1.2),Am(Xp));n.faceH=vm(jm[t+1],[0,mf]),n.idle=(e,t)=>lp(nm(e,t),Xp.at(0),.35),o.push(n)}),n){let t=Jm(e,n);t.idle=e=>_p(e),t.bat=!0,o.push(t);let a=o.find(e=>e.key===`UH`);Um(i,[a],t.mirror,r?.3:.2),r&&(a.start=[t.mirror?-3.4:3.4,3.6],a.ways=[{t:0,p:a.start}])}i.P.idle=Am(mp);for(let e of o)e.bake(1);return{dur:1e9,actors:o,ball:a,cam:e=>{let t=Math.sin(e*.12)*2.2;return{p:[Dm.p[0]+t,Dm.p[1],Dm.p[2]],l:[Dm.l[0]+t*.25,Dm.l[1],Dm.l[2]],fov:Dm.fov,near:Dm.near}},cutAt:[0],crowd:()=>.34,sounds:[],hit:9e9,result:9e9}}function Km(e,t){let n=e.after.indexOf(e.batter),r=n>=0||e.scored.includes(e.batter)||e.scored.length>0,i=[`1B`,`2B`,`3B`,`HR`].includes(e.outcome),a=i&&n>=0,o=Gm(t,e.after.map(t=>t===e.batter?null:t),null),s=n===0?[pf-.27,-pf]:n===1?[0,-2*pf]:n===2?[-pf+.27,-pf]:[2.7,-1.6],c=n<0?[-.16,-1]:[hm(s[0]/34,-.55,.55),-1],l=Math.hypot(c[0],c[1]),u=7.4,d=[s[0]-c[0]/l*u,1.3,s[1]-c[1]/l*u],f=new Cm(`B`,e.batter,n<0?s:[s[0]-c[0]/l*.42,s[1]-c[1]/l*.42],n<0&&!r?(e,t)=>lp(nm(e,t),qp.at($(.2,1.3,e)*.8),.9):km);if(f.faceH=vm(f.start,[d[0],d[2]])+.3,f.mirror=t.hand(e.batter).bats===`L`,f.dirt=r?n>=1?.9:.3:.12,n<0&&!r&&(f.mood=()=>[0,.55,.12]),n<0&&e.outcome===`K`&&(f.carry=!0),(i||e.sf||e.outcome===`BB`&&e.scored.length>0)&&f.act({clip:Kp,t0:.15,t1:1e9,in:.2,out:0,edit:(e,t)=>{e[Q.rh+1]+=Math.sin(t*2.1)*.012,e[Q.ch+1]+=Math.sin(t*1.3)*2,a&&(e[Q.lf+1]+=.085*$(.05,.4,t))}}),a){let e=f.faceH,t=.34*(f.mirror?-1:1),n=.16;f.start=[s[0]-Math.cos(e)*t-Math.sin(e)*n,s[1]+Math.sin(e)*t-Math.cos(e)*n],f.ways[0].p=f.start}f.bake(1);let p=[...o.actors.filter(e=>gm(e.start,f.start)>1.6||e.key===`C`),f];return{...o,actors:p,hero:a?{id:e.batter,lefty:f.mirror,rival:t.field.SS}:void 0,away:e.top===r,crowd:()=>r?.72:.3,cam:e=>{let t=Math.sin(e*.16)*.14;return{p:[d[0]+t,d[1],d[2]],l:[f.start[0]+t*.1,1,f.start[1]],fov:19.5,near:.8}}}}function qm(e,t){let n=Gm(e,[null,null,null],t),r=n.actors.find(e=>e.key===`P`);return r&&(r.faceH=0),{...n,actors:n.actors.filter(e=>e.key!==`C`&&e.key!==`UH`),cam:e=>{let t=Math.sin(e*.11),n=Math.sin(e*.073+1);return{p:[-4.7+t*.35,1.12+n*.1,4.1+t*.15],l:[-1.35+t*.12,2.3+n*.05,-3.2],fov:37}},crowd:()=>.38}}function Jm(e,t,n=`B`){let r=e.hand(t).bats===`L`,i=new Cm(n,t,[r?.98:-.98,.04],Am(hp));return i.mirror=r,i.faceH=r?-Math.PI/2:Math.PI/2,i.bat=!0,i}function Ym(e,t){return e.t===`pa`?{...e.note===`ibb`?ih(e,t):eh(e,t),away:e.top===([`1B`,`2B`,`3B`,`HR`,`BB`].includes(e.outcome)||e.scored.length>0)}:e.t===`sb`?{...sh(e,t),away:e.top===e.success}:ch(e,t)}function Xm(e,t){let n=.6,r=1/30,i=Math.ceil(t/r)+1,a=Math.ceil(t*fm)+2,o=e=>e.key[0]===`U`?3:e.key[0]===`B`||e.key[0]===`R`?2:1,s=(e,t)=>{let n=e.frame(t*r);if(!n.visible)return null;let i=n.vec[Q.hip]*(e.mirror?-1:1),a=n.vec[Q.hip+2];return[n.x+Math.cos(n.h)*i+Math.sin(n.h)*a,n.z-Math.sin(n.h)*i+Math.cos(n.h)*a]},c=(e,r,i,o)=>{let s=e.aside??={x:new Float32Array(a),z:new Float32Array(a)};for(let e=0;e<a;e++){let a=e/fm,c=$(i-n,i,a)*(o>t-.1?1:1-$(o,o+n,a));s.x[e]+=r[0]*c,s.z[e]+=r[1]*c}};for(let t=0;t<2;t++)for(let t=0;t<e.length;t++)for(let n=0;n<t;n++){let a=e[t],l=e[n],u=a.key===`B`&&l.key===`C`||a.key===`C`&&l.key===`B`?.95:.58,d=-1,f=9,p=0;for(let e=0;e<=i;e++){let t=e*r,n=9;if(e<i&&gm(a.pos(t),l.pos(t))<2){let t=s(a,e),r=s(l,e);t&&r&&(n=gm(t,r))}if(n<u){d<0&&(d=e,f=9),n<f&&(f=n,p=e);continue}if(d<0)continue;let m=s(a,p),h=s(l,p),g=Math.min(i-1,p+2),_=Math.max(0,p-2),v=s(a,g)??m,y=s(l,g)??h,b=s(a,_)??m,x=s(l,_)??h,S=[m[0]-h[0],m[1]-h[1]],C=[(v[0]-b[0]-y[0]+x[0])/((g-_)*r),(v[1]-b[1]-y[1]+x[1])/((g-_)*r)],w=Math.hypot(...C),T=w>.6?[-C[1]/w,C[0]/w]:f>.05?[S[0]/f,S[1]/f]:[1,0],E=T[0]*S[0]+T[1]*S[1];E<0&&(T=[-T[0],-T[1]],E=-E);let D=u+.04-E,O=o(a),k=o(l),A=O>k?1:O<k?0:.5;D>0&&(A>0&&c(a,[T[0]*D*A,T[1]*D*A],d*r,e*r),A<1&&c(l,[-T[0]*D*(1-A),-T[1]*D*(1-A)],d*r,e*r)),d=-1}}}function Zm(e){let t=(t,n,r)=>(i,a)=>{let o=Math.max($(e.result+.25+n,e.result+1.05+n,i),$(r,r+.5,i));return o<=0?t(i,a):lp(t(i,a),nm(i,a),o*.95)};if(e.result<1e8)for(let n of e.actors)(n.glove||n.key[0]===`U`)&&(n.idle=t(n.idle,xm(n.key.charCodeAt(0)*7+n.key.length*3+n.start[0]*11)*.5,n.relax));for(let t of e.actors)t.bake(e.dur);Xm(e.actors,e.dur);for(let t of e.actors)t.glove&&t.plant(e.dur);e.ball.meet(e.actors);for(let t of e.actors)t.catches=e.ball.segs.filter(e=>e.held?.key===t.key&&e.held.hand===`glove`&&e.t0>0).map(e=>[e.t0,e.t1]).sort((e,t)=>e[0]-t[0]);let n=e.shots;return{...e,cutAt:n.map(e=>e.t),cam:e=>{let t=0;for(;t<n.length-1&&n[t+1].t<=e;)t++;return n[t].at(e)}}}function Qm(e,t,n){let r=new Map;return e.forEach((e,i)=>{if(!e)return;let a=new Cm(`R`+(i+1),e,Mm(i+1,i===2?2.6:3.4),Am(Xp));a.faceH=vm(jm[i+1],[0,mf]),a.go(n-.5,Mm(i+1,i===2?4.2:5.2),n+.25),a.face=()=>[0,mf/2],t.push(a),r.set(e,a)}),r}function $m(e,t,n){let r=[],i=n;for(let n=e+1;n<=t;n++){let e=jm[n%4];if(n<t){let t=gm(i,e),n=_m(i,e,t*.72),a=+e[0],o=e[1]+pf,s=Math.hypot(a,o)||1;r.push([n[0]+a/s*2.6,n[1]+o/s*2.6]),r.push(e)}else r.push(e);i=e}return r}function eh(t,r){let i=e=>xm(r.seed*13+e),a=r.det,o=t.outcome,s=t.note===`bunt`||o===`SH`||o===`FC`,c=Nm(r,.9,t.before),l=new Sm,u=Pm(),d=[...Object.values(c),...u,...Fm()],f=[],p=[{t:0,at:e=>{let t=$(0,2.6,e);return{...Em,fov:Em.fov*(1.03-.03*t)}}}],m=Qm(t.before,d,zm),h=Jm(r,t.batter);d.push(h),Um(c,u,h.mirror);let g=c.C.start[0],_=c.P.mirror,v=h.mirror?-1:1;c.P.idle=e=>e<zm?mp.at(0):kp.at(y(e));let y=e=>o===`K`||o===`BB`?.1:.5-.3*$(zm+1.4,zm+2.4,e),b=36.5+i(1)*4.5,x=zm,S=[`K`,`BB`].includes(o)?2.95:2.7;c.P.act({clip:mp,t0:0,t1:S,in:0,out:.3,shift:Cm.shiftOf(mp,S-.15),face:0}),l.hold(0,x,`P`,`throw`);let C=Vm(_),w=o===`K`&&!/looking|루킹/.test(a.text),T=[(i(2)-.5)*.34,.62+i(3)*.5];T=o===`BB`?[v*(.5+i(2)*.12),.6+i(3)*.75]:o===`K`?w?[v*(.16+i(2)*.18),.36+i(3)*.24]:[v*.17,.62+i(3)*.35]:[(i(2)-.5)*.2+.02*v,.8+i(3)*.2];let E=o!==`K`&&o!==`BB`,D=E?-.32:1,O=x+(D-C[2])/b,k=(_?-1:1)*(.08+i(4)*.22)*(i(5)<.35?-1:1),A=E?O:9e9,ee=Math.round(b*3.6);l.fly(x,O,e=>{let t=(e-x)/(O-x),n=O-x,r=e-x;return[C[0]+(T[0]-C[0])*t+k*4*t*(1-t)*.35*(1-t*.4),C[1]+(T[1]-C[1])*t+.5*pm*.72*r*(n-r),C[2]+(D-C[2])*t]}),f.push({t:x,k:`whoosh`,v:.25});let j=h.faceH;if(s&&E?h.act({clip:Op,t0:0,t1:A+.35,from:0,rate:1,in:0,out:.22,face:j,bat:!0,shift:Cm.shiftOf(Op,1.25)}):E||w?h.act({clip:hp,t0:O-1+(E?0:.03),t1:E?A+(o===`HR`?1.15:.62):99,in:0,out:E?.34:.2,face:j,bat:!0,shift:Cm.shiftOf(hp,E?1+(o===`HR`?.98:.45):2.2)}):h.act({clip:Sp,t0:O-1,t1:99,in:0,face:j,bat:!0,shift:Cm.shiftOf(Sp,2)}),s&&E){let e=h.acts[0];e.from=0,e.t0=.35,e.rate=1/(A-.35)}h.idle=(e,t)=>{if(e>=O)return nm(e,t);let n=_p(e+r.seed%7);return s&&E&&vp(n,Cp),n},h.bat=!1;let M=h.acts[0];h.acts.unshift({clip:hp,t0:0,t1:M.t0,in:0,out:.001,face:j,bat:!0,edit:(e,t)=>{e.set(_p(t+r.seed%7)),s&&E&&vp(e,Cp)}}),M.in=.18;let N=(e,t,n,r)=>{fp(e,`lh`,[hm(-t,-.55,.55)+.02,hm(n,.22,1.5)-.12,.5],r)},te={clip:Vp,t0:0,t1:E?A+.5:O+1.3,from:.5,rate:0,in:0,out:.35,face:Math.PI,edit:(e,t)=>{let n=$(x+.05,O-.02,t);if(N(e,T[0]-g,T[1],n),t>O&&!E){let n=Math.exp(-(t-O)*9)*Math.sin((t-O)*30)*.05;e[Q.lh+2]-=n+.03}}};if(c.C.act(te),!E){if(l.hold(O,99,`C`,`glove`),f.push({t:O,k:`mitt`,v:1}),o===`K`){if(f.push({t:O+.12,k:t.top?`roar`:`groan`,v:.75}),u[0].act({clip:Wp,t0:O+.35,t1:O+1.7,in:.12,out:.3}),t.outRunners.length)return ah(t,{D:c,U:u,RUN:m,ball:l,actors:d,sounds:f,shots:p,plateT:O});let e=O+.95;c.P.act({clip:Gp,t0:e-.12,t1:99,in:.25,face:_?.3:-.3});let n=_?[6.5,1.75,2.5]:[-6.5,1.75,2.5];return(t.outsAfter>=3||i(8)<.6)&&p.push({t:e,at:t=>({p:n,l:[0,1.5,mf+1.5],fov:5.6-.4*$(e,e+1.8,t)})}),h.run(O+1.3,[h.start[0]*2.6,3.2],1.3),M.t1=O+1.7,M.out=.5,Zm({kmh:ee,dur:O+2.7,actors:d,ball:l,shots:p,sounds:f,hit:9e9,result:O+.45,crowd:e=>.3+.5*$(O,O+.5,e)})}f.push({t:O+.5,k:t.top?`groan`:`applause`,v:.5}),M.t1=O+.95,M.out=.45;let e=O+.75;h.run(e,[v*.2+1.2,-1.3],1.6),h.run(e,jm[1],2.9),rh(t,m,e+.2,2.9);let n=Om([3,15,33],O+.9,e+4,t=>{let n=_m([.5,-.5],jm[1],hm((t-e)*2.6,0,26));return{l:[n[0]*.8,.8,n[1]*.8-.8],w:7+hm((t-e)*.9,0,3)}},.5);return p.push({t:O+.95,at:n}),Zm({kmh:ee,dur:e+2.9,actors:d,ball:l,shots:p,sounds:f,hit:9e9,result:O+.45,batDrop:{t:e+.05,key:`B`},crowd:()=>t.top?.26:.42})}f.push({t:A,k:s?`bunt`:`crack`,v:o===`HR`?1.25:1});let P=[T[0],T[1],D],F=a.land?ym(a.land):[0,-30],I=e=>Math.atan2(e[0],-e[1])/mm,ne=e=>Math.hypot(e[0],e[1]),re=(e,t)=>[Math.sin(e*mm)*t,-Math.cos(e*mm)*t],ie=!s&&o===`GO`,ae=o===`FO`;if(ie){let e=ym(n(r.park)[a.fielder]);F=a.fielder===`P`?[.9*(i(9)-.5)*2,mf+2.2]:re(hm(I(e)+(i(9)-.5)*([`1B`,`3B`].includes(a.fielder)?13:7),-41.5,bm),ne(e)-1.5-i(10)*2.5)}else if(ae&&!s){let n=hm(I(F)+(i(9)-.5)*13,-41,41),a=e(r.park,n);F=re(n,hm(ne(F)+(i(10)-(t.sf?.15:.5))*17,24,a-5))}else[`1B`,`2B`,`3B`].includes(o)&&!s&&(F=re(hm(I(F)+(i(9)-.5)*5,-41.5,bm),ne(F)*(.97+i(10)*.04)));let oe=ne(F),L=I(F),R=a.fielder??(Math.abs(L)<13?`CF`:L<0?`LF`:`RF`);s&&o===`1B`&&(R=`3B`);let se=c[R],z,ce=F,le=e=>[P[0]+(F[0]-P[0])*e,P[2]+(F[1]-P[2])*e],ue=(e,t)=>n=>(1-Math.exp(-e*n))/(1-Math.exp(-e*t)),de=(e,t,n)=>P[1]+(n-P[1])*e/t+pm/2*e*(t-e);if(o===`HR`){let t=e(r.park,L),n=5+i(11)*5,a=re(L,t+n),o=4.3+i(12)*.6,s=r.park.wall+.6+(n-1.1)*.51,c=ue(.2,o);F=a,l.fly(A,A+o,e=>{let t=e-A,n=le(c(t));return[n[0],de(t,o,s),n[1]]}),z=A+o,ce=re(L,t-2.2)}else if(ae){let e=s?1.6:oe>60?4+i(12)*.7:4.4,t=ue(oe>60?.28:.1,e);l.fly(A,A+e,n=>{let r=n-A,i=le(t(r));return[i[0],de(r,e,s?.5:2.02),i[1]]}),z=A+e}else if(s){let e=o===`1B`?2.2:1.75;l.fly(A,A+e,t=>{let n=t-A,r=1-(1-n/e)**1.7,i=le(r),a=n<.33?P[1]-.5*pm*n*n*1.55:Math.abs(Math.sin((n-.33)*13))*.16*Math.exp(-(n-.33)*4);return[i[0],Math.max(.037,a)+bf(i[0],i[1]),i[1]]}),z=A+e}else if(ie){let e=oe/(23+i(12)*4),t=ue(.35,e),n=.24+i(13)*.14,r=.3+i(14)*.05;l.fly(A,A+e,e=>{let i=e-A,a=le(t(i)),o;if(i<n)o=P[1]*(1-i/n)+2.4*i*(n-i);else{let e=i-n,t=r,a=.5;for(;e>t;)e-=t,t*=.8,a*=.52;o=4*a*(e/t)*(1-e/t)}return[a[0],Math.max(.037,o)+bf(a[0],a[1]),a[1]]}),z=A+e}else{let t=o!==`1B`,n=t?2.7+i(12)*.5:1.5+i(12)*.35,a=oe/n*.72,s=e(r.park,L),c=[F[0]/oe,F[1]/oe],u=ue(.3,n),d=e=>a*.62/.95*(1-Math.exp(-.95*e)),f=s-.5,p=e=>{let t=oe+d(e);return t<=f?t:f-Math.min(4.2,(t-f)*.32)},m=e=>{let r=e-A;if(r<n){let e=le(u(r));return[e[0],de(r,n,.037),e[1]]}let i=r-n,a=t?.72:.5,o=t?1.35:.75,s=p(i);for(;i>a&&o>.01;)i-=a,a*=.66,o*=.42;return[c[0]*s,.037+(o>.01?4*o*(i/a)*(1-i/a):0),c[1]*s]},h=A+n+.25;for(;h<A+9;h+=.05){let e=m(h);if(e[1]<1&&gm(se.start,Hm(e))-.5<7.4*(h-A-.35))break}z=h,ce=Hm(m(h)),l.fly(A,h,m)}let fe=e=>{let t=l.at(e);if(t.p)return Hm(t.p);let n=t.held&&d.find(e=>e.key===t.held.key);return n?n.end:[0,-20]};for(let e of[...Object.values(c),...u])e.face=e=>e<A+.1?null:fe(e);let pe=(e,t,n)=>{let r=s&&e!==c.P?1.35:A+.28,i=gm(e.end,t),a=hm(i/Math.max(.3,n-r-.04),0,8.2);i>.25&&e.run(Math.max(r,n-i/Math.max(a,3.2)),t,Math.max(a,3.2))},me=z+.75,he=[0,0];if(o===`HR`){let t=se.start,n=re(L,e(r.park,L)-2.4);se.run(A+.4,n,hm(gm(t,n)/3.6,3,7.4));for(let e of[`LF`,`CF`,`RF`])e!==R&&c[e].run(A+.6,_m(c[e].start,n,9),3.4);l.hold(z,99,`X`,`glove`)}else if(ae){let e=_m(F,he,.32);{let t=_m(e,se.end,.75);gm(se.end,e)>2.5&&gm(se.end,t)/(z-.95-A-.32)<8?(pe(se,t,z-.95),se.go(z-.95,e,z-.4)):pe(se,e,z-.35)}se.act({clip:zp,t0:z-1,from:-.5,t1:z+.95,in:.36,out:.3,face:vm(e,he),edit:s?e=>fp(e,`lh`,[.08,.75,.42]):void 0}),se.look=e=>(e>A+.35&&e<z?l.at(e).p:null)??null,se.relax=z+.5,l.hold(z,99,R,`glove`),f.push({t:z,k:`glove`,v:.5})}else{let e=_m(ce,se.start,0),t=fe(z-.15),n=vm(e,ie||s?he:t),r=[ce[0]-Math.sin(n)*.68,ce[1]-Math.cos(n)*.68],i=R===`P`?Math.max(z-.56,Math.min(z-.3,S)):z-.56;pe(se,r,z-.2),se.act({clip:jp,t0:i,from:.34-(z-i),t1:z+.42,in:.34,out:.16,face:n}),l.hold(z,99,R,`glove`),f.push({t:z,k:`glove`,v:.45})}let ge=e=>e===1?R===`1B`?`P`:`1B`:e===2?[`SS`,`3B`,`P`,`LF`,`C`].includes(R)?`2B`:`SS`:e===3?R===`3B`?`SS`:`3B`:`C`,_e=(e,n,r,i,a=!1)=>{let o=c[e].end,d=c[e],p=c[ge(r)],m=r===0?[0,-.4]:jm[r],h=vm(o,m);gm(o,m)/i;let g=0,_=Tm(n),v=Tm(n,.7,.52),y=Tm(n,.7,.52,.15),b=(e,t)=>(s?y:g>.12||!ie&&!s?v:_)(e,t),x=t.dp&&r===1&&e!==`1B`,S=(()=>{let e=[-Math.cos(h),Math.sin(h)],t=e[0]*-o[0]+e[1]*(-18.44-o[1])<0?-1:1;return[e[0]*t,e[1]*t]})();x?(d.go(n-.5,[o[0]+S[0]*.62+Math.sin(h)*.1,o[1]+S[1]*.62+Math.cos(h)*.1],n-.06),o=d.end):s&&e!==`2B`&&e!==`1B`&&e!==`C`&&(d.go(n-.52,[o[0]+Math.sin(h)*.5,o[1]+Math.cos(h)*.5],n-.02),o=d.end);let C=s||e===`2B`||e===`1B`||t.dp&&r===1,w=d.acts[d.acts.length-1],T=Ip,E=n-Fp,D=g=ie&&!C&&w?hm(E-(w.t1-.3)-Np,0,.6):0;if(D>.12){let e=Math.min(.75,D*1.5);d.go(E-D-.12,[o[0]+Math.sin(h)*e,o[1]+Math.cos(h)*e],E+.1),o=d.end}else!ie&&!s&&(d.go(E-.46,[o[0]+Math.sin(h)*1.3,o[1]+Math.cos(h)*1.3],E+.24),o=d.end);if(w&&(w.t1<E+.1||s)&&w.clip!==Ip){let e=D>.12?w.t1-.3:Math.max(E-Np,w.t1-(s?.36:.3));w.t1=Math.max(w.t1,e+.3),w.out=.12,d.act({clip:Pp,t0:e,from:D>.12?0:ie||s?Np-(E-e):0,rate:D>.12?Np/(E-e):ie||s?1:.26/Math.max(.2,E-e),t1:E+(s||!ie?.28:.2),in:s?.2:.26,out:.02,face:h,edit:s?(e,t)=>{for(let t of[`hip`,`lh`,`rh`])e[Q[t]+1]-=.18;{let r=1-$(n-.74,n-.22,t);e[Q.ch+1]+=22+16*r,e[Q.hd+1]-=11*r;for(let t of[`hip`,`lh`,`rh`])e[Q[t]+1]-=.07*r}e[Q.lh+2]+=.08,e[Q.rh+2]+=.08;{let r=Q.lf,i=1-$(n-.3,n-.17,t);e[r+1]+=(.096-e[r+1])*i,e[r+2]+=(e[Q.hip+2]+.16-e[r+2])*.55*i,e[r+4]*=1-i}b(e,t)}:ie?(t,n)=>{let r=(D>.12?1:$(e,e+.2,n))*(1-$(E,E+.2,n)),i=D>.12?1-$(e+.05,E+.05,n):0,a=D>.12?.07+.1*i:.05;t[Q.ch+1]+=17*i*r,t[Q.hd+1]-=9*i*r;for(let e of[`hip`,`lh`,`rh`])t[Q[e]+1]-=a*r;if(t[Q.ch+1]+=7*r,D>.12){let e=r*(1-$(E-.12,E+.04,n)),i=Q.hip,a=t[Q.ch]*mm,o=[t[i]+Math.sin(a)*.41,t[i+1]+.27,t[i+2]+Math.cos(a)*.41];fp(t,`lp`,[.85*Math.cos(a)+.4*Math.sin(a),-.55,.4*Math.cos(a)-.85*Math.sin(a)],e),fp(t,`lh`,[o[0]+.05*Math.cos(a),o[1],o[2]-.05*Math.sin(a)],e),fp(t,`rh`,[o[0]-.05*Math.cos(a),o[1],o[2]+.05*Math.sin(a)],e);for(let n of[`lf`,`rf`]){let r=Q[n];t[r+1]+=(.096-t[r+1])*e,t[r+4]*=1-e}}b(t,n)}:(e,t)=>{{let r=Q.lf,i=1-$(n-.3,n-.17,t);e[r+1]+=(.096-e[r+1])*i,e[r+2]+=(e[Q.hip+2]+.16-e[r+2])*.55*i,e[r+4]*=1-i}let r=1-$(E+.04,E+.32,t);e[Q.ch+1]+=32*r,e[Q.hr+1]+=11*r,e[Q.hd+1]-=12*r,e[Q.hip+1]-=.13*r;for(let t of[`lh`,`rh`])e[Q[t]+1]-=.29*r,e[Q[t]+2]+=.03*r;b(e,t)}})}d.relax=n+.5;let O=s?.5:C?.74:1,k=Cm.shiftOf(Ip,Fp+.6);d.act({clip:T,t0:E,t1:n+1.3,in:s||!ie?.26:.16,out:.6,face:h,shift:[k[0],k[1]*O],edit:C?(e,r)=>{let i=1-$(n-.2,n-.02,r);op(e,O,s?.05-.07*i:.04-.14*i,i,s?.5:.3);{let t=Q.hr+1,i=1-$(n-.05,n+.05,r);e[t]+=(Math.max(e[t],4)-e[t])*i,e[Q.ch+1]+=5*i}t.dp&&(e[Q.hr]+=8*$(n-.28,n-.13,r)*(1-$(n-.08,n+.03,r)));{let t=$(n-.3,n-.12,r)*(1-$(n-.02,n+.12,r)),i=$(n-.02,n+.14,r)*(1-$(n+.35,n+.7,r));e[Q.hip+2]+=(s?.12:.09)*t+.05*i,e[Q.ch+1]+=(s?14:9)*i}if(e[Q.hip+1]-=(s?0:x?-.03:.09)*$(n-.42,n-.22,r)*(1-$(n+.05,n+.35,r)),b(e,r),s){{let t=Q.lf,i=1-$(n-.3,n-.17,r);e[t+1]+=(.096-e[t+1])*i,e[t+2]+=(e[Q.hip+2]+.16-e[t+2])*.55*i,e[t+4]*=1-i}let t=$(n-.4,n-.16,r)*(1-$(n,n+.2,r));e[Q.hip+2]+=.06*t,e[Q.ch+1]+=7*t,e[Q.ch+1]+=9*i}}:(e,t)=>{let r=1-$(n-.12,n,t),i=Q.hr+1;e[i]+=(Math.max(e[i],5)-e[i])*r;{let r=(ie?15:9)*(1-$(n-.16,n-.02,t));e[Q.ch+2]+=r;for(let t of[`lh`,`rh`])e[Q[t]+2]+=r*.006}if(ie){let r=1-$(n-.36,n-.16,t),i=Q.lf,a=1-$(n-.2,n-.02,t);e[Q.hip+1]-=.065*a,e[Q.hip+2]+=.12*a;for(let t of[`lh`,`rh`])e[Q[t]+2]+=.1*a;e[Q.ch+1]+=7*a;for(let t of[`lh`,`rh`])e[Q[t]+1]-=.05*a;e[i+2]-=(e[i+2]-e[Q.hip+2])*.34*r,e[i+1]-=(e[i+1]-.096)*.3*r}let a=$(n-.34,n-.1,t)*(1-$(n,n+.16,t)),o=$(n-.02,n+.16,t)*(1-$(n+.4,n+.75,t));if(e[Q.ch+1]+=10*r+12*o,e[Q.hip+1]-=.055*r+.03*o,e[Q.hip+2]+=(ie?.07:.09)*a,!ie){{let r=Q.lf,i=1-$(n-.3,n-.17,t);e[r+1]+=(.096-e[r+1])*i,e[r+2]+=(e[Q.hip+2]+.16-e[r+2])*.55*i,e[r+4]*=1-i}let i=1-$(E+.12,n-.06,t);e[Q.ch+1]+=13*i,e[Q.hd+1]-=6*i,e[Q.hip+1]-=.04*i;for(let t of[`lh`,`rh`])e[Q[t]+1]-=.08*i;e[Q.hip+2]+=.16*$(E,E+.2,t)*r+.14*$(n-.16,n+.02,t)*(1-$(n+.3,n+.7,t)),e[Q.hip+1]-=.03*$(n-.1,n+.05,t)*(1-$(n+.3,n+.7,t))}b(e,t)}}),l.hold(n-.34,n,e,`throw`);{let e=x?.22:ie||s?.38:.42,t=x?.42:0;d.go(n+(x?.03:.1),[o[0]+Math.sin(h)*e+S[0]*t,o[1]+Math.cos(h)*e+S[1]*t],n+(x?.45:.55)),!ie&&!s&&d.go(n+.6,[o[0]+Math.sin(h)*.95,o[1]+Math.cos(h)*.95],n+1.35)}let ee=[o[0]+Math.sin(h)*1-Math.cos(h)*.4,1.86,o[1]+Math.cos(h)*1+Math.sin(h)*.4],j=e=>(lp(e,kp.at(.12),.55,e),fp(e,`lh`,[.12,1.12,.85],.9),a&&(e[Q.rf+1]+=.07),e),M=r===0?[.25,-1]:r===1?Im(m,o,p.mirror):a?Lm(r,o,p.mirror,j(Bp.at(.45))):Rm(r,o),N=r===1?1.35:.85,te=[M[0]+Math.sin(vm(M,o))*N,r===1?1.05:1.15,M[1]+Math.cos(vm(M,o))*N],P=l.toss(n,ee,te,i);return gm(p.end,M)>.3&&p.run(A+.35,M,hm(gm(p.end,M)/Math.max(.5,P-(r===1?.75:.45)-A-.35),2.6,8)),r===0&&u[0].run(Math.max(A+.4,P-2.2),[2.7,1.5],3),r===1&&p.act({clip:kp,t0:P-1.1,t1:P-.3,from:.12,rate:0,in:.42,out:.2,face:vm(M,o),edit:e=>(e[Q.hip+1]+=.05,e[Q.ch+1]-=6,e)}),p.act({clip:Bp,t0:P-.45,t1:P+(r===1?.88:.95),in:r===1?.34:.24,out:r===1?.55:.4,face:vm(M,o),rate:1,edit:r===1?(e,t)=>{let n=$(P,P+.12,t),r=$(P+.07,P+.45,t);e[Q.lh+2]-=.05*n+.24*r,e[Q.lh+1]-=.03*n+.05*r,e[Q.lh]-=.08*r,e[Q.hip+1]+=.05*r}:j}),r===1&&(p.lean=[P-1,P+.1]),p.relax=P+.6,l.hold(P,99,ge(r),`glove`),f.push({t:P,k:`glove`,v:.6}),P},ve=(e,t)=>{(e===1?u[1]:e===2?u[2]:e===3?u[3]:u[0]).act({clip:Wp,t0:t+.12,t1:t+1.5,in:.12,out:.3})},ye=(e,t)=>{(e===1?u[1]:e===2?u[2]:e===3?u[3]:u[0]).act({clip:Yp,t0:t+.1,t1:t+1.2,in:.12,out:.3})},be=7.35+hm((r.speed(t.batter)-50)/30,-1,1)*.55,xe=A+(s?.12:o===`HR`?.75:.34),Se=t.scored.includes(t.batter)?4:t.after.includes(t.batter)?t.after.indexOf(t.batter)+1:0,Ce=(e,t,n,r,i,a=!1)=>{let o=$m(t,n,e.end),s=r;for(let t of o)s=e.run(s,t,i);return a&&e.run(s,_m(jm[1],_m(jm[0],jm[1],40),5),i*.72),s},we=A+3.4,Te=.45,Ee=9e9,De=e=>{let n=t.before.indexOf(e)+1;return t.scored.includes(e)?{from:n,to:4,out:!1}:t.after.includes(e)?{from:n,to:t.after.indexOf(e)+1,out:!1}:{from:n,to:n+1,out:t.outRunners.includes(e)}};if(o===`HR`){let e=z,n=e+.8,i=n+1.9;Te=1,we=i+3.6,h.run(xe,_m([.6,-.8],jm[1],5),2.6),h.run(0,_m(jm[0],jm[1],22),4.6),h.hide=[[n,99]];let a=new Cm(`R9`,t.batter,_m(jm[3],jm[0],5.5),km);a.hide=[[0,n],[i,99]],a.run(n,[0,0],4.1),d.push(a),a.act({clip:om,t0:n+.25,t1:n+1.8,in:.35,out:.4,edit:(e,t)=>{let r=dm((t-n)*4.1/um(4.1),4.1),i=e.slice();e.set(r),fp(e,`rh`,[...i.slice(Q.rh,Q.rh+3)]),fp(e,`rp`,[-.9,-.4,0]),fp(e,`rc`,[1])}});let o=new Cm(`R8`,t.batter,_m(jm[0],jm[3],5.4),km);o.hide=[[0,i]],d.push(o);let s=o.run(i,[-.1,.05],3.5),g=t.before.filter(e=>!!e);g.forEach(e=>{let r=m.get(e);Ce(r,t.before.indexOf(e)+1,4,A+1.2,5.2),r.hide=[[n,99]]});let _=[...g,...(r.mates??[]).filter(e=>e!==t.batter&&!g.includes(e))].slice(0,4),v=Math.atan2(1.3,2),y=e=>[Math.sin(v)*e,.35+Math.cos(v)*e],b=s;_.forEach((e,t)=>{let n=new Cm(`R`+(4+t),e,y(1.75+t*1.05),(e,n)=>lp(nm(e,n),am.at((e*1.1+t*.17)%.48),.35));n.hide=[[0,i]],n.faceH=v+Math.PI;let r=t%2?.34:-.34;if(n.start=[n.start[0]+Math.cos(v)*r*(t?1.6:.3),n.start[1]-Math.sin(v)*r*(t?1.6:.3)],n.ways=[{t:0,p:n.start}],n.face=e=>e<i?null:th(o,e),d.push(n),t===0){let e=y(.72);b=o.run(b,e,2.4)+.1,n.act({clip:Jp,t0:b-.12,t1:b+.65,in:.08,out:.25}),n.act({clip:am,t0:b+.7,t1:99,loop:.48,in:.25}),o.act({clip:Jp,t0:b-.12,t1:b+.65,in:.08,out:.25,face:v})}else n.act({clip:am,t0:i+.1*t,t1:99,loop:.48,in:.2})}),o.act({clip:am,t0:b+.75,t1:99,loop:.48,in:.25,face:v}),_.length||o.act({clip:am,t0:s+.3,t1:99,loop:.48,in:.2,face:0});let x=Om([0,17,33],A+.42,n,t=>{let n=l.at(Math.min(t,e-.02)).p;return{l:[n[0]*.96,hm(n[1]*.74,1.5,60),n[2]*.96],w:24-9*$(e-1.4,e,t)}},.26);p.push({t:A+.42,at:x});let S=Om([-4.5,1.9,9.5],n,i,e=>{let t=_m(_m(jm[3],jm[0],5.5),[0,0],hm((e-n)*4.1,0,18));return{l:[t[0],1.15,t[1]],w:3.3}},.25);p.push({t:n,at:S});let C=Om([7.6,1.85,-4.6],i,we,e=>({l:[.45,1.12,.75+.35*$(i,i+1.6,e)],w:3.5-.35*$(i+1,we,e)}),.4);return p.push({t:i,at:C}),f.push({t:A+.35,k:(t.top,`ooh`),v:.8},{t:e-.7,k:t.top?`groan`:`roar`,v:1.3},{t:i+1.4,k:t.top?`groan`:`cheer`,v:t.top?.3:1}),c.C.run(n-.8,[-3.4,4.2],3.4),u[0].run(n-.8,[-2.6,1.4],2.4),Zm({big:!0,kmh:ee,dur:we,actors:d,ball:l,shots:p,sounds:f,hit:A,result:e+.15,batDrop:{t:A+.95,key:`B`,until:n},crowd:t=>.32+.9*$(A+.8,e+.2,t)})}let Oe=7.1,ke=0;if(ie||s&&!ae){let e=t.outRunners[0];h.run(xe,_m([.4,-.9],jm[1],1),4.6);let n=Ce(h,0,1,xe,be,!0);Ee=n;let r=n;R!==`1B`&&u[1].run(A+.3,[pf-2.6,-pf-5.6],4.6);for(let[e,n]of m){let i=De(e);if(i.to===i.from){n.run(A+.4,jm[i.from],3.2);continue}let a=Ce(n,i.from,i.to===4?4:i.to,A+.15,Oe);if(i.out){if(B(n,a),t.dp&&i.to===2){let e=n.ways[n.ways.length-1];e.p=[e.p[0]+.24,e.p[1]-.24]}}else i.to===4&&n.run(a,[.6,3],5);r=Math.max(r,i.to===4?a:0)}if(me=z+(s?.7:.72),!t.dp&&o===`GO`&&a.fielder!==`1B`&&(me=hm(n-.45-gm(se.end,jm[1])/33,me,me+.45)),t.dp||e&&o!==`FC`){let i=Math.min(3,t.before.indexOf(e)+2),a=i===4?0:i,o=_e(R,me,a,29,(e=>e>1&&t.before.slice(0,e-1).every(e=>!!e))(a));ke=o,ve(a,o);let s=ge(a),c=o+.58,l=R,u;R=s===`1B`?`1B`:R,u=_e(s,c,1,33),R=l;let d=u+.22-n;d>0&&nh(h,n,n+d+.12),Ee=Math.max(n,n+d+.12),ve(1,u),r=Math.max(r,u)}else if(o===`FC`){let n=t.before.indexOf(e)+2,i=n===4?0:n,a=_e(R,me,i,30,i>1&&t.before.slice(0,i-1).every(e=>!!e));ve(i,a);let o=m.get(e),s=o.ways[o.ways.length-1].t;s<a+.12&&nh(o,s,a+.14),r=Math.max(r,a)}else if(o===`1B`)l.segs[l.segs.length-1].t1=99,ye(1,n);else if(a.fielder===`1B`&&!s){let e=[jm[1][0]-.27,jm[1][1]],t=se.run(z+.45,_m(e,se.end,.12),5.4);se.touch={t,p:e},se.lean=[z+.35,t+1.5],se.relax=z+.4,ve(1,t),n<t+.2&&nh(h,n,t+.35),Ee=Math.max(n,t+.35)}else{let e=hm(gm(se.end,jm[1])/Math.max(.55,n-.42-me),24,37),t=_e(R,me,1,e);ve(1,t),n<t+.18&&(nh(h,n,t+.3),Ee=t+.3),r=Math.max(r,t)}we=Math.max(r,Ee)+1.5,Te=t.top?.55:t.scored.length?.6:.24,f.push({t:Math.max(Ee,r)+.05,k:(t.top?!t.scored.length:t.scored.length||o===`1B`)?`cheer`:`groan`,v:t.dp?.95:.55})}else if(ae){let e=_m(jm[0],jm[1],21);h.run(xe,e,hm(gm([0,0],e)/Math.max(1.2,z-xe),2.6,be));let n=z;for(let[e,t]of m){let r=De(e),i=r.to>r.from;if(t.run(A+.4,i||!i?_m(jm[r.from],jm[(r.from+1)%4],i?.2:r.from===3?.4:6):jm[r.from],3.4),i){let e=Ce(t,r.from,r.to,z+.08,Oe);n=Math.max(n,e),r.to===4&&B(t,e)}else t.run(z+.1,jm[r.from],4.2)}if(t.sf||n>z){let e=_e(R,z+1,t.scored.length?0:2,31);t.scored.length&&ye(0,Math.max(e,n)),n=Math.max(n,e)}we=n+1.35,Te=t.top?.5:t.sf?.62:.22,f.push({t:A+.3,k:`ooh`,v:oe>85?.7:.35},{t:z+.08,k:t.top||t.sf?`cheer`:`groan`,v:.6})}else{let e=Math.max(1,Se),n=e===1?Ce(h,0,1,xe,be*.96):Ce(h,0,e,xe,be+.25),r=e===1?n-.4:n;e===1&&(h.run(n,_m(jm[1],[6,-40],3.4),4.4),h.run(n+1,jm[1],2.2));for(let[e,t]of m){let n=De(e);if(n.to===n.from){t.run(A+.3,jm[n.from],3);continue}let i=Ce(t,n.from,n.to,A+.12,7.449999999999999);n.out&&B(t,i),r=Math.max(r,i),n.to===4&&t.run(i,[.8,4],4.6)}let i=e>=3?3:2,a=_e(R,z+.8,i,32);if(e>=2){(Math.abs(a-n)<1.4||e===3)&&B(h,Math.max(n,0)),a<n+.15&&n+.25-a,ye(e,Math.max(n,a));let t=c[ge(e)],r=jm[e%4];t.run(Math.max(n,a)+.6,e===3?[r[0]+2.4,r[1]-2.4]:[r[0]+(t.start[0]<0?-3:3),r[1]+1],2.4)}we=Math.max(r,e===1?a-.2:a,z+.8)+1.2,Te=t.top?.2:t.scored.length?.95:.66,f.push({t:A+.25,k:`ooh`,v:.5},{t:A+.95,k:t.top?`groan`:`cheer`,v:t.scored.length?1:.7}),t.scored.length&&!t.top&&f.push({t:r-.2,k:`roar`,v:1})}function B(e,t){e.act({clip:Zp,t0:t-.42,t1:t+1.35,in:.14,out:.25}),f.push({t:t-.3,k:`slide`,v:.5})}let Ae=e=>{let n=null,r=-1;for(let[i,a]of m)if(De(i).to===4&&t.scored.includes(i)){let t=a.ways[a.ways.length-1].t;t>r&&(r=t,n=th(a,e))}return n},je=ie||s||ae&&oe<60?[L>0?4:-4,13.5,30]:[0,19,36],Me=t.scored.length&&!ie&&Se<3?z+1.2:9e9;t.scored.length&&ge(0)===`C`&&R!==`C`&&(u[0].ways.some(e=>e.t>A)||u[0].run(A+1,[2.7,1.5],2.6),c.C.ways.some(e=>e.t>A)||c.C.run(A+1,[.9,-1.2],2.6));let V=Om(je,A+(s?.45:.32),we,e=>{let n=l.at(e),r=n.p??(()=>{let t=d.find(e=>e.key===n.held.key),r=t?th(t,e):[0,-20];return[r[0],1,r[1]]})(),i=[r[0],hm(r[1]*.75,.9,40),r[2]],a=ie||s?14-7.4*$(z+.2,z+1.5,e):ae?19-9*$(z-1.2,z+.1,e):20-8.5*$(z-1.1,z+.1,e);if(ae){let t=$(z-2.5,z-1.2,e),n=th(se,Math.min(e+.15,z)),r=$(z-.7,z+.1,e),o=[n[0],3.3-2.2*r,n[1]];if(e<z+.1)for(let e=0;e<3;e++)i[e]+=(o[e]-i[e])*t;a+=(13-5.2*r-a)*t}let o=th(h,e);if((ie||s)&&e>z+.3){let t=$(z+.3,z+1.1,e),n=[jm[1][0]*.94,jm[1][1]*.97];if(ke){let t=$(ke+.28,ke+.75,e);n=[n[0]*t,-2*pf+.6+(n[1]+2*pf-.6)*t]}i[0]+=(n[0]-i[0])*t*.92,i[2]+=(n[1]-i[2])*t*.92,i[1]=1}if(!ie&&!s&&!ae&&e>z+.4){let t=$(z+.4,z+1.5,e),n=(e>Me?Ae(e):null)??o;i[0]+=(n[0]-i[0])*t*.8,i[2]+=(n[1]-i[2])*t*.8,i[1]=1,a=11.5-2*t}if(ae&&t.scored.length&&e>z+.5){let t=$(z+.5,z+1.6,e);i[0]*=1-t*.92,i[2]=i[2]*(1-t)-3*t,i[1]=1.2,a=10-2*t}return{l:i,w:a}},.3);return p.push({t:A+(s?.45:.32),at:V}),Zm({kmh:ee,dur:we,actors:d,ball:l,shots:p,sounds:f,hit:A,result:Math.min(we-1.15,ie||s?Math.max(Ee,0)+.15:ae?z+.3:Math.min(z,A+2.6)),batDrop:{t:xe+.12,key:`B`},crowd:e=>.3+(Math.max(Te,.58)-.3)*$(A+.4,A+2,e)})}function th(e,t){let n=e.ways,r=0;for(;r<n.length-1&&n[r+1].t<=t;)r++;let i=n[r],a=n[r+1];if(!a)return i.p;let o=hm((t-i.t)/(a.t-i.t));return[i.p[0]+(a.p[0]-i.p[0])*o,i.p[1]+(a.p[1]-i.p[1])*o]}function nh(e,t,n){let r=e.ways.find((t,n)=>n>0&&gm(t.p,e.ways[n-1].p)>.01),i=r?e.ways[e.ways.indexOf(r)-1].t:0,a=(n-i)/(t-i);if(a>.4)for(let t of e.ways)t.t>i&&(t.t=i+(t.t-i)*a)}function rh(e,t,n,r){for(let[i,a]of t){let t=e.before.indexOf(i)+1,o=e.scored?.includes(i)?4:e.after.includes(i)?e.after.indexOf(i)+1:t;a.face=()=>null,o>t?a.run(n,jm[o%4],r):a.run(n,jm[t],2)}}function ih(e,t){let n=Nm(t,9,e.before),r=new Sm,i=[...Object.values(n),...Pm(),...Fm()],a=Qm(e.before,i,9),o=Jm(t,e.batter);i.push(o),r.hold(0,99,`P`,`glove`),n.C.idle=km,o.act({clip:hp,t0:0,t1:.9,from:0,rate:0,in:0,out:.4,face:o.faceH,bat:!0,edit:(e,t)=>e.set(_p(t)),shift:Cm.shiftOf(hp,0)}),o.bat=!1,o.idle=km;let s=.8;return o.run(s,[1.2,-1.3],1.6),o.run(s,jm[1],2.8),rh(e,a,1,2.8),Zm({dur:4.2,actors:i,ball:r,shots:[{t:0,at:Om([3,15,33],0,5,e=>({l:[2+e*2,.8,-4-e*2],w:13}),.6)}],sounds:[{t:.3,k:`groan`,v:.4}],hit:9e9,result:.6,batDrop:{t:.85,key:`B`},crowd:()=>.3})}function ah(e,t){let n=e.outRunners[0],r=e.before.indexOf(n)+1;return oh({...t,id:n,from:r,ok:!1,cheer:e.top})}function oh(e){let{D:t,U:n,RUN:r,ball:i,actors:a,sounds:o,shots:s,plateT:c}=e,l=e.from+1,u=jm[l%4],d=t.C,f=r.get(e.id);f.ways.length=1;let p=f.run(1.2999999999999998,_m(u,f.start,.35),7.7),m=c+.72,h=l===2?`SS`:l===3?`3B`:`P`,g=t[h],_=d.end,v=vm(_,u);if(d.acts[0].t1=c+.16,d.acts[0].out=.12,l===4)return f.act({clip:Zp,t0:p-.42,t1:p+1.4,in:.14,out:.25}),d.act({clip:Vp,t0:c+.1,t1:p+1.2,from:.4,rate:0,in:.3,face:vm(_,jm[3])}),E(p);let y=Tm(m,.21,.1);{let e=d.idle;d.idle=(t,n)=>t<c+.3?e(t,n):km(t,n)}{let t=e.actors.find(e=>e.key===`B`);t&&!t.mirror&&d.go(c+.12,[d.end[0]+.4,d.end[1]],m-.12)}d.act({clip:Hp,t0:c+.05,t1:m-.1,in:.1,out:.12,face:v,rate:.9});let b=Cm.shiftOf(Ip,Fp+.65);d.act({clip:Ip,t0:m-.24,t1:m+1.05,from:.18,in:.12,out:.55,face:v,shift:[b[0],b[1]*.72],edit:(e,t)=>{let n=1-$(m-.16,m-.02,t);op(e,.72,.05-.09*n,n,.34);{let n=$(m-.34,m-.24,t)*(1-$(m-.12,m+.02,t));fp(e,`lp`,[.55,-.85,.05],n),fp(e,`gd`,[.1,.72,.65],n),fp(e,`gn`,[-.25,-.35,.85],n),e[Q.lh+1]-=.12*n,e[Q.rh]-=.09*n,e[Q.rh+1]-=.05*n,fp(e,`rp`,[-.8,-.35,-.45],n*.7)}let r=$(m-.14,m-.02,t)*(1-$(m+.45,m+.7,t));e[Q.ch+2]*=1-.65*r,e[Q.hr+2]*=1-.55*r;{let n=$(m-.04,m+.08,t)*(1-$(m+.3,m+.7,t));e[Q.ch+1]+=11*n,e[Q.ch]+=13*n,e[Q.hr]+=6*n,e[Q.rh]+=.09*n,e[Q.rh+1]-=.09*n}e[Q.hip+1]-=.03*r,y(e,t)}}),i.segs=i.segs.filter(e=>!(e.held&&e.held.key===`C`)),i.hold(c,m-.3,`C`,`glove`),i.hold(m-.3,m,`C`,`throw`);let x=[_[0]+Math.sin(v)-Math.cos(v)*.4,1.85,_[1]+Math.cos(v)+Math.sin(v)*.4],S=Rm(l,_),C=m+gm([x[0],x[2]],S)/34,w=(e.ok?p+.1:p-.2)-C;(w>0||w<0)&&nh(f,p,p-w);let T=f.ways[f.ways.length-1].t;i.toss(m,x,[S[0],.62,S[1]],34),i.hold(C,99,h,`glove`),g.run(c-.3,_m(S,g.start,.1),hm(gm(g.start,S)/Math.max(.6,C-.42-c+.3),3,8)),g.relax=C+.9,g.act({clip:Mp,t0:C-.5,t1:C+1.3,from:-.05,rate:.35,in:.32,out:.7,face:vm(S,_),edit:(e,t)=>{fp(e,`lh`,[.12+.4*$(C,C+.2,t),.62-.42*$(C,C+.2,t),.52-.12*$(C,C+.2,t)]);let n=$(C+.26,C+.68,t);e[Q.ch+1]-=24*n,e[Q.hr+1]-=8*n,e[Q.hip+1]+=.09*n,e[Q.hip+2]-=.08*n,e[Q.hd+1]-=6*n}}),g.go(C+.5,_m(g.end,g.start,.55),C+1.15),f.act({clip:Zp,t0:T-.42,t1:T+1.75,in:.14,out:.75}),o.push({t:T-.3,k:`slide`,v:.6},{t:C,k:`glove`,v:.7});for(let e of n)e.face=()=>Hm([S[0],0,S[1]]);return E(Math.max(T,C));function E(t){let r=n[l===2?2:l===3?3:0];r.act({clip:e.ok?Yp:Wp,t0:t+.2,t1:t+1.6,in:.12,out:.3}),l===2&&r.run(c+.1,[3.7,-2*pf-2.4],4.2);let d=[u[0]+(l===2?.9:0),1.05,u[1]];return s.push({t:c+.55,at:Om([l===3?9:3,9,24],c+.55,t+2.2,e=>{let t=i.at(e).p,n=$(m,m+.5,e);return{l:[d[0]*n+(t?t[0]*(1-n):0),1,d[2]*n+(t?t[2]*(1-n):-4*(1-n))],w:15-9.8*n}},.2)}),o.push({t:t+.2,k:e.cheer?`cheer`:`groan`,v:.8}),l<4&&(e.ok?(f.idle=km,f.face=e=>e>t+1?[0,0]:null,g.run(t+.95,[u[0]-3.2,u[1]+1.2],2.4)):(f.idle=km,f.run(t+1.75,_m(u,[16,-8],6),2.4),g.run(t+1.55,[S[0]-1.3,S[1]-.9],1.8),g.act({clip:Gp,t0:t+1.5,t1:t+2.7,in:.35,out:.3}))),Zm({dur:t+2.3,actors:a,ball:i,shots:s,sounds:o,hit:9e9,result:t+.35,crowd:e=>.32+.45*$(t,t+.5,e)})}}function sh(e,t){let n=Nm(t,.9,e.before),r=new Sm,i=Pm(),a=[...Object.values(n),...i,...Fm()],o=[],s=[{t:0,at:()=>Em}],c=Qm(e.before,a,zm),l=n.P.mirror;if(t.batterNow){let e=Jm(t,t.batterNow);e.idle=e=>_p(e),e.bat=!1,e.act({clip:Sp,t0:1.2,t1:99,in:.15,face:e.faceH,bat:!0}),e.acts.unshift({clip:hp,t0:0,t1:1.35,in:0,out:.15,face:e.faceH,bat:!0,edit:(e,t)=>e.set(_p(t))}),a.push(e)}let u=zm+.44,d=Vm(l),f=[.3,1.05];n.P.act({clip:mp,t0:0,t1:2.95,in:0,out:.3,shift:Cm.shiftOf(mp,2.8),face:0}),r.hold(0,zm,`P`,`throw`),r.fly(zm,u,e=>{let t=(e-zm)/(u-zm),n=e-zm;return[d[0]+(f[0]-d[0])*t,d[1]+(f[1]-d[1])*t+3.5*n*(u-zm-n),d[2]+(1-d[2])*t]}),r.hold(u,99,`C`,`glove`),o.push({t:u,k:`mitt`}),n.C.act({clip:Vp,t0:0,t1:u+.2,from:.5,rate:0,in:0,out:.15,face:Math.PI,edit:(e,t)=>fp(e,`lh`,[-f[0],f[1]-.12,.5],$(zm,u,t))}),s.push({t:.95,at:Om([e.from===2?-2:6,13,34],.95,u+.6,()=>({l:[e.from===1?9:-6,.8,e.from===1?-22:-26],w:24}))}),s.splice(1,0);for(let[t,n]of c)if(t!==e.runner&&(n.ways.length=1,e.after.includes(t))){let r=e.after.indexOf(t)+1;r>e.before.indexOf(t)+1?n.run(1.3,jm[r],7.4):n.run(u+1,jm[r],2.5)}return oh({D:n,U:i,RUN:c,ball:r,actors:a,sounds:o,shots:s,plateT:u,id:e.runner,from:e.from,ok:e.success,cheer:e.top?!e.success:e.success})}function ch(e,t){let n=Nm(t,99),r=new Sm,i=[...Object.values(n),...Pm()];r.hold(0,99,`P`,`glove`),Qm(e.after,i,99);let a=3.2,o;if(e.t===`pc`)n.P.start=[-1.6,mf-9],n.P.ways=[{t:0,p:[-1.6,mf-8]}],n.P.id=e.in,n.P.run(0,[0,mf],3.4),n.P.idle=km,n.P.faceH=0,o=[{t:0,at:Om([5.5,1.7,-6],0,a,e=>{let t=_m([-1.6,mf-8],[0,mf],hm(e*3.2,0,8.1));return{l:[t[0],1.28,t[1]],w:3.6}},.2)}];else if(e.kind===`ph`){let n=Jm(t,e.in),r=n.mirror?1:-1;n.start=[r*4.5,4.3],n.ways=[{t:0,p:n.start}],n.bat=!1,n.carry=!0,n.idle=km;let s=Cm.shiftOf(hp,0),c=[r*(.98-s[1]),.04-s[0]],l=n.run(0,c,2.1);n.act({clip:hp,t0:Math.min(2.6,l-.2),t1:99,from:0,rate:0,in:.5,face:n.faceH,bat:!0,edit:(e,t)=>{e.set(_p(t)),vp(e,-s[0],-s[1])}}),i.push(n),o=[{t:0,at:Om([r*-2.6,1.5,-7.5],0,a,e=>{let t=th(n,e);return{l:[t[0],1.2,t[1]],w:3.3}},.2)}]}else{let t=e.in,r=e.after.indexOf(t),s=e.kind===`pr`&&r>=0?jm[r+1]:Object.values(n).find(e=>e.id===t)?.start??[0,-20],c=[s[0]*.45,2.4,s[1]*.45+2],l=i.find(e=>e.id===t);l&&(l.ways=[{t:0,p:[s[0]*.8,s[1]*.8+3]}],l.start=l.ways[0].p,l.run(0,s,3.6),l.idle=km,l.face=()=>[0,0]),o=[{t:0,at:Om(c,0,a,e=>{let t=l?th(l,e):s;return{l:[t[0],1.1,t[1]],w:4.4}},.25)}]}return Zm({dur:a,actors:i,ball:r,shots:o,sounds:[{t:.4,k:`applause`,v:.35}],hit:9e9,result:.35,crowd:()=>.34})}var lh=new Float64Array(1),uh=new Int32Array(lh.buffer);function dh(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)lh[0]=u[e+t],n^=uh[0]^uh[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,fh(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>fh(e,y,b));return x.setIndex(v>65535?new xr(_.buffer,1):new br(_,1)),x}function fh(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var ph=new URL(`hero-DwWMJMU3.bin`,import.meta.url).href,mh=new URL(`hero-face-DUSOyl2b.webp`,import.meta.url).href,hh=new URL(`view-dusk-X04FUMHy.webp`,import.meta.url).href,gh=null;function _h(){return gh??=(async()=>{let e=new lo,[t,n,r]=await Promise.all([fetch(ph).then(e=>e.arrayBuffer()),e.loadAsync(mh),e.loadAsync(hh)]);n.colorSpace=r.colorSpace=Re,n.anisotropy=8;let i=new Uint32Array(t,0,1)[0],a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),o=4+i,s={},c=e=>{let t=o;return o+=e+(4-e%4)%4,t};for(let e of a.meshes){let n=new Ir,r=e.v,i=(e,t,r,i)=>n.setAttribute(e,new yr(t,r,i)),a=new Int16Array(t,c(r*8),r*4),o=new Float32Array(r*3);for(let e=0;e<r;e++)for(let t=0;t<3;t++)o[e*3+t]=a[e*4+t]/32767*2.5;i(`position`,o,3,!1),i(`normal`,new Int8Array(t,c(r*4),r*4),4,!0),i(`uv`,new Uint16Array(t,c(r*4),r*2),2,!0),i(`aCol`,new Uint8Array(t,c(r*4),r*4),4,!0),i(`aExt`,new Uint8Array(t,c(r*4),r*4),4,!0),i(`aAux`,new Int16Array(t,c(r*4),r*2),2,!0),i(`aSway`,new Uint8Array(t,c(r*4),r*4),4,!0);let l=c(e.i*e.w);n.setIndex(new yr(e.w===4?new Uint32Array(t,l,e.i):new Uint16Array(t,l,e.i),1)),n.computeBoundingSphere(),s[e.n]=n}return{geo:s,head:new G(...a.head),elbow:new G(...a.elbow),face:n,dusk:r}})()}var vh=`Georgia, "Times New Roman", "Noto Serif KR", serif`,yh=`"Arial Black", "Arial Narrow", Impact, sans-serif`;function bh(e,t,n,r){let i=2048,a=i/2,o=document.createElement(`canvas`);o.width=o.height=i;let s=o.getContext(`2d`),c=Hd(e.color),l=t?c.main:c.deep;s.fillStyle=t?`#f5f3ef`:`#a3a8b0`,s.fillRect(0,0,i,i);let u=(e,t=!1)=>t?a+a*(.5-e/8):a*(.5+e/8),d=e=>a-(e-2.3)/5.7*a,f=(e,t=!1)=>{s.beginPath(),e.forEach(([e,n],r)=>r?s.lineTo(u(e,t),d(n)):s.moveTo(u(e,t),d(n))),s.stroke()};s.strokeStyle=`rgba(70,62,66,.42)`,s.lineWidth=2.2,f([[.17,2.3],[.17,6.9]]),s.strokeStyle=`rgba(255,255,255,.5)`,f([[.15,2.3],[.15,6.9]]),s.strokeStyle=l,s.lineWidth=7.04,s.lineJoin=`round`;for(let e of[1,-1])s.beginPath(),s.moveTo(u(.37*e),d(2.3)),s.lineTo(u(.37*e),d(5.6)),s.bezierCurveTo(u(.37*e),d(6.5),u(.62*e),d(6.9),u(1.12*e),d(7.75)),s.stroke();for(let e=3.1;e<6.6;e+=.72){s.fillStyle=`rgba(60,50,50,.35)`,s.beginPath(),s.arc(u(0)+1.5,d(e)+2,6.6,0,7),s.fill(),s.fillStyle=`#f7f5f1`,s.beginPath(),s.arc(u(0),d(e),6,0,7),s.fill(),s.fillStyle=`rgba(90,80,80,.7)`;for(let[t,n]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])s.fillRect(u(0)+t-.6,d(e)+n-.6,1.2,1.2)}let p=(e,n,r,i,a,o,c,f,p)=>{s.save(),s.translate(u(n,f),d(r)),s.rotate(c),s.font=`${p?`italic `:``}900 ${i}px ${o}`;let m=s.measureText(e).width;return s.scale(Math.min(1.12,a/m),1),s.textAlign=`center`,s.textBaseline=`middle`,s.lineJoin=`round`,s.lineWidth=i*.2,s.strokeStyle=t?`#fbfaf7`:`#f2f3f5`,s.strokeText(e,0,0),s.lineWidth=i*.06,s.strokeStyle=s.fillStyle=l,s.strokeText(e,0,0),s.fillText(e,0,0),s.restore(),Math.min(a,m*1.12)},m=e.word.trim();if(m){let e=p(m,0,5.62,136,384,vh,-.1,!1,!0);s.save(),s.translate(u(0),d(5.62)),s.rotate(-.1),s.fillStyle=l,s.beginPath(),s.moveTo(-e*.4,62),s.bezierCurveTo(-e*.1,52,e*.2,54,e*.5,47),s.bezierCurveTo(e*.2,70,-e*.05,74,-e*.3,86),s.bezierCurveTo(-e*.36,80,-e*.38,72,-e*.4,62),s.fill(),s.restore()}p(String(n.no),.92,4.42,118,135.68,yh,-.03,!1,!1),p(String(n.no),0,4.7,250,294.4,yh,0,!0,!1),p(n.name,0,6.35,66,294.4,yh,0,!0,!1);let h=o;if(r){h=document.createElement(`canvas`),h.width=h.height=i;let e=h.getContext(`2d`);e.scale(-1,1),e.drawImage(o,0,0,a,i,-1024,0,a,i),e.drawImage(o,a,0,a,i,-2048,0,a,i)}let g=new da(h);return g.colorSpace=Re,g.anisotropy=16,g}function xh(){let e=new Uint8Array(262144),t=7,n=()=>((t=Math.imul(t^t>>>15,0x85ebca77)+0x9e3779b9|0)>>>0)/4294967296,r=e=>{let t=new Float32Array(65536),r=0;return e.forEach((e,i)=>{let a=Float32Array.from({length:e*e},n),o=1/(i+1.2);r+=o;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=r/256*e,s=n/256*e,c=Math.floor(i),l=Math.floor(s),u=i-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(t,n)=>a[(n+e)%e*e+(t+e)%e];t[n*256+r]+=o*(m(c,l)*(1-f)*(1-p)+m(c+1,l)*f*(1-p)+m(c,l+1)*(1-f)*p+m(c+1,l+1)*f*p)}}),t.map(e=>e/r)},a=[r([4,8,16,32]),r([32,64,128]),r([128,256])];for(let t=0;t<65536;t++){for(let n=0;n<3;n++)e[t*4+n]=Math.max(0,Math.min(255,(a[n][t]-.5)*380+128));e[t*4+3]=255}let o=new Gi(e,256,256);return o.wrapS=o.wrapT=i,o.magFilter=u,o.minFilter=f,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Sh=[`#ffffff`,`#f0dccb`,`#d9b79c`,`#8d6248`],Ch=`
attribute vec4 aCol, aExt, aSway; attribute vec2 aAux; uniform vec4 uSway; uniform vec3 uHead, uElbow; varying vec4 vCol, vExt; varying vec2 vAux; varying vec3 vRest;
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); } mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }
vec3 sway(vec3 p) { p = mix(p, uHead + rotZ(uSway.y) * rotX(uSway.y * .6) * (p - uHead), aSway.y); p = mix(p, uElbow + rotX(uSway.z) * rotZ(uSway.z * .5) * (p - uElbow), aSway.z); vec3 h = vec3(0., 1.0, 0.); p = mix(p, h + rotX(uSway.x) * rotZ(uSway.x * .4) * (p - h), aSway.x * smoothstep(.95, 1.5, p.y)); p.y += uSway.w * aSway.x * .006; return p; }`;function wh(e,t,n){e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>`+Ch).replace(`#include <begin_vertex>`,`vRest = position; vCol = aCol; vExt = aExt; vAux = aAux * 10.; vec3 transformed = sway(position);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uNoise; uniform vec3 uTrim, uDeep, uDirtC, uSkin; uniform float uDirt; varying vec4 vCol, vExt; varying vec2 vAux; varying vec3 vRest;`).replace(`#include <map_fragment>`,`#include <map_fragment>
`+(n.color??``)+`
diffuseColor.rgb *= mix(.30, 1., smoothstep(.05, .97, vExt.r));`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = vExt.g;
`+(n.rough??``)).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+(n.normal??``)).replace(`#include <opaque_fragment>`,(n.end??``)+`
#include <opaque_fragment>`)};let r=JSON.stringify(n);return e.customProgramCacheKey=()=>r,e}var Th=(e,t)=>`{ vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float h0 = ${e}; vec2 dh = vec2(dFdx(h0), dFdy(h0)) * ${t}; vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float dt = dot(dpx, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dh.x * r1 + dh.y * r2)); }`,Eh=class{r;buf;o;cam=new wo(19.9,1.6,.4,900);bg=new zn;fg=new zn;rt;quad;flat=new To(-1,1,1,-1,0,1);post=new zn;sway={value:new Yt};trash=[];fan;time={value:0};rival;constructor(e,t,n,r,i,a){this.r=e,this.buf=n,this.o=a;let o=a.isHome?a.home:a.away,s=Hd(o.color),c=xh(),l=new K(s.main),u=new K(s.deep),d=a.lefty?-1:1;this.trash.push(c);let f={uSway:this.sway,uHead:{value:t.head},uElbow:{value:t.elbow},uNoise:{value:c},uTrim:{value:l},uDeep:{value:u},uDirt:{value:1},uSkin:{value:new K(Sh[a.who.skin]??`#ffffff`)},uDirtC:{value:new K(`#835437`)}},p=new jn;p.scale.x=-d;let m=(e,n,r=!0)=>{let i=new q(t.geo[e],n);return i.castShadow=r,i.receiveShadow=!0,i.frustumCulled=!1,p.add(i),this.trash.push(n),i},h=bh(o,a.isHome,a.who,!a.lefty);this.trash.push(h);let g=`float n1 = texture2D(uNoise, vRest.xy * 1.3 + vRest.z * .7).r, n2 = texture2D(uNoise, vRest.xy * vec2(3.2, 5.1) + vRest.z).g, n3 = texture2D(uNoise, vRest.xy * 9. + vRest.z * 5.).b;`,_=`{ diffuseColor.rgb *= .965 + .07 * texture2D(uNoise, vRest.xy * 6. + vRest.z * 4.).r; }`,v=wh(new Na({map:h,side:2}),f,{color:`${_}\n{ float st = max(1. - smoothstep(.020, .026, abs(vAux.x - .535)), 1. - smoothstep(.020, .026, abs(vAux.x - .465))); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, st * step(.3, vAux.x));\n${g} float w = smoothstep(1.34, 1.08, vRest.y) * .8 + .05; float a = smoothstep(.72, 1.10, n1 * .72 + n2 * .25 + w * .42) * .55; diffuseColor.rgb = mix(diffuseColor.rgb, uDirtC * (.8 + .5 * n2), a * uDirt); }`,normal:Th(`texture2D(uNoise, vMapUv * 30.).b + .6 * texture2D(uNoise, vMapUv * 9.).g`,`.0004`),rough:`roughnessFactor = .86;`}),y=wh(new Na({map:h,side:2}),f,{color:`${_}\n{ float aa = fwidth(vAux.x) + .004; float st = (1. - smoothstep(.075 - aa, .075 + aa, abs(vAux.x))); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, st);\n${g} float kneeL = exp(-pow(length((vRest - vec3(.38, .56, .22)) * vec3(4.6, 3.2, 3.)), 2.)), thighR = exp(-pow(length((vRest - vec3(-.20, .80, .10)) * vec3(5.5, 3.3, 3.)), 2.)), shinR = exp(-pow(length((vRest - vec3(-.33, .50, .10)) * vec3(5.5, 4.2, 3.)), 2.)), hipL = exp(-pow(length((vRest - vec3(.22, .74, .15)) * vec3(6., 5., 3.)), 2.)); float w = max(max(thighR * 1.05, shinR * 1.05), max(kneeL * .8, hipL * .6)); float s1 = smoothstep(.36, 1.0, w * .95 + (n1 - .5) * .75 + (n2 - .5) * .30); float a = s1 * .74 + smoothstep(.80, .95, n2) * smoothstep(.25, .7, w) * .10 + smoothstep(.75, 1., n1) * .07; diffuseColor.rgb = mix(diffuseColor.rgb, uDirtC * (.72 + .55 * n2), min(a, .86) * uDirt); }`,normal:Th(`texture2D(uNoise, vRest.xy * 21. + vRest.z * 13.).b + .6 * texture2D(uNoise, vRest.xy * 7.).g`,`.0004`),rough:`roughnessFactor = .84;`}),x=wh(new Na({side:2}),f,{color:`{ float kd = floor(vCol.a * 8. + .5); diffuseColor.rgb = vCol.rgb * vCol.rgb; if (kd > .5 && kd < 1.5) diffuseColor.rgb = uTrim; else if (kd > 1.5 && kd < 2.5) diffuseColor.rgb = uDeep * .62; else if (kd > 2.5 && kd < 3.5) diffuseColor.rgb = uDeep; else if (kd > 3.5 && kd < 4.5) diffuseColor.rgb = vec3(.74, .72, .69); if (kd > 4.5 && kd < 5.5) { float z = vAux.x, y = vAux.y, x = vCol.r * 2. - 1., e = .012; vec3 up = vec3(.018, .020, .026); float sl = abs(z - .52 - .9 * abs(y - .62)); up = mix(up, uTrim, (1. - smoothstep(.085, .085 + e, sl)) * smoothstep(.34, .36, y) * smoothstep(.95, .90, y)); up = mix(up, vec3(.42), smoothstep(-.28, -.30, z) * smoothstep(.34, .36, y) * smoothstep(.66, .64, y)); float top = smoothstep(.24, .20, abs(x)) * step(.55, z) * step(z, 1.62) * step(.55, y); up = mix(up, vec3(.05), top); up = mix(up, vec3(.70), top * smoothstep(.55, .75, sin(z * 34. + abs(x) * 5.))); up *= 1. + .5 * smoothstep(1.75, 1.78, z); diffuseColor.rgb = mix(up, vec3(.60, .59, .57), smoothstep(.30, .28, y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.03), smoothstep(.10, .08, y)); ${g} diffuseColor.rgb = mix(diffuseColor.rgb, uDirtC * .8, smoothstep(.62, 1.0, n1 * .5 + n2 * .3 + smoothstep(.9, .0, y) * .38) * .55); } else if (kd > 5.5 && kd < 6.5) { float e = .02, bk = vCol.r * 2. - 1.; diffuseColor.rgb = vec3(.72, .715, .70); float pc = smoothstep(.10, .16, bk) * smoothstep(.26, .28, vAux.x) * smoothstep(1.02, 1.0, vAux.x) * smoothstep(.44, .42, abs(vAux.y)); float ln = 1. - smoothstep(.0, .03, abs(abs(vAux.y) - .16) - .01); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * (1. - .35 * ln), pc); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, smoothstep(-.17, -.16, vAux.x) * smoothstep(-.01, -.02, vAux.x)); } else if (kd > 6.5) diffuseColor.rgb = vCol.rgb * vCol.rgb * uSkin; }`,normal:`if (vCol.a < .84) `+Th(`texture2D(uNoise, vRest.xy * 26. + vRest.z * 19.).b`,`.0003`)}),S=wh(new Pa({side:2,clearcoat:1,clearcoatRoughness:.06}),f,{color:`diffuseColor.rgb = uTrim * 1.1;`});m(`head`,wh(new mi({map:t.face}),f,{color:`diffuseColor.rgb *= 2. * mix(vec3(1.), uSkin, vCol.r);`})),m(`shirt`,v),m(`pants`,y),m(`misc`,x),m(`gloss`,S),o.word.trim()&&m(`badge`,this.badge(o.word.trim()[0],f,!a.lefty),!1),m(`base`,wh(new Na,f,{color:`diffuseColor.rgb = vec3(.80, .78, .74); { ${g} float up = smoothstep(.055, .09, vRest.y); float a = smoothstep(.40, .82, n1 * .75 + n2 * .35 + (1. - up) * .30) * .72 + smoothstep(.62, .8, n3) * .35; diffuseColor.rgb = mix(diffuseColor.rgb, uDirtC * (.7 + .6 * n2), min(a, .9)); }`,normal:Th(`texture2D(uNoise, (vRest.xz + vRest.y * vec2(.7, .4)) * 9.).g`,`.0010`)})),this.fg.add(p);let C=e=>{let t=new Na({roughness:1,transparent:e});return t.customProgramCacheKey=()=>`ground`+e,t.onBeforeCompile=t=>{Object.assign(t.uniforms,f),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace(`#include <map_fragment>`,`float n1 = texture2D(uNoise, vW.xz * .23).r, n2 = texture2D(uNoise, vW.xz * 1.1).g, n3 = texture2D(uNoise, vW.xz * 3.7).b; vec3 soil = mix(vec3(.120, .046, .027), vec3(.265, .112, .064), n2 * .8 + n1 * .3) * (.55 + .75 * n3);
float edge = vW.z + 3.55 + (n2 - .5) * .22 + vW.x * vW.x * .010; float band = smoothstep(-.35, .35, sin((vW.z + 3.) * .92)); vec3 turf = mix(vec3(.024, .070, .008), vec3(.052, .130, .014), band) * (.45 + 1.1 * n2) * (.80 + .4 * n1); float far = smoothstep(-62., -66., vW.z); diffuseColor.rgb = mix(turf, soil, max(smoothstep(-.06, .06, edge), far));${e?`diffuseColor.a = smoothstep(-2.3, -.9, vW.z);`:``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+Th(`n3 + n2 * 1.4`,e?`.010`:`.004`))},this.trash.push(t),t},w=new q(new xa(240,100),C(!1));w.rotation.x=-Math.PI/2,w.position.set(0,0,-44),this.bg.add(w),this.trash.push(w.geometry);let T=new xa(7,4.6,a.low?140:280,a.low?90:184);T.rotateX(-Math.PI/2);{let e=T.getAttribute(`position`),t=c.image.data,n=(e,n,r)=>t[((Math.round(n)%256+256)%256*256+(Math.round(e)%256+256)%256)*4+r]/255;for(let t=0;t<e.count;t++){let r=e.getX(t),i=e.getZ(t)+.05;e.setY(t,(n(r*33,i*33,1)-.5)*.034+(n(r*19+40,i*19,0)-.5)*.022-.008)}T.computeVertexNormals()}let E=new q(T,C(!0));E.position.z=.05,E.receiveShadow=!0,this.fg.add(E),this.trash.push(T);let D=new ya(1,1);D.deleteAttribute(`uv`),D.deleteAttribute(`normal`),D=dh(D,.001);{let e=D.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t),a=1+.42*Math.sin(n*5.1+r*3.7)*Math.cos(i*4.3+n);e.setXYZ(t,n*a,r*a*.55,i*a)}D.computeVertexNormals()}let O=11,k=()=>((O=Math.imul(O^O>>>15,0x85ebca77)+0x9e3779b9|0)>>>0)/4294967296,A=a.low?1500:9e3,ee=new Na({roughness:1}),j=new ra(D,ee,A),M=new en,N=new At,te=new K;for(let e=0;e<A;e++){let t=1.6-k()**.8*2.9,n=.0018+k()**6*.0075;N.setFromEuler(new dn(k()*6,k()*6,k()*6)),M.compose(new G((k()-.5)*5.6,-.002,t),N,new G(n,n,n)),j.setMatrixAt(e,M);let r=.75+k()*.7;j.setColorAt(e,te.setRGB(.21*r,.088*r,.05*r))}j.castShadow=!a.low,j.receiveShadow=!0,j.frustumCulled=!1,this.fg.add(j),this.trash.push(D,ee),this.back(a,t,r,n);for(let e of[this.fg,this.bg]){e.environment=i,e.environmentIntensity=e===this.fg?.55:.34,e.add(new fo(`#c9b6dc`,`#5a3a2c`,e===this.fg?.42:.3));let t=new Do(`#fff3e6`,2.9),n=new Do(`#e8ecff`,2.6),r=new Do(`#ffd2c8`,1.2);if(t.position.set(-1.8,6.4,8.4),n.position.set(4.5,5,-6),r.position.set(-6,4,-5),e.add(t,n,r,t.target),t.target.position.set(0,1,0),e===this.fg){t.castShadow=!0,t.shadow.mapSize.set(a.low?1024:2048,a.low?1024:2048);let e=t.shadow.camera;e.left=e.bottom=-1.7,e.right=e.top=1.7,e.near=4,e.far=18,t.shadow.normalBias=.022,t.shadow.bias=-8e-4,t.shadow.radius=3}}this.rt=new Zt(8,8,{type:b,samples:a.low?0:4,depthTexture:new fa(8,8)});let P=new ja({depthTest:!1,depthWrite:!1,uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uPx:{value:new W},uNF:{value:new W(.4,900)},uK:{value:1}},defines:{TAPS:a.low?20:56},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D tC, tD; uniform vec2 uPx, uNF; uniform float uK; varying vec2 vUv;
float dist(vec2 p) { float z = texture2D(tD, p).x * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)); }
float coc(float d) { return clamp(1. - 6.6 / d, 0., 1.) * uK; }
void main() { float d0 = dist(vUv), r0 = coc(d0); vec3 s = vec3(0.); float w = 0.; for (int i = 0; i < TAPS; i++) { float f = (float(i) + .5) / float(TAPS), a = float(i) * 2.39996 + fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) * .9; vec2 o = vec2(cos(a), sin(a)) * sqrt(f), p = vUv + o * r0 * uPx; float d = dist(p), r = coc(d), k = (d > d0 - 1. - d0 * .1 ? 1. : smoothstep(0., 1., r / max(r0, .01))); vec3 c = min(texture2D(tC, p).rgb, vec3(9.)); k *= 1. + min(dot(c, vec3(.4)), 4.) * .5; s += c * k; w += k; } gl_FragColor = vec4(s / max(w, .001), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.quad=new q(new xa(2,2),P),this.quad.frustumCulled=!1,this.post.add(this.quad),this.trash.push(P,this.quad.geometry,this.rt)}badge(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.font=`italic 900 104px ${vh}`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`#f4f2ec`,n&&(i.translate(128,0),i.scale(-1,1)),i.fillText(e,62,70);let a=new da(r);return a.colorSpace=Re,a.anisotropy=8,this.trash.push(a),wh(new Na({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),t,{})}back(e,t,n,r){let i=this.bg,a=e=>(this.trash.push(e),e),o=(e,t,n,r,o,s,c)=>{let l=new q(a(new ha(e,t,n)),c);return l.position.set(r,o,s),i.add(l),l},s=new q(a(new Sa(800,32,16)),a(new ja({side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vD; void main() { vec3 d = normalize(vD); float h = d.y / max(.2, -d.z), x = d.x / max(.2, -d.z); vec3 c = mix(vec3(1.10, .46, .44), vec3(.86, .34, .50), smoothstep(.03, .09, h)); c = mix(c, vec3(.37, .25, .56), smoothstep(.075, .16, h)); c = mix(c, vec3(.16, .19, .52), smoothstep(.13, .25, h)); c *= 1. + .16 * smoothstep(.1, -.35, x); c += vec3(.10, .03, .05) * smoothstep(.5, 1., sin(x * 9. + h * 60. + sin(x * 23.) * .7)) * smoothstep(.05, .12, h) * (1. - smoothstep(.15, .24, h)); gl_FragColor = vec4(c, 1.); }`})));s.renderOrder=-3,i.add(s);let c=new q(a(new xa(840,157.5)),a(new mi({map:t.dusk,transparent:!0,depthWrite:!1})));c.position.set(0,107.55,-694),c.material.color.setScalar(1.15),c.material.customProgramCacheKey=()=>`dusk`,c.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ float l = smoothstep(.55, .95, max(diffuseColor.r, diffuseColor.b)); diffuseColor.rgb = mix(mix(diffuseColor.rgb * vec3(.62, .72, 1.08), vec3(.52, .26, .44), .08 + .24 * smoothstep(.55, .0, vMapUv.y)), diffuseColor.rgb * vec3(2.3, 2.0, 1.7), l); }`)},c.renderOrder=-2,i.add(c);let l=a(new Na({color:`#1a5040`,roughness:.75})),u=a(new Na({color:`#8f9bb0`,roughness:.5})),d=a(new Na({color:`#1b3f9a`,roughness:.7})),f=a(new Na({color:`#3a4156`,roughness:1}));o(170,3.9,.6,0,1.95,-71,l),o(170,.12,.7,0,3.95,-71,a(new Na({color:`#d8c24a`})));for(let e=0;e<3;e++)o(170,.05,.05,0,4.35+e*.35,-71.6,u);let p=a(new xa(1.2,2.45));p.translate(0,1.15,0);let m=new Float32Array(3776),h=5,g=()=>((h=Math.imul(h^h>>>15,0x85ebca77)+0x9e3779b9|0)>>>0)/4294967296,_=a(new ja({transparent:!1,uniforms:{t:{value:n},uT:this.time},vertexShader:`attribute vec4 aI; varying vec2 vUv; varying float vL; uniform float uT; void main() { float k = step(.35, fract(aI.z * 7.7)); vUv = vec2((aI.x + uv.x) / 16., (4. - aI.y + uv.y) / 5.); vL = .55 + .6 * aI.w; vec3 p = position; p.y += max(0., sin(uT * 6. + aI.z * 40.)) * .10 * k; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(p, 1.); }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vL; void main() { vec4 c = texture2D(t, vUv); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb * vec3(.74, .72, .86) * vL, 1.); }`})),v=this.fan=new ra(p,_,944),y=new en,b=0;for(let e=0;e<8;e++){let t=3.2+e*.62,n=-72.2-e*.95;o(170,.62,1,0,t-.31,n,f),o(170,.5,.12,0,t+.45,n-.3,d);for(let e=0;e<118;e++)g()<.27||(y.makeTranslation((e-59+.5)*.62+(g()-.5)*.2,t-.1,n+.12),v.setMatrixAt(b,y),m.set([Math.floor(g()*16),g()<.6?2:1,g(),g()],b*4),b++)}v.count=b,p.setAttribute(`aI`,new Yi(m,4)),v.frustumCulled=!1,i.add(v),o(170,1.5,.4,0,8.36,-79.8,a(new Na({color:`#123c30`,roughness:.9})));let x=a(new Na({color:`#3f4560`,roughness:.6})),S=a(new mi({color:new K(9,9,9.4)})),C=a(new da((()=>{let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(235,225,255,.42)`),n.addColorStop(.6,`rgba(210,190,255,.10)`),n.addColorStop(1,`rgba(200,180,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),e})()));for(let e of[.18,-.52,.66]){let t=-190,n=e*196;for(let e of[-1,1])for(let r of[-1,1]){let i=o(.35,31,.35,n+e*1.3,15.5,t+r*1.3,x);i.rotation.z=e*.012}for(let e=3;e<31;e+=2.6){let t=o(.18,3.7,.18,n,e,-188.7,x);t.rotation.z=.79;let r=o(.18,3.7,.18,n,e,-188.7,x);r.rotation.z=-.79}o(8,5.6,.5,n,32.6,t,x);for(let e=0;e<6;e++)for(let t=0;t<4;t++)o(.95,.95,.3,n+(e-2.5)*1.28,30.7+t*1.28,-189.5,S);let r=new si(a(new qr({map:C,blending:2,transparent:!0,depthWrite:!1,opacity:.85})));r.position.set(n,32.6,-187),r.scale.setScalar(34),i.add(r)}let w=this.rival=new Id(`fielder`,a(ed(r,Gd(e.isHome?e.away:e.home,!e.isHome,e.rival))));w.root.set(2.35,0,-9.2),w.heading=Math.PI-.12,w.pose({hip:[0,.955,0],hipR:[0,.02,.03],chestR:[.05,.06,-.03],headR:[.25,.1,0],lh:{p:[.33,.84,.1],pole:[.8,-.2,-.6]},rh:{p:[-.33,.82,.02],pole:[-.8,-.2,-.6]},lhO:{d:[.1,-1,.15],n:[-1,0,.2]},rhO:{d:[-.1,-1,.1],n:[1,0,.2]},lf:{p:[.16,.1,.03],yaw:.25,pitch:0},rf:{p:[-.17,.1,-.04],yaw:-.3,pitch:0},lc:.5,rc:.5}),i.add(w.mesh);let T=new q(a(new ga(.62,24)),a(new mi({color:`#04070a`,transparent:!0,opacity:.45,depthWrite:!1})));T.rotation.x=-Math.PI/2,T.scale.set(1.2,.8,1),T.position.set(2.35,.02,-9.2),i.add(T)}render(e,t,n,r,i){let a=Math.sin(e*.16)*.1,o=this.cam;this.sway.value.set(Math.sin(e*1.3)*.006,Math.sin(e*.9+1)*.02,Math.sin(e*2.1)*.035,Math.sin(e*1.3)),this.time.value=e;let s=t/n;o.fov=21.6*(n/Math.max(120,n-i.bottom))**.55*Math.min(1.75,Math.max(1,.82/s)),o.aspect=s,o.position.set(.12+a,.8,6),o.lookAt(.12+a*.4,.8,0),i.right+i.bottom>1?o.setViewOffset(t,n,i.right/2,i.bottom/2-n*.083,t,n):o.setViewOffset(t,n,0,-n*.083,t,n),o.updateProjectionMatrix(),o.updateMatrixWorld();let c=Math.round(t*r),l=Math.round(n*r);(this.rt.width!==c||this.rt.height!==l)&&this.rt.setSize(c,l);let u=this.quad.material.uniforms,d=.0062;u.uPx.value.set(d*l/c,d);let f=this.r,p=f.autoClear;f.autoClear=!0,f.setRenderTarget(this.rt),f.render(this.bg,o),f.setRenderTarget(null),f.render(this.post,this.flat),f.autoClear=!1,f.clearDepth(),f.render(this.fg,o),f.autoClear=p}setRival(e){if(e.id===this.o.rival.id)return;let t=this.o,n=ed(this.buf,Gd(t.isHome?t.away:t.home,!t.isHome,e));t.rival=e,this.rival.mesh.material=n,this.trash.push(n)}async warm(e){let t=this.r,n=new Set;t.setRenderTarget(this.rt);let r=t.compileAsync(this.bg,this.cam);t.setRenderTarget(null);let i=t.compileAsync(this.fg,this.cam),a=t.compileAsync(this.post,this.flat);await Promise.all([r,i,a]);for(let e of[this.bg,this.fg])e.traverse(e=>{let t=e.material;for(let e of[].concat(t??[]))for(let t of Object.values(e))t instanceof Jt&&!t.isRenderTargetTexture&&n.add(t)});for(let r of n){if(await e(),this.gone)return;t.initTexture(r)}}gone=!1;dispose(){this.gone=!0;for(let e of this.trash)e.dispose();this.fan.dispose(),this.rival.mesh.skeleton.dispose()}},Dh=.037,Oh=72,kh=new en,Ah=new K;function jh(){let e=new xa(1,1);e.rotateX(-Math.PI/2);let t=new ra(e,new ja({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 vP; varying float vK; void main() { vP = uv * 2. - 1.; vK = instanceColor.r; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; varying float vK; void main() { float a = 1. - smoothstep(.15, 1., length(vP)), c = 1. - smoothstep(.2, .72, length(vP)); gl_FragColor = vec4(.03, .025, .02, min(.88, a * .58 + c * .38) * vK); }`}),Oh);return t.setColorAt(0,Ah.setScalar(1)),t.frustumCulled=!1,t.count=0,t.renderOrder=1,t}var Mh=class{o;r;scene=new zn;cam=new wo(30,1.6,1,1600);st;bodies=new Map;mats=new Map;used=new Set;play=null;ball;rim;blobs;trail;trailPos;buf;drop=null;dropMesh;hero=null;stage=null;heroData=null;topBatting=!0;h=720;hh=720;noise=0;crowdLevel=.3;lastT=0;low;disposed=!1;fans=null;env=null;w=1280;inset={right:0,bottom:0};want={right:0,bottom:0};constructor(e,t){this.o=t,this.low=!!t.low,this.r=new uu({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.toneMapping=4,this.r.toneMappingExposure=.78,this.ball=new q(new Sa(1,16,12),new Na({color:`#ffffff`,emissive:`#8a8a86`,roughness:.6})),this.ball.castShadow=!0,this.rim=new q(this.ball.geometry,new mi({color:`#1b2030`,transparent:!0,opacity:.8,side:1,depthWrite:!1})),this.blobs=jh(),this.scene.add(this.rim,this.blobs),this.trailPos=new Float32Array(84);let n=new Ir;n.setAttribute(`position`,new yr(this.trailPos,3));let r=new Float32Array(28);for(let e=0;e<14;e++)r[e*2]=r[e*2+1]=1-e/13;n.setAttribute(`a`,new yr(r,1));let i=[];for(let e=0;e<13;e++)i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);n.setIndex(i),this.trail=new q(n,new ja({transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute float a; varying float vA; void main() { vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float vA; void main() { gl_FragColor = vec4(1., 1., .96, vA * vA * .42); }`})),this.trail.frustumCulled=!1,this.dropMesh=zd(),this.dropMesh.visible=!1,this.scene.add(this.ball,this.trail,this.dropMesh)}async load(){let[e,t]=await Promise.all([Wu(),jf(this.o.park,this.o.home.color,this.o.away.color,this.low,this.o.feet)]);if(this.disposed){t.dispose();return}this.buf=e,this.st=t,this.scene.add(t.group),this.fans=af(this.r,e,this.o.home.color),t.fans(this.fans);let n=new Ts(this.r),r=Nf(this.o.park.roof===`dome`);this.env=n.fromScene(r,.02),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.55,n.dispose(),r.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()})}get ready(){return!!this.st}async preloadHero(e,t,n,r){let i=`${e}|${t}|${n}`;if(this.low||this.stage?.key===i||!this.fans||!this.env)return;let a=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)));try{let o=await(this.heroData??=_h());if(await a(),this.disposed||this.stage?.key===i)return;this.stage&&(this.hero===this.stage.scene&&(this.hero=null),this.stage.scene.dispose());let s=new Eh(this.r,o,this.buf,this.fans,this.env.texture,{home:this.o.home,away:this.o.away,isHome:!n,who:this.o.who(e),rival:this.o.who(r),lefty:t,low:this.low}),c={key:i,ready:!1,scene:s};if(this.stage=c,await a(),this.stage!==c||(await s.warm(a),await a(),this.disposed||this.stage!==c))return;s.render(0,this.w,this.hh,this.h/this.hh,this.inset),c.ready=!0}catch{}}setBoard(e){this.st.setBoard(e)}cover(e,t,n=!1){this.want={right:e,bottom:t},n&&(this.inset={...this.want})}easeInset(){let e=this.inset,t=this.want;return e.right+=(t.right-e.right)*.14,e.bottom+=(t.bottom-e.bottom)*.14,e}resize(e,t,n){this.w=e,this.hh=t,this.h=t*n,this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.hero?this.hero.render(this.lastT,e,t,n,this.inset):this.play&&this.st&&(this.cam.updateProjectionMatrix(),this.r.render(this.scene,this.cam))}material(e,t,n=0){let r=e+(t?`h`:`a`)+n,i=this.mats.get(r);return i||(i=ed(this.buf,e[0]===`#`?qd(e.slice(1)):{...Gd(t?this.o.home:this.o.away,t,this.o.who(e)),lead:n}),this.mats.set(r,i)),i}body(e){let t=e.key[0]===`U`,n=e.key[0]===`X`,r=n||e.key[0]===`B`||e.key[0]===`R`&&e.key!==`RF`,i=t?!0:r!==this.topBatting,a=t?e.key===`UH`?`umpire`:`baseump`:n?`coach`:r?`batter`:e.key===`C`?`catcher`:e.key===`1B`?e.mirror?`firstL`:`first`:e.mirror?`fielderL`:`fielder`,o=`${e.key}|${e.id}|${a}|${i}|${e.mirror}`,s=this.bodies.get(o);if(!s){let c=new Id(a,this.material(t?`#`+e.key:e.id,i,r&&!n?e.mirror?-1:1:0));c.scale=t?{UH:1,U1:.985,U2:.955,U3:1.01}[e.key]:this.o.who(e.id).scale;let l=r&&!n?zd():null;l&&(c.bat=l,this.scene.add(l)),this.scene.add(c.mesh),s={rig:c,bat:l,key:o},this.bodies.set(o,s)}return this.used.add(o),s}setPlay(e,t){this.play=e,this.topBatting=t,this.used.clear(),this.hero=null,e.hero&&this.stage?.ready&&this.stage.key===`${e.hero.id}|${e.hero.lefty}|${t}`&&(this.hero=this.stage.scene,this.hero.setRival(this.o.who(e.hero.rival)));for(let t of e.actors)this.body(t);for(let[e,t]of this.bodies)this.used.has(e)||(this.scene.remove(t.rig.mesh),t.rig.mesh.skeleton.dispose(),t.bat&&(this.scene.remove(t.bat),t.bat.geometry.dispose(),t.bat.material.dispose()),this.bodies.delete(e));if(this.drop=null,this.dropMesh.visible=!1,this.lastT=0,this.blobs.count=0,e.batDrop){let t=e.actors.find(t=>t.key===e.batDrop.key),n=e.batDrop.t,r=this.poseActor(t,n-1/60).clone(),i=this.poseActor(t,n),a=new G,o=new At,s=new G,c=new G,l=new At;r.decompose(c,l,s),i.decompose(a,o,s);let u=o.clone().multiply(l.invert()),d=2*Math.acos(Math.min(1,Math.abs(u.w))),f=new G(u.x,u.y,u.z).multiplyScalar(u.w<0?-1:1);f.lengthSq()<1e-8&&f.set(1,0,0),f.normalize(),this.drop={t:n,m:this.dropMesh,p:a,q:o,v:a.clone().sub(c).multiplyScalar(60).clampLength(0,2.2),ax:f,w:Math.min(d*60,4)}}}alone=!1;poseActor(e,t){let n=e.frame(t),{rig:r}=this.body(e);return this.alone=!0,this.place(r,e,n),this.alone=!1,r.bat?.matrix??new en}now=0;place(e,t,n){e.root.set(n.x,n.y,n.z),e.heading=n.h;let r=dp(n.vec,{bat:n.bat,glove:n.glove,mirror:t.mirror}),i=Math.sin(n.h),a=Math.cos(n.h),o=e.scale,s=0;for(let e of[r.lf,r.rf]){let t=n.x+(e.p[0]*a+e.p[2]*i)*o,r=n.z+(e.p[2]*a-e.p[0]*i)*o,c=bf(t,r),l=c-n.y;e.p[1]+=l,s+=l/2;let u=yf(t,r);u>0&&(e.p[1]=Math.max(e.p[1],l+u/o+.1));let d=e.p[1]*o+n.y-c-.096,f=this.blobs.count;if(f>=Oh||d>.5)continue;let p=1+d*1.6,m=Math.cos(n.h+e.yaw),h=Math.sin(n.h+e.yaw);kh.set(m*.38*p,0,h*.6*p,t+h*.09,0,1,0,c+.012,-h*.38*p,0,m*.6*p,r+m*.09,0,0,0,1),this.blobs.setMatrixAt(f,kh),this.blobs.setColorAt(f,Ah.setScalar(Math.max(0,1-d*2))),this.blobs.count=f+1}r.hip[1]+=s,e.shut=t.shut(this.now),e.clock=this.alone?NaN:this.now,e.pose(r);let c=e.mesh.material.userData.u,l=t.mood(this.lastT),u=0;for(let e of t.key)u=(u*31+e.charCodeAt(0))%97;c.uExpr.value.set(l[0]+.1*(1-l[0])*Math.max(0,Math.sin(this.now*.55+u)),Math.max(l[1]*(.35+.65*Math.abs(Math.sin(this.now*.4+u*1.7))),1.25*t.strain(this.lastT))),c.uDirt.value=l[2]}ballAt(e,t){let n=this.play.ball.at(e);if(n.p)return t.set(...n.p),!0;if(!n.held)return!1;let r=this.play.actors.find(e=>e.key===n.held.key);if(!r)return!1;let{rig:i}=this.body(r),a=n.held.hand===`glove`,o=a!==r.mirror;return i.inHand(o?`L`:`R`,...a?[.135,.02,.04]:[.125,.012,.036],t),!a||e>this.play.hit||!0}render(e,t=e){let n=this.play;if(!n||!this.st)return;if(this.hero){this.easeInset(),this.lastT=e,this.hero.render(e,this.w,this.hh,this.h/this.hh,this.inset);return}this.blobs.count=0;let r=this.now=Math.max(0,Math.min(e,n.dur));for(let e of n.actors){let t=e.frame(r),{rig:i,bat:a}=this.body(e);i.mesh.visible=t.visible,a&&(a.visible=t.visible&&t.bat&&!(this.drop&&e.key===n.batDrop.key&&r>=this.drop.t)),t.visible&&this.place(i,e,t)}this.blobs.instanceMatrix.needsUpdate=!0,this.blobs.instanceColor&&(this.blobs.instanceColor.needsUpdate=!0);let i=n.cam(r);if(i.near===Dm.near&&this.cam.aspect<.8){let e=.27;i={...i,p:[i.p[0],i.p[1]*(1-e*.55),i.p[2]-(i.p[2]-i.l[2])*e],near:1.5}}this.cam.position.set(...i.p),this.cam.up.set(0,1,0),this.cam.lookAt(...i.l);let a=this.easeInset(),o=(this.hh/Math.max(120,this.hh-a.bottom))**.55;this.cam.fov=i.fov*o*Math.min(1.75,Math.max(1,(i.fov<4?1.17:1)/this.cam.aspect)),a.right+a.bottom>1?this.cam.setViewOffset(this.w,this.hh,a.right/2,a.bottom/2,this.w,this.hh):this.cam.view&&this.cam.clearViewOffset();let s=Math.hypot(i.p[0]-i.l[0],i.p[1]-i.l[1],i.p[2]-i.l[2]);this.cam.near=i.near??Math.max(.3,Math.min(40,s*.3)),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.st.backstop.visible=!(i.p[2]>19);let c=this.ball.position,l=e=>2*Math.tan(this.cam.fov*Math.PI/360)*e.distanceTo(this.cam.position)/this.h,u=this.ballAt(r,c);this.ball.visible=u;let d=!!n.ball.at(r).p;u&&this.ball.scale.setScalar(Math.max(Dh,d?l(c)*this.h*(r>n.hit?.005+.0014*kt.smoothstep(c.y,6,16)+(n.big?.0036*Math.min(1,(r-n.hit)/.6):0):.0036):0)),this.rim.visible=u&&d&&r>n.hit,this.rim.position.copy(c),this.rim.scale.copy(this.ball.scale).multiplyScalar(1.4),this.trail.visible=d&&u,this.trail.visible&&this.drawTrail(r,this.ball.scale.x),this.drop&&this.drawDrop(r);let f=this.st.sun,p=Math.max(6,Math.min(70,Math.tan(i.fov*Math.PI/360)*s*Math.max(1.2,this.cam.aspect)*1.35)),m=f.shadow.camera,h=Math.round(i.l[0]/2)*2,g=Math.round(i.l[2]/2)*2;f.position.set(h+gf[0],gf[1],g+gf[2]),f.target.position.set(h,0,g),f.target.updateMatrixWorld(),Math.abs(m.right-p)>p*.1&&(m.left=m.bottom=-p,m.right=m.top=p,m.near=20,m.far=220,m.updateProjectionMatrix());let _=Math.min(.1,Math.abs(r-this.lastT));this.lastT=r;let v=n.crowd(r);this.crowdLevel=_===0?v:this.crowdLevel+(v-this.crowdLevel)*(1-Math.exp(-_*4)),this.st.crowd.value=this.crowdLevel,this.st.cheer.value=n.away?-1:1,this.st.time.value=t,this.noise,this.r.render(this.scene,this.cam)}drawTrail(e,t){let n=this.trailPos.length/6,r=new G,i=new G,a=new G,o=new G,s=this.play.ball.segs.filter(t=>t.at&&e>=t.t0).pop(),c=[];for(let t=0;t<n;t++){let n=e-t*(e>this.play.hit?this.play.big?.034:.018:.0085);c.push(s?.at?s.at(Math.max(s.t0,Math.min(s.t1,n))):[0,0,0])}for(let e=0;e<n;e++){r.set(...c[e]),i.set(...c[Math.min(n-1,e+1)]);let s=c[Math.max(0,e-1)];a.set(s[0]-i.x,s[1]-i.y,s[2]-i.z),o.copy(this.cam.position).sub(r),a.cross(o),a.lengthSq()<1e-12?a.set(0,0,0):a.normalize().multiplyScalar(t*(1-e/n)*.7),this.trailPos.set([r.x+a.x,r.y+a.y,r.z+a.z,r.x-a.x,r.y-a.y,r.z-a.z],e*6)}this.trail.geometry.getAttribute(`position`).needsUpdate=!0}drawDrop(e){let t=this.drop,n=t.m;if(n.visible=e>=t.t&&e<(this.play.batDrop.until??1e9),!n.visible)return;let r=e-t.t,i=Math.min(r,.55),a=new At().setFromAxisAngle(t.ax,t.w*i).multiply(t.q),o=new G(0,1,0).applyQuaternion(a),s=new G(o.x<0?-.92:.92,.012,.39),c=kt.smoothstep(r,.12,.5),l=t.p.clone().addScaledVector(t.v,Math.min(r,.6)+Math.min(.3,Math.max(0,r-.6))*.4);o.lerp(s,c).normalize();let u=Math.min(0,o.y*.84),d=t.p.y+t.v.y*r-4.9*r*r,f=bf(l.x,l.z)+.034-u;d<f&&(d=f+Math.max(0,.05*Math.sin((r-.45)*14)*Math.exp(-(r-.45)*7))),l.y=d,n.position.copy(l),n.quaternion.setFromUnitVectors(new G(0,1,0),o)}spot(e){let t=this.play?.actors.find(t=>t.key===e);if(!t)return null;let{rig:n}=this.body(t);if(!n.mesh.visible)return null;let r=n.point(`head`,[0,.2,0]).project(this.cam);return Math.abs(r.x)>1.05||Math.abs(r.y)>1.05?null:{x:r.x/2+.5,y:.5-r.y/2}}dispose(){this.disposed=!0,this.stage?.scene.dispose(),this.stage=this.hero=null;for(let e of this.mats.values())e.userData.u.uDecal.value?.dispose(),e.dispose();this.st?.dispose(),this.fans?.dispose(),this.env?.dispose(),this.r.dispose(),this.r.forceContextLoss()}};export{Mh as MatchView,Wm as boxCam,Ym as buildPlay,qm as heroPlay,Gm as idlePlay,Km as momentPlay};