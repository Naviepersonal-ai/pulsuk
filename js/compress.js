var Compress=(()=>{var qa=Object.defineProperty;var Xc=Object.getOwnPropertyDescriptor;var Jc=Object.getOwnPropertyNames;var Kc=Object.prototype.hasOwnProperty;var OA=(i,e)=>{for(var t in e)qa(i,t,{get:e[t],enumerable:!0})},qc=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Jc(e))!Kc.call(i,s)&&s!==t&&qa(i,s,{get:()=>e[s],enumerable:!(n=Xc(e,s))||n.enumerable});return i};var Zc=i=>qc(qa({},"__esModule",{value:!0}),i);var rg={};OA(rg,{PLAID:()=>Nc,create:()=>sg});var dl=0,Io=1,fl=2;var xi=1,pl=2,Ki=3,ii=0,Yt=1,Xt=2,Tn=0,qi=1,Do=2,Ro=3,Po=4,ml=5;var vi=100,gl=101,xl=102,vl=103,Ml=104,wl=200,yl=201,El=202,Sl=203,_o=204,Lo=205,Cl=206,bl=207,Bl=208,Tl=209,Il=210,Dl=211,Rl=212,Pl=213,_l=214,Cr=0,br=1,Br=2,Oi=3,Tr=4,Ir=5,Dr=6,Rr=7,Uo=0,Ll=1,Ul=2,In=0,Fo=1,No=2,Oo=3,Qo=4,Go=5,Ho=6,Ds=7;var ko=300,Hn=301,si=302,Rs=303,Ps=304,Qi=1e3,En=1001,Pr=1002,At=1003,ea=1004;var zo=1005;var bt=1006,Fl=1007;var kn=1008;var Jt=1009,Vo=1010,Wo=1011,Zi=1012,ta=1013,xn=1014,Ot=1015,vn=1016,na=1017,ia=1018,Mi=1020,Yo=35902,Xo=35899,Jo=1021,Ko=1022,Kt=1023,Cn=1026,Dn=1027,sa=1028,ra=1029,ri=1030,aa=1031;var oa=1033,_s=33776,Ls=33777,Us=33778,Fs=33779,Aa=35840,la=35841,ca=35842,ha=35843,ua=36196,da=37492,fa=37496,pa=37488,ma=37489,Ns=37490,ga=37491,xa=37808,va=37809,Ma=37810,wa=37811,ya=37812,Ea=37813,Sa=37814,Ca=37815,ba=37816,Ba=37817,Ta=37818,Ia=37819,Da=37820,Ra=37821,Pa=36492,_a=36494,La=36495,Ua=36283,Fa=36284,Os=36285,Na=36286;var cs=2300,_r=2301,Er=2302,yo=2303,Eo=2400,So=2401,Co=2402;var Nl=3200;var Oa=0,Ol=1,zn="",Nt="srgb",hs="srgb-linear",us="linear",nt="srgb";var Sr=7680;var Ql=519,Gl=512,Hl=513,kl=514,qo=515,zl=516,Vl=517,Zo=518,jo=519,Wl=35044;var $o="300 es",on=2e3,Gi=2001;function jc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $c={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($c.Float16Array=Float16Array);function eh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yl(){let i=ds("canvas");return i.style.display="block",i}var QA={},Hi=null;function eA(...i){let e="THREE."+i.shift();Hi?Hi("log",e,...i):console.log(e,...i)}function Xl(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Xl(i);let e="THREE."+i.shift();if(Hi)Hi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Xl(i);let e="THREE."+i.shift();if(Hi)Hi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function An(...i){let e=i.join(" ");e in QA||(QA[e]=!0,Oe(...i))}function Jl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kl={[Cr]:Cr,[Br]:Dr,[Tr]:Tr,[Oi]:Ir,[br]:br,[Dr]:Br,[Rr]:Rr,[Ir]:Oi},bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Za=Math.PI/180,Lr=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function th(i,e){return(i%e+e)%e}function ja(i,e,t){return(1-t)*i+t*e}function Qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let A=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],c=r[a+0],m=r[a+1],g=r[a+2],w=r[a+3];if(h!==w||A!==c||l!==m||d!==g){let p=A*c+l*m+d*g+h*w;p<0&&(c=-c,m=-m,g=-g,w=-w,p=-p);let f=1-o;if(p<.9995){let y=Math.acos(p),B=Math.sin(y);f=Math.sin(f*y)/B,o=Math.sin(o*y)/B,A=A*f+c*o,l=l*f+m*o,d=d*f+g*o,h=h*f+w*o}else{A=A*f+c*o,l=l*f+m*o,d=d*f+g*o,h=h*f+w*o;let y=1/Math.sqrt(A*A+l*l+d*d+h*h);A*=y,l*=y,d*=y,h*=y}}e[t]=A,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],A=n[s+1],l=n[s+2],d=n[s+3],h=r[a],c=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+d*h+A*m-l*c,e[t+1]=A*g+d*c+l*h-o*m,e[t+2]=l*g+d*m+o*c-A*h,e[t+3]=d*g-o*h-A*c-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),c=A(n/2),m=A(s/2),g=A(r/2);switch(a){case"XYZ":this._x=c*d*h+l*m*g,this._y=l*m*h-c*d*g,this._z=l*d*g+c*m*h,this._w=l*d*h-c*m*g;break;case"YXZ":this._x=c*d*h+l*m*g,this._y=l*m*h-c*d*g,this._z=l*d*g-c*m*h,this._w=l*d*h+c*m*g;break;case"ZXY":this._x=c*d*h-l*m*g,this._y=l*m*h+c*d*g,this._z=l*d*g+c*m*h,this._w=l*d*h-c*m*g;break;case"ZYX":this._x=c*d*h-l*m*g,this._y=l*m*h+c*d*g,this._z=l*d*g-c*m*h,this._w=l*d*h+c*m*g;break;case"YZX":this._x=c*d*h+l*m*g,this._y=l*m*h+c*d*g,this._z=l*d*g-c*m*h,this._w=l*d*h-c*m*g;break;case"XZY":this._x=c*d*h-l*m*g,this._y=l*m*h-c*d*g,this._z=l*d*g+c*m*h,this._w=l*d*h+c*m*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],A=t[9],l=t[2],d=t[6],h=t[10],c=n+o+h;if(c>0){let m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(d-A)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(d-A)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(A+d)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(A+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,A=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*A,this._y=s*d+a*A+r*o-n*l,this._z=r*d+a*l+n*A-s*o,this._w=a*d-n*o-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);A=Math.sin(A*l)/d,t=Math.sin(t*l)/d,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(GA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(GA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+A*l+a*h-o*d,this.y=n+A*d+o*l-r*h,this.z=s+A*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,A=t.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$a=new V,GA=new $t,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,A,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l)}set(e,t,n,s,r,a,o,A,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=A,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],d=n[4],h=n[7],c=n[2],m=n[5],g=n[8],w=s[0],p=s[3],f=s[6],y=s[1],B=s[4],E=s[7],C=s[2],M=s[5],u=s[8];return r[0]=a*w+o*y+A*C,r[3]=a*p+o*B+A*M,r[6]=a*f+o*E+A*u,r[1]=l*w+d*y+h*C,r[4]=l*p+d*B+h*M,r[7]=l*f+d*E+h*u,r[2]=c*w+m*y+g*C,r[5]=c*p+m*B+g*M,r[8]=c*f+m*E+g*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*A+s*r*l-s*a*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],d=e[8],h=d*a-o*l,c=o*A-d*r,m=l*r-a*A,g=t*h+n*c+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=h*w,e[1]=(s*l-d*n)*w,e[2]=(o*n-s*a)*w,e[3]=c*w,e[4]=(d*t-s*A)*w,e[5]=(s*r-o*t)*w,e[6]=m*w,e[7]=(n*A-l*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-s*l,s*A,-s*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eo.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eo=new Ge,HA=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kA=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sh(){let i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:e,whitePoint:n,transfer:us,toXYZ:HA,fromXYZ:kA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:HA,fromXYZ:kA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var qe=sh();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ei,Ur=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=ds("canvas")),Ei.width=e.width,Ei.height=e.height;let s=Ei.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rh=0,ki=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(to(s[a].image)):r.push(to(s[a]))}else r=to(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ur.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var ah=0,no=new V,kt=class i extends bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=bt,a=kn,o=Kt,A=Jt,l=i.DEFAULT_ANISOTROPY,d=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Qs(),this.name="",this.source=new ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ko)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=ko;kt.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Xe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,l=A[0],d=A[4],h=A[8],c=A[1],m=A[5],g=A[9],w=A[2],p=A[6],f=A[10];if(Math.abs(d-c)<.01&&Math.abs(h-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(l+1)/2,E=(m+1)/2,C=(f+1)/2,M=(d+c)/4,u=(h+w)/4,S=(g+p)/4;return B>E&&B>C?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=M/n,r=u/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=S/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=u/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-w)*(h-w)+(c-d)*(c-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-w)/y,this.z=(c-d)/y,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fr=class extends bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],A=o.images?o.images[0]:o.image;A.width=e,A.height=t,A.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ki(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends Fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fs=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,A,l,d,h,c,m,g,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l,d,h,c,m,g,w,p)}set(e,t,n,s,r,a,o,A,l,d,h,c,m,g,w,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=A,f[2]=l,f[6]=d,f[10]=h,f[14]=c,f[3]=m,f[7]=g,f[11]=w,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Si.setFromMatrixColumn(e,0).length(),r=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let c=a*d,m=a*h,g=o*d,w=o*h;t[0]=A*d,t[4]=-A*h,t[8]=l,t[1]=m+g*l,t[5]=c-w*l,t[9]=-o*A,t[2]=w-c*l,t[6]=g+m*l,t[10]=a*A}else if(e.order==="YXZ"){let c=A*d,m=A*h,g=l*d,w=l*h;t[0]=c+w*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=m*o-g,t[6]=w+c*o,t[10]=a*A}else if(e.order==="ZXY"){let c=A*d,m=A*h,g=l*d,w=l*h;t[0]=c-w*o,t[4]=-a*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*d,t[9]=w-c*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let c=a*d,m=a*h,g=o*d,w=o*h;t[0]=A*d,t[4]=g*l-m,t[8]=c*l+w,t[1]=A*h,t[5]=w*l+c,t[9]=m*l-g,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let c=a*A,m=a*l,g=o*A,w=o*l;t[0]=A*d,t[4]=w-c*h,t[8]=g*h+m,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=m*h+g,t[10]=c-w*h}else if(e.order==="XZY"){let c=a*A,m=a*l,g=o*A,w=o*l;t[0]=A*d,t[4]=-h,t[8]=l*d,t[1]=c*h+w,t[5]=a*d,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*d,t[10]=w*h+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oh,e,Ah)}lookAt(e,t,n){let s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Wn.crossVectors(n,Zt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Wn.crossVectors(n,Zt)),Wn.normalize(),Zs.crossVectors(Zt,Wn),s[0]=Wn.x,s[4]=Zs.x,s[8]=Zt.x,s[1]=Wn.y,s[5]=Zs.y,s[9]=Zt.y,s[2]=Wn.z,s[6]=Zs.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],d=n[1],h=n[5],c=n[9],m=n[13],g=n[2],w=n[6],p=n[10],f=n[14],y=n[3],B=n[7],E=n[11],C=n[15],M=s[0],u=s[4],S=s[8],F=s[12],T=s[1],D=s[5],_=s[9],I=s[13],U=s[2],O=s[6],Y=s[10],G=s[14],Q=s[3],P=s[7],J=s[11],re=s[15];return r[0]=a*M+o*T+A*U+l*Q,r[4]=a*u+o*D+A*O+l*P,r[8]=a*S+o*_+A*Y+l*J,r[12]=a*F+o*I+A*G+l*re,r[1]=d*M+h*T+c*U+m*Q,r[5]=d*u+h*D+c*O+m*P,r[9]=d*S+h*_+c*Y+m*J,r[13]=d*F+h*I+c*G+m*re,r[2]=g*M+w*T+p*U+f*Q,r[6]=g*u+w*D+p*O+f*P,r[10]=g*S+w*_+p*Y+f*J,r[14]=g*F+w*I+p*G+f*re,r[3]=y*M+B*T+E*U+C*Q,r[7]=y*u+B*D+E*O+C*P,r[11]=y*S+B*_+E*Y+C*J,r[15]=y*F+B*I+E*G+C*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],A=e[9],l=e[13],d=e[2],h=e[6],c=e[10],m=e[14],g=e[3],w=e[7],p=e[11],f=e[15],y=A*m-l*c,B=o*m-l*h,E=o*c-A*h,C=a*m-l*d,M=a*c-A*d,u=a*h-o*d;return t*(w*y-p*B+f*E)-n*(g*y-p*C+f*M)+s*(g*B-w*C+f*u)-r*(g*E-w*M+p*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],A=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*A)+s*(r*l-a*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],d=e[8],h=e[9],c=e[10],m=e[11],g=e[12],w=e[13],p=e[14],f=e[15],y=t*o-n*a,B=t*A-s*a,E=t*l-r*a,C=n*A-s*o,M=n*l-r*o,u=s*l-r*A,S=d*w-h*g,F=d*p-c*g,T=d*f-m*g,D=h*p-c*w,_=h*f-m*w,I=c*f-m*p,U=y*I-B*_+E*D+C*T-M*F+u*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(o*I-A*_+l*D)*O,e[1]=(s*_-n*I-r*D)*O,e[2]=(w*u-p*M+f*C)*O,e[3]=(c*M-h*u-m*C)*O,e[4]=(A*T-a*I-l*F)*O,e[5]=(t*I-s*T+r*F)*O,e[6]=(p*E-g*u-f*B)*O,e[7]=(d*u-c*E+m*B)*O,e[8]=(a*_-o*T+l*S)*O,e[9]=(n*T-t*_-r*S)*O,e[10]=(g*M-w*E+f*y)*O,e[11]=(h*E-d*M-m*y)*O,e[12]=(o*F-a*D-A*S)*O,e[13]=(t*D-n*F+s*S)*O,e[14]=(w*B-g*C-p*y)*O,e[15]=(d*C-h*B+c*y)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,A=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*A,l*A+s*o,0,l*o+s*A,d*o+n,d*A-s*a,0,l*A-s*o,d*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,A=t._w,l=r+r,d=a+a,h=o+o,c=r*l,m=r*d,g=r*h,w=a*d,p=a*h,f=o*h,y=A*l,B=A*d,E=A*h,C=n.x,M=n.y,u=n.z;return s[0]=(1-(w+f))*C,s[1]=(m+E)*C,s[2]=(g-B)*C,s[3]=0,s[4]=(m-E)*M,s[5]=(1-(c+f))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(g+B)*u,s[9]=(p-y)*u,s[10]=(1-(c+w))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),A=Si.set(s[8],s[9],s[10]).length();r<0&&(a=-a),un.copy(this);let l=1/a,d=1/o,h=1/A;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=A,this}makePerspective(e,t,n,s,r,a,o=on,A=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(n-s),c=(t+e)/(t-e),m=(n+s)/(n-s),g,w;if(A)g=r/(a-r),w=a*r/(a-r);else if(o===on)g=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Gi)g=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,A=!1){let l=this.elements,d=2/(t-e),h=2/(n-s),c=-(t+e)/(t-e),m=-(n+s)/(n-s),g,w;if(A)g=1/(a-r),w=a/(a-r);else if(o===on)g=-2/(a-r),w=-(a+r)/(a-r);else if(o===Gi)g=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Si=new V,un=new at,oh=new V(0,0,0),Ah=new V(1,1,1),Wn=new V,Zs=new V,Zt=new V,zA=new at,VA=new $t,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],A=s[1],l=s[5],d=s[9],h=s[2],c=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return VA.setFromEuler(this),this.setFromQuaternion(VA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lh=0,WA=new V,Ci=new $t,_n=new at,js=new V,ss=new V,ch=new V,hh=new $t,YA=new V(1,0,0),XA=new V(0,1,0),JA=new V(0,0,1),KA={type:"added"},uh={type:"removed"},bi={type:"childadded",child:null},io={type:"childremoved",child:null},so=!0,ro=!0,zt=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new gn,n=new $t,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ge}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=so,this.matrixWorldAutoUpdate=ro,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(YA,e)}rotateY(e){return this.rotateOnAxis(XA,e)}rotateZ(e){return this.rotateOnAxis(JA,e)}translateOnAxis(e,t){return WA.copy(e).applyQuaternion(this.quaternion),this.position.add(WA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(YA,e)}translateY(e){return this.translateOnAxis(XA,e)}translateZ(e){return this.translateOnAxis(JA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?js.copy(e):js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ss,js,this.up):_n.lookAt(js,ss,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(_n),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(KA),bi.child=e,this.dispatchEvent(bi),bi.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uh),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(KA),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,hh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,d=A.length;l<d;l++){let h=A[l];r(e.shapes,h)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(r(e.materials,this.material[A]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),c=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let A=[];for(let l in o){let d=o[l];delete d.metadata,A.push(d)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),so}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),so=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ro}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ro=e}};zt.DEFAULT_UP=new V(0,1,0);var Sn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dh={type:"move"},zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,n),f=this._getHandJoint(l,w);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],c=d.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&c>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dh)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},ci={h:0,s:0,l:0};function ao(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=th(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ao(a,r,e+1/3),this.g=ao(a,r,e),this.b=ao(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=ql[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return qe.workingToColorSpace(Ft.copy(this),e),Math.round(Xe(Ft.r*255,0,255))*65536+Math.round(Xe(Ft.g*255,0,255))*256+Math.round(Xe(Ft.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r),A,l,d=(o+a)/2;if(o===a)A=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:A=(s-r)/h+(s<r?6:0);break;case s:A=(r-n)/h+2;break;case r:A=(n-s)/h+4;break}A/=6}return e.h=A,e.s=l,e.l=d,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Nt){qe.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,s=Ft.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(ci),dn.s===0&&(dn.h=ci.h),ci.s===0&&(ci.h=dn.h);let n=ja(dn.h,ci.h,t),s=ja(dn.s,ci.s,t),r=ja(dn.l,ci.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Fe;Fe.NAMES=ql;var pi=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new V,Ln=new V,oo=new V,Un=new V,Bi=new V,Ti=new V,qA=new V,Ao=new V,lo=new V,co=new V,ho=new lt,uo=new lt,fo=new lt,ms=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Ln.subVectors(n,t),oo.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Ln),A=fn.dot(oo),l=Ln.dot(Ln),d=Ln.dot(oo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let c=1/h,m=(l*A-o*d)*c,g=(a*d-o*A)*c;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,a,o,A){return this.getBarycoord(e,t,n,s,Un)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Un.x),A.addScaledVector(a,Un.y),A.addScaledVector(o,Un.z),A)}static getInterpolatedAttribute(e,t,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Ln.subVectors(e,t),fn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),fn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),Ti.subVectors(r,n),Ao.subVectors(e,n);let A=Bi.dot(Ao),l=Ti.dot(Ao);if(A<=0&&l<=0)return t.copy(n);lo.subVectors(e,s);let d=Bi.dot(lo),h=Ti.dot(lo);if(d>=0&&h<=d)return t.copy(s);let c=A*h-d*l;if(c<=0&&A>=0&&d<=0&&A-d>0)return a=A/(A-d),t.copy(n).addScaledVector(Bi,a);co.subVectors(e,r);let m=Bi.dot(co),g=Ti.dot(co);if(g>=0&&m<=g)return t.copy(r);let w=m*l-A*g;if(w<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ti,o);let p=d*g-m*h;if(p<=0&&h-d>=0&&m-g>=0)return qA.subVectors(r,s),o=(h-d)/(h-d+(m-g)),t.copy(s).addScaledVector(qA,o);let f=1/(p+w+c);return a=w*f,o=c*f,t.copy(n).addScaledVector(Bi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),er.subVectors(this.max,rs),Ii.subVectors(e.a,rs),Di.subVectors(e.b,rs),Ri.subVectors(e.c,rs),!po(fh,Ii,Di,Ri,er)))return!1;Yn.subVectors(Di,Ii),Xn.subVectors(Ri,Di),hi.subVectors(Ii,Ri);let t=[0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,0,-hi.z,hi.y,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,hi.z,0,-hi.x,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0,-hi.y,hi.x,0];return po(t,Ii,Di,Ri,er)?(tr.crossVectors(Yn,Xn),t=[tr.x,tr.y,tr.z],po(t,Ii,Di,Ri,er)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new V,new V,new V,new V,new V,new V,new V,new V],pn=new V,$s=new Bn,Ii=new V,Di=new V,Ri=new V,Yn=new V,Xn=new V,hi=new V,rs=new V,er=new V,tr=new V,ui=new V,fh=[1,0,0,0,1,0,0,0,1];function po(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),A=e.dot(ui),l=t.dot(ui),d=n.dot(ui);if(Math.max(-Math.max(A,l,d),Math.min(A,l,d))>o)return!1}return!0}var yt=new V,nr=new Qe,ph=0,mt=class extends bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ph++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=Ot,this.version=0,this._normalizationScale=e!==void 0?tA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.array)}};var gs=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xs=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mh=new Bn,as=new V,mo=new V,ln=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(mo)),this.expandByPoint(as.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gh=0,an=new at,go=new zt,Pi=new V,jt=new Bn,os=new Bn,wn=new V,ir=new V,sr=new V,Vt=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?xs:gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(ir.addVectors(this.boundingBox.min,jt.min),sr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(ir),this.boundingBox.expandByPoint(sr)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(ir.addVectors(jt.min,os.min),sr.addVectors(jt.max,os.max),jt.expandByPoint(ir),jt.expandByPoint(sr)):(jt.expandByPoint(os.min),jt.expandByPoint(os.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],A=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)wn.fromBufferAttribute(o,l),A&&(Pi.fromBufferAttribute(e,l),wn.add(Pi)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],A=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new V,A[F]=new V;let d=new V,h=new V,c=new V,m=new Qe,g=new Qe,w=new Qe,p=new V,f=new V;function y(F,T,D){l[F]=l[T]=l[D]=1,d.fromBufferAttribute(n,F),h.fromBufferAttribute(n,T),c.fromBufferAttribute(n,D),m.fromBufferAttribute(r,F),g.fromBufferAttribute(r,T),w.fromBufferAttribute(r,D),h.sub(d),c.sub(d),g.sub(m),w.sub(m);let _=1/(g.x*w.y-w.x*g.y);isFinite(_)&&(p.copy(h).multiplyScalar(w.y).addScaledVector(c,-g.y).multiplyScalar(_),f.copy(c).multiplyScalar(g.x).addScaledVector(h,-w.x).multiplyScalar(_),o[F].add(p),o[T].add(p),o[D].add(p),A[F].add(f),A[T].add(f),A[D].add(f))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let F=0,T=B.length;F<T;++F){let D=B[F],_=D.start,I=D.count;for(let U=_,O=Math.min(e.count,_+I);U<O;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new V,C=new V,M=new V,u=new V;function S(F){M.fromBufferAttribute(s,F),u.copy(M);let T=o[F];E.copy(T),E.sub(M.multiplyScalar(M.dot(T))).normalize(),E.lengthSq()===0&&(Math.abs(u.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(u,E).normalize()),C.crossVectors(u,T);let _=C.dot(A[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,_)}for(let F=0,T=n.count;F<T;++F)l[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,m=n.count;c<m;c++)n.setXYZ(c,0,0,0);let s=new V,r=new V,a=new V,o=new V,A=new V,l=new V,d=new V,h=new V;if(e)for(let c=0,m=e.count;c<m;c+=3){let g=e.getX(c+0),w=e.getX(c+1),p=e.getX(c+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,p),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,g),A.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),o.add(d),A.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(w,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let c=0,m=t.count;c<m;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,A){let l=o.array,d=o.itemSize,h=o.normalized,c=new l.constructor(A.length*d),m=0,g=0;for(let w=0,p=A.length;w<p;w++){o.isInterleavedBufferAttribute?m=A[w]*o.data.stride+o.offset:m=A[w]*d;for(let f=0;f<d;f++)c[g++]=l[m++]}return new mt(c,d,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let A=s[o],l=e(A,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let A=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let c=l[d],m=e(c,n);A.push(m)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],d=[];for(let h=0,c=l.length;h<c;h++){let m=l[h];d.push(m.toJSON(e.data))}d.length>0&&(s[A]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let c=0,m=h.length;c<m;c++)d.push(h[c].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xo=new V,xh=new V,vh=new Ge,mn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xo.subVectors(n,t).cross(xh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vh.getNormalMatrix(e),s=this.coplanarPoint(xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mh=0,Kn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=qi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=Lo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Nn=new V,vo=new V,rr=new V,ar=new V,Or=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vo.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rr),o=ar.dot(this.direction),A=-ar.dot(rr),l=ar.lengthSq(),d=Math.abs(1-a*a),h,c,m,g;if(d>0)if(h=a*A-o,c=a*o-A,g=r*d,h>=0)if(c>=-g)if(c<=g){let w=1/d;h*=w,c*=w,m=h*(h+a*c+2*o)+c*(a*h+c+2*A)+l}else c=r,h=Math.max(0,-(a*c+o)),m=-h*h+c*(c+2*A)+l;else c=-r,h=Math.max(0,-(a*c+o)),m=-h*h+c*(c+2*A)+l;else c<=-g?(h=Math.max(0,-(-a*r+o)),c=h>0?-r:Math.min(Math.max(-r,-A),r),m=-h*h+c*(c+2*A)+l):c<=g?(h=0,c=Math.min(Math.max(-r,-A),r),m=c*(c+2*A)+l):(h=Math.max(0,-(a*r+o)),c=h>0?r:Math.min(Math.max(-r,-A),r),m=-h*h+c*(c+2*A)+l);else c=a>0?-r:r,h=Math.max(0,-(a*c+o)),m=-h*h+c*(c+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vo).addScaledVector(rr,c),m}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,A,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return l>=0?(n=(e.min.x-c.x)*l,s=(e.max.x-c.x)*l):(n=(e.max.x-c.x)*l,s=(e.min.x-c.x)*l),d>=0?(r=(e.min.y-c.y)*d,a=(e.max.y-c.y)*d):(r=(e.max.y-c.y)*d,a=(e.min.y-c.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-c.z)*h,A=(e.max.z-c.z)*h):(o=(e.max.z-c.z)*h,A=(e.min.z-c.z)*h),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,A=o.x,l=o.y,d=o.z,h=e.x-a.x,c=e.y-a.y,m=e.z-a.z,g=t.x-a.x,w=t.y-a.y,p=t.z-a.z,f=n.x-a.x,y=n.y-a.y,B=n.z-a.z,E=Math.abs(A),C=Math.abs(l),M=Math.abs(d),u,S,F,T,D,_,I,U,O,Y,G,Q;if(E>=C&&E>=M?(F=A,_=h,O=g,Q=f,A>=0?(u=l,S=d,T=c,D=m,I=w,U=p,Y=y,G=B):(u=d,S=l,T=m,D=c,I=p,U=w,Y=B,G=y)):C>=M?(F=l,_=c,O=w,Q=y,l>=0?(u=d,S=A,T=m,D=h,I=p,U=g,Y=B,G=f):(u=A,S=d,T=h,D=m,I=g,U=p,Y=f,G=B)):(F=d,_=m,O=p,Q=B,d>=0?(u=A,S=l,T=h,D=c,I=g,U=w,Y=f,G=y):(u=l,S=A,T=c,D=h,I=w,U=g,Y=y,G=f)),F===0)return null;let P=u/F,J=S/F,re=1/F,Ae=T-P*_,Ee=D-J*_,X=I-P*O,q=U-J*O,te=Y-P*Q,le=G-J*Q,ee=te*q-le*X,Te=Ae*le-Ee*te,Je=X*Ee-q*Ae;if(s){if(ee<0||Te<0||Je<0)return null}else if((ee<0||Te<0||Je<0)&&(ee>0||Te>0||Je>0))return null;let Ie=ee+Te+Je;if(Ie===0)return null;let me=re*(ee*_+Te*O+Je*Q);return(Ie>0?me<0:me>0)?null:this.at(me/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ZA=new at,di=new Or,or=new ln,jA=new V,Ar=new V,lr=new V,cr=new V,$A=new V,el=new V,tl=new V,hr=new Qe,ur=new Qe,dr=new Qe,Mo=new lt,fr=new lt,nl=new V,pr=new V,Et=class extends zt{constructor(e=new Vt,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(a&&A){fr.setScalar(0);for(let l=0,d=a.length;l<d;l++){let h=A[l];h!==0&&(Mo.fromBufferAttribute(a[l],t),o?fr.addScaledVector(Mo,h):fr.addScaledVector(Mo.sub(n),h))}n.add(fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(or.containsPoint(di.origin)===!1&&(di.intersectSphere(or,jA)===null||di.origin.distanceToSquared(jA)>(e.far-e.near)**2))&&(ZA.copy(r).invert(),di.copy(e.ray).applyMatrix4(ZA),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,c=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=c.length;g<w;g++){let p=c[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),B=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,C=B;E<C;E+=3){let M=o.getX(E),u=o.getX(E+1),S=o.getX(E+2);s=mr(this,f,e,n,l,d,h,M,u,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),w=Math.min(o.count,m.start+m.count);for(let p=g,f=w;p<f;p+=3){let y=o.getX(p),B=o.getX(p+1),E=o.getX(p+2);s=mr(this,a,e,n,l,d,h,y,B,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let g=0,w=c.length;g<w;g++){let p=c[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),B=Math.min(A.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,C=B;E<C;E+=3){let M=E,u=E+1,S=E+2;s=mr(this,f,e,n,l,d,h,M,u,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),w=Math.min(A.count,m.start+m.count);for(let p=g,f=w;p<f;p+=3){let y=p,B=p+1,E=p+2;s=mr(this,a,e,n,l,d,h,y,B,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wh(i,e,t,n,s,r,a,o){let A;if(e.side===Yt?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,e.side===ii,o),A===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pr);return l<t.near||l>t.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,a,o,A,l){i.getVertexAttribute("position",o,Ar),i.getVertexAttribute("position",A,lr),i.getVertexAttribute("position",l,cr);let d=wh(i,e,t,n,Ar,lr,cr,nl);if(d){let h=new V;ms.getBarycoord(nl,Ar,lr,cr,h),s&&(i.getVertexAttribute("uv",o,hr),i.getVertexAttribute("uv",A,ur),i.getVertexAttribute("uv",l,dr),d.uv=new Qe().addScaledVector(hr,h.x).addScaledVector(ur,h.y).addScaledVector(dr,h.z)),r&&(i.getVertexAttribute("uv1",o,hr),i.getVertexAttribute("uv1",A,ur),i.getVertexAttribute("uv1",l,dr),d.uv1=new Qe().addScaledVector(hr,h.x).addScaledVector(ur,h.y).addScaledVector(dr,h.z)),a&&(i.getVertexAttribute("normal",o,$A),i.getVertexAttribute("normal",A,el),i.getVertexAttribute("normal",l,tl),d.normal=new V().addScaledVector($A,h.x).addScaledVector(el,h.y).addScaledVector(tl,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a:o,b:A,c:l,normal:new V,materialIndex:0};ms.getNormal(Ar,lr,cr,c.normal),d.face=c,d.barycoord=h}return d}var qn=class extends kt{constructor(e=null,t=1,n=1,s,r,a,o,A,l=At,d=At,h,c){super(null,a,o,A,l,d,s,r,h,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_i=new at,il=new at,gr=[],sl=new Bn,yh=new at,As=new Et,ls=new ln,Ms=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),sl.copy(e.boundingBox).applyMatrix4(_i),this.boundingBox.union(sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),ls.copy(e.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),e.ray.intersectsSphere(ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_i),il.multiplyMatrices(n,_i),As.matrixWorld=il,As.raycast(e,gr);for(let a=0,o=gr.length;a<o;a++){let A=gr[a];A.instanceId=r,A.object=this,t.push(A)}gr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(s*this.count),s,this.count,sa,Ot));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*e;return r[A]=o,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fi=new ln,Eh=new Qe(.5,.5),xr=new V,Zn=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],A=r[2],l=r[3],d=r[4],h=r[5],c=r[6],m=r[7],g=r[8],w=r[9],p=r[10],f=r[11],y=r[12],B=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-a,m-d,f-g,C-y).normalize(),s[1].setComponents(l+a,m+d,f+g,C+y).normalize(),s[2].setComponents(l+o,m+h,f+w,C+B).normalize(),s[3].setComponents(l-o,m-h,f-w,C-B).normalize(),n)s[4].setComponents(A,c,p,E).normalize(),s[5].setComponents(l-A,m-c,f-p,C-E).normalize();else if(s[4].setComponents(l-A,m-c,f-p,C-E).normalize(),t===on)s[5].setComponents(l+A,m+c,f+p,C+E).normalize();else if(t===Gi)s[5].setComponents(A,c,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);let t=Eh.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xr.x=s.normal.x>0?e.max.x:e.min.x,xr.y=s.normal.y>0?e.max.y:e.min.y,xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rl=new at,Qr=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zn),n[s].setFromProjectionMatrix(rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ws=class extends kt{constructor(e=[],t=Hn,n,s,r,a,o,A,l,d){super(e,t,n,s,r,a,o,A,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends kt{constructor(e,t,n,s,r,a,o,A,l){super(e,t,n,s,r,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends kt{constructor(e,t,n=xn,s,r,a,o=At,A=At,l,d=Cn,h=1){if(d!==Cn&&d!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:h};super(c,s,r,a,o,A,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Es=class extends Qn{constructor(e,t=xn,n=Hn,s,r,a=At,o=At,A,l=Cn){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,A,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ss=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],l=[],d=[],h=[],c=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(h,2));function g(w,p,f,y,B,E,C,M,u,S,F){let T=E/u,D=C/S,_=E/2,I=C/2,U=M/2,O=u+1,Y=S+1,G=0,Q=0,P=new V;for(let J=0;J<Y;J++){let re=J*D-I;for(let Ae=0;Ae<O;Ae++){let Ee=Ae*T-_;P[w]=Ee*y,P[p]=re*B,P[f]=U,l.push(P.x,P.y,P.z),P[w]=0,P[p]=0,P[f]=M>0?1:-1,d.push(P.x,P.y,P.z),h.push(Ae/u),h.push(1-J/S),G+=1}}for(let J=0;J<S;J++)for(let re=0;re<u;re++){let Ae=c+re+O*J,Ee=c+re+O*(J+1),X=c+(re+1)+O*(J+1),q=c+(re+1)+O*J;A.push(Ae,Ee,q),A.push(Ee,X,q),Q+=6}o.addGroup(m,Q,F),m+=Q,c+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cs=class i extends Vt{constructor(e=[new Qe(0,-.5),new Qe(.5,0),new Qe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],A=[],l=[],d=1/t,h=new V,c=new Qe,m=new V,g=new V,w=new V,p=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,m.x=f*1,m.y=-p,m.z=f*0,w.copy(m),m.normalize(),A.push(m.x,m.y,m.z);break;case e.length-1:w.normalize(),A.push(w.x,w.y,w.z);break;default:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=w.x,m.y+=w.y,m.z+=w.z,m.normalize(),A.push(m.x,m.y,m.z),w.copy(g)}for(let y=0;y<=t;y++){let B=n+y*d*s,E=Math.sin(B),C=Math.cos(B);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*E,h.y=e[M].y,h.z=e[M].x*C,a.push(h.x,h.y,h.z),c.x=y/t,c.y=M/(e.length-1),o.push(c.x,c.y);let u=A[3*M+0]*E,S=A[3*M+1],F=A[3*M+0]*C;l.push(u,S,F)}}for(let y=0;y<t;y++)for(let B=0;B<e.length-1;B++){let E=B+y*e.length,C=E,M=E+e.length,u=E+e.length+1,S=E+1;r.push(C,M,S),r.push(u,S,M)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $n=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),A=Math.floor(s),l=o+1,d=A+1,h=e/o,c=t/A,m=[],g=[],w=[],p=[];for(let f=0;f<d;f++){let y=f*c-a;for(let B=0;B<l;B++){let E=B*h-r;g.push(E,-y,0),w.push(0,0,1),p.push(B/o),p.push(1-f/A)}}for(let f=0;f<A;f++)for(let y=0;y<o;y++){let B=y+l*f,E=y+l*(f+1),C=y+1+l*(f+1),M=y+1+l*f;m.push(B,E,M),m.push(E,C,M)}this.setIndex(m),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(w,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gn=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(a+o,Math.PI),l=0,d=[],h=new V,c=new V,m=[],g=[],w=[],p=[];for(let f=0;f<=n;f++){let y=[],B=f/n,E=a+B*o,C=e*Math.cos(E),M=Math.sqrt(e*e-C*C),u=0;f===0&&a===0?u=.5/t:f===n&&A===Math.PI&&(u=-.5/t);for(let S=0;S<=t;S++){let F=S/t,T=s+F*r;h.x=-M*Math.cos(T),h.y=C,h.z=M*Math.sin(T),g.push(h.x,h.y,h.z),c.copy(h).normalize(),w.push(c.x,c.y,c.z),p.push(F+u,1-B),y.push(l++)}d.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let B=d[f][y+1],E=d[f][y],C=d[f+1][y],M=d[f+1][y+1];(f!==0||a>0)&&m.push(B,E,M),(f!==n-1||A<Math.PI)&&m.push(E,C,M)}this.setIndex(m),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(w,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(al(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(al(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=wi(i[t]);for(let s in n)e[s]=n[s]}return e}function al(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nA(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Zl={clone:wi,merge:Qt},Ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ch,this.fragmentShader=bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=Sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gr=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wi=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mi=class extends Wi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yi=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hr=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Li(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kr=class extends ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eo,endingEnd:Eo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case So:r=e,o=2*t-n;break;case Co:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case So:a=e,A=2*n-t;break;case Co:a=1,A=n+s[1]-s[0];break;default:a=e-1,A=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,d=this._offsetPrev,h=this._offsetNext,c=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),w=g*g,p=w*g,f=-c*p+2*c*w-c*g,y=(1+c)*p+(-1.5-2*c)*w+(-.5+c)*g+1,B=(-1-m)*p+(1.5+m)*w+.5*g,E=m*p-m*w;for(let C=0;C!==o;++C)r[C]=f*a[d+C]+y*a[l+C]+B*a[A+C]+E*a[h+C];return r}},zr=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,d=(n-t)/(s-t),h=1-d;for(let c=0;c!==o;++c)r[c]=a[l+c]*h+a[A+c]*d;return r}},Vr=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wr=class extends ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let g=(n-t)/(s-t),w=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*w+a[A+p]*g;return r}let c=o*2,m=e-1;for(let g=0;g!==o;++g){let w=a[l+g],p=a[A+g],f=m*c+g*2,y=h[f],B=h[f+1],E=e*c+g*2,C=d[E],M=d[E+1],u=Th(n,t,y,C,s);r[g]=jl(u,w,B,M,p)}return r}};function jl(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bh(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Th(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=jl(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let A=Bh(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vr(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case Er:t=this.InterpolantFactoryMethodSmooth;break;case yo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return Er;case this.InterpolantFactoryMethodBezier:return yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vr(this.settings)&&(ol(this.settings.inTangents,e),ol(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vr(this.settings)&&(Al(this.settings.inTangents,e),Al(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){Ue("KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){Ue("KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(s!==void 0&&eh(s))for(let o=0,A=s.length;o!==A;++o){let l=s[o];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Er,r=e.length-1,a=1;for(let o=1;o<r;++o){let A=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)A=!0;else{let h=o*n,c=h-n,m=h+n;for(let g=0;g!==n;++g){let w=t[h+g];if(w!==t[c+g]||w!==t[m+g]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let h=o*n,c=a*n;for(let m=0;m!==n;++m)t[c+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ol(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Al(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=_r;var ti=class extends en{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=cs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Yr.prototype.ValueTypeName="color";var Xr=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Xr.prototype.ValueTypeName="number";var Jr=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)$t.slerpFlat(r,0,a,l-o,a,l,A);return r}},bs=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Jr(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends en{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=cs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Kr.prototype.ValueTypeName="vector";var qr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),A?A(d):d},this.setURLModifier=function(d){return A=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,c=l.length;h<c;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$l=new qr,Zr=class{constructor(e){this.manager=e!==void 0?e:$l,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wo=new at,ll=new V,cl=new V,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(ll),cl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Gi||e.reversedDepth?t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mr=new V,wr=new $t,yn=new V,Ts=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mr,wr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,wr,yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mr,wr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,wr,yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jn=new V,hl=new Qe,ul=new Qe,Ht=class extends Ts{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,hl,ul),t.subVectors(ul,hl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/A,t-=a.offsetY*n/l,s*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gi=class extends Ts{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,A=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bo=class extends jr{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new bo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Is=class extends Bs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ui=-90,Fi=1,Ji=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Ui,Fi,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Ui,Fi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Ui,Fi,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Ui,Fi,e,t);o.layers=this.layers,this.add(o);let A=new Ht(Ui,Fi,e,t);A.layers=this.layers,this.add(A);let l=new Ht(Ui,Fi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,A]=t;for(let l of t)this.remove(l);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Gi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,l,d]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,c,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$r=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var iA="\\[\\]\\.:\\/",Ih=new RegExp("["+iA+"]","g"),sA="[^"+iA+"]",Dh="[^"+iA.replace("\\.","")+"]",Rh=/((?:WC+[\/:])*)/.source.replace("WC",sA),Ph=/(WCOD+)?/.source.replace("WCOD",Dh),_h=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sA),Lh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sA),Uh=new RegExp("^"+Rh+Ph+_h+Lh+"$"),Fh=["material","materials","bones","map"],yr=["__proto__","constructor","prototype"],Bo=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ih,"")}static parseTrackName(e){let t=Uh.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(yr.includes(n)||yr.includes(t.objectIndex)||yr.includes(s)||yr.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Bo;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var og=new Float32Array(1);var To=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function rA(i,e,t,n){let s=Nh(n);switch(t){case Jo:return i*e;case sa:return i*e/s.components*s.byteLength;case ra:return i*e/s.components*s.byteLength;case ri:return i*e*2/s.components*s.byteLength;case aa:return i*e*2/s.components*s.byteLength;case Ko:return i*e*3/s.components*s.byteLength;case Kt:return i*e*4/s.components*s.byteLength;case oa:return i*e*4/s.components*s.byteLength;case _s:case Ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:case ha:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case ca:return Math.max(i,8)*Math.max(e,8)/2;case ua:case da:case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case Ns:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pa:case _a:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ua:case Fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Os:case Na:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nh(i){switch(i){case Jt:case Vo:return{byteLength:1,components:1};case Zi:case Wo:case vn:return{byteLength:2,components:1};case na:case ia:return{byteLength:2,components:4};case xn:case ta:case Ot:return{byteLength:4,components:1};case Yo:case Xo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wc(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qh(i){let e=new WeakMap;function t(A,l){let d=A.array,h=A.usage,c=d.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,d,h),A.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:A.version,size:c}}function n(A,l,d){let h=l.array,c=l.updateRanges;if(i.bindBuffer(d,A),c.length===0)i.bufferSubData(d,0,h);else{c.sort(s);let m=0;for(let g=1;g<c.length;g++){let w=c[m],p=c[g];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++m,c[m]=p)}c.length=m+1;for(let g=0,w=c.length;g<w;g++){let p=c[g];i.bufferSubData(d,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function a(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=e.get(A);l&&(i.deleteBuffer(l.buffer),e.delete(A))}function o(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let h=e.get(A);(!h||h.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let d=e.get(A);if(d===void 0)e.set(A,t(A,l));else if(d.version<A.version){if(d.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,A,l),d.version=A.version}}return{get:r,remove:a,update:o}}var Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yh=`#ifdef USE_AOMAP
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
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jh=`#ifdef USE_BATCHING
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
#endif`,Kh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,eu=`#ifdef USE_BUMPMAP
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
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lu=`#define PI 3.141592653589793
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
} // validated`,cu=`vec3 transformedNormal = objectNormal;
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
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gu=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Su=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Du=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ru=`#ifdef USE_ANISOTROPY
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
#endif`,Pu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fu=`PhysicalMaterial material;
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
#endif`,Nu=`uniform sampler2D dfgLUT;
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
}`,Ou=`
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ku=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ku=`#if defined( USE_POINTS_UV )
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
#endif`,qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$u=`#if defined( USE_MORPHCOLORS )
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
#endif`,ed=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`#ifdef USE_MORPHTARGETS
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
#endif`,nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Md=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sd=`float getShadowMask() {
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
}`,Cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,Bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Td=`#ifdef USE_SKINNING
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
#endif`,Id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#ifdef USE_TRANSMISSION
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Od=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gd=`uniform sampler2D t2D;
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`uniform float backgroundBlurriness;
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`#include <common>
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
}`,Yd=`#if DEPTH_PACKING == 3200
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
}`,Xd=`#define DISTANCE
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
}`,Jd=`#define DISTANCE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`uniform float scale;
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
}`,jd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,ef=`uniform vec3 diffuse;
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
}`,tf=`#define LAMBERT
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
}`,nf=`#define LAMBERT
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
}`,sf=`#define MATCAP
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
}`,rf=`#define MATCAP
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
}`,af=`#define NORMAL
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
}`,of=`#define NORMAL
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
}`,Af=`#define PHONG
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
}`,lf=`#define PHONG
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
}`,cf=`#define STANDARD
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
}`,hf=`#define STANDARD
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
}`,uf=`#define TOON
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
}`,df=`#define TOON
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
}`,ff=`uniform float size;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 color;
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
}`,xf=`uniform float rotation;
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
}`,vf=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Gh,alphahash_pars_fragment:Hh,alphamap_fragment:kh,alphamap_pars_fragment:zh,alphatest_fragment:Vh,alphatest_pars_fragment:Wh,aomap_fragment:Yh,aomap_pars_fragment:Xh,batching_pars_vertex:Jh,batching_vertex:Kh,begin_vertex:qh,beginnormal_vertex:Zh,bsdfs:jh,iridescence_fragment:$h,bumpmap_pars_fragment:eu,clipping_planes_fragment:tu,clipping_planes_pars_fragment:nu,clipping_planes_pars_vertex:iu,clipping_planes_vertex:su,color_fragment:ru,color_pars_fragment:au,color_pars_vertex:ou,color_vertex:Au,common:lu,defaultnormal_vertex:cu,displacementmap_pars_vertex:hu,displacementmap_vertex:uu,emissivemap_fragment:du,emissivemap_pars_fragment:fu,colorspace_fragment:pu,colorspace_pars_fragment:mu,envmap_fragment:gu,envmap_common_pars_fragment:xu,envmap_pars_fragment:vu,envmap_pars_vertex:Mu,envmap_physical_pars_fragment:Ru,envmap_vertex:wu,fog_vertex:yu,fog_pars_vertex:Eu,fog_fragment:Su,fog_pars_fragment:Cu,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Bu,lights_lambert_fragment:Tu,lights_lambert_pars_fragment:Iu,lights_pars_begin:Du,lights_toon_fragment:Pu,lights_toon_pars_fragment:_u,lights_phong_fragment:Lu,lights_phong_pars_fragment:Uu,lights_physical_fragment:Fu,lights_physical_pars_fragment:Nu,lights_fragment_begin:Ou,lights_fragment_maps:Qu,lights_fragment_end:Gu,lightprobes_pars_fragment:Hu,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:Vu,logdepthbuf_vertex:Wu,map_fragment:Yu,map_pars_fragment:Xu,map_particle_fragment:Ju,map_particle_pars_fragment:Ku,metalnessmap_fragment:qu,metalnessmap_pars_fragment:Zu,morphinstance_vertex:ju,morphcolor_vertex:$u,morphnormal_vertex:ed,morphtarget_pars_vertex:td,morphtarget_vertex:nd,normal_fragment_begin:id,normal_fragment_maps:sd,normal_pars_fragment:rd,normal_pars_vertex:ad,normal_vertex:od,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:ld,clearcoat_normal_fragment_maps:cd,clearcoat_pars_fragment:hd,iridescence_pars_fragment:ud,opaque_fragment:dd,packing:fd,premultiplied_alpha_fragment:pd,project_vertex:md,dithering_fragment:gd,dithering_pars_fragment:xd,roughnessmap_fragment:vd,roughnessmap_pars_fragment:Md,shadowmap_pars_fragment:wd,shadowmap_pars_vertex:yd,shadowmap_vertex:Ed,shadowmask_pars_fragment:Sd,skinbase_vertex:Cd,skinning_pars_vertex:bd,skinning_vertex:Bd,skinnormal_vertex:Td,specularmap_fragment:Id,specularmap_pars_fragment:Dd,tonemapping_fragment:Rd,tonemapping_pars_fragment:Pd,transmission_fragment:_d,transmission_pars_fragment:Ld,uv_pars_fragment:Ud,uv_pars_vertex:Fd,uv_vertex:Nd,worldpos_vertex:Od,background_vert:Qd,background_frag:Gd,backgroundCube_vert:Hd,backgroundCube_frag:kd,cube_vert:zd,cube_frag:Vd,depth_vert:Wd,depth_frag:Yd,distance_vert:Xd,distance_frag:Jd,equirect_vert:Kd,equirect_frag:qd,linedashed_vert:Zd,linedashed_frag:jd,meshbasic_vert:$d,meshbasic_frag:ef,meshlambert_vert:tf,meshlambert_frag:nf,meshmatcap_vert:sf,meshmatcap_frag:rf,meshnormal_vert:af,meshnormal_frag:of,meshphong_vert:Af,meshphong_frag:lf,meshphysical_vert:cf,meshphysical_frag:hf,meshtoon_vert:uf,meshtoon_frag:df,points_vert:ff,points_frag:pf,shadow_vert:mf,shadow_frag:gf,sprite_vert:xf,sprite_frag:vf},ks=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Tn});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=bt),new Ji(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ka=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ji(1,10,null),this._boxMesh=new Et(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hn||e.mapping===si?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ec(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function za(i,e,t){return new ks(i,{minFilter:kn,generateMipmaps:e,type:vn,colorSpace:hs,depthBuffer:t})}function es(i,e,t){return new Wt({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:Yt,blending:Tn,depthTest:!1,depthWrite:!1})}function ec(i){return es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tc(i){return es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mf=256,nc=256,wf=512,AA=class{constructor(e){this._cubeMapGenerator=new ka(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qa(6/r),16),Mf),o=Math.min(2*a,nc),A=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=za(a,!1,!1),n.texture.minFilter=bt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yf());let c=this._blurMaterial.uniforms;return c.envMap.value=h.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(h.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*d/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hn||e.mapping===si?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Qa(s),nc),wf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=za(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yf(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Pn={basic:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Qt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Qt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Qt([Me.points,Me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Qt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Qt([Me.common,Me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Qt([Me.sprite,Me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Qt([Me.common,Me.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Qt([Me.lights,Me.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Pn.physical={uniforms:Qt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Ga={r:0,b:0,g:0},Ef=new at,yc=new Ge;yc.set(-1,0,0,0,1,0,0,0,1);function Sf(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,A,l,d=null,h=0,c=null,m=new WeakMap,g=null;function w(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let u=M.mapping;(u===Hn||u===si||u===Rs||u===Ps)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=e.get(M)}return M}function p(C){let M=C.background,u=m.get(C);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},m.set(C,u));let S=C.backgroundBlurriness;if(u.texture!==M||u.version!==M.pmremVersion||u.blurriness!==S){let F=M.image;if(!(F&&(M.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;g===null&&(g=new AA(i)),u.renderTarget=g.fromTexture(M,S,u.renderTarget),u.texture!==M&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),M.addEventListener("dispose",u.onTextureDispose),u.texture=M),u.version=M.pmremVersion,u.blurriness=S}return u.renderTarget.texture}function f(C){let M=!1,u=w(C);u===null?B(a,o):u&&u.isColor&&(B(u,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,M){let u=w(M);u&&u.isCubeTexture?(l===void 0&&(l=new Et(new jn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:wi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,F,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=u,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ef.makeRotationFromEuler(M.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yc),l.material.toneMapped=qe.getTransfer(u.colorSpace)!==nt,(d!==u||h!==u.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=u,h=u.version,c=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):u&&u.isTexture&&(A===void 0&&(A=new Et(new $n(2,2),new Wt({name:"BackgroundMaterial",uniforms:wi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=u,A.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,A.material.toneMapped=qe.getTransfer(u.colorSpace)!==nt,u.matrixAutoUpdate===!0&&u.updateMatrix(),A.material.uniforms.uvTransform.value.copy(u.matrix),(d!==u||h!==u.version||c!==i.toneMapping)&&(A.material.needsUpdate=!0,d=u,h=u.version,c=i.toneMapping),A.layers.enableAll(),C.unshift(A,A.geometry,A.material,0,0,null))}function B(C,M){C.getRGB(Ga,nA(i)),t.buffers.color.setClear(Ga.r,Ga.g,Ga.b,M,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,B(a,o)},render:f,addToRenderList:y,dispose:E}}function Cf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(D,_,I,U,O){let Y=!1,G=h(D,U,I,_);r!==G&&(r=G,l(r.object)),Y=m(D,U,I,O),Y&&g(D,U,I,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,E(D,_,I,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function A(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function h(D,_,I,U){let O=U.wireframe===!0,Y=n[_.id];Y===void 0&&(Y={},n[_.id]=Y);let G=D.isInstancedMesh===!0?D.id:0,Q=Y[G];Q===void 0&&(Q={},Y[G]=Q);let P=Q[I.id];P===void 0&&(P={},Q[I.id]=P);let J=P[O];return J===void 0&&(J=c(A()),P[O]=J),J}function c(D){let _=[],I=[],U=[];for(let O=0;O<t;O++)_[O]=0,I[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:I,attributeDivisors:U,object:D,attributes:{},index:null}}function m(D,_,I,U){let O=r.attributes,Y=_.attributes,G=0,Q=I.getAttributes();for(let P in Q)if(Q[P].location>=0){let re=O[P],Ae=Y[P];if(Ae===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(Ae=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(Ae=D.instanceColor)),re===void 0||re.attribute!==Ae||Ae&&re.data!==Ae.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(D,_,I,U){let O={},Y=_.attributes,G=0,Q=I.getAttributes();for(let P in Q)if(Q[P].location>=0){let re=Y[P];re===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let Ae={};Ae.attribute=re,re&&re.data&&(Ae.data=re.data),O[P]=Ae,G++}r.attributes=O,r.attributesNum=G,r.index=U}function w(){let D=r.newAttributes;for(let _=0,I=D.length;_<I;_++)D[_]=0}function p(D){f(D,0)}function f(D,_){let I=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;I[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),O[D]!==_&&(i.vertexAttribDivisor(D,_),O[D]=_)}function y(){let D=r.newAttributes,_=r.enabledAttributes;for(let I=0,U=_.length;I<U;I++)_[I]!==D[I]&&(i.disableVertexAttribArray(I),_[I]=0)}function B(D,_,I,U,O,Y,G){G===!0?i.vertexAttribIPointer(D,_,I,O,Y):i.vertexAttribPointer(D,_,I,U,O,Y)}function E(D,_,I,U){w();let O=U.attributes,Y=I.getAttributes(),G=_.defaultAttributeValues;for(let Q in Y){let P=Y[Q];if(P.location>=0){let J=O[Q];if(J===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let re=J.normalized,Ae=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let X=Ee.buffer,q=Ee.type,te=Ee.bytesPerElement,le=q===i.INT||q===i.UNSIGNED_INT||J.gpuType===ta;if(J.isInterleavedBufferAttribute){let ee=J.data,Te=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Je=J.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Ie=0;Ie<P.locationSize;Ie++)f(P.location+Ie,ee.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ie=0;Ie<P.locationSize;Ie++)p(P.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ie=0;Ie<P.locationSize;Ie++)B(P.location+Ie,Ae/P.locationSize,q,re,Te*te,(Je+Ae/P.locationSize*Ie)*te,le)}else{if(J.isInstancedBufferAttribute){for(let ee=0;ee<P.locationSize;ee++)f(P.location+ee,J.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ee=0;ee<P.locationSize;ee++)p(P.location+ee);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ee=0;ee<P.locationSize;ee++)B(P.location+ee,Ae/P.locationSize,q,re,Ae*te,Ae/P.locationSize*ee*te,le)}}else if(G!==void 0){let re=G[Q];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(P.location,re);break;case 3:i.vertexAttrib3fv(P.location,re);break;case 4:i.vertexAttrib4fv(P.location,re);break;default:i.vertexAttrib1fv(P.location,re)}}}}y()}function C(){F();for(let D in n){let _=n[D];for(let I in _){let U=_[I];for(let O in U){let Y=U[O];for(let G in Y)d(Y[G].object),delete Y[G];delete U[O]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let _=n[D.id];for(let I in _){let U=_[I];for(let O in U){let Y=U[O];for(let G in Y)d(Y[G].object),delete Y[G];delete U[O]}}delete n[D.id]}function u(D){for(let _ in n){let I=n[_];for(let U in I){let O=I[U];if(O[D.id]===void 0)continue;let Y=O[D.id];for(let G in Y)d(Y[G].object),delete Y[G];delete O[D.id]}}}function S(D){for(let _ in n){let I=n[_],U=D.isInstancedMesh===!0?D.id:0,O=I[U];if(O!==void 0){for(let Y in O){let G=O[Y];for(let Q in G)d(G[Q].object),delete G[Q];delete O[Y]}delete I[U],Object.keys(I).length===0&&delete n[_]}}}function F(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:u,initAttributes:w,enableAttribute:p,disableUnusedAttributes:y}}function bf(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function a(A,l,d){d!==0&&(i.drawArraysInstanced(n,A,l,d),t.update(l,n,d))}function o(A,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,d);let c=0;for(let m=0;m<d;m++)c+=l[m];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Kt&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let S=u===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Jt&&u!==Ot&&!S&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=A(l);d!==l&&(Oe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:c,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:B,maxFragmentUniforms:E,maxSamples:C,samples:M}}function Tf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new Ge,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){let m=h.length!==0||c||n!==0||s;return s=c,n=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,c){t=d(h,c,0)},this.setState=function(h,c,m){let g=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?d(null):l();else{let y=r?0:n,B=y*4,E=f.clippingState||null;A.value=E,E=d(g,c,B,m);for(let C=0;C!==B;++C)E[C]=t[C];f.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,c,m,g){let w=h!==null?h.length:0,p=null;if(w!==0){if(p=A.value,g!==!0||p===null){let f=m+w*4,y=c.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let B=0,E=m;B!==w;++B,E+=4)a.copy(h[B]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}A.value=p,A.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}var ic=256,If=3,Df=20,Ec=256,Sc=16,Rf=3,Pf=new V,_f=new Fe,$i=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ka(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pf}=r,A=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=A.autoClear,c=A.autoClearColor,m=A.autoClearDepth,g=A.autoClearStencil,w=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,w===null&&(e.background=A.getClearColor(_f));let p=new Ji(n,s,d);return p.position.copy(o),p.update(A,e),A.autoClear=h,A.autoClearColor=c,A.autoClearDepth=m,A.autoClearStencil=g,e.background=w,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ic,Qa(e))}_fromTexture(e,t){e.mapping===Hn||e.mapping===si?this._setSize(e.image.length===0?ic:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=za(e,!1,!1),n=Math.log2(e)-If;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=za(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lf(),this._integrationMaterial=Uf());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rf)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let A=o>0?Math.log2(t)+.5*Math.log2(6/(Ec*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ff());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Lf(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ec}u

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
	`)}function Uf(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sc}},`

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
	`)}function Ff(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Df}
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
	`)}function Nf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,m=!1){return c==null?null:m?a(c):r(c)}function r(c){if(c&&c.isTexture){let m=c.mapping;if(m===Rs||m===Ps)if(e.has(c)){let g=e.get(c).texture;return o(g,c.mapping)}else{let g=c.image;if(g&&g.height>0){let w=new ks(g.height);return w.fromEquirectangularTexture(i,c),e.set(c,w),c.addEventListener("dispose",l),o(w.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let m=c.mapping,g=m===Rs||m===Ps,w=m===Hn||m===si;if(g||w){let p=t.get(c),f=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new $i(i)),p=g?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let y=c.image;return g&&y&&y.height>0||w&&y&&A(y)?(n===null&&(n=new $i(i)),p=g?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",d),p.texture):null}}}return c}function o(c,m){return m===Rs?c.mapping=Hn:m===Ps&&(c.mapping=si),c}function A(c){let m=0,g=6;for(let w=0;w<g;w++)c[w]!==void 0&&m++;return m===g}function l(c){let m=c.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(c){let m=c.target;m.removeEventListener("dispose",d);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Of(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Qf(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){A(g.target)}function A(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let w=r.get(g);w&&(e.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function d(g){let w=g.attributes;for(let p in w)e.update(w[p],i.ARRAY_BUFFER)}function h(g){let w=g.index,p=g.attributes.position,f=0;if(p===void 0)return;let y=w!==null?w.count:p.count-1,B=p.count>=65535?xs:gs,E=new B(Math.ceil(y/3)*6,1),C=E.array;if(w!==null){let u=w.array;f=w.version;for(let S=0,F=0;S<y;S+=3){let T=u[S+0],D=u[S+1],_=u[S+2];C[F++]=T,C[F++]=D,C[F++]=D,C[F++]=_,C[F++]=_,C[F++]=T}}else{f=p.version;for(let u=0,S=0;u<y;u+=3){let F=u+0,T=u+1,D=u+2;C[S++]=F,C[S++]=T,C[S++]=T,C[S++]=D,C[S++]=D,C[S++]=F}}E.version=f;let M=r.get(g);M&&e.remove(M),r.set(g,E)}function c(g){let w=r.get(g);if(w){let p=g.index;p!==null&&w.version<p.version&&h(g)}else h(g);return r.get(g)}function m(){for(let g in s){let w=s[g].deref();w!==void 0&&A(w)}}return{get:l,update:d,getWireframeAttribute:c,dispose:m}}function Gf(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function A(h,c){i.drawElements(n,c,r,h*a),t.update(c,n,1)}function l(h,c,m){m!==0&&(i.drawElementsInstanced(n,c,r,h*a,m),t.update(c,n,m))}function d(h,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,h,0,m);let w=0;for(let p=0;p<m;p++)w+=c[p];t.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=l,this.renderMultiDraw=d}function Hf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kf(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,A){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,c=n.get(o);if(c===void 0||c.count!==h){let F=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",F)};c!==void 0&&c.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],B=0;m===!0&&(B=1),g===!0&&(B=2),w===!0&&(B=3);let E=o.attributes.position.count*B,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*C*4*h),u=new fs(M,E,C,h);u.type=Ot,u.needsUpdate=!0;let S=B*4;for(let T=0;T<h;T++){let D=p[T],_=f[T],I=y[T],U=E*C*4*T;for(let O=0;O<D.count;O++){let Y=O*S;m===!0&&(s.fromBufferAttribute(D,O),M[U+Y+0]=s.x,M[U+Y+1]=s.y,M[U+Y+2]=s.z,M[U+Y+3]=0),g===!0&&(s.fromBufferAttribute(_,O),M[U+Y+4]=s.x,M[U+Y+5]=s.y,M[U+Y+6]=s.z,M[U+Y+7]=0),w===!0&&(s.fromBufferAttribute(I,O),M[U+Y+8]=s.x,M[U+Y+9]=s.y,M[U+Y+10]=s.z,M[U+Y+11]=I.itemSize===4?s.w:1)}}c={count:h,texture:u,size:new Qe(E,C)},n.set(o,c),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let w=0;w<l.length;w++)m+=l[w];let g=o.morphTargetsRelative?1:1-m;A.getUniforms().setValue(i,"morphTargetBaseInfluence",g),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function zf(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,h=l.geometry,c=e.get(l,h);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return c}function o(){r=new WeakMap}function A(l){let d=l.target;d.removeEventListener("dispose",A),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Vf={[Fo]:"LINEAR_TONE_MAPPING",[No]:"REINHARD_TONE_MAPPING",[Oo]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Ds]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function Wf(i,e,t,n,s,r){let a=new Pt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,l=null,d=new Vt;d.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let h=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Et(d,h),m=new gi(-1,1,1,-1,0,1),g=null,w=null,p=!1,f,y=null,B=[],E=!1,C=performance.now();this.setSize=function(M,u){a.setSize(M,u),o!==null&&o.setSize(M,u),A!==null&&A.setSize(M,u);for(let S=0;S<B.length;S++){let F=B[S];F.setSize&&F.setSize(M,u)}},this.setEffects=function(M){B=M,E=B.length>0&&B[0].isRenderPass===!0;let u=a.width,S=a.height;B.length>0&&o===null&&(o=new Pt(u,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}),A=new Pt(u,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&B.some(T=>T.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&l===null&&(l=new Qn(u,S),r===!0&&(l.format=Dn,l.type=Mi)),a.dispose(),a.depthTexture=F?l:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let T=0;T<B.length;T++){let D=B[T];D.setSize&&D.setSize(u,S),F&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,u){if(p||M.toneMapping===In&&B.length===0)return!1;if(y=u,u!==null){let S=u.width,F=u.height;(a.width!==S||a.height!==F)&&this.setSize(S,F)}return E===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=In,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=f,p=!0;let u=performance.now(),S=(u-C)/1e3;C=u;let F=a,T=o;for(let D=0;D<B.length;D++){let _=B[D];_.enabled!==!1&&(_.render(M,T,F,S),_.needsSwap!==!1&&(F=T,T=T===o?A:o))}if(g!==M.outputColorSpace||w!==M.toneMapping){g=M.outputColorSpace,w=M.toneMapping,h.defines={},qe.getTransfer(g)===nt&&(h.defines.SRGB_TRANSFER="");let D=Vf[w];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=F.texture,M.setRenderTarget(y),M.render(c,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var Cc=new kt,bc=new Qn(1,1),Bc=new Es(1),Tc=new fs,Ic=new Nr,Dc=new ws,sc=[],rc=[],ac=new Float32Array(16),oc=new Float32Array(9),Ac=new Float32Array(4);function ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sc[s];if(r===void 0&&(r=new Float32Array(s),sc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=rc[e];t===void 0&&(t=new Int32Array(e),rc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Jf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function Kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function qf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Bt(t,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),Tt(t,n)}}function Zf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Bt(t,n))return;oc.set(n),i.uniformMatrix3fv(this.addr,!1,oc),Tt(t,n)}}function jf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Bt(t,n))return;ac.set(n),i.uniformMatrix4fv(this.addr,!1,ac),Tt(t,n)}}function $f(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function ip(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Ya(i){return i.version===0&&(i.compareFunction=jo,i.needsUpdate=!0),i}function op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ya(bc):r=Cc,t.setTexture2D(e||r,s)}function Ap(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ic,s)}function lp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ya(Bc):r=Dc,t.setTextureCube(e||r,s)}function cp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tc,s)}function hp(i){switch(i){case 5126:return Yf;case 35664:return Xf;case 35665:return Jf;case 35666:return Kf;case 35674:return qf;case 35675:return Zf;case 35676:return jf;case 5124:case 35670:return $f;case 35667:case 35671:return ep;case 35668:case 35672:return tp;case 35669:case 35673:return np;case 5125:return ip;case 36294:return sp;case 36295:return rp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}function up(i,e){i.uniform1fv(this.addr,e)}function dp(i,e){let t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function fp(i,e){let t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function pp(i,e){let t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function mp(i,e){let t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gp(i,e){let t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xp(i,e){let t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vp(i,e){i.uniform1iv(this.addr,e)}function Mp(i,e){i.uniform2iv(this.addr,e)}function wp(i,e){i.uniform3iv(this.addr,e)}function yp(i,e){i.uniform4iv(this.addr,e)}function Ep(i,e){i.uniform1uiv(this.addr,e)}function Sp(i,e){i.uniform2uiv(this.addr,e)}function Cp(i,e){i.uniform3uiv(this.addr,e)}function bp(i,e){i.uniform4uiv(this.addr,e)}function Bp(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ya(bc):a=Cc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tp(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ic,r[a])}function Ip(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ya(Bc):a=Dc;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dp(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tc,r[a])}function Rp(i){switch(i){case 5126:return up;case 35664:return dp;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return xp;case 5124:case 35670:return vp;case 35667:case 35671:return Mp;case 35668:case 35672:return wp;case 35669:case 35673:return yp;case 5125:return Ep;case 36294:return Sp;case 36295:return Cp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Dp}}var lA=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hp(t.type)}},cA=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rp(t.type)}},hA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},aA=/(\w+)(\])?(\[|\.)?/g;function lc(i,e){i.seq.push(e),i.map[e.id]=e}function Pp(i,e,t){let n=i.name,s=n.length;for(aA.lastIndex=0;;){let r=aA.exec(n),a=aA.lastIndex,o=r[1],A=r[2]==="]",l=r[3];if(A&&(o=o|0),l===void 0||l==="["&&a+2===s){lc(t,l===void 0?new lA(o,i,e):new cA(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new hA(o),lc(t,h)),t=h}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),A=e.getUniformLocation(t,o.name);Pp(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _p=37297,Lp=0;function Up(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hc=new Ge;function Fp(i){qe._getMatrix(hc,qe.workingColorSpace,i);let e=`mat3( ${hc.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case us:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Up(i.getShaderSource(e),o)}else return r}function Np(i,e){let t=Fp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Op={[Fo]:"Linear",[No]:"Reinhard",[Oo]:"Cineon",[Qo]:"ACESFilmic",[Ho]:"AgX",[Ds]:"Neutral",[Go]:"Custom"};function Qp(i,e){let t=Op[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new V;function Gp(){qe.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function kp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hs(i){return i!==""}function dc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function uA(i){return i.replace(Vp,Wp)}function Wp(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uA(t)}var Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(i){return i.replace(Yp,Xp)}function Xp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Jp={[xi]:"SHADOWMAP_TYPE_PCF",[Ki]:"SHADOWMAP_TYPE_VSM"};function Kp(i){return Jp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qp={[si]:"ENVMAP_MODE_REFRACTION"};function Zp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jp={[Uo]:"ENVMAP_BLENDING_MULTIPLY",[Ll]:"ENVMAP_BLENDING_MIX",[Ul]:"ENVMAP_BLENDING_ADD"};function $p(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jp[i.combine]||"ENVMAP_BLENDING_NONE"}function em(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,A=Kp(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Zp(t),h=$p(t),c=Hp(t),m=kp(r),g=s.createProgram(),w,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(w=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?We.tonemapping_pars_fragment:"",t.toneMapping!==In?Qp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Np("linearToOutputTexel",t.outputColorSpace),Gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=uA(a),a=dc(a,t),a=fc(a,t),o=uA(o),o=dc(o,t),o=fc(o,t),a=pc(a),o=pc(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,w=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",t.glslVersion===$o?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+w+a,B=f+p+o,E=cc(s,s.VERTEX_SHADER,y),C=cc(s,s.FRAGMENT_SHADER,B);s.attachShader(g,E),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",_=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(C)||"",U=D.trim(),O=_.trim(),Y=I.trim(),G=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,C);else{let P=uc(s,E,"vertex"),J=uc(s,C,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+P+`
`+J)}else U!==""?Oe("WebGLProgram: Program Info Log:",U):(O===""||Y==="")&&(Q=!1);Q&&(T.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:w},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(C),u=new ji(s,g),S=zp(s,g)}let u;this.getUniforms=function(){return u===void 0&&M(this),u};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,_p)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=C,this}var tm=0,dA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fA(e),t.set(e,n)),n}},fA=class{constructor(e){this.id=tm++,this.code=e,this.usedTimes=0}};function nm(i){return i===ri||i===Ns||i===Os}function im(i,e,t,n,s,r){let a=new ps,o=new dA,A=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(u){return A.add(u),u===0?"uv":`uv${u}`}function g(u,S,F,T,D,_){let I=T.fog,U=D.geometry,O=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?T.environment:null,Y=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,G=e.get(u.envMap||O,Y),Q=c[u.type],P=n.precision;u.precision!==null&&(P=n.getMaxPrecision(u.precision),P!==u.precision&&Oe("WebGLProgram.getParameters:",u.precision,"not supported, using",P,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=J!==void 0?J.length:0,Ae=0;U.morphAttributes.position!==void 0&&(Ae=1),U.morphAttributes.normal!==void 0&&(Ae=2),U.morphAttributes.color!==void 0&&(Ae=3);let Ee,X,q,te;if(Q){let ve=Pn[Q];Ee=ve.vertexShader,X=ve.fragmentShader}else{Ee=u.vertexShader,X=u.fragmentShader;let ve=o.getVertexShaderStage(u),Ve=o.getFragmentShaderStage(u);o.update(u,ve,Ve),q=ve.id,te=Ve.id}let le=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),Te=D.isInstancedMesh===!0,Je=D.isBatchedMesh===!0,Ie=!!u.map,me=!!u.matcap,be=!!G,Be=be&&G.isPMREMTexture===!0,ae=!!u.aoMap,tt=!!u.lightMap,It=!!u.bumpMap&&u.wireframe===!1,Ze=!!u.normalMap,vt=!!u.displacementMap,gt=!!u.emissiveMap,Mt=!!u.metalnessMap,$e=!!u.roughnessMap,sn=u.anisotropy>0,N=u.clearcoat>0,rn=u.diffuseRoughness>0,dt=u.dispersion>0,ft=u.retroreflectivity>0,ue=u.iridescence>0,St=u.sheen>0,_e=u.transmission>0,He=sn&&!!u.anisotropyMap,b=N&&!!u.clearcoatMap,x=N&&!!u.clearcoatNormalMap,H=N&&!!u.clearcoatRoughnessMap,ne=rn&&!!u.diffuseRoughnessMap,$=ue&&!!u.iridescenceMap,ce=ue&&!!u.iridescenceThicknessMap,de=St&&!!u.sheenColorMap,Z=St&&!!u.sheenRoughnessMap,j=!!u.specularMap,he=!!u.specularColorMap,ye=!!u.specularIntensityMap,R=_e&&!!u.transmissionMap,K=_e&&!!u.thicknessMap,ie=!!u.gradientMap,oe=!!u.alphaMap,ge=u.alphaTest>0,xe=!!u.alphaHash,Le=!!u.extensions,se=In;u.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(se=i.toneMapping);let ze=Be?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Re={shaderID:Q,shaderType:u.type,shaderName:u.name,vertexShader:Ee,fragmentShader:X,defines:u.defines,customVertexShaderID:q,customFragmentShaderID:te,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:P,batching:Je,batchingColor:Je&&D._colorsTexture!==null,instancing:Te,instancingColor:Te&&D.instanceColor!==null,instancingMorph:Te&&D.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ie,matcap:me,envMap:be,envMapMode:be&&G.mapping,envMapPMREM:Be,envMapMaxLod:Be?ze.length-1:null,envMapSize:Be?ze[0].width:null,aoMap:ae,lightMap:tt,bumpMap:It,normalMap:Ze,displacementMap:vt,emissiveMap:gt,normalMapObjectSpace:Ze&&u.normalMapType===Ol,normalMapTangentSpace:Ze&&u.normalMapType===Oa,packedNormalMap:Ze&&u.normalMapType===Oa&&nm(u.normalMap.format),metalnessMap:Mt,roughnessMap:$e,anisotropy:sn,anisotropyMap:He,clearcoat:N,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:rn,diffuseRoughnessMap:ne,dispersion:dt,retroreflection:ft,iridescence:ue,iridescenceMap:$,iridescenceThicknessMap:ce,sheen:St,sheenColorMap:de,sheenRoughnessMap:Z,specularMap:j,specularColorMap:he,specularIntensityMap:ye,transmission:_e,transmissionMap:R,thicknessMap:K,gradientMap:ie,opaque:u.transparent===!1&&u.blending===qi&&u.alphaToCoverage===!1,alphaMap:oe,alphaTest:ge,alphaHash:xe,combine:u.combine,mapUv:Ie&&m(u.map.channel),aoMapUv:ae&&m(u.aoMap.channel),lightMapUv:tt&&m(u.lightMap.channel),bumpMapUv:It&&m(u.bumpMap.channel),normalMapUv:Ze&&m(u.normalMap.channel),displacementMapUv:vt&&m(u.displacementMap.channel),emissiveMapUv:gt&&m(u.emissiveMap.channel),metalnessMapUv:Mt&&m(u.metalnessMap.channel),roughnessMapUv:$e&&m(u.roughnessMap.channel),anisotropyMapUv:He&&m(u.anisotropyMap.channel),clearcoatMapUv:b&&m(u.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&m(u.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(u.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&m(u.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(u.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(u.sheenRoughnessMap.channel),specularMapUv:j&&m(u.specularMap.channel),specularColorMapUv:he&&m(u.specularColorMap.channel),specularIntensityMapUv:ye&&m(u.specularIntensityMap.channel),transmissionMapUv:R&&m(u.transmissionMap.channel),thicknessMapUv:K&&m(u.thicknessMap.channel),alphaMapUv:oe&&m(u.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ze||sn),vertexNormals:!!U.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ie||oe),fog:!!I,useFog:u.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||U.attributes.normal===void 0&&Ze===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:_.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ie&&u.map.isVideoTexture===!0&&qe.getTransfer(u.map.colorSpace)===nt,decodeVideoTextureEmissive:gt&&u.emissiveMap.isVideoTexture===!0&&qe.getTransfer(u.emissiveMap.colorSpace)===nt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Xt,flipSided:u.side===Yt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Le&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&u.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Re.vertexUv1s=A.has(1),Re.vertexUv2s=A.has(2),Re.vertexUv3s=A.has(3),A.clear(),Re}function w(u){let S=[];if(u.shaderID?S.push(u.shaderID):(S.push(u.customVertexShaderID),S.push(u.customFragmentShaderID)),u.defines!==void 0)for(let F in u.defines)S.push(F),S.push(u.defines[F]);return u.isRawShaderMaterial===!1&&(p(S,u),f(S,u)),S.push(u.customProgramCacheKey),S.join()}function p(u,S){u.push(S.precision),u.push(S.outputColorSpace),u.push(S.envMapMode),u.push(S.envMapPMREM),u.push(S.envMapMaxLod),u.push(S.envMapSize),u.push(S.mapUv),u.push(S.alphaMapUv),u.push(S.lightMapUv),u.push(S.aoMapUv),u.push(S.bumpMapUv),u.push(S.normalMapUv),u.push(S.displacementMapUv),u.push(S.emissiveMapUv),u.push(S.metalnessMapUv),u.push(S.roughnessMapUv),u.push(S.anisotropyMapUv),u.push(S.clearcoatMapUv),u.push(S.clearcoatNormalMapUv),u.push(S.clearcoatRoughnessMapUv),u.push(S.diffuseRoughnessMapUv),u.push(S.iridescenceMapUv),u.push(S.iridescenceThicknessMapUv),u.push(S.sheenColorMapUv),u.push(S.sheenRoughnessMapUv),u.push(S.specularMapUv),u.push(S.specularColorMapUv),u.push(S.specularIntensityMapUv),u.push(S.transmissionMapUv),u.push(S.thicknessMapUv),u.push(S.combine),u.push(S.fogExp2),u.push(S.sizeAttenuation),u.push(S.morphTargetsCount),u.push(S.numSunLights),u.push(S.numDirLights),u.push(S.numPointLights),u.push(S.numSpotLights),u.push(S.numSpotLightMaps),u.push(S.numHemiLights),u.push(S.numRectAreaLights),u.push(S.numSunLightShadows),u.push(S.numDirLightShadows),u.push(S.numPointLightShadows),u.push(S.numSpotLightShadows),u.push(S.numSpotLightShadowsWithMaps),u.push(S.numLightProbeGrids),u.push(S.shadowMapType),u.push(S.toneMapping),u.push(S.numClippingPlanes),u.push(S.numClipIntersection),u.push(S.depthPacking)}function f(u,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function y(u){let S=c[u.type],F;if(S){let T=Pn[S];F=Zl.clone(T.uniforms)}else F=u.uniforms;return F}function B(u,S){let F=d.get(S);return F!==void 0?++F.usedTimes:(F=new em(i,S,u,s),l.push(F),d.set(S,F)),F}function E(u){if(--u.usedTimes===0){let S=l.indexOf(u);l[S]=l[l.length-1],l.pop(),d.delete(u.cacheKey),u.destroy()}}function C(u){o.remove(u)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:y,acquireProgram:B,releaseProgram:E,releaseShaderCache:C,programs:l,dispose:M}}function sm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function o(c,m,g,w,p,f){let y=i[e];return y===void 0?(y={id:c.id,object:c,geometry:m,material:g,materialVariant:a(c),groupOrder:w,renderOrder:c.renderOrder,z:p,group:f},i[e]=y):(y.id=c.id,y.object=c,y.geometry=m,y.material=g,y.materialVariant=a(c),y.groupOrder=w,y.renderOrder=c.renderOrder,y.z=p,y.group=f),e++,y}function A(c,m,g,w,p,f,y){y.reversedDepth===!0&&(p=-p);let B=o(c,m,g,w,p,f);g.transmission>0?n.push(B):g.transparent===!0?s.push(B):t.push(B)}function l(c,m,g,w,p,f){let y=o(c,m,g,w,p,f);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function d(c,m){t.length>1&&t.sort(c||rm),n.length>1&&n.sort(m||gc),s.length>1&&s.sort(m||gc)}function h(){for(let c=e,m=i.length;c<m;c++){let g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:h,sort:d}}function am(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new xc,i.set(n,[a])):s>=r.length?(a=new xc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Fe};break;case"SpotLight":t={position:new V,direction:new V,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Am(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lm=0;function cm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hm(i){let e=new om,t=Am(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new at,a=new at;function o(l){let d=0,h=0,c=0,m=0,g=0,w=0,p=0,f=0,y=0,B=0,E=0,C=0,M=0,u=0,S=0,F=0;l.sort(cm);for(let D=0,_=l.length;D<_;D++){let I=l[D],U=I.color,O=I.intensity,Y=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ri?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=U.r*O,h+=U.g*O,c+=U.b*O;else if(I.isSunLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let P=I.shadow,J=t.get(I);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=G;let re=P.getViewportCount();for(let Ae=0;Ae<re;Ae++)n.sunShadowMatrix[w+Ae]=P.getMatrix(Ae),n.sunShadowCascade[w+Ae]=P._cascadeData[Ae];w+=re,g++}n.sun[m]=Q,m++}else if(I.isDirectionalLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let P=I.shadow,J=t.get(I);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,C++}n.directional[p]=Q,p++}else if(I.isSpotLight){let Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(U).multiplyScalar(O),Q.distance=Y,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[y]=Q;let P=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,P.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[y]=P.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=G,u++}y++}else if(I.isRectAreaLight){let Q=e.get(I);Q.color.copy(U).multiplyScalar(O),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[B]=Q,B++}else if(I.isPointLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let P=I.shadow,J=t.get(I);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,J.shadowCameraNear=P.camera.near,J.shadowCameraFar=P.camera.far,n.pointShadow[f]=J,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=I.shadow.matrix,M++}n.point[f]=Q,f++}else if(I.isHemisphereLight){let Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(O),Q.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[E]=Q,E++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=c;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==f||T.spotLength!==y||T.rectAreaLength!==B||T.hemiLength!==E||T.numSunShadows!==g||T.numDirectionalShadows!==C||T.numPointShadows!==M||T.numSpotShadows!==u||T.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=B,n.point.length=f,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,T.sunLength=m,T.directionalLength=p,T.pointLength=f,T.spotLength=y,T.rectAreaLength=B,T.hemiLength=E,T.numSunShadows=g,T.numDirectionalShadows=C,T.numPointShadows=M,T.numSpotShadows=u,T.numSpotMaps=S,n.version=lm++)}function A(l,d){let h=0,c=0,m=0,g=0,w=0,p=0,f=d.matrixWorldInverse;for(let y=0,B=l.length;y<B;y++){let E=l[y];if(E.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(f),h++}else if(E.isDirectionalLight){let C=n.directional[c];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),c++}else if(E.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let C=n.rectArea[w];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),w++}else if(E.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),m++}else if(E.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(f),p++}}}return{setup:o,setupView:A,state:n}}function vc(i){let e=new hm(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function A(){e.setup(t),s.sort((h,c)=>h.priority-c.priority||h.id-c.id)}function l(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:A,setupLightsView:l,pushLight:a,pushShadow:o}}function um(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vc(i),e.set(s,[o])):r>=a.length?(o=new vc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`,pm=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],mm=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Mc=new at,Gs=new V,oA=new V;function gm(i,e,t){let n=new Zn,s=new Qe,r=new Qe,a=new lt,o=new Yi,A=new Hr,l={},d=t.maxTextureSize,h={[ii]:Yt,[Yt]:ii,[Xt]:Xt},c=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:dm,fragmentShader:fm}),m=c.clone();m.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Et(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xi;let f=this.type;this.render=function(M,u,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===pl&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xi);let F=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),_=i.state;_.setBlending(Tn),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let I=f!==this.type;I&&u.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=M.length;U<O;U++){let Y=M[U],G=Y.shadow;if(G===void 0){Oe("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=P,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ki){if(Y.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pt(s.x,s.y,{format:ri,type:vn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Qn(s.x,s.y,Ot),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Cn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At}else Y.isPointLight?(G.map=new ks(s.x),G.map.depthTexture=new Es(s.x,xn)):(G.map=new Pt(s.x,s.y),G.map.depthTexture=new Qn(s.x,s.y,xn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Cn,this.type===xi?(G.map.depthTexture.compareFunction=P?Zo:qo,G.map.depthTexture.minFilter=bt,G.map.depthTexture.magFilter=bt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,S);let re=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Ae=0;Ae<J;Ae++){let Ee=G.getCamera(Ae);if(Y.isPointLight){let X=G.camera,q=G.matrix,te=Y.distance||X.far;te!==X.far&&(X.far=te,X.updateProjectionMatrix()),Gs.setFromMatrixPosition(Y.matrixWorld),X.position.copy(Gs),oA.copy(X.position),oA.add(pm[Ae]),X.up.copy(mm[Ae]),X.lookAt(oA),X.updateMatrixWorld(),q.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Mc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Mc,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(G.map),i.clear());let X=G.getViewport(Ae);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),_.viewport(a)}n=G.getFrustum(Ae),E(u,S,Ee,Y,re,this.type)}G.isPointLightShadow!==!0&&this.type===Ki&&y(G,S),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(F,T,D)};function y(M,u){let S=e.update(w);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pt(s.x,s.y,{format:ri,type:vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(u,null,S,c,w,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(u,null,S,m,w,null)}function B(M,u,S,F){let T=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?A:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let _=T.uuid,I=u.uuid,U=l[_];U===void 0&&(U={},l[_]=U);let O=U[I];O===void 0&&(O=T.clone(),U[I]=O,u.addEventListener("dispose",C)),T=O}if(T.visible=u.visible,T.wireframe=u.wireframe,F===Ki?T.side=u.shadowSide!==null?u.shadowSide:u.side:T.side=u.shadowSide!==null?u.shadowSide:h[u.side],T.alphaMap=u.alphaMap,T.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,T.map=u.map,T.clipShadows=u.clipShadows,T.clippingPlanes=u.clippingPlanes,T.clipIntersection=u.clipIntersection,T.displacementMap=u.displacementMap,T.displacementScale=u.displacementScale,T.displacementBias=u.displacementBias,T.wireframeLinewidth=u.wireframeLinewidth,T.linewidth=u.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let _=i.properties.get(T);_.light=S}return T}function E(M,u,S,F,T,D){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ki)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let U=e.update(M),O=M.material;if(Array.isArray(O)){let Y=U.groups;for(let G=0,Q=Y.length;G<Q;G++){let P=Y[G],J=O[P.materialIndex];if(J&&J.visible){let re=B(M,J,F,D);M.onBeforeShadow(i,M,u,S,U,re,P),i.renderBufferDirect(S,null,U,re,M,P),M.onAfterShadow(i,M,u,S,U,re,P)}}}else if(O.visible){let Y=B(M,O,F,D);M.onBeforeShadow(i,M,u,S,U,Y,null),i.renderBufferDirect(S,null,U,Y,M,null),M.onAfterShadow(i,M,u,S,U,Y,null)}}let I=M.children;for(let U=0,O=I.length;U<O;U++)E(I[U],u,S,F,T,D)}function C(M){M.target.removeEventListener("dispose",C);for(let S in l){let F=l[S],T=M.target.uuid;T in F&&(F[T].dispose(),delete F[T])}}}function xm(i,e){function t(){let R=!1,K=new lt,ie=null,oe=new lt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!R&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){R=ge},setClear:function(ge,xe,Le,se,ze){ze===!0&&(ge*=se,xe*=se,Le*=se),K.set(ge,xe,Le,se),oe.equals(K)===!1&&(i.clearColor(ge,xe,Le,se),oe.copy(K))},reset:function(){R=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let R=!1,K=!1,ie=null,oe=null,ge=null;return{setReversed:function(xe){if(K!==xe){let Le=e.get("EXT_clip_control");xe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),K=xe;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(xe){xe?ee(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!R&&(i.depthMask(xe),ie=xe)},setFunc:function(xe){if(K&&(xe=Kl[xe]),oe!==xe){switch(xe){case Cr:i.depthFunc(i.NEVER);break;case br:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Tr:i.depthFunc(i.EQUAL);break;case Ir:i.depthFunc(i.GEQUAL);break;case Dr:i.depthFunc(i.GREATER);break;case Rr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=xe}},setLocked:function(xe){R=xe},setClear:function(xe){ge!==xe&&(ge=xe,K&&(xe=1-xe),i.clearDepth(xe))},reset:function(){R=!1,ie=null,oe=null,ge=null,K=!1}}}function s(){let R=!1,K=null,ie=null,oe=null,ge=null,xe=null,Le=null,se=null,ze=null;return{setTest:function(Re){R||(Re?ee(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Re){K!==Re&&!R&&(i.stencilMask(Re),K=Re)},setFunc:function(Re,ve,Ve){(ie!==Re||oe!==ve||ge!==Ve)&&(i.stencilFunc(Re,ve,Ve),ie=Re,oe=ve,ge=Ve)},setOp:function(Re,ve,Ve){(xe!==Re||Le!==ve||se!==Ve)&&(i.stencilOp(Re,ve,Ve),xe=Re,Le=ve,se=Ve)},setLocked:function(Re){R=Re},setClear:function(Re){ze!==Re&&(i.clearStencil(Re),ze=Re)},reset:function(){R=!1,K=null,ie=null,oe=null,ge=null,xe=null,Le=null,se=null,ze=null}}}let r=new t,a=new n,o=new s,A={},l=new WeakMap,d={},h={},c={},m=new WeakMap,g=[],w=null,p=!1,f=null,y=null,B=null,E=null,C=null,M=null,u=null,S=new Fe(0,0,0),F=0,T=!1,D=null,_=null,I=null,U=null,O=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(P)[1]),G=Q>=1):P.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),G=Q>=2);let J=null,re={},Ae=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),X=new lt().fromArray(Ae),q=new lt().fromArray(Ee);function te(R,K,ie,oe){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(R,xe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ie;Le++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(K+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let le={};le[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Oi),Ze(!1),vt(Io),ee(i.CULL_FACE),tt(Tn);function ee(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function Te(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function Je(R,K){return R===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===K&&c[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),c[i.DRAW_FRAMEBUFFER]=K,c[i.READ_FRAMEBUFFER]=K,!0):c[R]===K?!1:(i.bindFramebuffer(R,K),c[R]=K,!0)}function Ie(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),c[R]||null}function me(R,K){let ie=g,oe=!1;if(R){ie=m.get(K),ie===void 0&&(ie=[],m.set(K,ie));let ge=R.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Le=ge.length;xe<Le;xe++)ie[xe]=i.COLOR_ATTACHMENT0+xe;ie.length=ge.length,oe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ie)}function be(R){return w!==R?(i.useProgram(R),w=R,!0):!1}let Be={[vi]:i.FUNC_ADD,[gl]:i.FUNC_SUBTRACT,[xl]:i.FUNC_REVERSE_SUBTRACT};Be[vl]=i.MIN,Be[Ml]=i.MAX;let ae={[wl]:i.ZERO,[yl]:i.ONE,[El]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[Il]:i.SRC_ALPHA_SATURATE,[Bl]:i.DST_COLOR,[Cl]:i.DST_ALPHA,[Sl]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[Tl]:i.ONE_MINUS_DST_COLOR,[bl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Rl]:i.ONE_MINUS_CONSTANT_COLOR,[Pl]:i.CONSTANT_ALPHA,[_l]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(R,K,ie,oe,ge,xe,Le,se,ze,Re){if(R===Tn){p===!0&&(Te(i.BLEND),p=!1);return}if(p===!1&&(ee(i.BLEND),p=!0),R!==ml){if(R!==f||Re!==T){if((y!==vi||C!==vi)&&(i.blendEquation(i.FUNC_ADD),y=vi,C=vi),Re)switch(R){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case Ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",R);break}else switch(R){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ro:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Po:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",R);break}B=null,E=null,M=null,u=null,S.set(0,0,0),F=0,f=R,T=Re}return}ge=ge||K,xe=xe||ie,Le=Le||oe,(K!==y||ge!==C)&&(i.blendEquationSeparate(Be[K],Be[ge]),y=K,C=ge),(ie!==B||oe!==E||xe!==M||Le!==u)&&(i.blendFuncSeparate(ae[ie],ae[oe],ae[xe],ae[Le]),B=ie,E=oe,M=xe,u=Le),(se.equals(S)===!1||ze!==F)&&(i.blendColor(se.r,se.g,se.b,ze),S.copy(se),F=ze),f=R,T=!1}function It(R,K){R.side===Xt?Te(i.CULL_FACE):ee(i.CULL_FACE);let ie=R.side===Yt;K&&(ie=!ie),Ze(ie),R.blending===qi&&R.transparent===!1?tt(Tn):tt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let oe=R.stencilWrite;o.setTest(oe),oe&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Mt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(R){D!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),D=R)}function vt(R){R!==dl?(ee(i.CULL_FACE),R!==_&&(R===Io?i.cullFace(i.BACK):R===fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),_=R}function gt(R){R!==I&&(G&&i.lineWidth(R),I=R)}function Mt(R,K,ie){R?(ee(i.POLYGON_OFFSET_FILL),(U!==K||O!==ie)&&(U=K,O=ie,a.getReversed()&&(K=-K,ie=-ie),i.polygonOffset(K,ie))):Te(i.POLYGON_OFFSET_FILL)}function $e(R){R?ee(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function sn(R){R===void 0&&(R=i.TEXTURE0+Y-1),J!==R&&(i.activeTexture(R),J=R)}function N(R,K,ie){ie===void 0&&(J===null?ie=i.TEXTURE0+Y-1:ie=J);let oe=re[ie];oe===void 0&&(oe={type:void 0,texture:void 0},re[ie]=oe),(oe.type!==R||oe.texture!==K)&&(J!==ie&&(i.activeTexture(ie),J=ie),i.bindTexture(R,K||le[R]),oe.type=R,oe.texture=K)}function rn(){let R=re[J];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}}function ue(){try{i.texSubImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}}function St(){try{i.texSubImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}}function b(){try{i.texStorage2D(...arguments)}catch(R){Ue("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Ue("WebGLState:",R)}}function H(){try{i.texImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}}function ne(){try{i.texImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}}function $(R){return h[R]!==void 0?h[R]:i.getParameter(R)}function ce(R,K){h[R]!==K&&(i.pixelStorei(R,K),h[R]=K)}function de(R){X.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),X.copy(R))}function Z(R){q.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),q.copy(R))}function j(R,K){let ie=l.get(K);ie===void 0&&(ie=new WeakMap,l.set(K,ie));let oe=ie.get(R);oe===void 0&&(oe=i.getUniformBlockIndex(K,R.name),i.uniformBlockBinding(K,oe,oe),ie.set(R,oe))}function he(R,K,ie){let ge=l.get(K).get(R);A[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),A[ge]=ie)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},J=null,re={},c={},A={},m=new WeakMap,g=[],w=null,p=!1,f=null,y=null,B=null,E=null,C=null,M=null,u=null,S=new Fe(0,0,0),F=0,T=!1,D=null,_=null,I=null,U=null,O=null,X.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:Te,bindFramebuffer:Je,getBoundFramebuffer:Ie,drawBuffers:me,useProgram:be,setBlending:tt,setMaterial:It,setFlipSided:Ze,setCullFace:vt,setLineWidth:gt,setPolygonOffset:Mt,setScissorTest:$e,activeTexture:sn,bindTexture:N,unbindTexture:rn,compressedTexImage2D:dt,compressedTexImage3D:ft,texImage2D:H,texImage3D:ne,pixelStorei:ce,getParameter:$,updateUBOMapping:j,uniformBlockBinding:he,texStorage2D:b,texStorage3D:x,texSubImage2D:ue,texSubImage3D:St,compressedTexSubImage2D:_e,compressedTexSubImage3D:He,scissor:de,viewport:Z,reset:ye}}function vm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,d=new WeakMap,h=new Set,c,m=new WeakMap,g=new Set,w=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,x){return p?new OffscreenCanvas(b,x):ds("canvas")}function y(b,x,H){let ne=1,$=He(b);if(($.width>H||$.height>H)&&(ne=H/Math.max($.width,$.height)),ne<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ce=Math.floor(ne*$.width),de=Math.floor(ne*$.height);c===void 0&&(c=f(ce,de));let Z=x?f(ce,de):c;return Z.width=ce,Z.height=de,Z.getContext("2d").drawImage(b,0,0,ce,de),Oe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ce+"x"+de+")."),Z}else return"data"in b&&Oe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function B(b){return b.type===Ot&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function E(b){i.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,x,H,ne,$,ce=!1){if(b!==null){if(i[b]!==void 0)return i[b];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),H===i.SHORT&&de&&(Z=de.R16_SNORM_EXT)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),x===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),H===i.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(H===i.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),H===i.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let j=ce?us:qe.getTransfer($);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=j===nt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),H===i.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function u(b,x){let H;return b?x===null||x===xn||x===Mi?H=i.DEPTH24_STENCIL8:x===Ot?H=i.DEPTH32F_STENCIL8:x===Zi&&(H=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xn||x===Mi?H=i.DEPTH_COMPONENT24:x===Ot?H=i.DEPTH_COMPONENT32F:x===Zi&&(H=i.DEPTH_COMPONENT16),H}function S(b,x){return B(b)===!0||b.isFramebufferTexture&&b.minFilter!==At&&b.minFilter!==bt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function F(b){let x=new WeakRef(b);n.get(b).__ref=x,g.add(x),w.register(b,x,x)}function T(b){let x=n.get(b).__ref;x!==void 0&&(g.delete(x),w.unregister(x))}function D(b){I(b.target)}function _(b){U(b.target)}function I(b){b.removeEventListener("dispose",D),T(b),Y(b),b.isVideoTexture&&d.delete(b),b.isHTMLTexture&&h.delete(b)}function U(b){b.removeEventListener("dispose",_),T(b),Q(b)}function O(){for(let b of g){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):I(x))}g.clear(),h.clear()}function Y(b){let x=n.get(b);if(x.__webglInit===void 0)return;let H=b.source,ne=m.get(H);if(ne){let $=ne[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(b),Object.keys(ne).length===0&&m.delete(H)}n.remove(b)}function G(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let H=b.source,ne=m.get(H);delete ne[x.__cacheKey],a.memory.textures--}function Q(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let H=b.depthTexture;if(H&&H.renderTarget===b&&I(H),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ce=0;ce<x.__webglFramebuffer[$].length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[$][ce]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=b.textures;for(let $=0,ce=ne.length;$<ce;$++){let de=n.get(ne[$]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ne[$])}n.remove(b)}let P=0;function J(){P=0}function re(){return P}function Ae(b){P=b}function Ee(){let b=P;return b>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function X(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function q(b,x){let H=n.get(b);if(b.isVideoTexture&&St(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&H.__version!==b.version){let ne=b.image;if(ne===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(H,b,x);return}}else b.isExternalTexture&&(H.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function te(b,x){let H=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){tt(H,b,x);return}else b.isExternalTexture&&(H.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function le(b,x){let H=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){tt(H,b,x);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function ee(b,x){let H=n.get(b);if(b.version>0&&H.__version!==b.version){It(H,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}let Te={[Qi]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},Je={[At]:i.NEAREST,[ea]:i.NEAREST_MIPMAP_NEAREST,[zo]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Ie={[Gl]:i.NEVER,[jo]:i.ALWAYS,[Hl]:i.LESS,[qo]:i.LEQUAL,[kl]:i.EQUAL,[Zo]:i.GEQUAL,[zl]:i.GREATER,[Vl]:i.NOTEQUAL};function me(b,x){let H=x.magFilter,ne=x.minFilter;if(x.type===Ot&&x.format!==Cn&&x.format!==Dn&&e.has("OES_texture_float_linear")===!1&&((H!==At||ne!==At&&ne!==ea)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=At,ne=ne!==At&&ne!==bt&&x.mipmaps.length>0?ea:At),i.texParameteri(b,i.TEXTURE_WRAP_S,Te[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Te[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Te[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Je[H]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Je[ne]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===At||x.minFilter!==zo&&x.minFilter!==kn||x.type===Ot&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function be(b,x){let H=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",D),F(x));let ne=x.source,$=m.get(ne);$===void 0&&($={},m.set(ne,$));let ce=X(x);if(ce!==b.__cacheKey){$[ce]===void 0&&($[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),$[ce].usedTimes++;let de=$[b.__cacheKey];de!==void 0&&($[b.__cacheKey].usedTimes--,de.usedTimes===0&&G(x)),b.__cacheKey=ce,b.__webglTexture=$[ce].texture}return H}function Be(b,x,H){return Math.floor(Math.floor(b/H)/x)}function ae(b,x,H,ne){let ce=b.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,H,ne,x.data);else{ce.sort((ye,R)=>ye.start-R.start);let de=0;for(let ye=1;ye<ce.length;ye++){let R=ce[de],K=ce[ye],ie=R.start+R.count,oe=Be(K.start,x.width,4),ge=Be(R.start,x.width,4);K.start<=ie+1&&oe===ge&&Be(K.start+K.count-1,x.width,4)===oe?R.count=Math.max(R.count,K.start+K.count-R.start):(++de,ce[de]=K)}ce.length=de+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ye=0,R=ce.length;ye<R;ye++){let K=ce[ye],ie=Math.floor(K.start/4),oe=Math.ceil(K.count/4),ge=ie%x.width,xe=Math.floor(ie/x.width),Le=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ge,xe,Le,se,H,ne,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function tt(b,x,H){let ne=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=i.TEXTURE_3D);let $=be(b,x),ce=x.source;t.bindTexture(ne,b.__webglTexture,i.TEXTURE0+H);let de=n.get(ce);if(ce.version!==de.__version||$===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let se=qe.getPrimaries(qe.workingColorSpace),ze=x.colorSpace===zn?null:qe.getPrimaries(x.colorSpace),Re=x.colorSpace===zn||se===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=y(x.image,!1,s.maxTextureSize);j=_e(x,j);let he=r.convert(x.format,x.colorSpace),ye=r.convert(x.type),R=M(x.internalFormat,he,ye,x.normalized,x.colorSpace,x.isVideoTexture);me(ne,x);let K,ie=x.mipmaps,oe=x.isVideoTexture!==!0,ge=de.__version===void 0||$===!0,xe=ce.dataReady,Le=S(x,j);if(x.isDepthTexture)R=u(x.format===Dn,x.type),ge&&(oe?t.texStorage2D(i.TEXTURE_2D,1,R,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,he,ye,null));else if(x.isDataTexture)if(ie.length>0){oe&&ge&&t.texStorage2D(i.TEXTURE_2D,Le,R,ie[0].width,ie[0].height);for(let se=0,ze=ie.length;se<ze;se++)K=ie[se],oe?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,he,ye,K.data):t.texImage2D(i.TEXTURE_2D,se,R,K.width,K.height,0,he,ye,K.data);x.generateMipmaps=!1}else oe?(ge&&t.texStorage2D(i.TEXTURE_2D,Le,R,j.width,j.height),xe&&ae(x,j,he,ye)):t.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,he,ye,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){oe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,R,ie[0].width,ie[0].height,j.depth);for(let se=0,ze=ie.length;se<ze;se++)if(K=ie[se],x.format!==Kt)if(he!==null)if(oe){if(xe)if(x.layerUpdates.size>0){let Re=rA(K.width,K.height,x.format,x.type);for(let ve of x.layerUpdates){let Ve=K.data.subarray(ve*Re/K.data.BYTES_PER_ELEMENT,(ve+1)*Re/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,K.width,K.height,1,he,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,j.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,R,K.width,K.height,j.depth,0,K.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,j.depth,he,ye,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,R,K.width,K.height,j.depth,0,he,ye,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{oe&&ge&&t.texStorage2D(i.TEXTURE_2D,Le,R,ie[0].width,ie[0].height);for(let se=0,ze=ie.length;se<ze;se++)K=ie[se],x.format!==Kt?he!==null?oe?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,se,R,K.width,K.height,0,K.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,he,ye,K.data):t.texImage2D(i.TEXTURE_2D,se,R,K.width,K.height,0,he,ye,K.data)}else if(x.isDataArrayTexture)if(oe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,R,j.width,j.height,j.depth),xe)if(x.layerUpdates.size>0){let se=rA(j.width,j.height,x.format,x.type);for(let ze of x.layerUpdates){let Re=j.data.subarray(ze*se/j.data.BYTES_PER_ELEMENT,(ze+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,j.width,j.height,1,he,ye,Re)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,ye,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,he,ye,j.data);else if(x.isData3DTexture)oe?(ge&&t.texStorage3D(i.TEXTURE_3D,Le,R,j.width,j.height,j.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,ye,j.data)):t.texImage3D(i.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,he,ye,j.data);else if(x.isFramebufferTexture){if(ge)if(oe)t.texStorage2D(i.TEXTURE_2D,Le,R,j.width,j.height);else{let se=j.width,ze=j.height;for(let Re=0;Re<Le;Re++)t.texImage2D(i.TEXTURE_2D,Re,R,se,ze,0,he,ye,null),se>>=1,ze>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),h.add(x),se.onpaint=Ve=>{let wt=Ve.changedElements;for(let cn of h)wt.includes(cn.image)&&(cn.needsUpdate=!0)},se.requestPaint();return}let ze;try{ze=se.getElementImageDefaultSize(j)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;se.requestPaint();return}let Re=Math.ceil(ze.width),ve=Math.ceil(ze.height);if(Re===0||ve===0)return;(ge||b.__width!==Re||b.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Re,b.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Re,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&ge){let se=He(ie[0]);t.texStorage2D(i.TEXTURE_2D,Le,R,se.width,se.height)}for(let se=0,ze=ie.length;se<ze;se++)K=ie[se],oe?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,he,ye,K):t.texImage2D(i.TEXTURE_2D,se,R,he,ye,K);x.generateMipmaps=!1}else if(oe){if(ge){let se=He(j);t.texStorage2D(i.TEXTURE_2D,Le,R,se.width,se.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,ye,j)}else t.texImage2D(i.TEXTURE_2D,0,R,he,ye,j);B(x)&&x.mipmapsAutoUpdate===!0&&E(ne),de.__version=ce.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function It(b,x,H){if(x.image.length!==6)return;let ne=be(b,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+H);let ce=n.get($);if($.version!==ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let de=qe.getPrimaries(qe.workingColorSpace),Z=x.colorSpace===zn?null:qe.getPrimaries(x.colorSpace),j=x.colorSpace===zn||de===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let he=x.isCompressedTexture||x.image[0].isCompressedTexture,ye=x.image[0]&&x.image[0].isDataTexture,R=[];for(let ve=0;ve<6;ve++)!he&&!ye?R[ve]=y(x.image[ve],!0,s.maxCubemapSize):R[ve]=ye?x.image[ve].image:x.image[ve],R[ve]=_e(x,R[ve]);let K=R[0],ie=r.convert(x.format,x.colorSpace),oe=r.convert(x.type),ge=M(x.internalFormat,ie,oe,x.normalized,x.colorSpace),xe=x.isVideoTexture!==!0,Le=ce.__version===void 0||ne===!0,se=$.dataReady,ze=S(x,K);me(i.TEXTURE_CUBE_MAP,x);let Re;if(x.isDepthTexture){if(ge=u(x.format===Dn,x.type),Le)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,K.width,K.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,K.width,K.height,0,ie,oe,null)}else if(he){xe&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ge,K.width,K.height);for(let ve=0;ve<6;ve++){Re=R[ve].mipmaps;for(let Ve=0;Ve<Re.length;Ve++){let wt=Re[Ve];x.format!==Kt?ie!==null?xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,wt.width,wt.height,ie,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,ge,wt.width,wt.height,0,wt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,wt.width,wt.height,ie,oe,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,ge,wt.width,wt.height,0,ie,oe,wt.data)}}}else{if(Re=x.mipmaps,xe&&Le){Re.length>0&&ze++;let ve=He(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ye){xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,R[ve].width,R[ve].height,ie,oe,R[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,R[ve].width,R[ve].height,0,ie,oe,R[ve].data);for(let Ve=0;Ve<Re.length;Ve++){let cn=Re[Ve].image[ve].image;xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,cn.width,cn.height,ie,oe,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,ge,cn.width,cn.height,0,ie,oe,cn.data)}}else{xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,oe,R[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,ie,oe,R[ve]);for(let Ve=0;Ve<Re.length;Ve++){let wt=Re[Ve];xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,ie,oe,wt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,ge,ie,oe,wt.image[ve])}}}B(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ce.__version=$.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ze(b,x,H,ne,$,ce){let de=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),j=M(H.internalFormat,de,Z,H.normalized,H.colorSpace),he=n.get(x),ye=n.get(H);if(ye.__renderTarget=x,!he.__hasExternalTextures){let R=Math.max(1,x.width>>ce),K=Math.max(1,x.height>>ce);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ce,j,R,K,x.depth,0,de,Z,null):t.texImage2D($,ce,j,R,K,0,de,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,$,ye.__webglTexture,0,ft(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,$,ye.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(b,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let ne=x.depthTexture,$=ne&&ne.isDepthTexture?ne.type:null,ce=u(x.stencilBuffer,$),de=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(x),ce,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(x),ce,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ce,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,b)}else{let ne=x.textures;for(let $=0;$<ne.length;$++){let ce=ne[$],de=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),j=M(ce.internalFormat,de,Z,ce.normalized,ce.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(x),j,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(b,x,H){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let ce=ne?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ce.width!==x.width||ce.height!==x.height)&&(ce.width=x.width,ce.height=x.height,x.depthTexture.needsUpdate=!0),ne?ee(x.depthTexture,0):q(x.depthTexture,0);let de=$.__webglTexture,Z=ft(x),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,he=x.depthTexture.format===Dn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Cn)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,de,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,de,0);else if(x.depthTexture.format===Dn)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,de,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(b){let x=n.get(b),H=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let ne=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",$)};ne.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=ne}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)gt(x.__webglFramebuffer[ne],b,ne);else b.texture.mipmaps.length>0?gt(x.__webglFramebuffer[0],b,0):gt(x.__webglFramebuffer,b,0);else if(H){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=i.createRenderbuffer(),vt(x.__webglDepthbuffer[ne],b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),vt(x.__webglDepthbuffer,b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(b,x,H){let ne=n.get(b);x!==void 0&&Ze(ne.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Mt(b)}function sn(b){let x=b.texture,H=n.get(b),ne=n.get(x);b.addEventListener("dispose",_),F(b);let $=b.textures,ce=b.isWebGLCubeRenderTarget===!0,de=$.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=x.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let j=0;j<x.mipmaps.length;j++)H.__webglFramebuffer[Z][j]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(de)for(let Z=0,j=$.length;Z<j;Z++){let he=n.get($[Z]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ue(b)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let j=$[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let he=r.convert(j.format,j.colorSpace),ye=r.convert(j.type),R=M(j.internalFormat,he,ye,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),K=ft(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,R,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(H.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),me(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)Ze(H.__webglFramebuffer[Z][j],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Ze(H.__webglFramebuffer[Z],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);B(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Z=0,j=$.length;Z<j;Z++){let he=$[Z],ye=n.get(he),R=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(R=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,ye.__webglTexture),me(R,he),Ze(H.__webglFramebuffer,b,he,i.COLOR_ATTACHMENT0+Z,R,0),B(he)&&E(R)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),me(Z,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)Ze(H.__webglFramebuffer[j],b,x,i.COLOR_ATTACHMENT0,Z,j);else Ze(H.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,Z,0);B(x)?E(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Mt(b)}function N(b){let x=b.textures;for(let H=0,ne=x.length;H<ne;H++){let $=x[H];if(B($)&&$.mipmapsAutoUpdate===!0){let ce=C(b),de=n.get($).__webglTexture;t.bindTexture(ce,de),E(ce),t.unbindTexture()}}}let rn=[];function dt(b){if(b.samples>0){if(ue(b)===!1){let x=b.textures,H=b.width,ne=b.height,$=i.COLOR_BUFFER_BIT,ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(b),Z=x.length>1;if(Z)for(let he=0;he<x.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<x.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let ye=n.get(x[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,H,ne,0,0,H,ne,$,i.NEAREST),A===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&rn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<x.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let ye=n.get(x[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&A){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ft(b){return Math.min(s.maxSamples,b.samples)}function ue(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function St(b){let x=a.render.frame;d.get(b)!==x&&(d.set(b,x),b.update())}function _e(b,x){let H=b.colorSpace,ne=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||H!==hs&&H!==zn&&(qe.getTransfer(H)===nt?(ne!==Kt||$!==Jt)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",H)),x}function He(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=J,this.getTextureUnits=re,this.setTextureUnits=Ae,this.setTexture2D=q,this.setTexture2DArray=te,this.setTexture3D=le,this.setTextureCube=ee,this.rebindTextures=$e,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ue,this.dispose=O}function Mm(i,e){function t(n,s=zn){let r,a=qe.getTransfer(s);if(n===Jt)return i.UNSIGNED_BYTE;if(n===na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vo)return i.BYTE;if(n===Wo)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===ta)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===Ot)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Jo)return i.ALPHA;if(n===Ko)return i.RGB;if(n===Kt)return i.RGBA;if(n===Cn)return i.DEPTH_COMPONENT;if(n===Dn)return i.DEPTH_STENCIL;if(n===sa)return i.RED;if(n===ra)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===aa)return i.RG_INTEGER;if(n===oa)return i.RGBA_INTEGER;if(n===_s||n===Ls||n===Us||n===Fs)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===la||n===ca||n===ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===Ns||n===ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===da)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pa)return r.COMPRESSED_R11_EAC;if(n===ma)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ns)return r.COMPRESSED_RG11_EAC;if(n===ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xa||n===va||n===Ma||n===wa||n===ya||n===Ea||n===Sa||n===Ca||n===ba||n===Ba||n===Ta||n===Ia||n===Da||n===Ra)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===_a||n===La)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ua||n===Fa||n===Os||n===Na)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Os)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ym=`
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

}`,pA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ss(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:wm,fragmentShader:ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mA=class extends bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",A=1,l=null,d=null,h=null,c=null,m=null,g=null,w=typeof XRWebGLBinding<"u",p=new pA,f={},y=t.getContextAttributes(),B=null,E=null,C=[],M=[],u=new Qe,S=null,F=null,T=new Ht;T.viewport=new lt;let D=new Ht;D.viewport=new lt;let _=[T,D],I=new $r,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=C[X];return q===void 0&&(q=new zi,C[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=C[X];return q===void 0&&(q=new zi,C[X]=q),q.getGripSpace()},this.getHand=function(X){let q=C[X];return q===void 0&&(q=new zi,C[X]=q),q.getHandSpace()};function Y(X){let q=M.indexOf(X.inputSource);if(q===-1)return;let te=C[q];te!==void 0&&(te.update(X.inputSource,X.frame,l||a),te.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<C.length;X++){let q=M[X];q!==null&&(M[X]=null,C[X].disconnect(q))}U=null,O=null,p.reset();for(let X in f)delete f[X];if(e.setRenderTarget(B),m=null,c=null,h=null,s=null,E=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(u.width,u.height,!1),F!==null){let X=F.camera;X.fov=F.fov,X.zoom=F.zoom,X.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(B=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(u),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,le=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?Dn:Cn,le=y.stencil?Mi:xn);let Te={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=this.getBinding(),c=h.createProjectionLayer(Te),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),E=new Pt(c.textureWidth,c.textureHeight,{format:Kt,type:Jt,depthTexture:new Qn(c.textureWidth,c.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Pt(m.framebufferWidth,m.framebufferHeight,{format:Kt,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(X){for(let q=0;q<X.removed.length;q++){let te=X.removed[q],le=M.indexOf(te);le>=0&&(M[le]=null,C[le].disconnect(te))}for(let q=0;q<X.added.length;q++){let te=X.added[q],le=M.indexOf(te);if(le===-1){for(let Te=0;Te<C.length;Te++)if(Te>=M.length){M.push(te),le=Te;break}else if(M[Te]===null){M[Te]=te,le=Te;break}if(le===-1)break}let ee=C[le];ee&&ee.connect(te)}}function P(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let q=X.near,te=X.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(te=p.depthFar)),I.near=D.near=T.near=q,I.far=D.far=T.far=te,(U!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,O=I.far),I.layers.mask=X.layers.mask|6,T.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let le=X.parent,ee=I.cameras;P(I,le);for(let Te=0;Te<ee.length;Te++)P(ee[Te],le);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),F===null&&X.isPerspectiveCamera&&(F={camera:X,fov:X.fov,zoom:X.zoom}),J(X,I,le)};function J(X,q,te){te===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Lr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(c===null&&m===null))return A},this.setFoveation=function(X){A=X,c!==null&&(c.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(X){return f[X]};let re=null;function Ae(X,q){if(d=q.getViewerPose(l||a),g=q,d!==null){let te=d.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let le=!1;te.length!==I.cameras.length&&(I.cameras.length=0,le=!0);for(let Ie=0;Ie<te.length;Ie++){let me=te[Ie],be=null;if(m!==null)be=m.getViewport(me);else{let ae=h.getViewSubImage(c,me);be=ae.viewport,Ie===0&&(e.setRenderTargetTextures(E,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(E))}let Be=_[Ie];Be===void 0&&(Be=new Ht,Be.layers.enable(Ie),Be.viewport=new lt,_[Ie]=Be),Be.matrix.fromArray(me.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(me.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(be.x,be.y,be.width,be.height),Ie===0&&(I.matrix.copy(Be.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),le===!0&&I.cameras.push(Be)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){h=n.getBinding();let Ie=h.getDepthInformation(te[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(ee&&ee.includes("camera-access")&&w){e.state.unbindTexture(),h=n.getBinding();for(let Ie=0;Ie<te.length;Ie++){let me=te[Ie].camera;if(me){let be=f[me];be||(be=new Ss,f[me]=be);let Be=h.getCameraImage(me);be.sourceTexture=Be}}}}for(let te=0;te<C.length;te++){let le=M[te],ee=C[te];le!==null&&ee!==void 0&&ee.update(le,q,l||a)}re&&re(X,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Ee=new wc;Ee.setAnimationLoop(Ae),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}},Em=new at,Rc=new Ge;Rc.set(-1,0,0,0,1,0,0,0,1);function Sm(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,nA(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,B,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),d(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),c(p,f),f.isMeshPhysicalMaterial&&m(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),w(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?A(p,f,y,B):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Yt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Yt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),B=y.envMap,E=y.envMapRotation;B&&(p.envMap.value=B,p.envMapRotation.value.setFromMatrix4(Em.makeRotationFromEuler(E)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rc),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function A(p,f,y,B){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=B*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function d(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function c(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function w(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cm(i,e,t,n){let s={},r={};function a(y,B){let E=B.program;n.uniformBlockBinding(y,E,s[y.id])}function o(y,B){let E=s[y.id];E===void 0&&(g(y),E=A(y),s[y.id]=E,y.addEventListener("dispose",p));let C=B.program;n.updateUBOMapping(y,C);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function A(y){let B=i.createBuffer(),E=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function l(y){let B=s[y.id],E=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let M=0,u=E.length;M<u;M++){let S=E[M];if(Array.isArray(S))for(let F=0,T=S.length;F<T;F++)d(S[F],M,F,C);else d(S,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,B,E,C){if(c(y,B,E,C)===!0){let M=y.__offset,u=y.value;if(Array.isArray(u)){let S=0;for(let F=0;F<u.length;F++){let T=u[F],D=w(T,!0);h(T,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(u,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,B,E){typeof y=="number"||typeof y=="boolean"?B[E]=y:y.isMatrix3?(B[E]=y.elements[0],B[E+1]=y.elements[1],B[E+2]=y.elements[2],B[E+3]=0,B[E+4]=y.elements[3],B[E+5]=y.elements[4],B[E+6]=y.elements[5],B[E+7]=0,B[E+8]=y.elements[6],B[E+9]=y.elements[7],B[E+10]=y.elements[8],B[E+11]=0):ArrayBuffer.isView(y)?B.set(y.subarray(0,B.length-E),E):y.toArray(B,E)}function c(y,B,E,C){let M=y.value,u=B+"_"+E;if(Array.isArray(M)){C[u]===void 0&&(C[u]=[]);let S=C[u],F=!1;for(let T=0;T<M.length;T++)m(M[T],S,T)===!0&&(F=!0);return F}return m(M,C,u)}function m(y,B,E){if(B[E]===void 0)return typeof y=="number"||typeof y=="boolean"?B[E]=y:ArrayBuffer.isView(y)?B[E]=y.slice():B[E]=y.clone(),!0;{let C=B[E];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return B[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let B=y.uniforms,E=0,C=16;for(let u=0,S=B.length;u<S;u++){let F=Array.isArray(B[u])?B[u]:[B[u]];for(let T=0,D=F.length;T<D;T++){let _=F[T],I=Array.isArray(_.value)?_.value:[_.value],U=Array.isArray(B[u])||Array.isArray(_.value),O=E;for(let G=0,Q=I.length;G<Q;G++){let P=I[G],J=w(P,U),re=E%C,Ae=re%J.boundary,Ee=re+Ae;E+=Ae,Ee!==0&&C-Ee<J.storage&&(E+=C-Ee),G===0&&(O=E),E+=J.storage}let Y=_.type==="int"?Int32Array:_.type==="uint"?Uint32Array:Float32Array;_.__data=new Y((E-O)/Float32Array.BYTES_PER_ELEMENT),_.__offset=O}}let M=E%C;return M>0&&(E+=C-M),y.__size=E,y.__cache={},this}function w(y,B){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),B===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let B=y.target;B.removeEventListener("dispose",p),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function Bm(){return Rn===null&&(Rn=new qn(bm,16,16,ri,vn),Rn.name="DFG_LUT",Rn.minFilter=bt,Rn.magFilter=bt,Rn.wrapS=En,Rn.wrapT=En,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var Va=class{constructor(e={}){let{canvas:t=Yl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:m=Jt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let w=m,p=new Set([oa,aa,ra]),f=new Set([Jt,xn,Zi,Mi,na,ia]),y=new Uint32Array(4),B=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,u=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,_=null,I=null,U=null,O=null;this._outputColorSpace=Nt;let Y=0,G=0,Q=null,P=-1,J=null,re=new lt,Ae=new lt,Ee=null,X=new Fe(0),q=0,te=t.width,le=t.height,ee=1,Te=null,Je=null,Ie=new lt(0,0,te,le),me=new lt(0,0,te,le),be=!1,Be=new Zn,ae=new Qr,tt=!1,It=!1,Ze=new at,vt=new V,gt=new lt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function sn(){return Q===null?ee:1}let N=n;function rn(v,L){return t.getContext(v,L)}let dt,ft,ue,St,_e,He,b,x,H,ne,$,ce,de,Z,j,he,ye,R,K,ie,oe,ge,xe;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let L="webgl2";if(N=rn(L,v),N===null)throw rn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(v){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ue("WebGLRenderer: "+v.message),v}function Le(){dt=new Of(N),dt.init(),oe=new Mm(N,dt),ft=new Bf(N,dt,e,oe),ue=new xm(N,dt),ft.reversedDepthBuffer&&c&&ue.buffers.depth.setReversed(!0),I=N.createFramebuffer(),U=N.createFramebuffer(),O=N.createFramebuffer(),St=new Hf(N),_e=new sm,He=new vm(N,dt,ue,_e,ft,oe,St),b=new Nf(T),x=new Qh(N),ge=new Cf(N,x),H=new Qf(N,x,St,ge),ne=new zf(N,H,x,ge,St),R=new kf(N,ft,He),j=new Tf(_e),$=new im(T,b,dt,ft,ge,j),ce=new Sm(T,_e),de=new am,Z=new um(dt),ye=new Sf(T,b,ue,ne,g,A),he=new gm(T,ne,ft),xe=new Cm(N,St,ft,ue),K=new bf(N,dt,St),ie=new Gf(N,dt,St),St.programs=$.programs,T.capabilities=ft,T.extensions=dt,T.properties=_e,T.renderLists=de,T.shadowMap=he,T.state=ue,T.info=St}w!==Jt&&(F=new Wf(w,t.width,t.height,o,s,r));let se=new mA(T,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=dt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=dt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(v){v===void 0||v===ee||(ee=v,this.setSize(te,le,!1))},this.getSize=function(v){return v.set(te,le)},this.setSize=function(v,L,W=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}te=v,le=L,t.width=Math.floor(v*ee),t.height=Math.floor(L*ee),W===!0&&(t.style.width=v+"px",t.style.height=L+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(te*ee,le*ee).floor()},this.setDrawingBufferSize=function(v,L,W){te=v,le=L,ee=W,t.width=Math.floor(v*W),t.height=Math.floor(L*W),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(w===Jt){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(re)},this.getViewport=function(v){return v.copy(Ie)},this.setViewport=function(v,L,W,k){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,L,W,k),ue.viewport(re.copy(Ie).multiplyScalar(sn()).round())},this.getScissor=function(v){return v.copy(me)},this.setScissor=function(v,L,W,k){v.isVector4?me.set(v.x,v.y,v.z,v.w):me.set(v,L,W,k),ue.scissor(Ae.copy(me).multiplyScalar(sn()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(v){ue.setScissorTest(be=v)},this.setOpaqueSort=function(v){Te=v},this.setTransparentSort=function(v){Je=v},this.getClearColor=function(v){return v.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,W=!0){let k=0;if(v){let z=!1;if(Q!==null){let fe=Q.texture.format;z=p.has(fe)}if(z){let fe=Q.texture.type,Se=f.has(fe),pe=ye.getClearColor(),we=ye.getClearAlpha(),Pe=pe.r,Ne=pe.g,Ke=pe.b;Se?(y[0]=Pe,y[1]=Ne,y[2]=Ke,y[3]=we,N.clearBufferuiv(N.COLOR,0,y)):(B[0]=Pe,B[1]=Ne,B[2]=Ke,B[3]=we,N.clearBufferiv(N.COLOR,0,B))}else k|=N.COLOR_BUFFER_BIT}L&&(k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),_=v},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),F!==null&&F.dispose(),ye.dispose(),de.dispose(),Z.dispose(),He.dispose(),_e.dispose(),b.dispose(),ne.dispose(),H.dispose(),ge.dispose(),xe.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",TA),se.removeEventListener("sessionend",IA),oi.stop()};function ze(v){v.preventDefault(),eA("WebGLRenderer: Context Lost."),D=!0}function Re(){eA("WebGLRenderer: Context Restored."),D=!1;let v=St.autoReset,L=he.enabled,W=he.autoUpdate,k=he.needsUpdate,z=he.type;Le(),St.autoReset=v,he.enabled=L,he.autoUpdate=W,he.needsUpdate=k,he.type=z}function ve(v){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ve(v){let L=v.target;L.removeEventListener("dispose",Ve),wt(L)}function wt(v){cn(v),_e.remove(v)}function cn(v){let L=_e.get(v).programs;L!==void 0&&(L.forEach(function(W){$.releaseProgram(W)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,W,k,z,fe){L===null&&(L=Mt);let Se=z.isMesh&&z.matrixWorld.determinantAffine()<0,pe=Vc(v,L,W,k,z);ue.setMaterial(k,Se);let we=W.index,Pe=1;if(k.wireframe===!0){if(we=H.getWireframeAttribute(W),we===void 0)return;Pe=2}let Ne=W.drawRange,Ke=W.attributes.position,De=Ne.start*Pe,Ye=(Ne.start+Ne.count)*Pe;fe!==null&&(De=Math.max(De,fe.start*Pe),Ye=Math.min(Ye,(fe.start+fe.count)*Pe)),we!==null?(De=Math.max(De,0),Ye=Math.min(Ye,we.count)):Ke!=null&&(De=Math.max(De,0),Ye=Math.min(Ye,Ke.count));let xt=Ye-De;if(xt<0||xt===1/0)return;ge.setup(z,k,pe,W,we);let ot,rt=K;if(we!==null&&(ot=x.get(we),rt=ie,rt.setIndex(ot)),z.isMesh)k.wireframe===!0?(ue.setLineWidth(k.wireframeLinewidth*sn()),rt.setMode(N.LINES)):rt.setMode(N.TRIANGLES);else if(z.isLine){let _t=k.linewidth;_t===void 0&&(_t=1),ue.setLineWidth(_t*sn()),z.isLineSegments?rt.setMode(N.LINES):z.isLineLoop?rt.setMode(N.LINE_LOOP):rt.setMode(N.LINE_STRIP)}else z.isPoints?rt.setMode(N.POINTS):z.isSprite&&rt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let _t=z._multiDrawStarts,Ce=z._multiDrawCounts,Gt=z._multiDrawCount,et=we?x.get(we).bytesPerElement:1,Ai=_e.get(k).currentProgram.getUniforms();for(let Lt=0;Lt<Gt;Lt++)Ai.setValue(N,"_gl_DrawID",Lt),rt.render(_t[Lt]/et,Ce[Lt])}else if(z.isInstancedMesh)rt.renderInstances(De,xt,z.count);else if(W.isInstancedBufferGeometry){let _t=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ce=Math.min(W.instanceCount,_t);rt.renderInstances(De,xt,Ce)}else rt.render(De,xt)};function BA(v,L,W,k){_!==null&&v.isNodeMaterial&&_.setObject(k,v),tt===!0&&j.setState(v,W,!1),v.transparent===!0&&v.side===Xt&&v.forceSinglePass===!1?(v.side=Yt,v.needsUpdate=!0,is(v,L,k),v.side=ii,v.needsUpdate=!0,is(v,L,k),v.side=Xt):is(v,L,k)}this.compile=function(v,L,W=null){W===null&&(W=v),_!==null&&_.renderStart(v,L,W),M=Z.get(W),M.init(L),S.push(M),W.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),v!==W&&v.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),_!==null&&_.updateLights(M.state.lightsArray),It=this.localClippingEnabled,tt=j.init(this.clippingPlanes,It),tt===!0&&j.setGlobalState(this.clippingPlanes,L),_!==null&&he.render(M.state.shadowsArray,W,L);let k=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let fe=z.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let pe=fe[Se];BA(pe,W,L,z),k.add(pe)}else BA(fe,W,L,z),k.add(fe)}),M=S.pop(),_!==null&&_.renderEnd(),k},this.compileAsync=function(v,L,W=null){let k=this.compile(v,L,W);return new Promise(z=>{function fe(){if(k.forEach(function(Se){let we=_e.get(Se).currentProgram;(we===void 0||we.isReady())&&k.delete(Se)}),k.size===0){z(v);return}setTimeout(fe,10)}dt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ja=null;function kc(v){Ja&&Ja(v)}function TA(){oi.stop()}function IA(){oi.start()}let oi=new wc;oi.setAnimationLoop(kc),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(v){Ja=v,se.setAnimationLoop(v),v===null?oi.stop():oi.start()},se.addEventListener("sessionstart",TA),se.addEventListener("sessionend",IA),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;_!==null&&_.renderStart(v,L);let W=se.enabled===!0&&se.isPresenting===!0,k=F!==null&&(Q===null||W)&&F.begin(T,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),v.isScene===!0&&v.onBeforeRender(T,v,L,Q),M=Z.get(v,S.length),M.init(L),M.state.textureUnits=He.getTextureUnits(),S.push(M),Ze.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ae.setFromArrayCamera(L):Be.setFromProjectionMatrix(Ze,on,L.reversedDepth),It=this.localClippingEnabled,tt=j.init(this.clippingPlanes,It),C=de.get(v,u.length),C.init(),u.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Se=T.xr.getDepthSensingMesh();Se!==null&&Ka(Se,L,-1/0,T.sortObjects)}Ka(v,L,0,T.sortObjects),C.finish(),_!==null&&_.updateLights(M.state.lightsArray),T.sortObjects===!0&&C.sort(Te,Je),$e=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$e&&ye.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),tt===!0&&j.beginShadows();let z=M.state.shadowsArray;if(he.render(z,v,L),tt===!0&&j.endShadows(),(k&&F.hasRenderPass())===!1){let Se=C.opaque,pe=C.transmissive;if(M.setupLights(),L.isArrayCamera){let we=L.cameras;if(pe.length>0)for(let Pe=0,Ne=we.length;Pe<Ne;Pe++){let Ke=we[Pe];RA(Se,pe,v,Ke)}$e&&ye.render(v);for(let Pe=0,Ne=we.length;Pe<Ne;Pe++){let Ke=we[Pe];DA(C,v,Ke,Ke.viewport)}}else pe.length>0&&RA(Se,pe,v,L),$e&&ye.render(v),DA(C,v,L)}Q!==null&&G===0&&(He.updateMultisampleRenderTarget(Q),He.updateRenderTargetMipmap(Q)),k&&F.end(T),v.isScene===!0&&v.onAfterRender(T,v,L),ge.resetDefaultState(),P=-1,J=null,S.pop(),S.length>0?(M=S[S.length-1],He.setTextureUnits(M.state.textureUnits),tt===!0&&j.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,u.pop(),u.length>0?C=u[u.length-1]:C=null,_!==null&&_.renderEnd()};function Ka(v,L,W,k){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let Se=L.isArrayCamera?ae:Be;if(!v.frustumCulled||v.intersectsFrustum(Se)){k&&gt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ze);let pe=ne.update(v),we=v.material;we.visible&&C.push(v,pe,we,W,gt.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Se=L.isArrayCamera?ae:Be;if(!v.frustumCulled||v.intersectsFrustum(Se)){let pe=ne.update(v),we=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),gt.copy(v.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),gt.copy(pe.boundingSphere.center)),gt.applyMatrix4(v.matrixWorld).applyMatrix4(Ze)),Array.isArray(we)){let Pe=pe.groups;for(let Ne=0,Ke=Pe.length;Ne<Ke;Ne++){let De=Pe[Ne],Ye=we[De.materialIndex];Ye&&Ye.visible&&C.push(v,pe,Ye,W,gt.z,De,L)}}else we.visible&&C.push(v,pe,we,W,gt.z,null,L)}}}let fe=v.children;for(let Se=0,pe=fe.length;Se<pe;Se++)Ka(fe[Se],L,W,k)}function DA(v,L,W,k){let{opaque:z,transmissive:fe,transparent:Se}=v;M.setupLightsView(W),tt===!0&&j.setGlobalState(T.clippingPlanes,W),k&&ue.viewport(re.copy(k)),z.length>0&&Ks(z,L,W),fe.length>0&&Ks(fe,L,W),Se.length>0&&Ks(Se,L,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function RA(v,L,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let De=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new Pt(1,1,{generateMipmaps:!0,type:De?vn:Jt,minFilter:kn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let fe=M.state.transmissionRenderTarget[k.id],Se=k.viewport||re;fe.setSize(Se.z*T.transmissionResolutionScale,Se.w*T.transmissionResolutionScale);let pe=T.getRenderTarget(),we=T.getActiveCubeFace(),Pe=T.getActiveMipmapLevel();T.setRenderTarget(fe),T.getClearColor(X),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),$e&&ye.render(W);let Ne=T.toneMapping;T.toneMapping=In;let Ke=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),tt===!0&&j.setGlobalState(T.clippingPlanes,k),Ks(v,W,k),He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ye=0,xt=L.length;Ye<xt;Ye++){let ot=L[Ye],{object:rt,geometry:_t,material:Ce,group:Gt}=ot;if(Ce.side===Xt&&rt.layers.test(k.layers)){let et=Ce.side;Ce.side=Yt,Ce.needsUpdate=!0,PA(rt,W,k,_t,Ce,Gt),Ce.side=et,Ce.needsUpdate=!0,De=!0}}De===!0&&(He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe))}T.setRenderTarget(pe,we,Pe),T.setClearColor(X,q),Ke!==void 0&&(k.viewport=Ke),T.toneMapping=Ne}function Ks(v,L,W){let k=L.isScene===!0?L.overrideMaterial:null;for(let z=0,fe=v.length;z<fe;z++){let Se=v[z],{object:pe,geometry:we,group:Pe}=Se,Ne=Se.material;Ne.allowOverride===!0&&k!==null&&(Ne=k),pe.layers.test(W.layers)&&PA(pe,L,W,we,Ne,Pe)}}function PA(v,L,W,k,z,fe){_!==null&&z.isNodeMaterial&&_.setObject(v,z),v.onBeforeRender(T,L,W,k,z,fe),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(T,L,W,k,v,fe),z.transparent===!0&&z.side===Xt&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,T.renderBufferDirect(W,L,k,z,v,fe),z.side=ii,z.needsUpdate=!0,T.renderBufferDirect(W,L,k,z,v,fe),z.side=Xt):T.renderBufferDirect(W,L,k,z,v,fe),v.onAfterRender(T,L,W,k,z,fe)}function _A(v){let L=0;for(let W of v)W.texture!==null&&L++;return L}function is(v,L,W){L.isScene!==!0&&(L=Mt);let k=_e.get(v),z=M.state.lights,fe=M.state.shadowsArray,Se=z.state.version,pe=$.getParameters(v,z.state,fe,L,W,M.state.lightProbeGridArray),we=$.getProgramCacheKey(pe),Pe=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let Ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=b.get(v.envMap||k.environment,Ne),k.envMapRotation=k.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Pe===void 0&&(v.addEventListener("dispose",Ve),Pe=new Map,k.programs=Pe,k.programVariants=new Map);let Ke=Pe.get(we);if(Ke!==void 0){if(k.currentProgram===Ke&&k.lightsStateVersion===Se)return UA(v,pe),Ke}else pe.uniforms=$.getUniforms(v),_!==null&&v.isNodeMaterial&&_.build(v,W,pe),v.onBeforeCompile(pe,T),Ke=$.acquireProgram(pe,we),Pe.set(we,Ke),k.uniforms=pe.uniforms;let De=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(De.clippingPlanes=j.uniform),UA(v,pe),k.needsLights=Yc(v),k.lightsStateVersion=Se,k.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.sunLights.value=z.state.sun,De.sunLightShadows.value=z.state.sunShadow,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.sunShadowMatrix.value=z.state.sunShadowMatrix,De.sunShadowCascade.value=z.state.sunShadowCascade,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=_A(M.state.lightProbeGridArray),k.currentProgram=Ke,k.uniformsList=null,Ke}function zc(v,L,W,k,z){let fe=_e.get(v),Se=fe.currentProgram.id+","+k+","+z,pe=fe.programVariants.get(Se);return pe===void 0?(pe=is(v,L,W),fe.programVariants.set(Se,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=k,fe.toneMapping=z),pe}function LA(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=ji.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function UA(v,L){let W=_e.get(v);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Vc(v,L,W,k,z){L.isScene!==!0&&(L=Mt),He.resetTextureUnits();let fe=L.fog,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,pe=Q===null?T.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qe.workingColorSpace,we=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pe=b.get(k.envMap||Se,we),Ne=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ke=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),De=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,xt=!!W.morphAttributes.color,ot=In;k.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ot=T.toneMapping);let rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=rt!==void 0?rt.length:0,Ce=_e.get(k),Gt=M.state.lights;if(tt===!0&&(It===!0||v!==J)){let ct=v===J&&k.id===P;j.setState(k,v,ct)}let et=!1,Ai=!1;k.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Gt.state.version||z.isBatchedMesh&&Ce.batching===!1||!z.isBatchedMesh&&Ce.batching===!0||z.isBatchedMesh&&Ce.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ce.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ce.instancing===!1||!z.isInstancedMesh&&Ce.instancing===!0||z.isSkinnedMesh&&Ce.skinning===!1||!z.isSkinnedMesh&&Ce.skinning===!0||z.isInstancedMesh&&Ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ce.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ce.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ce.instancingMorph===!1&&z.morphTexture!==null||Ce.envMap!==Pe||k.fog===!0&&Ce.fog!==fe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==Ne||Ce.vertexTangents!==Ke||Ce.morphTargets!==De||Ce.morphNormals!==Ye||Ce.morphColors!==xt||Ce.morphTargetsCount!==_t||Ce.numLightProbeGrids!==_A(M.state.lightProbeGridArray)?et=!0:(Ce.outputColorSpace!==pe||Ce.toneMapping!==ot)&&(Ai=!0):(et=!0,Ce.__version=k.version);let Lt=Ce.currentProgram;(et===!0||Ai===!0)&&(Lt=Ai===!0?zc(k,L,z,pe,ot):is(k,L,z),_&&k.isNodeMaterial&&_.onUpdateProgram(k,Lt,Ce));let qs=!1,Vn=!1,li=!1,je=Lt.getUniforms(),Dt=Ce.uniforms;if(ue.useProgram(Lt.program)&&(qs=!0,Vn=!0,li=!0),k.id!==P&&(P=k.id,Vn=!0),qs||J!==v){ue.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),je.setValue(N,"projectionMatrix",v.projectionMatrix),je.setValue(N,"viewMatrix",v.matrixWorldInverse);let Ct=je.map.cameraPosition;Ct!==void 0&&Ct.setValue(N,vt.setFromMatrixPosition(v.matrixWorld)),ft.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&je.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),J!==v&&(J=v,Vn=!0,li=!0)}if(Ce.needsLights&&(Gt.state.sunShadowMap.length>0&&je.setValue(N,"sunShadowMap",Gt.state.sunShadowMap,He),Gt.state.directionalShadowMap.length>0&&je.setValue(N,"directionalShadowMap",Gt.state.directionalShadowMap,He),Gt.state.spotShadowMap.length>0&&je.setValue(N,"spotShadowMap",Gt.state.spotShadowMap,He),Gt.state.pointShadowMap.length>0&&je.setValue(N,"pointShadowMap",Gt.state.pointShadowMap,He)),z.isSkinnedMesh){je.setOptional(N,z,"bindMatrix"),je.setOptional(N,z,"bindMatrixInverse");let ct=z.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),je.setValue(N,"boneTexture",ct.boneTexture,He))}z.isBatchedMesh&&(je.setOptional(N,z,"batchingTexture"),je.setValue(N,"batchingTexture",z._matricesTexture,He),je.setOptional(N,z,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",z._indirectTexture,He),je.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",z._colorsTexture,He));let hn=W.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&R.update(z,W,Lt),(Vn||Ce.receiveShadow!==z.receiveShadow)&&(Ce.receiveShadow=z.receiveShadow,je.setValue(N,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Dt.envMapIntensity.value=L.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=Bm()),Vn){if(je.setValue(N,"toneMappingExposure",T.toneMappingExposure),Ce.needsLights&&Wc(Dt,li),fe&&k.fog===!0&&ce.refreshFogUniforms(Dt,fe),ce.refreshMaterialUniforms(Dt,k,ee,le,M.state.transmissionRenderTarget[v.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let ct=E,Ct=0;for(let Mn of M.state.lightProbeGridArray)Mn.texture!==null&&(ct.textures[Ct]=Mn.texture,ct.min[Ct]=Mn.boundingBox.min,ct.max[Ct]=Mn.boundingBox.max,ct.resolution[Ct]=Mn.resolution,ct.intensity[Ct]=Mn.intensity,Ct++);for(let Mn in ct)ct[Mn].length=Ct;Dt.probesSH.value=ct.textures,Dt.probesMin.value=ct.min,Dt.probesMax.value=ct.max,Dt.probesResolution.value=ct.resolution,Dt.probesIntensity.value=ct.intensity}ji.upload(N,LA(Ce),Dt,He)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ji.upload(N,LA(Ce),Dt,He),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&je.setValue(N,"center",z.center),je.setValue(N,"modelViewMatrix",z.modelViewMatrix),je.setValue(N,"normalMatrix",z.normalMatrix),je.setValue(N,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let ct=k.uniformsGroups;for(let Ct=0,Mn=ct.length;Ct<Mn;Ct++){let NA=ct[Ct];xe.update(NA,Lt),xe.bind(NA,Lt)}}return Lt}function Wc(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Yc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,L,W){let k=_e.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),_e.get(v.texture).__webglTexture=L,_e.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let W=_e.get(v);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,W=0){Q=v,Y=L,G=W;let k=null,z=!1,fe=!1;if(v){let pe=_e.get(v);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),re.copy(v.viewport),Ae.copy(v.scissor),Ee=v.scissorTest,ue.viewport(re),ue.scissor(Ae),ue.setScissorTest(Ee),P=-1;return}else if(pe.__webglFramebuffer===void 0)He.setupRenderTarget(v);else if(pe.__hasExternalTextures)He.rebindTextures(v,_e.get(v.texture).__webglTexture,_e.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ne=v.depthTexture;if(pe.__boundDepthTexture!==Ne){if(Ne!==null&&_e.has(Ne)&&(v.width!==Ne.image.width||v.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(v)}}let we=v.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(fe=!0);let Pe=_e.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pe[L])?k=Pe[L][W]:k=Pe[L],z=!0):v.samples>0&&He.useMultisampledRTT(v)===!1?k=_e.get(v).__webglMultisampledFramebuffer:Array.isArray(Pe)?k=Pe[W]:k=Pe,re.copy(v.viewport),Ae.copy(v.scissor),Ee=v.scissorTest}else re.copy(Ie).multiplyScalar(ee).round(),Ae.copy(me).multiplyScalar(ee).round(),Ee=be;if(W!==0&&(k=I),ue.bindFramebuffer(N.FRAMEBUFFER,k)&&ue.drawBuffers(v,k),ue.viewport(re),ue.scissor(Ae),ue.setScissorTest(Ee),z){let pe=_e.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,pe.__webglTexture,W)}else if(fe){let pe=L;for(let we=0;we<v.textures.length;we++){let Pe=_e.get(v.textures[we]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+we,Pe.__webglTexture,W,pe)}}else if(v!==null&&W!==0){let pe=_e.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,W)}P=-1};function FA(v){let L=_e.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=ft.textureFormatReadable(v.format),L.__typeReadable=ft.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,W,k,z,fe,Se,pe=0){if(!(v&&v.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=_e.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),Array.isArray(we)&&(we=we[0]),we){let Pe=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,we);try{let Ne=v.textures[pe],Ke=Ne.format,De=Ne.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ye=FA(Ne);if(Ye.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-k&&W>=0&&W<=v.height-z&&N.readPixels(L,W,k,z,oe.convert(Ke),oe.convert(De),fe)}finally{ue.bindFramebuffer(N.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(v,L,W,k,z,fe,Se,pe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=_e.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),Array.isArray(we)&&(we=we[0]),we)if(L>=0&&L<=v.width-k&&W>=0&&W<=v.height-z){let Pe=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,we);let Ne=v.textures[pe],Ke=Ne.format,De=Ne.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ye=FA(Ne);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(L,W,k,z,oe.convert(Ke),oe.convert(De),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(N.READ_FRAMEBUFFER,Pe);let ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Jl(N,ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(xt),N.deleteSync(ot),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,W=0){let k=Math.pow(2,-W),z=Math.floor(v.image.width*k),fe=Math.floor(v.image.height*k),Se=L!==null?L.x:0,pe=L!==null?L.y:0;He.setTexture2D(v,0),ue.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Se,pe,z,fe),ue.unbindTexture()},this.copyTextureToTexture=function(v,L,W=null,k=null,z=0,fe=0){let Se,pe,we,Pe,Ne,Ke,De,Ye,xt,ot=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(W!==null)Se=W.max.x-W.min.x,pe=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,Ne=W.min.y,Ke=W.isBox3?W.min.z:0;else{let je=Math.pow(2,-z);Se=Math.floor(v.width*je),pe=Math.floor(v.height*je),v.isDataArrayTexture?we=ot.depth:v.isData3DTexture?we=Math.floor(ot.depth*je):we=1,Pe=0,Ne=0,Ke=0}k!==null?(De=k.x,Ye=k.y,xt=k.z):(De=0,Ye=0,xt=0);let rt=oe.convert(L.format),_t=oe.convert(L.type),Ce;L.isData3DTexture?(He.setTexture3D(L,0),Ce=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(He.setTexture2DArray(L,0),Ce=N.TEXTURE_2D_ARRAY):(He.setTexture2D(L,0),Ce=N.TEXTURE_2D),ue.activeTexture(N.TEXTURE0),ue.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Gt=ue.getParameter(N.UNPACK_ROW_LENGTH),et=ue.getParameter(N.UNPACK_IMAGE_HEIGHT),Ai=ue.getParameter(N.UNPACK_SKIP_PIXELS),Lt=ue.getParameter(N.UNPACK_SKIP_ROWS),qs=ue.getParameter(N.UNPACK_SKIP_IMAGES);ue.pixelStorei(N.UNPACK_ROW_LENGTH,ot.width),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ot.height),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,Ke);let Vn=v.isDataArrayTexture||v.isData3DTexture,li=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let je=_e.get(v),Dt=_e.get(L),hn=_e.get(je.__renderTarget),ct=_e.get(Dt.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,hn.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Ct=0;Ct<we;Ct++)Vn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.get(v).__webglTexture,z,Ke+Ct),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.get(L).__webglTexture,fe,xt+Ct)),N.blitFramebuffer(Pe,Ne,Pe+Se,Ne+pe,De,Ye,De+Se,Ye+pe,N.DEPTH_BUFFER_BIT,N.NEAREST);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||_e.has(v)){let je=_e.get(v),Dt=_e.get(L);ue.bindFramebuffer(N.READ_FRAMEBUFFER,U),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let hn=0;hn<we;hn++)Vn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,z,Ke+hn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,z),li?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,xt+hn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Dt.__webglTexture,fe),z!==0?N.blitFramebuffer(Pe,Ne,Pe+Se,Ne+pe,De,Ye,De+Se,Ye+pe,N.COLOR_BUFFER_BIT,N.NEAREST):li?N.copyTexSubImage3D(Ce,fe,De,Ye,xt+hn,Pe,Ne,Se,pe):N.copyTexSubImage2D(Ce,fe,De,Ye,Pe,Ne,Se,pe);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else li?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Ce,fe,De,Ye,xt,Se,pe,we,rt,_t,ot.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,fe,De,Ye,xt,ot.width,ot.height,we,rt,ot.data):N.texSubImage3D(Ce,fe,De,Ye,xt,Se,pe,we,rt,_t,ot):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,De,Ye,Se,pe,rt,_t,ot.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,De,Ye,ot.width,ot.height,rt,ot.data):N.texSubImage2D(N.TEXTURE_2D,fe,De,Ye,Se,pe,rt,_t,ot);ue.pixelStorei(N.UNPACK_ROW_LENGTH,Gt),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Ai),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Lt),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,qs),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ce),ue.unbindTexture()},this.initRenderTarget=function(v){_e.get(v).__webglFramebuffer===void 0&&He.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?He.setTextureCube(v,0):v.isData3DTexture?He.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?He.setTexture2DArray(v,0):He.setTexture2D(v,0),ue.unbindTexture()},this.resetState=function(){Y=0,G=0,Q=null,ue.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Vs={};OA(Vs,{CORNER:()=>Pm,DATA:()=>MA,LIGHT:()=>xA,MIX:()=>vA,MOMENTS:()=>ai,NA:()=>Tm,NECK:()=>_m,NR:()=>Im,OUT:()=>Lm,RINGS:()=>zs,SHAPES:()=>Dm,SIDE:()=>Rm,STEP:()=>gA});var Tm=192,Im=59,Dm=15,gA=.0014,xA=.02,Rm=3.45,Pm=.24,_m=2.6,zs=[0,.1246,.2492,.3739,.4985,.6231,.7477,.8723,.997,1.1216,1.2462,1.3708,1.4954,1.6201,1.7399,1.8482,1.9427,2.0243,2.0954,2.1584,2.2158,2.2696,2.3216,2.3734,2.4253,2.4771,2.5289,2.5808,2.6326,2.6845,2.7363,2.7882,2.84],Lm=26,ai=[0,.02,.04,.06,.08,.1,.12,.14,.16,.18,.2,.22,.24,.26,.28,.3,.32,.34,.36,.38,.4,.42,.44,.46,.48,.5,.52,.54,.56,.58,.6,.62,.64,.66,.68,.7,.72,.74,.76,.78,.8,.82,.84,.86,.88,.9,.92,.94,.96,.98,1,1.0227,1.0455,1.0682,1.0909,1.1136,1.1364,1.1591,1.1818,1.2045,1.2273,1.25,1.2727,1.2955,1.3182,1.3409,1.3636,1.3864,1.4091,1.4318,1.4545,1.4773,1.5,1.5227,1.5455,1.5682,1.5909,1.6136,1.6364,1.6591,1.6818,1.7045,1.7273,1.75,1.7727,1.7955,1.8182,1.8409,1.8636,1.8864,1.9091,1.9318,1.9545,1.9773,2,2.0333,2.0667,2.1,2.1333,2.1667,2.2],vA=[[1e4,9882,9756,9625,9490,9351,9207,9058,8902,8741,8575,8403,8227,8046,7862,7675,7485,7293,7098,6902,6705,6506,6305,6104,5903,5700,5497,5294,5092,4889,4688,4488,4290,4093,3898,3706,3516,3328,3143,2961,2782,2606,2433,2263,2096,1931,1771,1618,1476,1355,1260,1191,1142,1100,1056,1002,934,855,767,672,576,483,396,317,247,186,134,89,50,15,-18,-50,-83,-117,-149,-180,-206,-225,-234,-233,-221,-201,-176,-147,-118,-91,-66,-44,-26,-12,-2,5,9,10,10,12,11,9,7,4,0],[-1e4,-9053,-8137,-7281,-6469,-5697,-4964,-4266,-3600,-2961,-2345,-1751,-1179,-630,-106,394,870,1321,1749,2155,2538,2898,3237,3553,3848,4120,4371,4600,4808,4996,5163,5311,5440,5550,5641,5715,5772,5811,5832,5838,5829,5804,5765,5709,5637,5548,5445,5331,5215,5109,5026,4972,4944,4930,4917,4896,4861,4810,4743,4663,4574,4481,4390,4304,4224,4150,4081,4017,3957,3900,3844,3791,3741,3690,3634,3571,3496,3401,3281,3128,2937,2704,2430,2121,1789,1449,1121,820,561,354,202,103,46,18,6,-7,-10,-8,-5,-2,0],[1e4,8678,7385,6180,5053,4002,3031,2137,1321,571,-120,-760,-1353,-1898,-2391,-2835,-3231,-3579,-3881,-4136,-4345,-4511,-4635,-4719,-4762,-4769,-4739,-4674,-4571,-4431,-4252,-4033,-3776,-3481,-3152,-2791,-2399,-1978,-1529,-1054,-553,-24,528,1102,1691,2291,2896,3494,4060,4555,4943,5210,5373,5472,5545,5614,5683,5747,5795,5815,5797,5734,5626,5477,5297,5097,4890,4683,4481,4284,4090,3895,3696,3490,3276,3058,2838,2619,2398,2173,1940,1699,1455,1213,978,754,546,361,206,83,-7,-65,-98,-113,-117,-85,-68,-60,-49,-33,0],[2232,1376,721,219,-187,-521,-800,-1043,-1267,-1478,-1672,-1839,-1973,-2070,-2137,-2172,-2176,-2150,-2098,-2025,-1936,-1829,-1699,-1545,-1368,-1169,-951,-712,-448,-157,157,487,828,1174,1522,1868,2206,2534,2860,3191,3527,3865,4203,4537,4870,5200,5524,5833,6112,6339,6489,6543,6489,6324,6048,5655,5142,4505,3737,2842,1828,705,-499,-1744,-2988,-4176,-5255,-6180,-6946,-7561,-8049,-8474,-8871,-9240,-9568,-9826,-9980,-1e4,-9862,-9551,-9066,-8414,-7609,-6682,-5677,-4643,-3641,-2727,-1948,-1329,-876,-585,-418,-331,-284,-296,-275,-226,-165,-86,0],[3167,2140,1385,897,572,358,214,89,-64,-274,-537,-822,-1083,-1293,-1457,-1574,-1658,-1720,-1769,-1806,-1824,-1801,-1718,-1578,-1386,-1146,-860,-536,-200,111,381,618,856,1117,1401,1692,1965,2186,2360,2505,2616,2698,2754,2788,2811,2837,2870,2909,2939,2932,2864,2697,2382,1867,1096,24,-1352,-2990,-4804,-6628,-8255,-9441,-1e4,-9798,-8741,-6976,-4680,-2082,592,3156,5427,7307,8663,9348,9256,8337,6655,4423,1931,-510,-2643,-4315,-5455,-6085,-6251,-6006,-5457,-4710,-3885,-3090,-2412,-1920,-1604,-1418,-1303,-1065,-900,-752,-563,-318,0],[751,1081,1105,1034,934,801,643,456,241,8,-221,-422,-576,-676,-726,-734,-715,-688,-671,-676,-706,-764,-848,-954,-1061,-1133,-1139,-1063,-914,-722,-525,-352,-202,-62,73,197,300,377,466,611,821,1084,1372,1667,1979,2314,2653,2955,3158,3217,3117,2892,2599,2283,1963,1621,1241,785,187,-583,-1561,-2773,-4163,-5627,-6991,-8095,-8799,-8992,-8735,-8097,-7146,-5901,-4360,-2529,-441,1811,4075,6165,7906,9161,9864,1e4,9591,8758,7633,6338,5043,3857,2862,2082,1519,1167,958,841,766,593,486,409,311,176,0],[-9146,-7578,-6280,-4899,-3525,-2127,-704,688,2002,3199,4239,5074,5637,5953,6128,6176,6112,5969,5792,5618,5449,5189,4719,4018,3108,2049,899,-313,-1566,-2837,-4104,-5343,-6562,-7734,-8762,-9554,-1e4,-9997,-9621,-8956,-7982,-6732,-5240,-3564,-1854,-240,1226,2536,3711,4717,5525,6094,6404,6490,6373,6044,5505,4748,3776,2652,1443,226,-905,-1869,-2594,-3024,-3125,-2869,-2318,-1544,-626,334,1240,1999,2526,2749,2616,2143,1389,461,-530,-1483,-2296,-2960,-3447,-3697,-3748,-3619,-3362,-3027,-2678,-2407,-2204,-2057,-1943,-1394,-1100,-923,-701,-403,0],[-4716,-4346,-4352,-3622,-2567,-1193,400,2060,3619,4914,5804,6228,6190,5752,5010,4070,3039,2003,1018,110,-728,-1517,-2276,-3016,-3704,-4258,-4625,-4809,-4838,-4795,-4696,-4479,-4113,-3579,-2867,-2045,-1163,-312,475,1206,1918,2687,3530,4374,5064,5514,5716,5738,5602,5229,4621,3764,2663,1378,-76,-1698,-3461,-5245,-6818,-7928,-8322,-7736,-6228,-3923,-974,2057,4701,6454,7221,6994,5805,3995,1805,-529,-2762,-4671,-6043,-6713,-6577,-5610,-3906,-1655,887,3422,5680,7453,8709,9487,9872,1e4,9981,9900,9788,9639,9338,5918,4305,3641,2782,1658,0],[-6503,-5440,-5434,-4149,-2310,-92,2266,4456,6203,7348,7843,7765,7284,6453,5266,3861,2363,872,-570,-1972,-3350,-4635,-5726,-6577,-7147,-7398,-7317,-6888,-6132,-5179,-4143,-3016,-1728,-186,1567,3300,4733,5617,5954,5846,5337,4555,3609,2591,1615,797,240,-68,-203,-294,-444,-703,-1065,-1475,-1893,-2276,-2579,-2718,-2571,-2090,-1269,-178,1009,2098,2864,3203,3052,2388,1341,56,-1290,-2450,-3236,-3524,-3269,-2497,-1297,142,1592,2828,3630,3853,3444,2464,1031,-708,-2586,-4443,-6138,-7573,-8688,-9440,-9861,-1e4,-9861,-7430,-6053,-5135,-3906,-2312,0],[-443,-2515,-3938,-4243,-3809,-2732,-1111,853,2839,4507,5622,6129,6101,5664,4952,4084,3119,2088,982,-218,-1485,-2733,-3822,-4656,-5232,-5611,-5849,-5896,-5648,-5124,-4340,-3198,-1634,388,2679,4782,6248,6789,6561,5822,4715,3333,1705,-116,-1942,-3554,-4743,-5491,-5867,-5917,-5696,-5153,-4255,-2912,-1116,1048,3445,5817,7777,9025,9272,8215,6034,2974,-710,-4257,-7055,-8434,-8354,-6886,-4181,-947,2268,5022,6944,7814,7515,6139,3856,949,-2205,-5116,-7203,-8182,-7920,-6406,-3992,-1033,2028,4866,7191,8751,9649,1e4,9845,7634,6238,5192,3859,2115,0],[1628,2652,3028,2158,838,-711,-2246,-3466,-4183,-4349,-4018,-3328,-2427,-1378,-229,873,1827,2585,3192,3751,4317,4820,5061,4891,4246,3141,1707,15,-1900,-3948,-6014,-7886,-9331,-1e4,-9470,-7595,-4472,-567,3328,6651,8916,9952,9752,8498,6722,4787,2863,1077,-485,-1711,-2637,-3302,-3750,-4043,-4158,-4015,-3565,-2768,-1622,-282,1024,2006,2474,2356,1660,684,-305,-1054,-1438,-1448,-1128,-702,-281,105,426,677,855,950,941,813,555,192,-242,-654,-971,-1153,-1184,-1115,-985,-828,-675,-579,-549,-565,-590,-395,-338,-345,-338,-258,0],[152,858,2012,2084,1478,427,-908,-2290,-3433,-4103,-4177,-3682,-2805,-1647,-271,1093,2276,3206,3908,4453,4878,5046,4724,3824,2372,557,-1374,-3264,-5020,-6489,-7402,-7277,-5892,-3135,788,5007,8441,1e4,9487,7191,3587,-472,-4286,-7246,-9074,-9661,-8970,-7382,-5187,-2598,153,2835,5110,6763,7610,7524,6561,4778,2321,-418,-2950,-4700,-5402,-4970,-3378,-1294,767,2324,3171,3283,2634,1681,641,-400,-1314,-2036,-2487,-2576,-2232,-1454,-367,809,1823,2507,2791,2700,2348,1830,1215,568,-51,-503,-801,-991,-1129,-1634,-1832,-1795,-1662,-1148,0],[8051,6073,4111,970,-2182,-5065,-7323,-8534,-8565,-7557,-5755,-3484,-1028,1436,3723,5629,7036,7860,8066,7632,6594,5012,2924,484,-2152,-4781,-7063,-8637,-8995,-7915,-5366,-1592,2672,6640,9307,9989,8160,3872,-1543,-6584,-9690,-1e4,-7470,-2931,1916,5773,7895,8427,7694,5966,3771,1401,-940,-3130,-4998,-6246,-6722,-6274,-4835,-2689,-241,2031,3637,4284,3800,2596,1090,-367,-1389,-1877,-1785,-1451,-1029,-516,18,552,1031,1389,1545,1450,1101,531,-166,-888,-1547,-2069,-2412,-2511,-2290,-1772,-1065,-449,-55,95,55,1728,2093,1691,1207,594,0],[-1e4,-4354,50,3108,5016,5881,5735,4739,3242,1595,11,-1346,-2396,-3127,-3519,-3559,-3271,-2683,-1827,-759,392,1459,2269,2680,2600,2014,1057,-81,-1174,-2066,-2657,-2749,-2307,-1236,387,2072,3197,3211,2182,523,-1180,-2381,-2794,-2326,-1310,-46,1192,2203,2884,3079,2804,2029,816,-575,-1874,-2832,-3283,-3116,-2314,-1055,369,1593,2359,2524,1956,1027,19,-804,-1304,-1448,-1173,-749,-281,208,639,972,1145,1119,871,449,-84,-620,-1027,-1324,-1493,-1438,-1219,-832,-326,278,897,1351,1671,1874,1940,-91,-738,-578,-362,-105,0],[-1e4,-3746,1844,4799,5987,5769,4350,2204,-79,-2036,-3421,-4055,-3879,-2941,-1425,362,2070,3407,4183,4324,3799,2667,1018,-901,-2879,-4694,-6109,-6705,-5854,-3560,-183,3423,6103,6876,5084,1301,-3111,-6185,-6682,-4488,-484,3516,6093,6439,4974,2489,-213,-2423,-3843,-4319,-4070,-3218,-1934,-396,1161,2447,3283,3499,2972,1899,567,-716,-1641,-2084,-1914,-1365,-629,144,729,1045,1014,860,686,504,338,165,-56,-342,-691,-1019,-1234,-1236,-901,-368,260,902,1420,1729,1733,1486,1057,567,195,-11,-145,-2903,-3737,-3361,-2799,-1780,0]],MA="lQ6kAKQAAwADAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQDKCnYCZwIeABoAAwADAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAcKvgK2Ai8AMAAFAAYAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAcghUAzEDZQBjABEAEAAEAAMAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQD4Ba0DgwMKAQABQAA/ABQAEgAGAAgAAwADAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABACADEgMGAwEC8AHaAMkAUgBOACYAIgASAA4ACQAIAAQABAACAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEA0QHbAe0B8QH0AXYBggHZAMkAawBlAD4AOAAiAB0AFgATAAoACgAIAAYABQADAAMAAQACAAEAAQABAAEAAQABAAEAAwAbASABFAFFAUMBXgFmAUUBJQHwANMAlQCBAGEAUgA/ADcALgAiABsAFgAVABEADQANAAgACAAEAAQABQAEAAQAAwAQAKkArQCZALoAqwDFALAA2ADXAOsA9ADkANwAwQC6AJMAlgByAGYAVwBHAD8AMgAyACAAJQAeAB4AFQAXABAAEQALAFMAYgBqAGsAaABiAGoAYgBqAFEAdABjAHwAZwCYAJEApwChALgAtQCuAJ0AnwB/AIsAdgBgAFgASgA8ADwANQAyACYAbwEnACoAKQArACgAJQApAC0AHwArACIAKgAqADEALgAtACwAQwAzAE8APABVAEcAdABdAIoAdwCOAIwAlwCCAI4AfACUBhQAEwAIAAkACgAMAAQACwAJAAwABgAMAAYACQAIAAgACAAPAAoADAAJAAwADgATAAwAEQARABYACwAWABAAHwAUAFIOnoEAkgCQAJIAkACOAIIAAQABAAEAAAAAAAAAAAByAAEABQAFAAUAAwADAAMAAwABAAMAAQABAAIABAAEAAQABAACAAQAAgAAAAIAAAAAAFwAAQAFAAkACQAHAAcABwAHAAUABQAFAAUAAwADAAMAAwABAAAABgAIAAgABgAIAAgABgAGAAYABAAEAAIAAgACAAAARgABAAUACQANAA8ADwANAA0ACwALAAkACQAHAAcABwAJAAcABwAHAAUAAwADAAMAAAAEAAgACgAOAAwADAAMAAoACgAKAAoACgAIAAgACAAGAAQABgAEAAAALAADAAUACQALAA0AEQAPAA0ADQALAAkACQAHAAkACQALAAkACQAHAAUABQADAAEAAAACAAQACAAIAAwADgAOAAwADAAMAA4ACgAKAAoACgAIAAYABgAEAAIAAAAQAAMAAwAFAAkACQALAA8ADQANAAkACQAJAAkACwALAAkACQAJAAUABQAFAAEAAQAAAAIAAgAEAAYABgAIAAgACgAMAA4ADAAMAAwADAAKAAoACAAEAAYAAgAAAAEAAQABAAMABQADAAUABQAHAAcABwAJAAkACwANAAsACQAFAAMAAwADAAAAAAAAAAIAAgACAAIAAAACAAIAAgACAAIAAgACAAIABAAEAAYABgAAAAIAAgABAAEAAQABAAEAAQADAAUABQADAAAAAAAAAAAAAAAAAAIABAAEAAQAAAABAAMAAQAFAAMAAwABAAMAAwAHAAkACQAJAAcABwAFAAcABwAHAAkACQAJAAkAAwABAAEAAwADAAMAAgAAAAAABAAAAAAABAAAAAQAAgACAAAAAgAEAAQABgAGAAYABAAEAAAAAAAEAAAAAwABAAMACQABAAcABwAFAAUAAQAJAA0ACwAJAAsABQAHAAcACQALAAsADwATABUAAQADAAkADQAKABoADAACAAQAAAAIAAoADgAOABQAAAAQAAIAAgAGAAAAAAAEAAQABgAGAAgABgAGAAgADgASAAAAAgAIAAEADQAPAAMABQAJAAMABwAPAAkABQAHAAMADQANAAsABwALAAUABwAHAAcACQAJAAcABwAAAAwAJgASAAIAAgAEAAYACgAQABAAFgAEABAAAgAGAAQABAAGAAYABgACAAAAAAAAAA0AHwAVAA0ACQANAAMACQAXAAkAAwAFAAMADQALAA0AAwAHAAUABwAFAAUAAwADAAEAAgAGABwAEAAAAAIABgAAAAYACgAUAA4AEgAGABIABAAEAAYABgAEAAUAEQAhABcADwALAAkAAQAFAAkAGQALAAcADwALABEABQADAAEAAQABAAAABAACAAgAGAACABIAAgACAAgACgAKABYADgAUAAIADgAAAAQAAgACAAkADwAPAB0AGQAPAA0AAwADAAcACwAVAA8ABwADABMACQAPAAcAAQABAAEAAQAIAA4AAAAMAAgAFgAIABYAAAAEAAAAAAAKAAIAEAAMABgACAAQAAAACgAEAAIAAgACAAUAHQAfAAEADQAfAAEACwANAAcACwAHABMAEwAJAAcAFQANAAUAAwADAAkACAAEAAwAFgAEAAgADgAKABIAFAAcAAYACAAAAAoAFAAMABQABAAKAAQABAAEAAQACwADAA0AHQAnAA8AIQABAAcABQANAAEACQALAAUADwANAAkABwARAAkABwAMABQACgAYAAwAAgAKAAgAEAAAACAAJAAGAAAABgAIABYACgAMAAYAAwARABsAIwAhAAkACwABAAUADwAHAAcADQAHAAsABwAJAAsADQAJAAUACAACABoAAgAWABIAAgAIAAQADgAAACYAGAAQAAAACAAIAAIAGAACAAQABgACAAIADwAXABkAJQAVAAsACwARAAUACwAHABMABwAJAAsACQALAAMABAAAABAAEgAUAAAABgAEAAwADAAiAA4AEAAAAAQACAAEABIAAgAIAAoADQAVAA8AKwATAA0AAwALAA8ACQAJABcAAQAHAAcACQALAAEAAAACAA4ADgAQAAQABAAAAAwAEAAYAA4AEAAGAAAADAAGAAIACwATAAcAMQAHAA8ABwADAAUACQAVAAEAAQAFAAMAAgAGAAQADgAEAAIACAAKAAYADgAOAAQADAAAAAkAAwAtAAsABwABAAEACwAFAAUADwADAAcAAgAKAAgAAAACAAIACgAIAAAACAAOAAoAAAAGAAIAKwAJAAQABwAMAAQABAANAAEABQAFABgAAQADAAcAAwABAAIACAAAAAAAIAADAAcAAQAHAAEAEQADAAsACQAGAAAACAAMAAoAGgAHAAUAAQAHABEABQARAAEAEQALAAwAAAAOAAoACAAGAA4ABQABAAMACQALAAcABwADABEACQACAAYABgAKAAAAAgAEAAMAAQAEAAAAAAAGAAQABAADAAcAAQABAAIACAAOAAgABgABAAUAAwALAAsABQALAA0ABQAEAAIAEgAIAAgAFgAIAAIAAgABAAcACwAJAA8ADQAPAAcABQAHAAcABAAIAAQACAAQAAwABgAMAAYACgAIAAYAAQAFAAcABQAJAAsADQANAA8AEQARAA8ACQAFAAAAAgAIAAoADAAKABAADgAOAA4AEAAOAAgABgAHAAsACQANAA0ADQAPABEAEwATABcAGwAXABUAAQACAAgACgAMABAADAASABQAFAAUABoAFgAUAAIAAQAHAAUACQAJAAsADQARABUAGwAdACEAJQAhABkAAQACAAQABgAIAAoADAAMABIAFgAaABwAIAAkACAAFgACAAEAAQAHAAcABwAHAAkADQATABsAIwAnACkALQApAB0AAwAAAAQABgAIAAoACgAKAA4AEgAaACIAKAAmACwAJgAcAAIAAwABAAMABQAFAAcACQAJAA0AEQAXAB8AJQAvAC8ALwAxACEAAwAAAAAAAAAEAAYABgAIAAoADAAQABYAHAAmAC4ALgAsADAAHgACAAEAAQADAAUABQAHAAcACQANAA8AFQAbACMALQAvADEANQAzACEAAwACAAwAFAACAAAAAgACAAYABgAIAAgACgAOABQAHAAkACwALgAwADQAMAAgAAIAAQAPABMAAwABAAEAAwAHAAcABwALAA8AFQAZACEAJwApACkALwAvACkAGwAGABQAJAAqAAwAAAAAAAIAAgAGAAYACgAOABQAGAAgACgAJgAoACwALAAqABoABQATACUAKQAPAAEAAQADAAMABQAFAAcACwANABMAFwAfACMAJQAlACcAJQAhABUAAwAEABQAKAA8ADwAFgAAAAAAAgACAAQABgAGAAgADAAQABYAHAAiACAAJAAmACQAIAAUAAIAAwAVACkAOwA9ABcAAQABAAMAAwAFAAkACwATABUAGwAfACEAIQAhAB8AGwANAAwAHgA2AEoASgAcAAAAAAACAAIABAAGAAoADgASABoAHgAeACIAIAAcABoADgAPAB8ANQBLAEsAHQABAAMAAwAFAAcACQARAA8AFwAZABkAGwAbABcAFQAJAAgAGAAqAD4ATABSAB4AAAACAAIAAgAEAAYACAAOAA4AGAAWABgAGgAYABYAFAAKAAUAFQArAD8ATQBTAB8AAwADAAUABQALAA8ADQAXABUAFQAXABUAEQARAAcAAAAAAA4AHgAyAD4ARgBIAB4AAAAEAAIABgAIAAwADAAWABQAFgAYABYAFAAQAAgAAQABAA8AHwAxAD8ARwBJAB8AAQABAAMABQAJAAsACwAVABMAFQAVABMADQANAAcAAgAeAA4ACAAWACYAMgA6ADwANgAWAAIAAgAEAAYACgAKABIAEgAUABQAEgAOAAwABgADAB8ADwAHABcAJwAzADsAPQA3ABcAAQABAAMABQAHAAsACwATABEAEQAPAA0ACQAJAAUAIgA6AB4ABAAQABwAKAAwADIAKgAcAAoAAAAEAAQACAAKAAgAEgAQABAAEAAOAAoACAAEACMAOwAfAAMADwAdACkAMQAzACsAHQALAAEAAQAFAAkACQAHABEADwAPAAsACQADAAMAAQASAC4ARgAqAAAACAASAB4AJgAoACIAFAAAAAQACAAIAAYAEAAOAA4ADAAIAAQAAgACABMALwBHACsACQAVAB8AJwApACMAFQABAAEABQAFAAUACwARAA0ACwAHAAUAHAA0AEYAMgACAAwAFgAcACAAHgAUAAAAAgAGAAYACgAQAAwACgAIAAYAHQA1AEcAMwAFAA0AFwAdACEAHwAVAAMAAwAFAAMADQALAAsACQAHAAEADAAiADQAOgA0AAYADgAWABoAGgAQAAAABAAEAAoACgAIAAgABgACAA0AIwA1ADsANQABAAcADwAVABsAGwARAAMABQAHAAsABwAJAAcABQASACIAKAAiABoAAgAIAA4AEgAUAA4AAgAHAAcAAgAGAAoACAAIAAgABAATACMAKQAjABsAAwAJABEAFQAVAA8AAwAGAAYAAwAHAAcABwAJAAcABQAGABQAGgAUAAIACAAMAA4ADAACAAUAHwAVAAQACAAIAAgABgACAAcAFQAbABUABQALAA0ADwANAAMABAAeABQAAwAFAAcABwAFAAEACAAOAAoAAgAGAAgACAAAAAUAMwAXAAQABgAGAAQAAAAJAA8ACwAFAAcACQAJAAEABAAyABYAAQAHAAUAAwAEAAQABQACAAQABAAAABkAHQATAAQABgACAAUABQAEAAEAAwAFAAUAAQAYABwAEgADAAMAAgAHAAAAAAACAAAAHwANAAEAAgADAAYAAQABAAMAAQAeAAwAAAAqAEYAYAB0AIIAjACQAJQAjAAAAAgAegAGAAoAAgAKAAgAAAACAAgABAAKAAQACAAGAAQACAAEABQAYgAGAAoACgAQAAwABAAOAAoACgAKABIACAAEAAwABAAUAEwABAAIAAwAEgAKAAAADAAQAAgACgAKAAYAFAACAAIADAAEAAwAOAAKAAYACgAUAAgABgAEAAIAEgAQAAIACgAAAAgAFAAMABYACgAEAAAAKAACABgAAAAEABQADAAOABQADgAAAAQAHAAYAAwAAAAGAAoAAgAGAAAACgAIAAoAAgAUAAoABgAGAAYABAAAAAYABgAEAAUAAgACAAgACAAMAAAAAAACAAIABgAIAAQACAACAAgAAAAIAB4AAAAMAAoABgAIAAgAAAABACAAEAAWAAgACQACAAoABAAEAAoAEgAUAAEACAAMAAEABgAQAB4AAgAUABAACgAEAA4ACgAIAAoAAAAQAAMAAgAEAAUAGgACABAADgAIAAgACAAKAAEACgAEAAwADAAOABgAAwAEAAIAAAAGAA4ADgAHAAYABgAuAAAAGAAEAAIAAAACAAQABgACAAQAAgAAAAAAAAACAAAAAAAAAAAAAAAEAAIAAgAEAAIAAAACAAIAAgAEAAIACgAUABYACgAQABQADAASABYAAAAMABQAFAAEABIAHgAmAB4AEgAeACYAHAAEABAAHgAmAB4AAgASABwAJgAeAAQAFgAkADAAMAAkAAIAEgAkADAAMAAkAAQAFAAiADAAMAAkAAQAEgAkAC4AMAAkAAIAEgAiADQAOAA4ACoABAASACIAMgA6ADoAKgAAABAAIgA0ADgAOAAsAAAAEAAiADIAOgA4ACoAAAAOAB4AMAA2AEAAQAAwAAIADgAeAC4AOABAAEAAMAAAAA4AHgAuADgAQABAADAADAAeAC4AOAA+AEAAMAAAAAwAHAAqADIAOgBAAEgANAACAAIADgAcACwAMgA6AEAASAA0AAIACAAaACoAMgA4AEIARgA2AAAACAAaACgAMgA4AEIARgA2AAAAAAAKABYAJgAuADIAPABCAEgAOgAEAAAADAAYACYALAA0ADoAQgBIADoABAAIABYAJAAsADQAPABAAEgAOgAEAAYAFAAkACwANAA8AEAASAA6AAQACAASACIAKAAuADYAOgBCAEgAQAAEAAgAEgAgACgAMAA2ADwAQgBIAEAABAAGABAAIAAoAC4ANAA8AEQASABAAAQABAAQACAAJgAuADQAPABEAEgAQAAEAAYADAAcACIAKAAwADYAPgBEAEgAQgAGAAYADgAcACQAKgAuADYAPABCAEgAQgAGAAYADAAeACQAKAAwADYAPABCAEgAQgAIAAQADAAcACIAKgAwADYAPABCAEgAQgAGAAIACgAYACAAJgAqADAANgA8AEIARgBGAAYAAgAIABYAIAAkACoAMgA2AD4AQgBGAEYABgACAAgAFgAeACQAKgAwADYAPABCAEYARgAGAAAACAAWAB4AJAAqADAANgA8AEIARgBGAAYAAAAGABAAGgAeACQALAAwADgAPABAAEYASAACAAYAEAAaAB4AJgAsADAAOAA8AEIARgBIAAIAAAAGABAAGgAeACQALAAwADgAPABAAEYASAACAAAABgAOABoAIAAkACoAMAA4ADwAQABGAEgAAgAEAAoAFgAcACAAJgAqADAANgA8AEIARABAAAQACAAWABwAIAAmACoAMAA2ADwAQgBEAEAABAAKABYAHAAgACYAKgAwADYAPABCAEQAQAACAAgAFgAaAB4AJgAqADAANgA8AEIARABAAAAABAAQABYAGgAgACQAKgAyADgAPgBEAEIAOgACABIAFgAaACAAJAAqADIAOAA+AEQAQgA6AAAABAAQABYAGgAgACQAKgAyADgAPgBEAEIAOgAAAAQAEAAWABoAIAAkACoAMgA4AD4ARABCADoAAgAKABIAFAAYAB4AJAAqADAANgA+AD4AOgAwAAAACgAQABQAGAAeACQAKgAwADYAPgA+ADoAMAAAAAgAEAAUABgAHgAiACoAMAA2AD4APgA6ADAAAAAIABAAFAAYAB4AIgAqADAANgA+AD4AOgAwAAAADAAOABQAGAAcACAAKAAuADYAOgA6ADIAJAACAAwADgAUABgAHAAgACgALgA2ADoAOgAyACQAAAAMABAAEgAYABwAIgAoAC4ANgA6ADoAMgAkAAAADAAQABIAGAAcACIAKAAuADYAOgA6ADIAJAAAAAAAAAAAAAEAAQABAAEAAgAGAAQABAACAAQAAgAAAAAAAAAAAAMABQAFAAUABQAFAAMAAwADAAMAAQABAAAABgAIAAoACAAGAAgABAAGAAQAAgACAAIAAAAAAAAAAwAFAAsACQAJAAkABwAJAAcABwAFAAUAAwADAAEAAgAEAAgADAAMAAwADgAMAAwACgAKAAgACgAGAAgABAAEAAQAAgAAAAIAAAAAAAAAAQAFAAkACwAPAA0ADQANAA8ACwANAAsACwAJAAkACQAHAAUAAwADAAEAAgAEAAYACgAMAA4ADgAOAAwADAAMAAoACAAKAAgABgAEAAIAAgACAAAAAgAAAAAAAwAFAAkACwANABEAEQANAA8ADwANAA0ADQALAAkACQAFAAUABQABAAEAAQAAAAIAAgAEAAYABgAIAAoADAAOAAwACgAKAAoACAAIAAQABAAEAAAAAgACAAAAAAABAAEAAwADAAUABwAHAAcACwANAA0AEQANAA0ADQALAAkABwAFAAUAAwABAAEAAAAAAAAAAAAAAAAAAgACAAIAAgACAAQABAAEAAQAAgAEAAQABAACAAIAAAAAAAAAAQABAAMAAQABAAEAAQADAAMAAwAFAAMABQAHAAUABQAFAAUABwADAAMAAQABAAMAAwADAAMABQADAAEAAQAAAAAAAgAAAAAAAAAEAAIAAgACAAAABQABAAMAAwADAAEABQAJABMAAwAHAAcACwAPAAMABQALAA8ADwAPAA0ACQAFAAEAAwABAAEAAQADAAEAEAAAAAIAAgAEAAQABAAEAAYABgAIAAgACAAKAAoACgAKAAgACgAAAAAABAAEAAIAAAACAAQABQAZAAEABwAHAA0ACQAPABkABQAFAAsADwATABMAAQAHAA0AEQATABMAEQAPAAEAAQABAAMAAwACAAIAAAAYAAAABAAIAAYACAAKAAwADAAKAAwACgAMAA4ADAAMAAwADAAOABAADwAjAAEADQAHAA0ADwAPABkAAQAFAAsAEQAXAA8ABQAHAA0ACwALAAkABwADAAEAAQABAAUABgAAAAgAAAAeAAAACAAIAAYACAAKAAwADAAMAAwACAAMAAoACAAGAAIAAgACAAIAFwAjAAEAEQAHAA0AEQANABsABQALAA8AFwAHAAEABwALAAcABwAFAAMAEAAIAAoAAAAcAAAACgAIAAYACAAMAAwADgAKAAgABgAGAAQAAAAAAAEAAwAZAB0AEQAFAA0AAQATAAMAFQAFAAcADQARAAEABQAFAAUAAwADAAMAGgAGAA4AAgAIAAAAFAAKAAgABAAKAA4ADAAQAA4AAAACAAAAAAABAAcACQAJAAEACQAdABkADQADAA0ABQABABEAEwAFAAMACwAPAAEAAQADAB4AEgAKABAACgAAAA4AAAAKAAQACAAMAA4ADgAQAAoADAACAAAAAgAJAAMABQAPABEAEQABAAsACQAVAB8AEwAVABEADQAFAAUACwADAAkAFwABAAEAAQACAB4ACAAaAAgAFgAGAA4AEgAAAA4ACgAQABAADgAQAAYABgAAAAsABwAPABEAFQAFABkAAwALAA0AIwAdABEABQAXAA0AAwATAAEAAQADAAUAAwADAAcAAwACAAAAHgAOAB4ABgACABoAAgASAAgABAAGABYADgAQABIADAAOAAIACAAHAAkAEwARABcADQAfAAsADQArABEABQAXABcACwADABMAAwAFAAEAAQAHAAUAAgAAABoADgAcAAoAHAAaAAgABgAMAAAAGgAMABAAEAAMAAoAAAAGAAEABQAXAA0AFQAPABsACwALACsABwADAB8AFwANABEAAQADAAMABQACABoACgAYAAAACAAeABwAEAAEAA4ADgAcAAgAEAAMAAoACgAAAAEABQATAAkAEwAPABcACQALACMABQADAB0AEQALAA8AAQAHAAAAGAAKABYABgACABgAEgASABIAFAAUAAQADAAKAAYABgACAAIAAwAHABUADQANAA0AAwAVAAsABQATAA8ACQANAAEAAwANAAUABwAAAA4ACgAKAAQABgAGABQADgAUAAgABAAEAAQACQABABMAAQAFAAsABQAHAA8ADQAJAAUAAQAHAAcAGQAOABEACAAOAAYAAAAMAAQACAAEAAYAAgAWAAYABAAGAAAADAAEAAQAAwAHAAcAAwABAAQAAgAGAAgAAAAEAAIAAQABAAIABAAKAAAABAADAAEAAQAJAAMAAQACAAIACgAOAAIABQADAAcACwAFAAcAAQADAAIABAACAAYAEAAEAAUAAwAHAAMAAQAEAAMAAQADAAMAAQAIAAoABgAGAAIACwAPAAcAAwALAAkAAQADAAMAAQAAAAoADAAIAAQACgAGAAYABgABAAMABwAJAAsACQALAAsACwALAAkABwABAAEAAAACAAYAEgASABAABAAKAAgABgAEAAcACQAHAAkACwANAA0ADwAPAA0ADwAPAAcAAwAAAAQABgAEAA4AEgASABQADAASAAwACAACAAkACwALAAsACwANABEAFQATABUAFwAZABUAAQAEAAYACAAKAAwAEAASABYAGAAWABgAGAASAAIAAQALAAsACwANAA0AEQAXABkAGwAfACUAIwAZAAMAAAAAAAAACAAKAAoADAAQABIAGAAaACAAIgAkACAAGgAAAAEABQANAA0ADQAPABMAFQAbACEAJQApAC0AKwAbAAMAAgAAAAIABAAIAAoADAAOABAAFgAaACQAKgAqACwAKgAaAAQAAwADAAMABwANAA0ADwARABMAGwAhACUAMQAxADEAMQAfAAMABAAAAAAAAAAAAAAABAAGAAgACgAMAA4AEgAWACAAJgAuADIAMgAuACAABAADAAMACwATAAMAAwABAAkABwALAA0ADQATABkAHQAlADEAMQA1ADcALwAhAAUABAACAA4AEgACAAIAAAAAAAQABAAIAAgACAAMABAAFAAeACQALgAwADIANgAwACAABgABAAUAFQAjACsADQABAAMAAwAHAAkACQANABEAFQAbACEAKQArAC8AMQAvAC0AGwACAAQAFAAkACgADgACAAIABAACAAYACAAIAAoADAASABoAIAAoACgAKgAuACwAKAAcAAEAEwAnAD0APQAXAAEAAQADAAUABQAJAAsADwAVABsAHwAjACMAJwApACcAIQAVAAMAAgAUACgAOgA8ABgAAgAEAAIABgAGAAYACAAMABAAFgAeACQAIgAkACYAIgAgABQAAAANAB8ANwBJAEsAHQABAAEAAQAFAAUABwAJAA0AEQAVABkAHQAfACEAIQAdABkADQAMABwANABKAEoAHAAAAAIABAAEAAQABgAKAAwAEgAaAB4AHgAiACIAHgAaAAwABwAXACsAPQBNAFMAIQABAAEAAQADAAUABwALAA8ADwAXABkAGQAdAB0AFwAVAAkABgAUACoAPABKAFQAHgACAAIAAgAEAAYACAAKAA4AFgAYABgAHAAaABgAFAAKAAEADwAhADEAPwBHAEkAHwABAAEAAQADAAUABwAJAA0ADQAXABUAFQAXABUAEQARAAcAAAAAAA4AIAAwAD4ARgBIABwAAgAEAAQABAAGAAgADAAWABQAFAAYABYAFAAQAAgAAQAHABcAJQAzADsAPQA3ABcAAQADAAMAAwAHAAsACQAVABMAFQAVABEADQANAAUAAgAeAA4ABgAWACQAMgA6ADwANAAWAAIABAACAAQABgAIABIAEgAUABYAFAAOAAwABgADAB8ADwAFABEAHQApADEAMwArAB0ACwABAAEAAQADAAUABwAHABMAEQARAA8ACwAJAAcAAwAiADoAHgACAA4AHAAoADAAMgAqABwACgACAAIABgAGAAgAEgAQAA4AEgAQAAoACgAEACMAOwAfAAkAEwAfACcAKQAjABUAAQABAAMABQAFAAcAEwAPAA8ADQAJAAUAAwADABIALgBGACoAAAAIABQAHgAmACgAIgAWAAQABgAGAAYAEAAOAAwADgAKAAQABAAAABMALwBHACsABQANABcAHQAhAB8AFQABAAEAAQABAA0AEQALAAsACQAFAAEAHAA0AEYAMgAEAAwAFgAcACAAHgAUAAIABAAGAAoAEAAKAAoADAAIAAAAHQA1AEcAMwAHAA8AFwAbABsAEQABAAEAAwABAA0ACQAJAAkACQADAAwAIgA0ADoANAAAAAgAEAAWABoAGgAQAAYACAAIAAgACAAIAAgABAANACMANQA7ADUAAwAJAA8AEwAVAA8AAwAGAAYAAQAFAAsACQAJAAcABwABABIAIgAoACIAGgACAAgADgASABQADgACAAUABwAGAAYACAAIAAYABgAAABMAIwApACMAGwADAAkADQAPAA0AAwAEAB4AFAAHAAUABQAFAAUABQAGABQAGgAUAAIACAAMAA4ADAACAAUAHwAXAAgACAAGAAYABAAHABUAGwAVAAMABwALAAkAAQAEADIAFgADAAMAAwAFAAMABgAOAAoABAAGAAgACAAAAAUAMwAXAAAACAAGAAQAAAAJAA8ACwADAAUABQABABgAHAASAAEAAwADAAMABgAEAAcAAgAEAAQAAAAZAB0AEwACAAQAAgAFAAUABAABAAMAHgAMAAAAAQADAAIABwAAAAAAAgAAAB8ADQABAAIAAAADAAYAAQAAABYAMgBMAGwAhgCcAAEADQAIAJ4ABwABAAUAAQANAC8AAwAHAAEADQAGABAAIAAAAAIADgCgAAcACQABABEAAwAFAA8ACQARAAcAEQBNAAcABwAHABUAAQAZAAMAHQAMAAgAAgAIAC4AAABEAAgABgAGAAoAHAAQAKAAAQAJABMAAQAFAAkAGwATABUABwANAB0ASQADABEAHwAlACEAAwADAC8ABgACAAAAAgAAACIAAgAAAAIABgAIAEoAEgAAAAAAGAAKABAACgAkACoAkgAHABMAAQAHAA0AJQAdABcAAwAXAA0AJwBDAAEABwAXACcAAwAxAC8ABwAtAAcABAAKAAIABgAEACIABAAGAAgADAAKAEAAHAAAAAQAAgAEAAAALgAGACQAGgAEACQAPgCCAAEABwATAAMACQALACcAIQAXAAEACQA3AA0AIwBFAAEAAQAHAB8AMQADADsAPQALAAMAJwAPAAAACgAEAAgACAAoAAQACAAKAA4ADgA4ACYABAAGAAYACgBOAA4APgAqABwASgB2AAMABwAXAAMACwAFACcAJQAVAAsACQBTAA0AIQBJAAUAAQAFAB8AQQBFAE8AFQAHAAUAHQATAAgABAAGAAQABAAMAAQACgAOACgABgAKAAoADgAQADQAMAAIAAwACgAUAGAAHgBWAEAADAA0AHAAAQAJABcABQARAAUAJQAlABcAEwAJAFEADQAbAFEACwABACcAUwBHAAMAWQAhAAUADQANAAEAFQAIAAgAAAAwAA4AFgAqAAYADgAKAAwAEAA2AEIADAAUAA4AHgBoABoAagBKABoAZgABAAUAAQAJABcACQAXAAMAJQAtABMAIQAPAEUAFQAJAE8ADwABAB0AaQBDAA0AWQArABcADQALAAAACAAQABAAGAAoAAgAEgAKAAoAFAACADoANAAEABIAGgAQACoAYAASAG4AAABEAAAAZgATAA0ADQADABMAIQADAB0AKQAvABkAQwAbAAUASwATAAUAHQBtADkAFwBVAC8AGQAVAAoABgAEAAQAFgAaABYAFAAaABAACgAaAA4AQgAwABIAGAAeABQAMgBcABAAYgAEADQAYAAMAAAAAQAPAA8ABwAXACMAJQAHAB0AJQALADsAHQBBACEABwBHABcABwAlAGMALQAjAAMAUQAxABkAAwANAAgAEgAYABwAKgAcACgAEgASACIAFgBOAB4AHAAeACAAHAA0AFgAEgAEAAIAYAACACQAaAAMABMAFwAPAAUAHQArACUADQArADUAEwBDAB0AQQAjAAsAQwAFABsACwA1AAEAXwAnAC8ABQBNAC0AGQAHAAQACgACAB4ABAAcACAALAAWAB4AKgAYABwAJAAgAFAADgAeACYAJAAkADIAVAAYAAgABgACAEYAAAAYAHQAHQARABUABwAfACcAJwARADEAPQATAD8AGQA3ACMAEwA1ABMAHQATAAUARQAHAD0AGwA5AAsAQQAnABUABgAYAAoAIAAKABwAIgAoACIAKAAwABwAJgAsACYASgAIABwALAAyACYAJgAGAEAABgAcABQADgACAAYAMAAGAAgAcAAAAAQABwAJAAEAFgAbAAEADwADABcACwAxABkAFQAxAEEABQA1AAMAOQATAA0AKQAZAB8AFwALAGsAAQAjABMAEQA1AA0AEwAjAAkACAAAABgACAAWABgAFAAgADAAJAAEADIAMAAyACIALAAmAAgAFgAkACQAKABOABIAIgAKAC4AHgAgAAwADgAmAAIAAgAOAA4AegAGAD0AEAAFADsACwAPAB8ADwATABUAJQATABEACwAdABMAGwAPAAkADQAZAB0AIwArAAkANQALABEAKQABAA8ADwAPAC8AEwAdAAUAAAAHAAAAFAAHAAQANgAmABoAGgAgAAYAAgAKAB4APgBIADQAFAAgAAQALAAEAAoAIgAgABAAGAAqAB4AEgAuADoAGgAgABgACgACAAQAAAACAAAADAAFAAUADwADAAUAAwAPABkAEwABAAMAAQAFAAUAAwAJABEAAwAMAAAAAgAEAAgAAAAOABgACgAOAAoACAAAAAMABwADAA8AIQAvACcAIQAdABcADwAIABAAIgAgAB4AFAAOABwAFgAMAA4ABAAJACcARQBLAD8AJwATAAsADQAXABkAFQARAAAACAAeACQAJgAwADoAUABOADAAFgASABYAGAAIABIAIAACAAIAAgABAA0ACwADAB8ALwA/AFsAbQBnAEsAIQADABUADQANAAcAAQAFAAkACwAOABgAHAAmAD4APgBWAGIAegBiADAACgAGAAoACgAIABAAAAAGAA4ACAAFAA0AGwAZAB0AGQAnADEASwBlAHkAiQCBAFcAHQADAAkADwALAAkAAAAIAAwAEgAgACoAMgAwADgAYABsAIAAmAByADIAAAAAAAoAFAAEAAIACQAVAB8AJQAvAEUATQBXAG0AfQCJAJsAlwBdAB0ABwAPAAUAAgAOABoAIgAkAC4ANABAAEIAPgBkAIIAoACwAIAAOAAIABwAAQAJAAMACQAVAB0AKwA1AEUAXQBvAH0AiwCTAJkAmwBfABkABQARAAkABwAIAAoAEgAcACYAMAAyADYAOgBCAE4AXABmAHoAjgCeAI4AQgACABwABgAAAAkAAQALAAsADwAVAB0ALQA3AEkAXQBrAHUAewB9AIEAfQBhACMAAwAVAA0ADwAAAAYAFAAiACwANgA6ADYAPABIAFQAYABoAHYAfACCAIoATAAEACQAAAAKABYADAABAAMADQAPAA8AGQAhAC8AOQBJAFcAXwBnAGkAXwBjAH8AdQAjAAEAFwAJAAMAEQADAAMABgAEAAQAEgAeACYALAA0ADwANgA+AEQATABUAFYAaABwAIgAlgBMAC4ACgAMAAIAAAAAAAgAKAAgAAEABQAHAAkADwARABkAIwAtADUAPQBHAEsARQBHAG8AgQCPAIEALQALABcACQAHABUACwAJABMAEwAEAAYADgAYACAAKgAsADIANgA2ADoAPAA+AEgAVgByAIwAkgCYAFAANgAAAAwADgAAAAQADAAOAAwADAAWADQAMgAGAAMACwALAAkADQARABkAHwAlACcALQA1ADMAVQBpAG0AiQChAJUAMQAXAAEACwADAAsAGQABAAcAHQAXABsAJQAHAAIABAAOABgAIgAmACoALAAwAC4AMgA2ADYAUgBwAHgAjACmALoATgADADIADgAMABAAAgAAAAgADgAaABoAHgASAB4ARgA2AAgABwANAA0ABQANABMAGQAZABkAGwAjACMARQBDAFkAdQCdAMMArQAxAAcACQAHAA0AAQAdAAcAAQAFABcAJQAdACsAKwAPAAIABgAQABgAHgAiACIAJAAkACYAJAAgAEIATgBmAHoAogDGANYAUAADADQAFAAMABIADAAIABIAGAAkACoAIAAaACwASgA0AAQAAQAFAAkAEQAHABEAEwARABEADwAZAB0AOwA5AE0AZQCLALUA5QDFADcAAAAFAAEACwANAAMAEwAFACMADwAFAA0AFQAbACkAKwAvAC0ADQAEAAwAFAAaABoAGgAaABgAEgAUADgAQgBYAGoAkAC6AOYA7ABUAAMAMAAWAA4AFAACABQAFAAcACIAMgAqACgAIAAuAEoAKAABAAcABwALAAkADQALAAsABwARABcANwA7AEcAWQB5AJ8AzwD5ANkANwAAAAEAAwANABEABwAXAA0AKwAZABEAFwAXACEAMwAvAC8AIQACAAgADAAOAA4ADgAKAAAADAAwADgASgBaAHwApADQAPQAAAFUADIAFgASABoACgAgABgAKgAsADQAMgAqACAALABAAA4AAQABAAcABQAFAAMABwAfADEALwA3AEsAZwCJALMA3wD/AOkAOQACAAcAEQAFABUADQAdABcAMQAlABkAFwAfACUANwAtACMABwAAAAQABAAAACIALgAsADgASABoAIoAtADcAPoACAFWAAcALAACABgAFAAiABQAJAAmACwAMAA8ADYAKgAeACQAKAADAAEAGQAdACsAMQA9AFcAdwCbAMMA4wD7APUAOQAJABcACwAZABMAJQAbAD8AJwAbAB8AIQAnADcAIwANAAAAFAAWACIALgA+AFYAdACcAMIA4AD0APwAWAAsAAYAGgAWAAIAKgAYADQAJgAwADQAQAA2ACoAFgAOAA4ABwARABMAIwAnADEASwBlAIUApwDFANsA6QDtADsADQAbABEAIQAZACkAKQBBACkAIQAfAB0AKQAxABEAAgAGAAgAFgAgAC4ASABkAIYApgDEANgA4gDkAFgAJAAKAB4AHAAGACwAKgA0ACwANAA0AD4AOAAkAAgABwAJAA0AHQATAAkABwAPABEAHwA7AFUAcwCPAKkAvwDNAM0AywA7ABEAHwAZACcAGwA3ACsAQwAvAB8AGQAhACMAIwAGAAYABgASAAoAAgAOAB4AOABSAHAAjgCqALwAxgDGAMAAWAAsAAIADgAgAAIAIgAIADwAKAA4AC4AMgAyAEIANgAaAAcACQAlADMALwAhAAkAAQABAA8AFQAbADEASQBfAHkAkQClALEAswCrAKEAOQAVAAEAJQAdACcAKwA3AC0ARwAtABkAGwAdABsAEQAEAAQAHgAsACgAGgAGAAgAFAAuAEYAYAB8AJQApACuAKwAoACUAFYAMgAEABIAJAAIACIAGAA6ACoANgAqADAANgBGADIACgADAAMAFwAtAD0AQQA3ACUADwAHABEAFwApADsATwBnAHsAjwCbAJ8AkwB/AHEAMwAbAAcAKwAfADMAJwA3ADEAQwAnABsAGwAZAA8AAAACABIAJgA0ADYAMAAgAA4ACAASACoAPABQAGgAfgCQAJwAmgCMAHQAYgBSADQABgAUACIAEgAqABYAPAAmADIAJgAyAD4ARAAoAAEAAQAZACkANQA/AD0AMwAhAA0AAwANABUAJQAzAEMAVQBnAHsAhwCNAIMAcQBTADcAMQAfAAsAMwAnAC8AJwA5AC0APQAnAB8AFwAPAAAAFAAiAC4ANgA2ADAAIAAOAAgAJgAyAEIAVgBsAH4AigCMAIIAagBGACwAKgA4AAYAGAAyAA4ALAAWADoAIgAsACYAOgA8AEIAHAABAA0ADwAbAC8ANwAzACkAHQANAAkAEQAfACsAOQBHAFcAaQB1AHsAdwBpAEkAHQABACEAFQA3ACkALQAlADUAJQA9AC0AHQARAAMACAAIABIAJgAwADAAKgAeAA4AAAAMACIALAA6AEgAWgBqAHoAgAB6AGYARAAWADgABgAcAAQAMAAOACoAFgA0ABwALAAsADoAPAA0ABAACQAbACMAIwAhABkACwABAAsAGwAlAC8APQBLAFkAYwBrAG0AYwBJACMAAwADACkAFwA3ACkAKQAfAC0AJQA/AC0AGQAHAAQAGAAmACgAIgAYAAoAAAAKACIAKgAuADoASgBaAGgAcABwAGIASgAeADYACAAeAAgALgAOACgADgAuABwAMgAwADgAMgAoAAAAAAALAAsAGQAdABsAFQAJAAkAGwAlACkAMwA/AE0AVQBfAGEAWwBLAC0ABQAvABkANwAlACEAFwArAC0AOQArABMABQAKAAQADgAeACIAHAASAAgAAgAOACIAKAAoADIAPgBMAFgAYgBkAF4ATAAqADQACgAeAAgALgAKACAACgAqACAAMAAwAC4AKAAcABIADQAPAAMAAQARABcAFQAPAAUABwAbACEAIwArADUAQQBLAFMAVwBXAEkAMQALAAcAMwAZADEAGwAbABUALwAvAC8AKQANABEADgAOAAQABgAWABoAFgAOAAQAAgAOAB4AIgAiACgAMgA+AEgAUgBYAFYASgAyAAoAMgAMACAABAAoAAIAHAAKACoAIgAsACwAJgAgABIACgAWAAMAGQANAAMACQANAAsABQAFABkAIwAjACUAKwA1AD8ARwBNAE0ARQA1ABkAAwAHADEAEQAtABEAGQAVACsAKwAnACUABQAVABcAAgAWABAABAAAAA4ADgAOAAYAAgAOABwAIgAgAB4AKAAyAD4ASABMAEwARgA0ABYAMgASACQAKAAgAAQAMgAUACYALAAYAB4AAgAUAAgAEAATABUAEQAJAAkABQANABUAGwAjAB0AIQAnADEAOQBBAEcAQQA3ACEAAQAHAA0ADgAVADUAAQArACUADQAvAC0AGwApACMAGQAcABgAEAACAAQADgAEAAQADgAaAB4AHgAUABoAJAAwADwAQABEAD4AMgAcAAAABAAKAAQABAABACEAOQBJAFcAXwBjAGEAWwABAAUAAQAFAE8ADwANAAUABQAPAAEAAwAPAAkAEQARAA0ACwABAAkADwAfAD0AGQAfABMAFQAbABEADwAfABUAHwAVAB0AGwANABkAGQAvACUAFwADABMAHwAdAB8AAwADABUAIQAbAB8AHwABAAsAAwApABkACwAdABkABQAlABMAEwARAAUADQALABsAEQAJAAEAFQALACEABwANABEAEwAFAAcACwABABkADQANAAMADwAFAAEAEQAFAAsABwAbAAMAAwATAAMAAQAJABsAAwABAAEABQAFAAMABAADABIAEgAGAAQABAAAAAAAFAAEAAwABAAAAAIACgAAAAIAAAAMAAAABAAIAAIAAAACAAYACgAGABQABAACAAwAAAAEAAgADAAGAAAAAgAAABgABAAaAAUABgAAAAQABAAOABIABgAIAAQAAgAOAAIAEAAEAAAAFgAEAAIAFgACAAQABgAMAAQABAACAAAABAACABAAAgAJAAUADAACAAYAAQAAAAEABAAOAAIAAQACABMABgAAAAgACgABAAMABwARABYAHAAAABEADwAWAAgABwAdAB0ADgAiAAQAAwADABMAEQAkAAAAJwALABIACAAQAAoAAwAJABEACwAJAA4ADgADABUAEQARABMAFQAZABsAFwANAAAAKQAQAA8ADgApAAAABQALABsAEQACACMAAgAdABcAIwAXAAEAFAANAAIABQAbABcADQADACUACQAOAAUAFQANABsACQAWAA8ACAABAAsAGwAbAAEAAQAoAAUAGQAVABMAAwADAAUAAwABAAkAAQAJAAMAAwABAAUAAwADAAMABQAFAAEAAQADAAcABQABAAEABwAHAAMAAQAJAAMABQABAAMAAQADAAMABwAHAAkAAQAHAAMABwABAAMABQAJAAcACwARAAcAEQABAA8AAwANAA0ABwAPAAkAAQADAAMABwAFAA0ADwABAAkAEwAPAAMAAwAHABEACQATAAUAAQALABMADQALAAEAEwATAAMAAwANAAkAEwAVAAMADwAbAAsAAQANABsADQAFAAEAAQACAAQABAACAAAADwARAAEABAAMAAIABwANAAkAEQAVABUAAwACAAgACwAbAAEABwAJABgAHAAOAAQAAQAJAAEABQAFAA4AJAAUAAoAAAAHAAsADwAJAA0ADQAJAAQAAwACAAQADAAWAAUAAwAHAAsABwAJAAIAKgAoABQAAQADAAYACAAkACYAIAAWAAIABQALAAsACwADAAMACAAMABQADgAQABAAFgAWAAcABQAYADgAMAAQAAsAAQABAA4AFgAaACIAJgAkABoABgAHAAsABwADAAcADAAYAB4AJAAaAAYAAgAGAAgAFgAWAB4AEAADAAAAIgA4ACwAEAAKABwAIgAkACQAKAAgABQAAgAAAAAAAQADAAEAAQAGABwAIgAmACoAGgAAABAAEAAKAAAADAAaABgAEgAIAAIABgACAAgACgAKAAIABAAaAA4ABAAIAAYACgAMAAYAFAAiACYAKAAmABYADgAGAAAADAAWACIAKAAqACYAFAAKABoACgACABAAGAAQAAQAAQAHABQAEAAEAAAADAASABIAEgACAAoAFAAOAA4AHAAkACQAHgAWAAoAAAAaACIAKAAoACQAHAAIAAIAEgAAAAYABgACAAwADgAAAA0AIQAnAAMAHgAWAAgADAAUABYAFgAWAAIACAAaABIABgASAB4AHgAaABYABAABAAIAJAAqACwAJgAaABAAAwATABcABwAIAAoAAAAGAAcAJwBFADMAJgAcAAAAAgAEABQAFgAaABoAGAAIAB4ADAAAAAYABAAMABYAHAAYABIABAABAA8ABwAAAAAAAgAGAA4ALAAuACgAHAASAAEACQAjADsAJQAAAAQAAAAEAA4AAAAFACEAQwBTADcAIgAcAAoACgACAAIAGAAcABwAGgAQAAEADwAFAAIAGgAEAAIABgAIAAgACgAQABYAFAASAAgACwAfAB8ADQAEAAoACgACABgALAAqACAAFgAIAAkAJQA/AEsAJQACAAwABgACAAYACgAKAAYAAgAOAAEAHQA7AE8AWwA5ABoAEAAMABIAEgAIAAAACAAaABwAGgAWABIAAwAdACkAFQACABQADgAKAAwADAAOAAwADgAUABAACgANACcAMQAtABEABgAOABIAEAAEAAgAHAAmACAAFgAMAAcAIQA7AEkAUQAnAA4ADAAKAAwADgAQAAgAAAACAA4AAQAZADUASQBXAGMAOQASAAIAHAAaABQABAAOABwAHAAaABYADgAFAB0ANQA3ACMAAwAKAAoAFAAUABQAEAAOAAwADAAGAAYABwApADcAQwA7ABUADgAUABgAFgAGAA4AHAAgABIADAAdADUARQBRAFkAJQAGAAIAAgASABIAEgAYAAQAAAAOAAcAGQAvAEEAUQBfAGkAOQAEAA4AJgAiABoABgASABoAHAAYAA4ABAAFABsAMQA7AEUALwATAAAADAAGABoAGAAUABIAEgAKAAYACAABAB8AOQBLAFEASwAZABYAGgAcABgADAAQAB4AFgAUABcAMQBBAEsAVwBfACcAAAAGABAAGAASABoABgACAAwABQAbAC8APQBLAFcAYwBtAD0ADgAOACwALAAYAAoAEAAYABQADAAAAAMAGQAtADUAQQBNAEEAIQAGABAABAAgABwAGAAWABAABgAAABkALwBHAFUAYwBbAB8AGgAiAB4AGAAOABIAEAAQAAMAKwA5AEUAUQBbAGkAKwAMAAwAHgAQABYACAAAAAYABQAVAC0AOQBDAE8AXQBrAHcAPwAKABAAMAAsACIADgAQABIACgADABUAKQAxADsARQBVAFEANQAAAAIABAAGACQAGAAYABYAEAACABMAJQA7AE0AXQBvAG0AJwAgACIAIgAcAAgADAAMABsAMwA/AEsAVwBjAHEAMwAOAAoAIAAYABYABAADABEAKQAzAD0ASQBVAGMAcQB/AEcABgAEACwAKgAcAA4ADgAIAAEACwAjACsANQA9AEkAWQBnAEsAAAAMACQAFAAaABYADAARAB0AMQBFAFEAYwB3AIEAMQAAACIAJgAiABoACAANACcANwBBAE0AWwBtAH0AOQAMAAYAGgAcAA4ACQAjAC8ANwBBAEsAWQBpAHsAjQBLAAAAKAAgABQABgAGAAcAHwAnAC8ANwBBAE0AXwB3AGMABgAUAB4AEgAWABQABgANABkAJwA7AEkAWQBrAH8AlQA7AAoAJAAkACIAGAAFABkAMwA7AEkAVQBjAHUAiQA9AAYABgAWABYADAAHABsAJwAxAD0ARwBRAF8AbwCDAJUATQAQAB4AGgAMAAQABQAXACEAKQAxADsARwBVAGsAgwB3AA4AGAAaABIAGAAQAAYABQAXACEAMQA/AE8AYQBxAIcAmwBDAA4AHgAgABwAEgARACMAMwBBAEsAWQBrAIEAjwBBAAAABgAQABIACAADAA8AHwAnADMAPwBLAFUAYwB5AI8AmQBNABAAFgASAAYADwAdACUALQAzAD0ASwBfAHMAiwCFABQAFgAQABYAFgAOAAIABQAVAB0AKQA3AEMAUwBlAHkAjwCjAEUAFgAcABgAFgAQAAsAGQAtADkARQBVAGMAdQCFAJMAQQAKAAoACgAEAAUAGQAhACsANwBBAE0AWwBtAIEAkwCZAEUACAAOAAwAAgAZACEAJwAtADcAQQBRAGUAfwCRAI0ADAAOAAwADgAMAAgAAAAFABcAGwAlAC0AOQBHAFkAawCDAJcAoQBHABIAFgAUAAwABgADABMAIwAvADsASwBZAGsAfQCLAJMAPwACAAgABAACAAEAFQAZACMALwA5AEUAUQBjAHcAjQCVAI8AOwAEAAYABAAAAA8AGwAhACkAMQA7AEcAWQBvAIUAkwCNAAYABgAEAAgABgAEABEAFwAdACUAMQA9AE0AXwB3AI0AnQCfAEEAEgAQAA4ABgADAA8AGwApADMAPwBPAGEAcwCFAI8AjQA3AAAACwAVABsAJQAtADcARQBZAGsAgQCPAI8AgwAtAAQAFQAdACUAKQAxAD0ATQBhAHcAhwCLAIUAAAAEAAAAAAAHABEAFwAdACcAMwBDAFUAaQB9AI8AlwCTADkACgAIAAQADQAVAB8AKQA3AEMAVQBpAH0AiQCLAIEALQABAA0AGwAVACUALQA5AEEAWQBpAHkAhQB/AIMAFQAGAA8AHQAfACUAJwA/AEsAYQB1AIMAgQCBAAIABQANAAsAFwAZACcAMQBBAE8AZwB5AIMAhwCNADkAAAACAAMACQAXAB8AKQA1AD0AUwBpAHUAhQB9AH0AKwABAAAAAAAAAAAAAAAIAAEAAwATABsAAwADAA8AAwAUAAgABAAGAAIAAgAEAAoAAgAyABIACgAMAAMABQAHAAMADQABADsAAQADAEEACwADAAEADwALACEABwANAAgAAAACABAABgAOAAYABgAMABoACAAAAD4AAAAsAAIACgAGABgAAQAFAAkADwABABcABwADAAEANQADAAMABQAFAAkACQALAFUAGQAZAAUAGQARAAkAEwABABMADgAGABQACgAYAAgADAASAC4AEAAAAAIARgACAAgANgAOAAwABAAMACIAAQAFAAcAEQABABkADwAHAAMAMQADAAkACQALABMAEQAVAGMAGwAlAAUAJwANAAUAIQABAAMAGQAQAAgADgAOACYACAAOABYAQAAaAAQATgAKAAQAJABMACAAEgAKAAAAEAAkAAEAEQAXABkACQAHADEAAQANAAsADwADAAcAIQAPABsAcwANADUABQAzAAEAAwAnABcAAwAZAAQAEAAMAAwABgAuAAYADAAUAEIAJAAGAEwAEgAIAEAAWgA0ABwAEgAEAAgAFAAYAAcAAwAVABsAIQALAAkAMwABAA8ACQAPAAMAIQAxAA8AGwBnAEcABQBDAAMABQAjACsABQANABwAEgASAAYADAAmAAgADAAUADQAOgAKAE4AGAAEAF4AZgBMACgAHAAEAAIAFgAOAAYADwAFAAEAAwAJAB0ASQALADkAEQAHABEAAQAxAAcARwALABsAYwBXAAsATwAFABsAHQA3AAMADQAAAAoABAAaAAIACgAmAAwADAAUAC4ASAAMAEwAIAAGAFwAZgBSADQAJAAAAAQAJAACAAcAAwADAAkAAwAfAB0ACwA3AAMAEwADABEAQQATAFcACwAZAF0ABQBhABEAUwANACsABQATAD0ADwACAAYAEAAQABIADgAcAAQABgAmAAAADgAOABIAMABAABIASAAqAAQAWgBeAFIAPAAmAAYALAAFAA0ABQAhABkAEQANADMABwAXAAMAEQBFAB8AWQAJAB0AXQANAGEAEwBPABcALwAHAAsAQQALAAwADAAUACAAIgAyAAAAHAAMAAYAKAAQAAwAEgAWACwANgAYAEQALgAEAFoAWgBQAAYAQAAeAAIAKgABAAEABQAVAAMAGQAJAB8AFwAnABEAMQANABkABQARAEMAKQBVAAkAHQBbABEAWQAVAEsAIQArAAkABQBHAAMACgAYABgAIgAeAC4ABAAAABoAGAAgAC4AEAAOABwAGgAsADQAHgBGAAAAMAAIAFAAWABKABIAQAAUAAAAHAADAAEAAQAPABsAKQAJACUAGwAtABUALQARABsACwAXAEcALwBXAAkAHQBZABUAWwAVAEkAJwAjAAcAAwA/AAQAAgAOABAAFgAUACIAEgASACAAKAAWACgAIAAeACYABAAyAAAAJABAAAgANAAQAEAASAAEAAgAAABMABQAQAAEAAoADwAHAAkACwANAA0AIQAnAAcAJwAhACkAGwAlABsAHwARAB8ASwADADEAAQBVAA8AHQBPABkAWwATADsAJwATAAUAKQAKAAwACAAIABAABAAWABwAAgA2ABYAIgAeABIAKAAuAC4ABgAOAEgAHgAaAD4ANgAUABAADgAKAEYACgAqAA4ABQAFACcAKgBFABMADwAPAA8ANQAbACsAJwAbABMAJQAVACkAGQApAFEAIwAPAEEAFQAdADsAGwA9AAkANwAnAAsAEgAIAAQAGgAWAAIABAAQAAAAAgAUAA4AEAAQAAYAIAAAAAoAFgAUABYALAAMADoADgASABYAHgAWABQAKgAOAAIAFAAiAAwAAwAUABkACQAGAA8AFQALAAkAEQABABUAAwAVAA0ABwAHAAsADQAdABUAMwAZABEADQA1ACEAIQAbAAkACwAjAAMABwATABcAIQAdAA8ADQADAAUACAAaAAoABgAAAAIAAAACAAwAEgAOAAoAAAAAABAAEgAGABQABgANAAAABwAPABMAGwANABUADwATAAcAAwANAAkAAQANAAUAAwAEADkAGgAdAAEAAAACAAMABQABAAEABQANAAIADgAeACIAIAACAAQABgACAAAAAAAHAAcABQAPABEABQABAAQAGgAiADQAQABaAEgALgAQABQAFAAIAAYACAAWACQACgAUAAcAEQAhAB8AIQAnADkAQQAvABsAFwARABMADwATAAEAAAAIABoAJgAgADIARgBaAGYAegBaAC4ABAAOAAYAEAAuAAYABgAIAAIABwAPAB0AKwA/AD0ASQBdAH0AVwArAA8ADQAFAA0ABQAHAAEABwAHAAMABgAEAAQAEAASABoALAAwADQAPgBQAHIAdgCQAHwALgAGAAIAMAAAABIAAQAFAB8AJwAxAEEAUQBRAGEAeQCVAGUAKQAHAAMAAwABAA0ACwAAAAYAEgAmACwANABAAFAAWABmAHgAmACkAIgAOAAqAA4ABQAXABUAFwAfAC0AMwBFAEkAVQBlAIsAiwChAHMAJQADAAAADgAUAAIACAAOABoAMgA4AC4ARABcAGoAfAB+AIgAngCMAEIAHAAMAAIAAAADAAUAHQArADMANQBBAE0AWQBVAG8AeQCLAJ0AdwAtAAEAAAAKABQAHgAwAEIARgBSAF4AaABuAHYAhgCQAJYAQAAYAAgAAAACAAIABgAHAA0AEQAVAB8AKwA1AD0AOQBHAEsAUwBbAGcAcwCDAIUAgwA1AAcAAQAAAAAADgAcACIAKgAyAEAARgBOAFQAWABYAGgAdgCUAKQANgAYAAQAAAACAAAAAgAYABgAAwADAAkACQAVAB0AKQA1AD8APwBFAEcATQBRAFcAYwBzAJcAlQAxAA8ACwADAAkAAQABAAEAAAAEAAoACAAKAA4AEAAaACYALgA2ADwAQgBEAEIASABaAHoAlACWAJwAPgAYAAIADgAGAAYACAAMAAwAFgAoACQACQAXAB8AKwAzADsAPQA/AEEAPQBDAFUAeQCRAJUAnwA/AAkACwAXAA0ADQALABUAFwATABEABAAGABAAEgAaACQAKgAwADQANAA2ADoAVgB0AIIAkACoALoAPgACABYAAgAYAAQABgAAAAYAEgAUABgAIAAkADQALAAEAAcADwAZACEAKwAxADUANQA3ADUANwBRAG8AfQCJAJsArQBBAAQABQABABcAIQATAA8AHwArACcAHQAfAAcAAgAMABIAGAAcACAAIgAkACIAIgBGAFIAbgB4AKAAxgDUAD4AAgAcAAgAAgAeAAoABAAIAAYAEgAgACIAKgAoAC4APAAyAAYAAQABAAcAEQAZAB8AJQApACkAKQAlACEAQwBPAGsAcwCXAL8AxwA/AAQABQAJACEAKQAXAA8ADQAzADcAMQApACMADwACAAYADgAQABIAFAAQABAAEAAYAD4ARABcAGgAjgC6AOYA6gBCAAIACgAIACAADgACABAAFAAgACwAMgAwADIANgA+AC4ABQAFAAsADwAXABsAGwAbABkAEQAVADcAQwBdAGUAiQC3AOEA3wBBAAUAAQARACkALwAZABEABwAfADsAPwA9ACsAIwALAAAAAgAIAAgACgAKAAYABgAQADQANgBKAFgAegCkANIA+AD6AD4AEgAEAAYAIAAUAAIAIAAiACoAOAA0ADgAOgA2AD4AHgABAAkADQAPABEAEQALAAEAEQAzADkASwBXAHkAoQDPAPcA8wA/AAEABQAZAC8AMwAZABEABQATACEARQBJAD0AKwAXAAAAAgAAAAAAAgAeAC4AKgA2AEwAagCMALYA3gD6AAYBPgARABQAAAAOACQAFgACAAQAKAAuADYAPAA6ADwAOAA2ADIABAABAAMABQADACMALwAtADsASwBpAIsAtQDfAAEBAQE/AAQAAQAHACMAMwA1ABkAFQAJAAcABQAXACsASQBJAD0AGwAaABwAKAAuAEAAWAB4AJ4AxADiAPYA/gA8AA4AFgAkABoAAgACAAgAOAA0ADwARAA8ADgAOAAuABoAAQAXABcAJQAvAD8AWQB1AJ0AxQDlAPsABQFBAAAACQALACcAOQA1ABsAGQABABcACwAJAB8ALwBLAEkAMQAFAAIAEgASAB4AIgAuAEoAZgCIAKoAxgDaAOQA5AA+AAYAGgAmABgAAAAGAAQAGgA6ADoAQABEADwAOAAyABgABwAJAAsAFwAhAC8ASQBlAIkAqwDJAN8A6wDtAEMAAAAJABMALQA5ADUAGwAhAA8AGQAPABEAIQAtAEsARQAdAAIABgAOAAgACgAOABwAOgBUAHIAkgCuAMAAygDIAMQAPgAOAB4AJgAaAAoAFAAcAEAAPABAAEAAPAA2ACIAAgAJAAcADwAZAA0AAwADAAMADQAdADsAVwB1AJMArQDDANEA0QDNAEEACQAdAC8APQAzACEAMQAPAB0AFQATABsALQBHADcACQAIAAgACgAaABAAAAAGAAQACgASABgALgBGAGAAfACUAKgAtACyAKIAlgA+ABAAIgAmABoAAAAOAAIABAASAB4AQgA8AD4AQAA6ACwAEgABAAcADwAlAC8AKQAZAAcAAQAJABUALwBJAGMAfwCXAK0AtwC1AKkAnwBBAAUAJQA1ADsAMwAvADEAEwAjABUADQAdACsAOwAlAAYABgAiACwALAAgAAwAAAACAAoAEgAYACoAPABQAGYAfgCSAKAAoACQAHgAYgA+ABQAJAAoAB4AAgAMABIAAgASAB4APgA6AEIAQgAyAB4AAwAHABsAMQA7ADkAMQAhAA0ACwATACkAOwBRAGsAgQCXAKEAowCXAH8AawA/AAkALQA3ADkAPQAtADMAGQAhAA8ADwAdACUALQARAAAABAAWACgANgA4ADIAJgAQAAYADgAUACQAMgBAAFQAagB+AIwAkgCIAG4ASAAqACgAGAAmACgAIAACACAADgACABAAGAA6ADwARgBAACgAEAABAAMAHwApADMAOQA5AC8AIQANAAcAEQAnADMARQBZAG0AgQCPAJMAiwBzAFEANQAzAAEAEQAxAD0APwA1AC0AOwAVABkAEQATABsAGQAfABQAIgAwADoAPAAyACQAEAACAAwAEAAeACoANABGAFgAagB4AIIAfABqAEoAFgAYACgAKgAeABQAHgAMAAIADAAQADgARABCADoAHgADAA0ADwAXACcALwAzACkAHwAPAAEACQARACEALQA3AEcAWwBtAH0AgQB/AG8ATwAdAAkAGwA3ADsAOwA1ADEANwALABkAFwATABcADQANAAgACgAUACoANAA0ACwAIAAOAAYACgAaACQALAA4AEgAWABoAHAAcABmAEwAIAAcACgAMAAoABAAIAAMAAAAEAA8ADoAOAAwABIABwAZACUAKwAlAB0AEQABAAUADQAfACkALQA5AEkAWQBpAHEAcwBpAE8AJQAPACEAOQA7ADkAMwArAC8ACwAhABcAEQAPAAMABgAcACoALAAmABwADAAEAA4AGAAeACQALgA8AEgAVgBgAGYAYABMACwAHgAsAC4AKgAQACYABgAWADYANAAwACYABgAAAAcAAwAPAB0AIwAhABcACwADAA0AHQAnACcALwA9AEkAVwBhAGcAYQBNAC8AEQAnADsANwA1ACkAIQArABMAIwAXAA0ABwADAAoAAAAOAB4AIgAcABQABgAAAA4AGAAeACIAJgAwADwASgBUAFoAVgBKADIACgAgACoALAAqABQAJgAAABoALgAqACQAGgASAAsACwAFAAUAFQAZABcADQABAAEADQAbACMAIwAnADEAPQBLAFUAWwBXAEsANQANABcAJwA3ADMAKwAdACEAJwAZACUAFQAHABMADgAMAAQABAAUABoAFgAOAAIADAAYACAAHgAgACgANAA+AEYATABMAEYANAAYACIAKAAqACYAEgAgAAYAGAAqACQAGgASAAwAFgABABMADQADAAsADwANAAUAAwAPABsAIQAhAB0AJwAxADsARQBNAE0ARQA1ABsAFwAnAC8AJQAdABsAHQAjACEAIwATABEAGQACABYADAAGAAwADgAMAAQAAgAIABYAGgAaABgAHgAqAC4AOgBCAEIAQAA2AB4AAAAHAAYAAAAoACQAKgAgAAYAIAAMAAwAFAAkABoAFAAOAAQADgASAA8AFwALAAkACwADAAMADwAXACEAHQAbAB0AJQAvADkAQQBFAD8ANQAfAAMAAAADAAkAFwArACMAGQAbABUAHwAlACMAHQAZAAkAHQARABQAFgAQAAQABgAKAAQAAQAFAAkABwBEAAQAAAABAAEACwADAAUADQAFACAAGQALAAIABQAEABMAAAAKABkAAQAIABUAAgAHAAEAEQAJAAAAIQAEACsAEAAAAAgAEgALAAQADwAVAA4AEgACAA4ADAAqAAkABgADAAcACgAAAA0AFQABAB8AAwAJAA8ACAAIAAAADAACAAIACgAYABQAGgAeABIAEAAIAA0AAQABAAkAFQADAA0ACQAPABMAEQAPAAUAMwAJAAsAAAAAAAIABgACAAYAEgAYABQAJAAiABAABwABAAMADwAHAAEAAwARABkAHwANAB8AAQAEAAIAAAAGABAAHgAOABgAFAASAAQAAQABAAMAAQAHABMABwAHABMACQAjABsAAgAMAAYABAAAAAYAHgAGAAAABgAUAAYAAwABAAEADQANAA8ABQAPABsAFQADAAEAAgAIAAoACgAEAAgAEgACAAwACQADAAMADwAFAAUAEQAJAAMABwABAAAACAAAAAAAAgAIAAEAAQALAAUADQANAAMAAwADAAAABAAEAAMAAQACABEAIQARAAEAAwAcABYABgAIAAgACAABAAsAHwArAB0ADQADAAEADQAXAAEAAAAWADYAIgAEAA4ABAAEAAYACAAKAAkAHQAjACsAHwARAAUADQAVABsABQAHAAEABgAEADAARgAqAAAAAgAAAAwACAAQAAAAAgAYACAADgAAABUAJQAnACcAGQAFAA0AEQAbABkADQAJABEABwAIABoAPABMADIAAgACAAYABAACAAwAEAAQAAYACgAoADAAIgAJAB8AJwAnAB8AEQABAAUAFQAXABkAGQALAAsAGwAfABUADgAsAD4AQgAwAAoAAAAOAAQABgAIAA4AEgAUAAwAAAAWADoAQAAsAAAABQAVACMAJwAjABMADQANAAcACwAFAA0AGQAZABUAFwAJAAsAGwArAC0AGwAUADIANgBAADgACAAAAAYACAAAAAIACgAMABQAFAAaABQADgAiAEYATgAyAAIADQAbACEAGQAVAC0AGQATAAcAEQANABMAGQAZABMAEwAFAAMAGQAnADUAOQAlAAYAAAAeADgASABIADoABgAAAAIACgAIAAIAAgAAAAQADgASABgAGgAgABwAGgAwAEwAWgA2AA0AEwANACMAKwArAC8AJQALABcAEwAZABcAGwATABEAAQAPACUALwA7AEcAKwAGAAwAAAAWADYAPgBMAFoAQgACAAAACgAAAAoABAACAAIABAAKABQAGgAeACAAKAAmACIANgBYAFgAMgAHAAEAGQAVACEANwBLAEMAEQAZAAMAFwAbABkAGwATABEABQAFAAsAGwApADMARwBHAC0ABAAIAAIABgAgADIAQgBcAHYAVAAAAAAACAAEAAgAAgAEAAIACgASABwAIAAkACYAMAAqACgAQgBSAEoAKAAVAA8AGQArAEcAaQBpACEAGQADAAsAGQAbABkAHQAXABMACwANABUAIQAtAD0ARwBDACcAAgAEAAAADgAoADgAVAByAJAAXgAIAAQACgAAAAIABgASABgAJgAmACoALgAwADAALgBCAEQANAAOABMAFQAZACUAOwBZAIEAhQAxABcABwATABcAGQAbAB8AGwAZABEAFQAXACcANQA9AEEAMwAPAAIAHgAsAEYAZACGAJwAagAIAAQACgAAAAQACAAaACQAJgAwADIAMAA2ADAALAA6ACwAEgAPAAsADwAbADEATQBtAI0AnQA9AAMAEQALABcAGQAbABsAIQAfACMAFQAXAB0AKwA1ADkALQAVAAwAHgA2AFIAcACMAJ4AbgAIAAQACgAAAAQAEAAeACAALgAuADAANgA6AC4AJgAoABAAAQALAAsADQATACkAQQBdAHsAkQChAEEABQALAAMAEQAXABkAGwAhACEAKQAjABkAGwAhACkAMwApABMAAgAUACoARABgAHwAkACaAHAACAACAAwAAAAIABYAHAAoACoALAAwADQAMAAsAB4AEgAFAB8AHwABAAsAAwADAAkAHQA1AE8AaQB/AI8AlQBBAAcACwATABUAGQAfAB8AKwAnACcAGwAbAB8AKQAlABUAAAAWACAABAAGAAYAHgA2AE4AaAB6AIQAhABsAAYABAAMAAQACgAYACQAKAAqADAAMAAqACoAIgAQAAAAIwA/ACsAAQAHABMAKQA/AFUAaQB5AH8AfQA9AAMAEQATABcAHQAZACUAJQArACcAHQAVABsAHwATAB4ANgAsABIAKABCAFoAagB2AHgAcABgAAAABgAEABAABgAMACIAJAAmACYAJAAkACYAIAAWAAAADQAxAEsAOQALAB8AMwBFAFcAZQBrAGsAXwAzABEAFwAbABcAJQAjACUAJwAnABUAEwAZABEAAwAKACwAQgA4AAYAHAA0AEgAWgBkAGgAYABOAEAABAACAAgABgAQAAgAGgAgACIAIAAeABoAHAAeABgACgAjAEEAVQBFAAcAFwAnADcASQBXAF8AXwBVAEEAIQAVABsAFwAjAB8AIQAhAB8AFwATABMADwAHABgANABEAEIAAgAUACYAOgBMAFgAXgBWAEYALgAYAAYAAgAIAAQAGAAOABgAHgAcABgAEgASABYAFAAOAAcAIwA3AEMAUQAFABEAHQArADkARQBNAE8ASQA1ABcABQAVABsAIQAdAB0AHQAbABEAEQARAA0ABwAGACIANgBAAEgADAAcAC4APgBMAFQAUABEACoABgAKAAQABgAQABQAEAAWABYAFAAMAAwAEAAQAAwAAgAPACUAMQA1AD0ABwALABkAJQAtADcAQQBFAEEAMQAVAAcAFwAZABsAGQAXABMADQANAA0ACwAFAAgAHAAkACQALAAKAAYAEgAkADIAQABMAE4ARgAyABAACgAEAA4ADAASABAAEgAOAAYACAAKAAwACAACAAsAFwARAAMACQAhAAMADwAbACUALQA1ADkANwAtABcADgACAA0AFQAXABUAEQALAAUABQAJAAkABQAGAA4ABgAYAAAAAgAKABgAJAAwADoAQAA+ADIAGAABAAgAAgAAAA4ADgAQAAwACAACAAAAAgAIAAYAAgAHAAcABwAHABEAHQAnAC8AMwA1ADEAIQAFAA4ABAASAAIAEQATABMADQAFAAMAAwABAAAAAAAEABAAGgAkAC4ANgA4ADQAJAAGABEABAACAAIADAAKAAYAAgAAAAAAAAAIAAUAAQAFAA0AFwAfACcAKwAvAC0AIQANAAIAAAAKABoACAABAA8ADwAJAAEABQAEAAIACAASABwAJAAsADAALgAkAA4AAQADAAIAAgAGAAAACgAJAAUAAwADAAUADQAXAB8AJQApACkAIQATAAIACAAQAAgAAgANAAUACQANAAgACAAAAAoAEgAeACQAKAAmACAAEgABABEAAAACAAIAAAAAAAwACwALAAkABQABAAUACwATABsAHwAjAB0AFQABAAAAEAABAB8ABwAOAA4ACgAAAAYAEgAeABwAHAAaABAADwACAAQABgAAABIABAAQAAgAEAAEAA4ABgAKAAAABgAEAAYACgAAAAIAAAACAAAAAAACAAQAAgAEAAYACgAEABAACAACAA4AGAACACQADAAWAAAADAAEAAAAIAACAA4AAgAAAAAADAACAAIABAAKABIAAgAOAAgACgAOABgADAACAAQABAASAAIABgACAAAAAgAGAAIABgAMAAQABgAMAAgAAAAIAAAAAAAPAAQABAAHAAIADgAJAB4ACAANABcAEAATAAUAHwAIABEAGAACAAgAJwARABAAEQABAAsAAwALAAAAEwASAAMAKgAJACEABAAiAAcACwAFAAAAAQAOAAMAAgACAAwAMgApACAADQAAAAAAAgAEAAAABgACAAIAAAAKAAQADgACAAoADAACAAAACgAEAC4ACAAMAAIAAgAEAAIABgAMAAIABAAEAAoABgAGACgABAACAAQADAAEABAAEAAGAAQABAACAAAADAAIAAgAAgAQAAQAAgAIAAgABgACAAoAEgAGAAAAAgACAAgADgAGAAAAAgAAAAAAAAACAAgAAAAAAAQABgAGAAoAAAAMABQAAAAMAAgABgAOAAIADAAQABYAAgAIAAQAIAAgAAQAEgAgAAIAGAASABYAAgACAAYAFAAAAAIAAgAcACIAIAAAAAAAEgAOABYANgAsAAAAFgAiACwAGAAwACIAIgAWAAYAFgAcACQAIAAAAAAAAgACAAgAFAAYACgANAAkAAQABAAKABIAEAAIACoARAAyAAAABgAeACwAOgA0ADYAMgAyABoAEAAUACwAMgAuACIAEAAEAAoADAAEABQAIgAmADQAOgAoAAAACAAEAAIAEgAUABoAEAAaADwAUgA4AAUACgAIAAAAAgASACYANABAAEAAPgA8ADoAIAAOABoAKgA4AEAAOgAqABQAAAAKAAIAAgAAAAoAAAAAAAgAIAAsADAAPgA6ACAAGAASAAAADgAcAB4AIAAQAAQAKABEAFIANAASABQAAgAOABwALAA8AEQARgBGAD4AOAAgABgAKAA8AEIASABCADAAGAAGABQABAAKAAwABAAAAAgAEAAmADQANAA6ADQAGAAiABoABgAGAAAAGgAmACgAKAASAAoALABGAEwALAASABQAAAACAAIAAAAIABgAJAA0AEIASgBIADwAPAA0ABoABAACAAQAJAA4AEIARgBMAEQAMgASAAAABAAIAAgAEAASAAgABAAEAAwAFgAsADQAMgAyACQABgAEAB4ADAAEAAoABAAIAAQAKAAsADAAKgAUAAIACAAsADgAKAAgAA4ADgAAAAoABgAKAAYAAAASACAAKgA4AEYASABEADYAMAAoAAoAAgAKAAoAFAAuAEAARABIAEoAQgAqAAwADAAGAAAABAAOABYAGgAMAAgACAAOABoAKAA0ACoAJAASAAYAFgAQABAABAAMABQALAAyADQALAAYAAQADAAaABYABgAEAAgABgAEAA4ADgAQAAgABgAaACYALgA6AEIAQgA6ACoAHgAKAAAABgAMABAAEAAgADgARgBIAEYAQAA+AB4ABAAAABAACAAQAAQAAAACABIAHAAeABIADAAIABAAFgAoAC4AIgAOAAQADAAWABgACAAQAB4AMAAyADYALAAWAAwACAAAAAAADAASABQAGAAIABIAIgAqACwANAA8ADQAKAAYAAYAAgAOABIAFAAUAAYAKgBAAEgARgBAADoAMAASAAAAGAAUABYABgAGABYAIAAiABQACgAKAA4AFgAmACAADgABAAYAAgAeAB4ABAAWACYANAA2ADYAKAAUAAQACAAUABgAGAAaAAoAAAAYACQALAAoADYANAAmABQAAgAGABQAGgAYABQAEgAyAEIARgA+ADoANgAiAB4AHAAUAAQAAAAMABoAJAAgABIADgAKAAoAFAAWAAoABQAJAAEAAgAkACIABgAcACoAMgA0ADIAKAAQAAAADAAcAB4AHgAeAAoABAAcACYALAAmADIAJAASAAAADAAcACAAIAAUABwANgBAADoAOAA0ACAADAADAAUAHgAgABoABgAQAB4AJAAgABYACgACAAoABAAEAAUAEwATAAQAKgAkAAwAHgAuADQANAA0ACQACgAQABoAIgAgAB4ACgAGAB4AKAAkACoAHgAOABIAIgAmACQAGAAGACAANgA6ADIAMAAeAAoABQANAAUAHgAeACYACgAUAB4AKAAiABAABgABAA8AGQAbAAwALgAoAAAAEAAgADAAMgAwACwAHAAEABAAGgAkACAAHgAIAAoAHgAmACYAFgAKAAUAFgAoACgAJAAWAAoAJAA4ADIANAAeAAoAAwANABUACQAcABgAKAAOABYAIgAoAB4ACAAJABcAIwAlABIAMgAcAAQAEgAgAC4ALAAoAB4AFgASABgAJgAkABwABAAKABwAIgASAAYAAwANABMAAwAYACwAKgAmABAADgAmACoALgAcAAoABwATACEADwAAABgADgAkABAAGAAgAB4AGgACABEAHQApAC0AGAAwABIABgAUACIAKAAkABoAEgAAAA0ABQAUABAAJAAkABgAAgAGABYACAAAAA8AHQAlAAsAHAAuACwAKAAKABIAJgAoABYABAADAA0AGwArABUAGAAIACIAEAAWABoAFgAQAAkAHQAtADsAMQAcAC4ADAAKABQAIgAgABgAFAACAAcAFwAbAAkAAAAUAAwAHgAmABQAAgAEAAgACQAZAC0ANwAVACAAMAAuACgABAASACAAEgAAAAcAEwAlADkAHQAYAAgAIAAOABQAFAAOAAEAEwAjADUASQA1AAAAIAAoAAYACAASABwAFgAUAAIAAwAPACEALwAfAAAACAASAAwAGgAkABIAAgAVACMAOQBNAB8AJgAwAC4AJgAUABAABQAPACEANQBHACMAFgAKABoACgAQAAwAAQALABsALQBDAFMAOwAAACAAJAAAAAYAEgASABIAAgAHABMAJwBBADMAAAACABAADAAYACAAEAAAAA0AGwAvAEUAWwAnAAIAKgAqACgAIAAKAAMADQAdAC8ARQBXACcAFgAMABgACAAIAAEACwAVACMANwBPAF0APQAiAB4ABAAOABAAAgADAA0AHwAzAE0ARwACAAwAEAAYABgAEAATACUAOQBRAGMALQAGACgAJgAiABwABwAVACMANwBLAFsAKQAUAA4AFAAAAAcAEQAfADMASwBfAGkANwACABoAGAAAAAwABwAXACsARwBdAFUAAgAKABIAGAAUAA4ACwAbAC8ARwBfAG0ALwAOACIAIAAaABgAAQANAB0ALwBDAFcAYwApABAADgAMAAEACwAbAC0AQQBZAGcAZQAtAAoAEgAQAAMADwAjADsAUwBlAFkAAgAGABQAFAASAAYAEwAlAD0AVwBrAHMAKwAYABwAGgASAA4ABwAXACkAOwBPAF0AXwAnAAwACAAGAAUAEQAjADcAUQBhAGEAWQAfAAoACgAKAAkAFwAtAEUAWwBjAFMABAAGAA4ACgAIAAsAHQAzAEcAXQBrAGsAJwAYABgAEAAKAAIAEQAhADUASQBZAF8AWQAhAAIABAADAA0AJQA1AEcAWwBRAGEABQAOAAAADAALABUALQBHAFkAXQBTAAIAEAACAAIABgANABsAMQBHAE8AXQBtAC8ADAASAAwABgADAAkAHwA3AEMAWQBXAF0AJwACAAAAAAAFABMAAwAMAAMACwACAAYAEwA0ADEACQATAAAACAACABAAFAABAAMAAwAPAA0AAQAWAAgAJQAGABEADQAHAAsABAAEAAkAAAAGAAIABAAEAAUADAAJAA4ABQABAAUABwATAA0ADwAbABsABQAbAAEAFQADAAEACAAEAAAADAAQAAQABgAAAAoAAQAFAAkAEQANABEAHwAVACUADQAAAAIAAAACAAoADAAJAAkAAwABAAcAFQARAAsAGwAJAAIABAAAAAYABAAAAAkACQABABkADQABAAAAAAACAAIACAAEAAUAAQABAA0AAAAAAAAAAAACAAkAAQAEAAoACAAEAAQAAgABAAEABAAQABYAGgAEAAQACgASABYAGgAgACAAAAADAAMABQADAAIADAAaAAgAEgAgABwAHgAmACIAFQADAAMACwANAAkABgACAA4AHgAoAAIAFAAeAB4AHgAkACgAFgAHABkACQADAA0AEQARABEACQALAAcAAwAEABgANgAqAAYAAgAGAAAAEgAcACQAHgAgACgALAAYAAEADQAhAAcABAADAAkABQATAB0AHwAZAA8ABwAFABcAFQAJAAoAKABAADAABAAMAAAABgAOAAwAHgAiACgAJAAmADAANgAcAAkAGwAfAAsABQAPABEACwAFABsAIwAjAB8ADQAJABsAIwAlABkAGAA0AFAAOAAQAAIAFgAEAAQADgAOABgAJgAqACwAKgAuAD4AQAAeABMAJQA3ABcAFQAZABUABQARAB8AJwAnAB0AAwAdAC8AMwAxACEAMABIAFIAOAAUAAQACAAiAAwAEAASAAwAAAAiADAAMAA0ADIAOgBGAEQAGgAHADMANQA7ABsAAgAVAAUAGQATAAMAFQAfACUAJQAVAA8AMQA7AD8AOwAlAAAABAAUADwAUgBiAEIAFAAYACIADgAUABAABgAMACoANAA4ADoAPgBCAEoARgAcAAcAIQA7AD8ARwAnABUADQAZABEAEQAdACMAIwAfABEABQAfAD8ARwBDAEMAKQAIAA4AKgBCAGIAfABQABgACAAgABwAEgAUABAAGAAuADgAQABGAEIASABOAEQAGgADABMANQA9AFsAYQA1ABcAEQAZAA0AFwAhACMAIQAbAAsAFQAvAEcASwBJAEMAKwAMAA4AIAA2AFgAeACWAFoABgAWACQADgACABIAFAAOAAIAJAA0ADoARABIAEoATABMADoADgABAAMABQApADUAUQBxAIEARQAXABUAGwALAB0AIwAjAB0AFwAHACEANwBFAE0ARwA/ACMAEgAMABwALgBIAGQAhgCcAGQAIgAiAAAAEAAUABQADAAOAC4ANgA+AD4ARABIAEgAQAAsABMAKQBFAGEAgwCfAFEAFwAZABcACQADAB8AIwAhAB0AEwADAAkAJwA9AEMAQwA7AC0ACQACAAoABgASACIAOABSAHIAjgCgAGgAAwAmABwAEgASABQACgAWACwANgA4AD4APgA8ADYAKAAMAB8ANwBRAHMAkQCnAFkAGQAbABUABQAPAB8AIQAfABsADQAFAA0AMQA9AD0ANQApAA0AAAAGAAwAGAAsAEYAZACAAJQAngBmACIAFAAQABIAEAAIAAAAIgAuADIAOAA4ADQALgAgAAwABQAHAAsAKwBBAGEAfwCXAKUAXQAXAB0AEwABABsAHwAfABsAFwANAAUAFwA1ADUAMQAlAAsAAgAKAAAAAgAIAB4AOABUAG4AgACKAIwAYAAUAAgACAAQABAADgAIABAAJgAsADAAMAAsACgAHAAKABUAKQAtABEABQAdADUAUQBrAIMAkwCXAF0AFwAdABMAAwAZAB0AGwAZABcADQALAAMAGQAtACsAIQAPAAgAIAAkAAQACAASACoAQgBaAHAAfgCAAHYAWAAKAA4AEgAOAAwABgAUACoALAAqACQAIgAcAA4AAwAnADsAQQAHABEAKwBFAF0AcQCBAIcAhQBVABMAGwAVAA0AGQAbABsAGQAVABUACwADAAEAAwAVACMAHQARAAQAJgA8ACwACgAeADQASgBeAGwAcgBqAFYARgAGAAgACgAQAA4ADgAEABYAIgAkACAAHgAaAA4AAAAZADkASwBPAAcAHwA3AE0AYQBxAHcAcwBjAEkACQAZABEAEQAXABsAGQAVAB8ADwANAAkAAwABABMAGwARAAMACgAwAEQAOAAEABQAJgA6AE4AYABoAGYAVAA2AB4ABgAMAAwADgAOAAYAFgAaABYAGAAYAA4ABAAHACkASQBZAFMAAQATACkAPwBTAGEAZwBlAFkAQQAtAAsADQAHABMAGQAZABUAGwAXAA8AEwAHAAEAEwARAAUAHAA6AEwAQgAAAAwAHAAuADwATABWAFoATgA0AAoACgAOAAwADAACABIAEAAQABAADAAIAAsAKwA/AEkASwANABsALwBBAFMAXQBfAFcAPwAbAAMAFQAZABkAGQATABMAFQAPAAEABQARAAkABgAgADQAPgBEAAAABgASACAALgA+AEgATgBKADoAGAAMAAoACgAIABIACgAIAAoACAAEAA0AJQAxAC0ALwAFAAcAEQAhADEAQQBLAFEATQA9AB8AFQAXABUADwAPABMADwAHAAUABQAHABIAJAAwADAANgAOAAAACgAWACIAMAA6AEAAQAA2AB4AAwAKAAoADAAUAA4ABAAIAAQAAgARAB0AEwADAAUAFwABAAkAFQAjADEAPQBFAEUAOwAlAAIABQARABUAEQAPAA0ABwABAAMABQAFAAEADgAYAAwAAAAGAB4ABAAEAAwAGAAmADAAOAA8ADYAJgAIABMADQADAAcACAAKAAoACAAKAAIAAgAAAAkAFwATAAMAAQAFAA0AFwAlAC8AOQA7ADUAJQAHAA4ABAAIAAAACQARABEADwAJAAEAAQAEABAACAAMAAIACAASABwAJAAuADAALAAiAAwAAwANABkAFQAHAAgACAAEAAQABAAFAAUAAQAHAA8AGwAlAC8AMQAvACUAEQAAAA4AGgAJAA8ACwAFAAAABwAAAAIADAAUABwAJAAmACgAIgAQAAEAEwAVACMACAAEAAIADAADAAUAAQAHABEAGwAjACcAKQAjABMABAAOABgACwALAAMABQAJAAIAAgAEAAwAEAAaAB4AHgAaABAAIQACAAIAAgACAAIACAARAAMAAQABAAEAAwARABUAGQAhABkAEQAOAAMAFQAJAAYACAAGAAMAAQACAAgABQAIAAUABQALAAAAFQAEAAAAAgAOAAkAAAAJAAEAAQAZABMACAARAAIADQAAAAQABAADAAUACAAGAAYAAAABAAsACwABAAIADAAMAAYABwALAA0AAAACAAgACgACAAcADwALAAAAAAACAAwABAALAAkAAQAAAAIAAgACAAYADAAAAAUAAQADAAsAAwACAAYAAAAIAAgABgAKAAoAAwAHAAsACQAJAAkAAAACAAYACgAIAA4ADgAGAAwACgAHAAkADwATAAsADQAJAAAABAAKABAAEAASABAACAAIAAQAAQABAAEABQALABMAEwAVABMACQADAAAAAAAGAAoAAAACAAQACgAOABQAEgAWABQAAgAAAAsADwARAAMACwATABUAFQAbAA8AAwAAAAIAEAAWABoACAACAAgADgASABIAGAAYAA4ACQAXACEAHwABAAkADwATABcAGQAXAAcADgAcACgAKgAMAAQABAAMABAAEgAWABYAEgAIAAEADwAjAC8AKQADAAEAAQAHAA8AEQAXABkAFQANAAQAEAAiADQAMgAQAAAAAAAIAAoADgASABIADgAKAAcAGQAnADEALwAHAAEAAQAHAAkADQATABMAEQALAAEAAAAIABoALAA2ADoADgAGAAgACgAOABAADAAIAAAABwAHABEAHwArADMAMQAHAAUABQAJAA0AEQAPAAkAAQAKAA4AAAAQAB4AJgAsACwADAAGAAYACAAKAAwABgAEAAAABQAbABcABwATAB8AJQApACkAAwADAAMABwAJAA0ACwAHAAEABAAcAB4ACAAWACIAKgAqACYABAACAAQABgAGAAYAAgAAAAsAIQAhAAkAFQAbAB8AGwATAAMAAwAFAAcACQAFAAMAAQAOACAAKgAAAAwAFgAeAB4AHAASAAIAAgACAAIAAgAAAAMAGwArAC0ABQAFAA8AFwAbABkAEQADAAMAAwADAAMAAQAAABIAIgAqAAYABAAOABYAGAAYAA4AAgAAAAAAAAANABcAHQAPAAcADQAPAA8ACwABAAEAAQAGABgAIAAmAA4ABgAMABAAEAAIAAAAAwAPABUAFwAZAAcACwALAAkABAAMAA4ADgAYAAAACAAOABAADgAEAAEABQAFAAMAAAAEAAgABAADAAcACQAFAAAABAAEAAAABQABAAAAAgAFAAMACwADAAIAAAAGAAUABQACAAUAAQAHAAEAAwABAAEAAQABAAMAAQABAAUAAQAFAAEAAwABAAEABQAHAAEAAwABAAcABQAJAAUABwAHAAMABQAHAAEACwADAA0ADQABAAMAAQAJAAUAAwALAAEABQAFABEAGwALAAEAEQAHAAUAAwANAAsABwADAA8AFwAFABEAAQAHABUADQADABMAAQABABsAHQADAAsAEwAFAAcAAwABAA0AIQADABUABQABAAUAFwAPAAMACwABAAcACwADAAkADwADAAkABwAVAAMABQADABMADQAVAAgAEQAbAA8AAQALAAQABwAZAA8AFwADAAMAAwAFAAUADwADABQACwABAAcAEQANABUAAgAFABcAAQAAAAIAAgAGAAAAAgAAAAIAAAAAAAAAAAACAAAABAAAAAQACgAEAAIAAgAEAAAAAgAEAAgAAAACAAYAAAAAAAgADAAKAAYABgACAAIAAgAEAAYACAAGAAIAAAACAAYABgACAAQAAAAIAAAAAgAEAAoADgAKAAIABgAIAAIAAgAIAAgACgAGAAAAAgACAAQAAgAAAAIACgAGAAgABAAKAAoABgACAAQAAgAMAAIABAAKAAgACgAAAAIAAgAGABAACgAEAAQABAAKAAAAAAACAAYACgACAAYABgAGAAIAAAACAAQAAgAKABIACAAEAAIAAgAAAAAAAAAAAAAAAgAIAAwAAgACAAAABAAEAAAAAAAMAAwACAAGAAQAAgAAAAAACAAKAAgAAgAGAAIAAAAAAAAADAAMAAIAAAACAAQAAgAEAAwACAAEAAIAAAAAAAIACAAGAAIABAACAAAACgAMAAQABAACAAIABAAAAAAAAAAGAAQAAAAAAAYADAAIAAAACAACAAIAAgACAAIAAgAIAAQAAAAGAAYADAAIAAYABAAEAAAABAAGAAgAAgAAAAQABgAIAAwABAAEAAQABAAAAAQABgAEAAAABAAGAAgACAAAAAYAAAAAAAAAAgACAAQABAAGAAIAAgAAAAAAAgACAAQAAAAEAAAAAgAAAAIAAQABAAEAAQACAAcAAQAFAAUABQABAAcAAwABAAMACQAFAAEABwALAAUAAwAJAAMAAQAJAAEAAQADAAcABwAHAAsAAwADAAsAAwADAAUAFgALAAMAAAACAAAAAgADAAMAAQABAAAAAgAEAAQAAwABAAMABwABAAIACAAGAAYACQAFAAMAAwADAAIABgAGAAYACAAPAAkAAQADAAQABAAIAAoACgAJABMADQAHAAEAAAAEAAgACgAOAA4ABgAHABMAGQARAAkABAAIAAoADgAUABQACAABAA8AFwAdABcACQAEAAIABgAIAAwAEAAUABgACgACAAkAEwAZABsAGQAJAAAABAAMAAQAAgAGAAgADAAQABYAGAAYAAwAAAABAAMABQAPABEAFwAZABkABQAAAAQADAAUAB4ADgAIAAwADgAUABQAGAAYAAgAAQANAA8AEwADAAcADQARABEAGQAVAA0ACgAaACgALAASAAIADAAMABAAEgAWABYAEgAAAA0AGwAhACEACwAHAA0AEQATABMAFQANAAIAEgAkADQANAAWAAYADAAOABAAEgAUABAACAAFABMAIwAxAC0ADwABAA0AEQAVABUADwALAAgAGgAsADgAPAAUAAgADAAOABAAEAAMAAYAAwALABsAKwA3ADUAEQADAAsADwARABEABwACABAAHgAqADAAMAASAAgACgAKAAwADAAKAAQAFQATAAEAEQAfACsAMwA1ABEAAQABAAcADQARAA8ACQAMAAQABgAWACAAKAAsACoADAAAAAYACAAMAAwACAAEAAUAGQAfAAcAFQAjACsALwAtAAsAAQABAAUACQALAAkABwADAAwAJAASAAAADgAYAB4AIAAeABQABAAAAAIABgAIAAYAAgAEAAAADwAjACkACwAZACEAJQAjAB0AAwABAAMABwAFAAMAAwAOACIAIAAGABAAGAAeABwAFAAIAAAAAgAGAAYAAAAAAAkAHwAtADMABQAFAA8AFwAdAB0AFQAJAAEAAgAWACgALgAEAAYADgASABIADAACAAAABwATAB8AJwANAAUADwAXABkAEwAHAAIAEgAcACIACgACAAgADAAOAAoAAAADAA0ADQANABcABwANAA8ADQAFAAoAGAAcAB4AEgAAAAYACAAGAAUAAwADAAcACwAJAAMAAAACAAQABgACAAUACQABAAUABQABAAAAAwABAAAAAwACAAQABQAAAAAABAAFAAIADAACAAMADQABAAAACgAUAAgAAQANABcABwAGABAAGAAIAAcAEQAZAAsAAAAKABYAHgAMAAEACwAXACEADwAEAA4AGAAcAAoAAwADAA8AGQAfABEABAAGABAAGAAcAAoADwAFAAcAEQAXAB0AEQAGAAwAAAAIAAwAEAAOAAQACQAZABEAAQAJAA8AFwAXAA0ABAASABgABAAIAAwACAAEAA0AHQAbAAMACwANAA0ABwADAAoAGAAiAAIABgACAAcAFQAfACUABQAHAAcACgAWAB4AIgACAAIACwAVABsAGwABAAMACgAUABgAGAAJABEAEwANAAkAAwAIABIAEgAMAAQABAAJAAsABwAIAAoACAADAAsACwADAAQADAAKAAIAAQADAAUAAQAJAAEABQALAAMACQABAAsAEQAHAAMAAwALABEACQAPAAMACwARAAEACQALAAUADwAVAAEABwANAAEACwAPABEABwAPAA0ABwAPABMABwANABEABwANAA8ADQAFAAsAEQANAAUACQARABUAAwAJAA0ADwADAA0ADwAbAAMADQAVABMAAQAJABEAHwAHAAEACwARABkAAwADAAAAAAABAAkAAQACAAoABwATAAkACgAUAAEADQAVAAsABAAMABYAAQALABUAHQAPAAIAAAAAAAgAFAAYAAAACwADAAMADQAVABsADwAIAAoABgAOABIAGAAAAAUAEwANAAcAEQAZAB0AEQAMABgAEgAAAAQACgAOAAwAAAANABsAFwAHAA8AEwAPAAsAAAAOABoAHAAAAAYABgAEAAAABwAVACEAIQADAAkADQALAAcAAQAMABgAIAAgAAAACwAZACUAJQABAAEACgAUABgAGgABABEAGwAdAB0ABgASABQADgAGAAAABwAPABMADwAHAAMACAAMAAgACwARAAsAAgAKAAwACAANAA8ACQACAAMAAwACAAYAAwALAAQACgAKAAEACwAPAAQACgAMAAMACQAHAAYABgAEAAEABwAFAAUAAAACAAQACgADAAMABQABAAUABAAFAA0ABgAKAAMACwANAAAABgAKAAEAAwADAAYACgAMAAEABwAHAAcAAAAEAAYABgABAAMACwAJAAAACAAAAAQABgADAAUAAAACAAAAAwADAAEAAQAAAAAAAQAGAAYAAgAJXVqjOpSC4AimRkEisde2nax9jXeO3xEx3xF9EXufnprfjZSEopV6c6rfr5lR33TfEJF83sl5f4+MUDqxsD7yG3vvv+UhEk8cPRpBRAvxzJnVyEAgUVNQGXFxUWNxUVNAImFRP4M/QnARU/D/mvo2BCR0/btaYPWjsfC2EnTkS4rs5nLZQ3oZKadde26zAkKEabW+A6Dowo9oYryzm1YHmSETr9QFLT/B6Z/6tHvFdEBTrcpNPHM46Obicu1xkxCMS5Rf5jHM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";var st=Math.PI*2,qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pt=(i,e,t)=>i+(e-i)*t,it=(i,e,t)=>{let n=qt((t-i)/(e-i));return n*n*(3-2*n)};function EA(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var{NA:ke,NR:nn,SHAPES:Pc,NECK:Um}=Vs,tn=ke*nn,Xs=1.578,Js=.3,Xa=new V(-3.6,7.2,4.4);function Fm(){let i=atob(MA),e=new Uint8Array(i.length);for(let w=0;w<e.length;w++)e[w]=i.charCodeAt(w);let t=12,n=34,s=4096,r=new Uint16Array(t*n),a=new Uint16Array(t*n),o=new Uint8Array(t*s),A=new Uint8Array(4096),l=0,d=0;[1,2,3,5,8,12,18,28,44,70,120].forEach(w=>A.fill(++d,w));for(let w=0;w<t;w++){let p=0;for(let f=0;f<n;f++){let y=e[l]|e[l+1]<<8;l+=2,a[w*n+f]=y,r[w*n+f]=p,o.fill(f,w*s+p,w*s+p+y),p+=y}}let h=l+3;l=h+(e[l]|e[l+1]<<8|e[l+2]<<16);let c=(e[l]<<24|e[l+1]<<16|e[l+2]<<8|e[l+3])>>>0;l+=4;let m=new Int32Array(ke),g=new Int32Array(tn);return()=>{let w=new Float32Array(tn*5);for(let p=0;p<5;p++){let f=p<3?.0014:.02;m.fill(0);for(let y=0,B=0;y<nn;y++)for(let E=0,C=0,M=0;E<ke;E++,B++){let u=E?g[B-1]:0,S=y?g[B-ke]:0,F=y?S:u;if(E&&y){let P=g[B-ke-1],J=u>S?u:S,re=u>S?S:u;F=P>=J?re:P<=re?J:u+S-P}let T=m[E],D=E<ke-1?m[E+1]:T,_=C*2+T*2+D+M,I=A[_>4095?4095:_],U=c&s-1,O=o[I*s+U],Y=I*n+O;for(c=a[Y]*(c>>>12)+U-r[Y];c<8388608;)c=(c<<8|e[l++])>>>0;let G=O;O===n-1&&(G+=e[h]|e[h+1]<<8,h+=2);let Q=G+1>>1;M=T,m[E]=C=Q,g[B]=F+(G&1?Q:-Q),w[p*tn+B]=g[B]*f}}return w}}var yi=ke+3,_c=nn+2,Nm=14;function Om(){let i=Fm(),e=[i()],t=()=>e.length<=Pc&&e.push(i()),n=new Float32Array(tn*5),s=new Float32Array(ke),r=new Float32Array(yi*_c*4),a=ai.length-1,o=new qn(r,yi,_c,Kt,Ot);o.minFilter=o.magFilter=At,o.generateMipmaps=!1;function A(E){let C=0;for(;C<a-1&&ai[C+1]<=E;)C++;let M=qt((E-ai[C])/(ai[C+1]-ai[C]));if(n.set(e[0]),E<ai[a])for(let T=0;T<Pc;T++){e.length<T+2&&t();let D=vA[T],_=D[Math.max(0,C-1)],I=D[C],U=D[C+1],O=D[Math.min(a,C+2)],Y=(I+.5*M*(U-_+M*(2*_-5*I+4*U-O+M*(3*(I-U)+O-_))))/1e4,G=e[T+1];if(Math.abs(Y)>2e-5)for(let Q=0;Q<n.length;Q++)n[Q]+=Y*G[Q]}let u=tn,S=n;for(let T=1;zs[T]<1.35;T++){let D=Math.min(14,Math.round(.1/(zs[T]*st/ke))),_=u+T*ke;for(let I=0;I<2;I++){s.set(S.subarray(_,_+ke));let U=0;for(let O=-D;O<=D;O++)U+=s[(O+ke)%ke];for(let O=0;O<ke;O++)S[_+O]=U/(2*D+1),U+=s[(O+D+1)%ke]-s[(O-D+ke)%ke]}}let F=(T,D)=>{r[T]=S[D],r[T+1]=S[D+u],r[T+2]=S[D+2*u];let _=S[D+3*u],I=S[D+4*u];r[T+3]=Math.floor((_<0?0:_>1?1:_)*1e3)+(I<0?0:I>1?1:I)*.999};for(let T=0;T<nn;T++){let D=(T+1)*yi*4;for(let _=0;_<ke;_++)F(D+(_+1)*4,T*ke+_);for(let[_,I]of[[0,ke-1],[ke+1,0],[ke+2,1]])F(D+_*4,T*ke+I)}for(let T=0;T<yi;T++){F(T*4,ke+(T-1+ke/2+ke)%ke);let D=nn*yi*4+T*4,_=D-yi*4,I=D+yi*4;for(let U=0;U<3;U++)r[I+U]=2*r[D+U]-r[_+U];r[I+3]=r[D+3]}o.needsUpdate=!0}let l={r:new Float32Array(nn),y:new Float32Array(nn)};function d(){for(let E=0;E<nn;E++){let C=0,M=0;for(let u=0;u<ke;u+=4){let S=E*ke+u;C+=Math.hypot(n[S],n[S+2*tn]),M+=n[S+tn]}l.r[E]=C/(ke/4),l.y[E]=M/(ke/4)}return l}let h=96,c=new Float32Array(h),m=zs.findIndex(E=>E>Um-.02);function g(E){for(let C=0;C<60;C++)for(let M=0;M<h;M++){let u=(E[(M+1)%h]+E[(M+h-1)%h])/2*.99786;u>E[M]&&(E[M]=u)}return E}function w(){let E=0;for(let C=0;C<ke;C+=2)E+=n[m*ke+C+tn];E/=ke/2,c.fill(.3);for(let C=(m-1)*ke;C<(m+2)*ke;C++){let M=n[C],u=n[C+2*tn],S=(Math.round(Math.atan2(M,u)/st*h)+h)%h,F=Math.sqrt(M*M+u*u);F>c[S]&&(c[S]=F)}return{line:g(c),y:E}}let p=.5,f=.03,y=52;function B(){let E=new Float32Array(h*y),{line:C,y:M}=w();for(let T=6;T<nn-Nm;T++)for(let D=0;D<ke;D++)for(let _=0;_<6;_++){let I=T*ke+D,U=_/6,O=pt(n[I],n[I+ke],U),Y=pt(n[I+tn],n[I+ke+tn],U),G=pt(n[I+2*tn],n[I+ke+2*tn],U),Q=(Math.round(Math.atan2(O,G)/st*h)+h)%h,P=Math.round((Y-p)/f),J=Math.hypot(O,G);P>=0&&P<y&&J>E[P*h+Q]&&(E[P*h+Q]=J)}for(let T=0;T<y;T++){let D=E.subarray(T*h,T*h+h),_=D.slice();for(let I=0;I<h;I++)for(let U=-2;U<=2;U++)D[I]=Math.max(D[I],_[(I+U+h)%h]-.012*Math.abs(U))}for(let T=0;T<2;T++){let D=E.slice();for(let _=0;_<y;_++)for(let I=0;I<h;I++){let U=D[_*h+(I+h-1)%h],O=D[_*h+(I+1)%h],Y=D[Math.max(0,_-1)*h+I],G=D[Math.min(y-1,_+1)*h+I];E[_*h+I]=(D[_*h+I]*4+U+O+Y+G)/8}}for(let T=0;T<y;T++){let D=Math.abs(p+T*f-M),_=it(.15,.09,D),I=E.subarray(T*h,T*h+h);if(_){let U=g(I.slice());for(let O=0;O<h;O++)I[O]=pt(I[O],Math.min(U[O],C[O]+D*.5),_)}}let u=C.slice();return{at:(T,D)=>{let _=(T/st*h%h+h)%h,I=qt((D-p)/f,0,y-1.001),U=Math.floor(_),O=Math.floor(I),Y=_-U,G=I-O,Q=(U+1)%h;return pt(pt(E[O*h+U%h],E[O*h+Q],Y),pt(E[(O+1)*h+U%h],E[(O+1)*h+Q],Y),G)},y:M,along:(T,D)=>{let _=(D/st*h%h+h)%h,I=Math.floor(_);return pt(T[I%h],T[(I+1)%h],_-I)},first:u}}return{texture:o,pose:A,rings:d,neck:w,outline:B,more:t}}function yA(i,e,t,{repeat:n=[1,1],srgb:s=!0,aniso:r=4}={}){let a=document.createElement("canvas");a.width=i,a.height=e,t(a.getContext("2d"),i,e);let o=new ys(a);return o.wrapS=o.wrapT=Qi,o.repeat.set(n[0],n[1]),o.minFilter=kn,o.magFilter=bt,s&&(o.colorSpace=Nt),o.anisotropy=r,o}var Nc=[["#5fa5ad",8],["#f0e4c8",1],["#5fa5ad",3],["#cf3f35",8],["#f0c878",2],["#cf3f35",3],["#8f2a30",3],["#f0e4c8",2],["#3f8a96",6],["#e8ae45",2],["#3b7472",4],["#d9553f",5],["#f0e4c8",1]],Qm=1.12,Oc=`
  uniform sampler2D uCheck; float over, fine; vec2 in1;
  const float REPEAT = ${Qm.toFixed(3)};
  vec3 checks(vec2 at){
    vec3 warp = texture2D(uCheck, vec2(at.x, .5)).rgb, weft = texture2D(uCheck, vec2(at.y, .5)).rgb; vec2 th = at * 176., fw = max(fwidth(th.x), fwidth(th.y)) * vec2(1.);
    fine = 1. - smoothstep(.22, .55, fw.x); vec2 cell = floor(th); in1 = fract(th) - .5; over = step(mod(cell.x + cell.y, 4.), 1.5);
    float soft = mix(.5, over, .72 * fine), roundness = over > .5 ? in1.x : in1.y;
    return mix(weft, warp, soft) * (1. - fine * (.34 * roundness * roundness * 4. - .10));
  }
  // Each thread is round, so it leans a little to both sides.
  vec3 threads(vec3 normal, vec3 view, vec2 at){
    vec3 sx = dFdx(-view), sy = dFdy(-view); vec2 tilt = over > .5 ? vec2(in1.x, 0.) : vec2(0., in1.y); vec2 gx = vec2(dFdx(at.x), dFdx(at.y)), gy = vec2(dFdy(at.x), dFdy(at.y));
    vec3 R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1); vec3 gradX = (gx.x * R1 + gy.x * R2) / max(abs(det), 1e-9), gradY = (gx.y * R1 + gy.y * R2) / max(abs(det), 1e-9);
    return normalize(normal + fine * .9 * sign(det) * (tilt.x * normalize(gradX + 1e-9) + tilt.y * normalize(gradY + 1e-9)));
  }`;function Qc(i){let e=i.reduce((t,n)=>t+n[1],0);return(t,n,s)=>{let r=0;i.forEach(([a,o])=>{t.fillStyle=a,t.fillRect(r,0,o/e*n+1,s),r+=o/e*n})}}var Gc={silk:["#4a0f3b","#6d1247","#8f1246","#c4124a","#e02a5c"],fleck:"255,120,160",shade:"30,0,24",sheen:"#ff6a94"},Lc=[["#4a0f3b",10],["#6d1247",3],["#4a0f3b",5],["#8f1246",6],["#d3164f",13],["#e02a5c",6],["#c4124a",8],["#7a1146",4],["#3f0d36",9],["#5c1142",5],["#a90f42",7],["#cf1a50",9],["#6d1247",4],["#4a0f3b",7]],Gm=[0,1,0,1,3,4,2,1,0,1,2,3,1,0];function Hm(i,e){return(t,n,s)=>{let r=i&&i.silk.map((A,l)=>l<4?A:"#"+new Fe(i.silk[3]).lerp(new Fe(A),.45).getHexString());Qc(i?Lc.map(([,A],l)=>[r[Gm[l]],A]):Lc)(t,n,s);let{fleck:a,shade:o}=i||Gc;for(let A=0;A<260;A++)t.fillStyle=`rgba(${e()>.5?a:o},${.04+e()*.09})`,t.fillRect(e()*n,0,1+e()*2.5,s)}}function km(i,e,t,n){i.fillStyle="rgb(128,128,128)",i.fillRect(0,0,e,t);for(let s=0;s<3600;s++){let r=1+Math.floor(n()*n()*7),a=n()>.5?255:0,o=n()>.5?255:0,A=n()*t,l=40+n()*200,d=Math.floor(n()*e);i.fillStyle=`rgba(${a},${o},128,${(.06+n()*.16)/Math.sqrt(r)})`,i.fillRect(d,A,r,l),A+l>t&&i.fillRect(d,0,r,A+l-t)}}function Uc(i){let e=new pi,t=(r,a,o,A)=>{let l=new Et(new jn(...A),new Vi({color:new Fe(r).multiplyScalar(a)}));l.position.set(...o),l.lookAt(0,0,0),e.add(l)};e.background=new Fe("#93a9bd").multiplyScalar(.55),t("#ffffff",7,[-6,6,4],[5,5,.1]),t("#dcecff",3.2,[7,3,2],[3,6,.1]),t("#ffdde2",2.2,[1,2,-8],[7,2.4,.1]),t("#ffffff",2.2,[0,9,0],[6,6,.1]),t("#7f93a6",1,[0,-6,0],[20,20,.1]);let n=new $i(i),s=n.fromScene(e,.035);return e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),n.dispose(),s.texture}var zm=()=>({uPress:{value:0},uSun:{value:new Qe},uTable:{value:new Qe},uStrip:{value:0}}),Vm=`
  uniform float uPress; varying vec3 vOpen;
  void squeeze(inout vec3 p, inout vec3 n){
    if(abs(uPress)<1e-4) return;
    float h=clamp(p.y/${Xs.toFixed(3)},0.,1.), k=1.-.17*uPress, bulge=.42*uPress*h*(1.-h)*(1.4-.6*h), slope=.42*uPress*(1.4-4.*h+1.8*h*h)/${Xs.toFixed(3)};
    if(p.y>=${Xs.toFixed(3)}){ p.y-=.17*uPress*${Xs.toFixed(3)}; return; }
    float s=1.+bulge; n=normalize(vec3(n.x/s,(n.y-slope*(p.x*n.x+p.z*n.z)/s)/k,n.z/s)); p=vec3(p.x*s,p.y*k,p.z*s);
  }`,SA=(i,e)=>i.setAttribute("normal",new mt(new Int8Array(e*4),4,!0));function CA(i,e,t,n,{fragment:s}={}){let r=Vm+n,a=r.replace(/varying /g,"");e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${r}`).replace("#include <beginnormal_vertex>","vec3 P, N; vOpen = vec3(1.); shape(P, N); squeeze(P, N); vec3 objectNormal = N;").replace("#include <begin_vertex>","vec3 transformed = P;"),s&&s(l)};let o=new Yi({side:e.side});e.customProgramCacheKey=o.customProgramCacheKey=()=>i,o.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${a}`).replace("#include <begin_vertex>","vec3 P, N; shape(P, N); squeeze(P, N); vec3 transformed = P;")};let A=new Wt({uniforms:t,side:Xt,blending:Tn,vertexShader:`${a} uniform vec2 uSun, uTable; varying float vHigh; void main(){ vec3 P, N; shape(P, N); squeeze(P, N); vec4 w = modelMatrix * vec4(P, 1.); vHigh = max(w.y, 0.); vec2 f = w.xz - uSun * vHigh; gl_Position = vec4((f.x - uTable.x) / uTable.y, -(f.y - 0.) / uTable.y, vHigh * .2 - .9, 1.); }`,fragmentShader:"varying float vHigh; void main(){ float a = smoothstep(.0, .9, vHigh), b = smoothstep(.7, 2.6, vHigh); gl_FragColor = vec4(1. - a, a * (1. - b), a * b, 1.); }"});return{depth:o,table:A}}var Wm=`
  float open = clamp(gl_FrontFacing ? vOpen.x : vOpen.y, 0., 1.);
  reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion(open, material.diffuseContribution);
  reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), open, material.roughness);
  float deep = mix(.30, 1., smoothstep(.08, .55, open)); reflectedLight.directDiffuse *= deep; reflectedLight.directSpecular *= deep;
  #ifdef USE_SHEEN
    sheenSpecularIndirect *= open; sheenSpecularDirect *= deep;
  #endif`,Ym=`
  #define getShadow getShadowOfThree
  #include <shadowmap_pars_fragment>
  #undef getShadow
  #ifdef USE_SHADOWMAP
  float getShadow(sampler2DShadow map, vec2 size, float strength, float bias, float radius, vec4 at){
    at.xyz /= at.w; at.z += bias; if(at.x < 0. || at.x > 1. || at.y < 0. || at.y > 1. || at.z > 1.) return 1.;
    float sum = 0., n = 0.; for(int i = 0; i < 16; i++){ float r = sqrt((float(i) + .5) / 16.), a = float(i) * 2.399963, w = 1.15 - r * r; sum += w * texture(map, vec3(at.xy + vec2(cos(a), sin(a)) * r * radius / size, at.z)); n += w; }
    return mix(1., sum / n, strength);
  }
  #endif`,bA=(i,e="")=>{i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOpen;`).replace("#include <aomap_fragment>",Wm+e).replace("#include <shadowmap_pars_fragment>",Ym)},ut={from:1.66,side:1.4,top:.46,pitch:.455,width:.64,radius:.352,half:.0095,tail:.78,level:5.2};ut.climb=i=>{let e=i-ut.level;return ut.pitch/st*.5*(e+Math.sqrt(e*e+.8))};ut.full=ut.level+(ut.side+ut.top+.1)/ut.pitch*st;var Hc=`
  uniform float uCover, uLoose, uEdge;
  float cover(vec2 at){ float a=atan(at.y,at.x); return uEdge*(1.+.020*sin(2.*a+.9)+.011*sin(5.*a+2.)+.006*sin(11.*a))-length(at); }`,Xm=`
  uniform highp sampler2D uNet; attribute vec3 net; attribute vec2 weave; const float RADIUS=${ut.radius.toFixed(4)};
  vec4 near4(float t){ float u=1.-t; return vec4(u*u*u, 3.*t*t*t-6.*t*t+4., -3.*t*t*t+3.*t*t+3.*t+1., t*t*t)/6.; }
  vec4 slope4(float t){ float u=1.-t; return vec4(-.5*u*u, 1.5*t*t-2.*t, -1.5*t*t+t+.5, .5*t*t); }
  // A smooth surface (cubic B-spline) through the net, with its two directions
  void satin(vec2 at, out vec3 P, out vec3 U, out vec3 V, out vec2 light){
    ivec2 b=ivec2(floor(at)); vec2 f=at-vec2(b); vec4 a=near4(f.x), c=near4(f.y), da=slope4(f.x), dc=slope4(f.y); P=U=V=vec3(0.); light=vec2(0.);
    for(int j=0;j<4;j++){ vec3 r=vec3(0.), d=vec3(0.); vec2 l=vec2(0.); for(int i=0;i<4;i++){ vec4 p=texelFetch(uNet, b+ivec2(i,j), 0); float w=floor(p.w); r+=p.xyz*a[i]; d+=p.xyz*da[i]; l+=vec2(w*.001, p.w-w)*a[i]; } P+=r*c[j]; U+=d*c[j]; V+=r*dc[j]; light+=l*c[j]; }
  }
  attribute vec2 flat2; uniform float uStrip, uHeap; vec3 across; ${Hc}
  void shape(out vec3 P, out vec3 N){
    vec3 U,V,a,b,c; vec2 l,m; satin(net.xy,P,U,V,l); if(net.y<.6) satin(vec2(net.x,.6),a,U,V,m);
    N=normalize(cross(V,U)); vOpen=vec3(l,0.); across=U*weave.x+V*weave.y;
    // All lines of the net meet in the middle, which always lies level.
    if(net.y<2.){ float f=smoothstep(.2,2.,net.y); N=normalize(mix(vec3(0.,N.y<0.?-1.:1.,0.),N,f)); across=mix(vec3(1.,0.,0.),across,f); }
    // It is darker where the heap of grain lies on it.
    vOpen.y*=1.-uHeap*smoothstep(11.6,8.2,net.y);
    // The strip round the core keeps light from the collar beside it, and from everything under it.
    if(net.y>30. && uStrip>0.){ float r=length(P.xz), up=smoothstep(.10,-.10,P.y-uStrip); vOpen*=1.-up*mix(.86,.62*exp(-max(r-RADIUS,0.)/.10),smoothstep(RADIUS-.02,RADIUS+.015,r)); }
    // The cover lies on the cloth below it. Its hem is the thickest part.
    if(uCover>0. && uCover<1.){ float d=cover(flat2); P+=N*uLoose*smoothstep(-.014,.014,d)*(.40+.60*exp(-max(d,0.)/.22)); }
    // The hem is a thin roll along the edge.
    if(net.z>-9.){ vec3 o=normalize(cross(U,N)); vec3 r=normalize(cos(net.z)*o+sin(net.z)*N); P+=r*.016; N=r; vOpen=vec3(max(l.x,l.y)); }
  }`,Jm=2.62;function wA(i){let{SIDE:e,CORNER:t}=Vs,n=(i%(st/4)+st/4)%(st/4);n>st/8&&(n=st/4-n);let s=e-t;if(e*Math.tan(n)<=s)return e/Math.cos(n);let r=s*(Math.cos(n)+Math.sin(n));return r+Math.sqrt(Math.max(0,r*r-2*s*s+t*t))}function Km(i,e,t,n,s,r){let{RINGS:a,OUT:o,SIDE:A}=Vs,l=i?288:576,d=i?.06:.026,h=[];for(let Q=0;Q<nn-1;Q++){let P=Q<a.length-1?a[Q+1]-a[Q]:.055,J=Math.max(1,Math.round(P/d));for(let re=0;re<J;re++)h.push(Q+re/J)}h.push(nn-1);let c=i?5:8,m=l+1,g=m*(h.length+c+1),w=new Float32Array(g*3),p=new Float32Array(g*2),f=new Float32Array(g*2),y=new Uint32Array((h.length-1+c)*l*6),B=[],E=[],C=[],M=st/ke;for(let Q=0;Q<m;Q++){let P=Q/l*st;B.push([Math.cos(P),Math.sin(P)]),E.push(wA(P)),C.push((wA(P+.005)-wA(P-.005))/.01*M)}let u=0,S=0,F=(Q,P)=>{let J=Math.floor(Q),re=Q-J;for(let Ae=0;Ae<m;Ae++,u++){w[u*3]=Ae/l*ke,w[u*3+1]=Q,w[u*3+2]=P;let Ee=a.length-1,X=Q<=Ee?pt(a[J],a[Math.min(Ee,J+1)],re):pt(a[Ee],E[Ae],(Q-Ee)/o);p[u*2]=B[Ae][0]*X,p[u*2+1]=B[Ae][1]*X;let q=Math.min(J,Ee-1),te=(Q-Ee)/o,le=Q<Ee?a[q+1]-a[q]:(E[Ae]-a[Ee])/o,ee=Q<Ee?0:C[Ae]*te,Te=Math.max(X,.02);f[u*2]=-B[Ae][1]/(Te*M),f[u*2+1]=B[Ae][0]/le+ee*B[Ae][1]/(Te*le*M)}};h.forEach(Q=>F(Q,-99));for(let Q=0;Q<=c;Q++)F(nn-1,Q/c*st);let T=(Q,P,J)=>{for(let re=0;re<P;re++)for(let Ae=0;Ae<l;Ae++){let Ee=Q+re*m+Ae,X=Ee+m;y.set(J?[Ee,Ee+1,X,Ee+1,X+1,X]:[Ee,X,Ee+1,Ee+1,X,X+1],S),S+=6}};T(0,h.length-1,!1),T(h.length*m,c,!0);let D=new Vt;D.setAttribute("net",new mt(w,3)),D.setAttribute("flat2",new mt(p,2)),D.setAttribute("weave",new mt(f,2)),D.setAttribute("tangent",new mt(new Int8Array(g*4),4)),SA(D,g),D.setIndex(new mt(y,1)),D.boundingSphere=new ln(new V(0,1.5,0),4);let _=yA(2048,4,Hm(n,s),{aniso:8}),I=yA(512,512,(Q,P,J)=>km(Q,P,J,s),{srgb:!1,aniso:8}),U={...t,uNet:{value:e.texture},uHeap:{value:0},uDull:{value:0},uSatin:{value:_},uThreads:{value:I},uCover:{value:1},uLoose:{value:0},uEdge:{value:9},uCheck:{value:r}},O=new mi({roughness:.28,metalness:0,ior:1.8,side:Xt,anisotropy:.7,sheen:.5,sheenColor:new Fe((n||Gc).sheen),sheenRoughness:.42,envMapIntensity:.9}),Y=CA("cloth",O,U,Xm,{fragment(Q){Q.vertexShader=Q.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vFlat = flat2;`).replace("#include <common>",`#include <common>
varying vec2 vFlat;`).replace("vec3 objectNormal = N;","vec3 objectNormal = N, objectTangent = across;").replace("#include <shadowmap_vertex>",`{ vec3 kept = transformedNormal; if (dot(inverseTransformDirection(transformedNormal, viewMatrix), vec3(${Xa.x}, ${Xa.y}, ${Xa.z})) < 0.) transformedNormal = -transformedNormal;
        #include <shadowmap_vertex>
        transformedNormal = kept; }`),bA(Q,`
      { float glow = mix(smoothstep(.05, .55, saturate(dot(geometryNormal, geometryViewDir))), 1., smoothstep(.45, .85, open)); reflectedLight.directSpecular *= glow; reflectedLight.indirectSpecular *= glow; sheenSpecularDirect *= glow; sheenSpecularIndirect *= glow; }`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uSatin, uThreads; uniform float uDull; varying vec2 vFlat; const float SIDE=${A.toFixed(3)}, WHITE=${Jm.toFixed(3)};${Hc}${Oc}`).replace("#include <map_fragment>",`
        vec2 thread = texture2D(uThreads, vFlat * vec2(.42, .21)).rg - .5;
        diffuseColor.rgb *= texture2D(uSatin, vec2((vFlat.x / SIDE * .5 + .5) * 1.25 + .646 + thread.x * .003, .5)).rgb * (1. + thread.x * .30);
        // the seam beside the hem, sewn by hand
        vec2 rim = SIDE - abs(vFlat); float away = min(rim.x, rim.y), along = rim.x < rim.y ? vFlat.y : vFlat.x, px = max(fwidth(away), 1e-4), line = smoothstep(px, 0., abs(away - .095) - .008), dash = fract(along / .085 + .5) - .5, pd = max(fwidth(along / .085), 1e-4);
        float sewn = line * smoothstep(pd, -pd, abs(dash) - .30) * smoothstep(.055, .02, px);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + vec3(.10, .03, .05), sewn);
        // bare: how much of the cotton shows here. 0 under the cover, 1 above its hem.
        float bare = 0., white = 0.;
        if (uCover < 1.) {
          float below = cover(vFlat), soft = max(fwidth(below), 1e-4); bare = smoothstep(soft, -soft, below);
          // the seam of the cover, a finger's width below its hem
          float line = smoothstep(soft, 0., abs(below - .115) - .007), dash = abs(fract(atan(vFlat.y, vFlat.x) * 22.) - .5), wide = soft * 22. / max(length(vFlat), .3);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + vec3(.10, .03, .05), line * smoothstep(wide, -wide, dash - .30) * smoothstep(.055, .02, soft));
          diffuseColor.rgb *= 1. + .20 * smoothstep(.030, .012, below) * (1. - bare);
          vec3 cotton = checks(vFlat / REPEAT) * (1. + thread.x * .10);
          cotton *= 1. - .10 * smoothstep(.05, .0, away);
          // On the inside lies a second piece, plain and white. The grain goes on it.
          if (!gl_FrontFacing) {
            vec2 to = WHITE - abs(vFlat); float in2 = min(to.x, to.y), px2 = max(fwidth(in2), 1e-4); white = smoothstep(-px2, px2, in2);
            cotton *= 1. - .42 * smoothstep(.075, .0, -in2) * (1. - white);
            vec2 w2 = vFlat * 64.; float near = 1. - smoothstep(.25, .8, max(fwidth(w2.x), fwidth(w2.y))), weave = (abs(fract(w2.x) - .5) + abs(fract(w2.y) - .5) - .5) * near;
            float turned = smoothstep(px2, 0., abs(in2 - .085) - .005);
            cotton = mix(cotton * .80, vec3(.735, .672, .560) * (1. + thread.x * .30 + thread.y * .10 + weave * .12) * (1. - .20 * turned), white);
          }
          // It is darker right above the hem, where the cover keeps the light away.
          cotton *= 1. - .50 * exp(-max(-below, 0.) / .045) * step(.001, uCover);
          diffuseColor.rgb = mix(diffuseColor.rgb, cotton, bare);
        }`).replace("#include <normal_fragment_maps>",`
        // Threads run from hem to hem. The highlight stretches across them, and each thread leans a little.
        { vec3 w = normalize(vTangent) * faceDirection; w = normalize(w - normal * dot(w, normal)); tbn = mat3(w, cross(normal, w), normal); vec3 satin = normalize(normal + w * thread.y * .16); normal = uCover < 1. ? normalize(mix(satin, threads(normal, vViewPosition, vFlat / REPEAT), bare * (1. - white))) : satin; }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        // Light on satin takes on the colour of the satin.
        { vec3 dye = diffuseColor.rgb / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .04); dye = mix(vec3(1.), dye, .60); material.specularColor *= dye; material.specularColorBlended *= dye; material.specularF90 = .7; }
        // The back of satin is duller. It shows most while the cloth is a bowl, where a sharp gleam would draw outlines on the wall.
        if (!gl_FrontFacing) material.roughness = mix(material.roughness, .5, uDull);
        // Cotton does not gleam.
        if (uCover < 1.) {
          material.roughness = mix(material.roughness, .82, bare); material.specularColor = mix(material.specularColor, vec3(.04), bare); material.specularColorBlended = mix(material.specularColorBlended, vec3(.04), bare); material.specularF90 = mix(material.specularF90, 1., bare);
          material.sheenColor = mix(material.sheenColor, vec3(.4), bare); material.sheenRoughness = mix(material.sheenRoughness, .6, bare);
          material.anisotropy *= 1. - bare; material.alphaT = mix(material.alphaT, pow2(material.roughness), bare);
        }`)}}),G=new Et(D,O);return G.castShadow=G.receiveShadow=!0,G.frustumCulled=!1,G.customDepthMaterial=Y.depth,G.userData.table=Y.table,G.userData.heap=U.uHeap,G.userData.dull=U.uDull,G.userData.cover=Q=>{U.uCover.value=Q,U.uEdge.value=-.3+3.5*Q+2*Q**8,U.uLoose.value=.034*it(0,.12,Q)*(1-it(.84,1,Q))},G}function qm(i){let e=i?.7:1,t=h=>Math.max(6,Math.round(h*e)),n=new Cs([[0,-.5],[.2,-.46],[.36,-.3],[.42,-.06],[.36,.2],[.2,.42],[.06,.52],[0,.54]].map(([h,c])=>new Qe(h,c)),t(14));n.scale(.19,.2,.19);let s=n.attributes.position;for(let h=0;h<s.count;h++){let c=s.getZ(h),m=s.getX(h);c>0&&s.setZ(h,c*(1-.6*Math.exp(-(m*m)/5e-4)))}n.computeVertexNormals();let r=new Gn(.066,t(12),t(9));r.scale(1.24,.98,.98);let a=new Gn(.083,t(13),t(10));a.scale(1.1,.98,.96);let o=new Gn(.078,t(13),t(10));o.scale(1.34,.86,.92);let A=new Gn(.043,t(9),t(8));A.scale(.95,2,.8);let l=new Gn(.082,t(14),t(10));l.scale(1.72,.86,.8);let d=l.attributes.position;for(let h=0;h<d.count;h++){let c=d.getX(h);d.setY(h,d.getY(h)+c*c*1.9-.012)}return l.computeVertexNormals(),{tear:n,mung:r,soy:a,black:o,rice:A,kidney:l}}function Zm(i,e){let t=EA(41),n=new Sn,s=qm(i),r=(c,m)=>new mi({color:"#ffffff",roughness:c,clearcoat:m,clearcoatRoughness:.3}),a=i?.62:1,o=[{key:"mung",n:150,geo:s.mung,mat:r(.4,.35),tint:["#6f8a35","#7f9a44","#5b7529"]},{key:"tears",n:105,geo:s.tear,mat:r(.45,.25),tint:["#f3ead8","#e7d9bd","#efe3cb"]},{key:"black",n:110,geo:s.black,mat:r(.3,.7),tint:["#1d1a1e","#262128","#17151a"]},{key:"soy",n:105,geo:s.soy,mat:r(.42,.3),tint:["#e2c489","#d9b777","#ead09c"]},{key:"kidney",n:78,geo:s.kidney,mat:r(.28,.7),tint:["#6e1220","#7e1826","#5b0e1b"]},{key:"rice",n:190,geo:s.rice,mat:r(.35,.3),tint:["#fbfaf4","#f3f0e6","#ffffff"]}];o.forEach((c,m)=>{c.n=Math.round(c.n*a),c.when=[m/6,(m+1)/6]});let A=new Fe,l=new zt,d=0;o.forEach(c=>{let m=new Ms(c.geo,c.mat,c.n);m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,c.items=[];for(let g=0;g<c.n;g++){let w=Math.pow(t(),.56)*(1.16-d*.075),p=t()*st,f=(.1+d*.085)*(1-Math.pow(w/1.3,2))+.07;c.items.push({r:w,t:p,y:Math.max(.075,f*(.78+t()*.4)),rot:new $t().setFromEuler(new gn(t()*st,t()*st,t()*st)),spin:new V(t()-.5,t()-.5,t()-.5).normalize(),turns:2+t()*4,delay:pt(c.when[0],c.when[1]-.11,t()),size:.84+t()*.34,ox:(t()-.5)*.34,oz:(t()-.5)*.34,lift:t()}),m.setColorAt(g,A.set(c.tint[Math.floor(t()*c.tint.length)]).multiplyScalar(.9+t()*.16))}c.mesh=m,n.add(m),d++});let h=new $t;return n.userData.shape=(c,m,g)=>{if(n.visible=m<.93&&c>0,!n.visible)return;let w=e.rings(),p=1;for(;p<nn-1&&w.r[p]>w.r[p-1]&&w.r[p]<1.6;)p++;let f=E=>{let C=1;for(;C<p-1&&w.r[C]<E;)C++;return pt(w.y[C-1],w.y[C],qt((E-w.r[C-1])/Math.max(1e-4,w.r[C]-w.r[C-1])))},y=Float32Array.from({length:64},(E,C)=>f(C/63*1.3)),B=pt(1,.74,it(.1,.85,m));o.forEach(E=>{for(let C=0;C<E.n;C++){let M=E.items[C],u=qt((c-M.delay)/.11),S=M.r*B,F=M.y*pt(1,1.6,m)+y[Math.min(63,Math.round(S/1.3*63))],T=u<.72?1-Math.pow(u/.72,2):.035*Math.sin((u-.72)/.28*Math.PI)*M.lift,D=u<.72?pt(F,g,T):F+T,_=it(0,.8,u);l.position.set(pt(M.ox,Math.cos(M.t)*S,_),D,pt(M.oz,Math.sin(M.t)*S,_)),h.setFromAxisAngle(M.spin,(1-u)*M.turns),l.quaternion.copy(M.rot).premultiply(h),l.scale.setScalar(u<=0?1e-4:M.size),l.updateMatrix(),E.mesh.setMatrixAt(C,l.matrix)}E.mesh.instanceMatrix.needsUpdate=!0})},n}var jm=`
  uniform float uWound, uTail, uSink; attribute vec3 strip; attribute vec2 facing; varying vec4 vStrip;
  const float FROM=${ut.from.toFixed(4)}, SIDEH=${ut.side.toFixed(4)}, TOP=${ut.top.toFixed(4)}, PITCH=${ut.pitch.toFixed(4)}, WIDTH=${ut.width.toFixed(4)}, RADIUS=${ut.radius.toFixed(4)}, HALF=${ut.half.toFixed(4)}, LEVEL=${ut.level.toFixed(4)};
  float climb(float a){ float x=a-LEVEL; return PITCH/6.28319*.5*(x+sqrt(x*x+.8)); }
  // Where this turn lies on the one before, it lies one cloth further out.
  float over(float a, float w, out float below){ float d=(climb(a)-climb(a-6.28319))/WIDTH; below=w+d; return smoothstep(-.35,.05,a-6.28319)*smoothstep(1.15-d,1.02-d,w); }
  float layers(float a, float w){ float b, c, o=over(a,w,b); return HALF*(1.+o*(2.+2.*over(a-6.28319,b,c))); }
  // The handle from the side: up, round the rim and in to the middle. Slightly fuller towards the top, never quite even.
  vec3 lay(float a, float w){
    float detach=uWound-uTail, x=max(a-detach,0.), on=min(a,detach), loose=smoothstep(0.,1.2,x);
    float m=climb(on)+w*WIDTH, t=clamp((m-SIDEH)/TOP,0.,1.), h=clamp(m/SIDEH,0.,1.), lift=layers(on,w);
    float q=t*1.5708, cq=cos(q), sq=sin(q), az=on+mix(x,atan(x),.85);
    float side=RADIUS+.020*h*h+.008*sin(h*7.+1.)+.0055*sin(az*2.+h*5.)+.004*sin(az*3.-h*9.+1.);
    float r=side*pow(max(cq,1e-5),.62)+lift*max(cq,.2), y=FROM+min(m,SIDEH)+.150*pow(max(sq,0.),.85)-.055*smoothstep(.55,1.,t)+lift*sq;
    // Over the rim there is too much cloth, so it lies in small folds that turn inwards.
    float fold=smoothstep(.10,.5,t)*(1.-smoothstep(.9,1.,t)); y+=.020*fold*sin(az*9.+t*5.); r+=.010*smoothstep(0.,.25,t)*(1.-smoothstep(.3,.7,t))*sin(az*9.+t*5.);
    // The end that is not wound yet leaves the handle in a straight line and swings a little. At first it is held up, clear of the collar.
    r=mix(r,side+lift,loose)+(RADIUS*.80)*(sqrt(1.+x*x)-1.)+.045*sin(x*2.1)*x*(.35+.65*w); y=mix(y,FROM+m,loose)-.014*x*x*(.6+.4*w)+.035*sin(x*1.7)*x*.4+.17*x*x/(x+.6)*(1.-smoothstep(.10,1.,climb(on)));
    return vec3(cos(az)*r, y-uSink, sin(az)*r);
  }
  void shape(out vec3 P, out vec3 N){
    float a=min(strip.x,uWound), w=strip.y; vec3 p=lay(a,w), da=lay(a+.012,w)-lay(a-.012,w), dw=w>.5?p-lay(a,w-.02):lay(a,w+.02)-p;
    // Right in the middle of the top the strip is gathered into one point and has no direction any more: there it faces up.
    vec3 n=cross(dw,da), c=dw; float big=length(n), wide=length(c); n=big>1e-7?n/big:vec3(0.,1.,0.); c=wide>1e-6?c/wide:vec3(-cos(a),0.,-sin(a));
    float end=clamp((a-uWound+.035)/.035,0.,1.), thick=HALF*sqrt(max(0.,1.-end*end)); if(strip.x>uWound+.25) thick=0.;
    N=normalize(facing.x*c+facing.y*n); P=p+N*thick;
    float m=climb(min(a,uWound-uTail))+w*WIDTH, later=uWound-uTail-a-6.28319;
    // light: dark down in the collar and just under the edge of the next turn
    float next=(climb(a+6.28319)-climb(a))/WIDTH, lid=smoothstep(-.3,.3,later)*(1.-smoothstep(0.,.085,next-w)); float o=mix(.30,1.,smoothstep(1.80,2.06,p.y))*(1.-.55*lid)*mix(1.,.72,smoothstep(.55,1.,clamp((m-SIDEH)/TOP,0.,1.)));
    vOpen=vec3(facing.y<-.5?o*mix(.55,1.,smoothstep(SIDEH-.55,SIDEH,m)):o); vStrip=vec4(a/6.28319*2., m/1.13, w, facing.y);
  }`;function $m(i,e,t){let n=i?.17:.105,s=Math.ceil(ut.full/n)+2,r=i?6:10,a=[];for(let p=0;p<=r;p++)a.push([p/r,0,1]);for(let p=1;p<4;p++){let f=p/4*Math.PI;a.push([1,Math.sin(f),Math.cos(f)])}for(let p=0;p<=3;p++)a.push([1-p/3,0,-1]);for(let p=1;p<4;p++){let f=p/4*Math.PI;a.push([0,-Math.sin(f),-Math.cos(f)])}a.push([0,0,1]);let o=a.length,A=[],l=[],d=[];for(let p=0;p<s;p++)for(let[f,y,B]of a)A.push(p*n,f,0),l.push(y,B);for(let p=0;p<s-1;p++)for(let f=0;f<o-1;f++){let y=p*o+f,B=y+o;d.push(y,y+1,B,y+1,B+1,B)}let h=new Vt;h.setAttribute("strip",new mt(new Float32Array(A),3)),h.setAttribute("facing",new mt(new Float32Array(l),2)),SA(h,l.length/2),h.setIndex(d),h.boundingSphere=new ln(new V(0,2.4,0),1.6);let c={...e,uWound:{value:0},uTail:{value:0},uSink:{value:0},uCheck:{value:t}},m=new mi({roughness:.8,sheen:.4,sheenColor:new Fe("#ffffff"),sheenRoughness:.6,envMapIntensity:.85,side:Xt}),g=CA("strip",m,c,jm,{fragment(p){bA(p),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vStrip;${Oc}`).replace("#include <map_fragment>",`
        diffuseColor.rgb *= checks(vStrip.xy);
        // folded edge of the strip
        float rim = min(vStrip.z, 1. - vStrip.z); diffuseColor.rgb *= 1. - .10 * smoothstep(.05, .0, rim);`).replace("#include <normal_fragment_maps>","normal = threads(normal, vViewPosition, vStrip.xy);")}}),w=new Et(h,m);return w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,w.customDepthMaterial=g.depth,w.userData.table=g.table,w.userData.shape=p=>{let f=qt((p-.41)/.59),y=.78*f+.22*Math.pow(f,10),B=y*ut.full;w.visible=f>0,c.uWound.value=B,c.uSink.value=.46*(1-it(0,.11,y)),c.uTail.value=Math.min(Math.max(0,B-1.6)*.75,ut.tail/ut.radius)*(1-it(.44,.7,y)),e.uStrip.value=f>0?ut.from+qt(ut.climb(B)+ut.width*.7,0,ut.side+.12)-c.uSink.value:0},w}var ns=.026,Ws=3,Ys={first:[[-.195,-.74,1],[-.222,-.58,1],[-.205,-.4,1],[-.145,-.22,1.1],[-.045,-.075,1.5]],right:[[.02,.018,3.1],[.1,.095,3.5],[.24,.215,3.4],[.42,.262,2.8],[.6,.185,2.3],[.705,.02,3.1],[.71,-.14,1.7],[.625,-.262,1.1],[.46,-.268,1.1],[.26,-.168,2],[.09,-.05,3.2],[0,-.008,3.7]],left:[[-.1,.085,3.7],[-.25,.205,3.5],[-.44,.25,2.8],[-.64,.16,2.3],[-.755,-.02,3.1],[-.762,-.195,1.6],[-.668,-.322,1.1],[-.48,-.314,1.1],[-.26,-.188,2],[-.09,-.055,3.3],[-.01,.01,3.7]],knot:[[-.012,.07,3.9],[.002,.092,4.6],[.012,.062,5.7],[.016,0,6.1],[.014,-.06,5.6],[.012,-.098,4.2]],second:[[.046,-.175,2],[.115,-.335,1.1],[.16,-.49,1],[.148,-.64,1]]},Fc=`
  const float R=${ns.toFixed(4)}, TWIST=${(st/.3).toFixed(4)};
  vec2 strands(float phase){ float a=(fract(phase+.5)-.5)*2.0943951, s=sin(a), c=cos(a), root=sqrt(.36-.16*s*s); return vec2(.40*c+root,-.40*s-.16*s*c/root); }`;function eg(i,e,t){let n=i.outline(),s=t?600:1080,r=t?12:24,a=6,o=new Float32Array((s+1)*2*4),A=new qn(o,s+1,2,Kt,Ot);A.minFilter=A.magFilter=At;let l=(s+1)*(r+1),d=new Float32Array(l*2),h=[];for(let E=0,C=0;E<=s;E++)for(let M=0;M<=r;M++,C++)if(d[C*2]=E,d[C*2+1]=M/r*st,E<s&&M<r){let u=C,S=C+r+1;h.push(u,u+1,S,u+1,S+1,S)}let c=new Vt;c.setAttribute("place",new mt(d,2)),SA(c,l),c.setIndex(h),c.boundingSphere=new ln(new V(0,1.5,0),1.6);let m={...e,uLong:{value:0},uThick:{value:1},uWay:{value:A}},g=`
    uniform float uLong, uThick; uniform highp sampler2D uWay; attribute vec2 place; ${Fc}
    varying vec3 vRope, vRun;
    // The lines of the net run along the strands, so the grooves between them are clean. Both ends are bound with yellow thread and rounded off, also the end that is still on its way.
    void shape(out vec3 P, out vec3 N){
      int i=int(place.x+.5); vec4 c=texelFetch(uWay,ivec2(i,0),0), q=texelFetch(uWay,ivec2(i,1),0); vec3 l=normalize(texelFetch(uWay,ivec2(min(i+1,${s}),0),0).xyz-texelFetch(uWay,ivec2(max(i-1,0),0),0).xyz), sideA=q.xyz, sideB=cross(l,sideA);
      float s=c.w, turn=place.y+s*TWIST, ends=min(s,uLong-s), cap=sqrt(max(0.,1.-pow(1.-clamp(ends/R,0.,1.),2.))); vec3 e=cos(turn)*sideA+sin(turn)*sideB;
      P=c.xyz+e*R*uThick*mix(.95,strands(place.y*.47746483).x,smoothstep(.058,.085,ends))*cap; N=normalize(e*cap+l*(s<R?-1.:1.)*(1.-clamp(ends/R,0.,1.)));
      vRope=vec3(s,place.y,cap); vRun=(modelViewMatrix*vec4(l,0.)).xyz; vOpen=vec3(1.);
    }`,w=new Wi({color:"#fdf5e6",roughness:.9}),p=CA("cord",w,m,g,{fragment:E=>{E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRope, vRun; uniform float uLong; ${Fc}`).replace("#include <map_fragment>",`
        // Each strand is made of fine yarns that run along the cord. Whatever gets too small to draw fades into its average.
        float phase = vRope.y * .47746483, wide = fwidth(phase), clear = 1. - smoothstep(.22, .62, wide), side = abs(fract(phase + .5) - .5), ends = min(vRope.x, uLong - vRope.x);
        float yarns = (vRope.y + vRope.x * TWIST) * 3.5, fine = 1. - smoothstep(.18, .5, fwidth(yarns)), bound = 1. - smoothstep(.064, .064 + max(.004, fwidth(ends)), ends), rings = ends / .0085;
        diffuseColor.rgb *= 1. - mix(.11, .54 * smoothstep(.24, .5, side), clear) + .07 * cos(yarns * 6.2831853) * fine;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .40, .055) * (1. + .22 * cos(rings * 6.2831853) * (1. - smoothstep(.2, .5, fwidth(rings)))), bound); clear *= 1. - bound;`).replace("#include <normal_fragment_maps>",`
        { vec3 run = normalize(vRun), about = normalize(cross(run, normal)); vec2 rope = strands(phase); rope.y *= smoothstep(0., max(wide * 1.2, .03), .5 - side); normal = normalize(mix(normal, normalize(rope.x * normal - rope.y * about + rope.x * rope.y * R * TWIST * run), clear)); }`),bA(E)}}),f=new Et(c,w);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,f.customDepthMaterial=p.depth,f.userData.table=p.table;let y=[],B=new Float64Array(5e3*4);return f.userData.shape=E=>{if(f.visible=E>.002,!f.visible)return;m.uThick.value=.2+.8*it(0,.05,E);let C=i.neck(),M=it(0,.07,E),u=it(.02,.6,E)*Ws*st,S=it(.56,.86,E),F=it(.66,.95,E),T=it(.74,1,E);y.length=0;let D=(q,te)=>q.forEach(([le,ee,Te])=>y.push([le*te,ee*te,Te*ns]));D(Ys.first,Math.max(M,.02));for(let q=.28;;q+=.26){let te=Math.min(q,u),le=0;for(let ee=1;ee<Ws;ee++)le+=.5*(it(st*(ee-.07),st*(ee+.04),te)-it(-.2,.7,u-te-ee*st));if(y.push([te*.92,le*ns*1.96,ns*(1+1.9*it(Ws*st-.75,Ws*st-.32,te))]),q>=u||q>Ws*st-.3)break}let _=y.length;E>.56&&(D(Ys.right,Math.max(S,.03)),D(Ys.left,Math.max(F,.03)),D(Ys.knot,pt(.35,1,it(.56,.64,E))),D(Ys.second,Math.max(T,.05)));let I=0,U=0,O=q=>y[qt(q,0,y.length-1)];for(let q=0;q<y.length-1;q++){q===_&&(U=I);let te=O(q-1),le=O(q),ee=O(q+1),Te=O(q+2),Je=Math.max(q<_?2:6,Math.ceil(Math.hypot(ee[0]-le[0],ee[1]-le[1],ee[2]-le[2])/.02));for(let Ie=0;Ie<Je+(q===y.length-2?1:0);Ie++){let me=Ie/Je,be=[0,1,2].map($e=>le[$e]+.5*me*(ee[$e]-te[$e]+me*(2*te[$e]-5*le[$e]+4*ee[$e]-Te[$e]+me*(3*(le[$e]-ee[$e])+Te[$e]-te[$e]))));q>=_&&(be[2]=Math.max(be[2],ns*(1+2.1*it(.3,.075,Math.abs(be[1])))));let Be=Js+be[0]/.92,ae=C.y+be[1],tt=n.y+be[1],It=n.at(Be,tt)+(n.along(C.line,Be)-n.along(n.first,Be))*Math.exp(-Math.pow(be[1]/.16,2)),Ze=qt((n.at(Be,tt+.03)-n.at(Be,tt-.03))/.06,-2.2,2.2),vt=Math.sqrt(1+Ze*Ze),gt=It+be[2]/vt,Mt=I*4;B[Mt]=Math.sin(Be)*gt,B[Mt+1]=ae-Ze*be[2]/vt,B[Mt+2]=Math.cos(Be)*gt,I++}}if(U)for(let q=0;q<8;q++)for(let te=U+1;te<I-1;te++)for(let le=0;le<3;le++){let ee=te*4+le;B[ee]+=((B[ee-4]+B[ee+4])/2-B[ee])*.5}B[3]=0;for(let q=1;q<I;q++){let te=q*4;B[te+3]=B[te-1]+Math.hypot(B[te]-B[te-4],B[te+1]-B[te-3],B[te+2]-B[te-2])}let Y=B[I*4-1];m.uLong.value=Y;let G=0,Q=0,P=0,J=1,re=Math.min(ns,Y/3),Ae=q=>re*(1-Math.cos(q/a*Math.PI/2)),Ee=U?B[U*4+3]:Y-re,X=(Ee-re)/(Ee-re+(Y-re-Ee)*1.7);for(let q=0;q<=s;q++){let te=(q-a)/(s-2*a),le=q<a?Ae(q):q>s-a?Y-Ae(s-q):te<X?pt(re,Ee,te/X):pt(Ee,Y-re,(te-X)/(1-X||1));for(;G<I-2&&B[G*4+7]<le;)G++;let ee=G*4,Te=qt((le-B[ee+3])/Math.max(1e-6,B[ee+7]-B[ee+3]));for(let Je=0;Je<3;Je++)o[q*4+Je]=pt(B[ee+Je],B[ee+4+Je],Te);o[q*4+3]=le}for(let q=0;q<=s;q++){let te=Math.max(0,q-1)*4,le=Math.min(s,q+1)*4,ee=o[le]-o[te],Te=o[le+1]-o[te+1],Je=o[le+2]-o[te+2],Ie=Math.hypot(ee,Te,Je)||1;ee/=Ie,Te/=Ie,Je/=Ie;let me=Q*ee+P*Te+J*Je;Q-=me*ee,P-=me*Te,J-=me*Je;let be=Math.hypot(Q,P,J);be<1e-4&&(Q=-Je,P=0,J=ee,be=Math.hypot(Q,J)||1),Q/=be,P/=be,J/=be;let Be=(s+1+q)*4;o[Be]=Q,o[Be+1]=P,o[Be+2]=J}A.needsUpdate=!0},f}function tg(i){let e=i?16:26,t=18,n=EA(23),s=[],r=[],a=[];for(let d=0;d<e;d++){let h=[n(),n(),n(),n()],c=d*(t+1)*2;for(let m=0;m<=t;m++)for(let g=-1;g<=1;g+=2)s.push(m/t,g,0),r.push(...h);for(let m=0;m<t;m++){let g=c+m*2;a.push(g,g+1,g+2,g+1,g+3,g+2)}}let o=new Vt;o.setAttribute("position",new mt(new Float32Array(s),3)),o.setAttribute("seed",new mt(new Float32Array(r),4)),o.setIndex(a);let A=new Wt({transparent:!0,depthWrite:!1,side:Xt,uniforms:{uTime:{value:0},uHeat:{value:0},uWind:{value:0},uMist:{value:0}},vertexShader:`
      attribute vec4 seed; uniform float uTime,uHeat,uWind; varying vec2 vS; varying vec4 vR; varying float vA;
      vec3 path(float h){
        float turn = seed.x*6.283, sway = .16+.62*h; float ring = .62+.30*seed.y;
        float x = ring*sin(turn)*(1.-h*.55) + sway*sin(h*5.4+turn+uTime*.55)*(.45+.55*seed.z) + uWind*h*h*.8;
        float z = ring*cos(turn)*(1.-h*.55) + sway*.4*cos(h*3.6+turn*1.7+uTime*.4);
        return vec3(x, h*4.3, z);
      }
      void main(){
        float life = fract(uTime*(.085+.05*seed.z)+seed.x*3.7+seed.w);
        float len = .40+.30*seed.y, h = life*(1.+len)-len*(1.-position.x);
        h = clamp(h,0.,1.);
        vec3 p = path(h), q = path(min(1.,h+.02));
        vec4 a = modelViewMatrix*vec4(p,1.), b = modelViewMatrix*vec4(q,1.);
        vec2 dir = normalize(b.xy-a.xy+1e-5), side = vec2(-dir.y,dir.x);
        float w = (.034+.075*seed.w)*(.55+1.5*h)*pow(sin(3.1416*clamp(position.x,.02,.98)),.9);
        a.xy += side*position.y*w;
        vS = vec2(position.x,position.y); vR = seed;
        // A stroke fades in above the ball and has soft ends, so it reads as steam and not as a scratch on the handle.
        vA = smoothstep(.22,.56,h)*(1.-smoothstep(.70,1.,h))*uHeat*smoothstep(0.,.34,position.x)*(1.-smoothstep(.60,1.,position.x));
        // It rises beside the handle, not across it.
        vA *= mix(smoothstep(.30,.60,abs(dot(p.xz,vec2(cos(${Js.toFixed(2)}),-sin(${Js.toFixed(2)}))))),1.,smoothstep(.44,.56,h));
        gl_Position = projectionMatrix*a;
      }`,fragmentShader:`
      uniform float uMist; varying vec2 vS; varying vec4 vR; varying float vA;
      float h1(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
      float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
      void main(){
        float br = vn(vec2(vS.y*3.4+vR.x*40.,vS.x*2.4)), fine = vn(vec2(vS.y*9.+vR.y*70.,vS.x*4.));
        float a = smoothstep(1.,.62,abs(vS.y)+.32*(br-.5))*mix(1.,smoothstep(.18,.6,fine+.25),.75);
        vec3 c = mix(vec3(1.),mix(vec3(1.,.90,.93),vec3(.86,.95,1.),step(.5,vR.z)),.75*vR.w);
        // On white paper white steam cannot be seen, so there it is painted in the blues of the sky.
        c = mix(c, mix(vec3(.36,.62,.78),vec3(.55,.52,.74),step(.62,vR.y)), uMist);
        c *= 1.+(br-.5)*.10;
        gl_FragColor = vec4(c, a*vA*mix(.92,.62,uMist));
        #include <colorspace_fragment>
      }`}),l=new Et(o,A);return l.frustumCulled=!1,l.renderOrder=5,l}function ng(i,e,t,n){let s=n?256:384,r={depthBuffer:!1,minFilter:bt,magFilter:bt},a=new Pt(s,s,{...r,depthBuffer:!0}),o=new Pt(s,s,r),A=new Pt(s,s,r),l=new gi(-1,1,1,-1,0,1),d=new Et(new $n(2,2)),h=new pi;h.add(d),d.frustumCulled=!1;let c=new Wt({uniforms:{uFrom:{value:null},uStep:{value:new Qe},uSize:e.uTable},depthTest:!1,depthWrite:!1,blending:Tn,vertexShader:"varying vec2 vAt; void main(){ vAt = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D uFrom; uniform vec2 uStep, uSize; varying vec2 vAt;
      void main(){ vec3 sum = vec3(0.), n = vec3(0.), wide = vec3(.045, .15, .30) / uSize.y * .5; float reach = wide.z * 2.4;
        for(int i=-14;i<=14;i++){ float d = float(i) / 14.; d *= abs(d) * .6 + .4; d *= reach; vec3 w = exp(-.5 * d * d / (wide * wide)); float gap = (abs(float(i)) / 14. * 1.2 + .4); w *= gap; sum += texture2D(uFrom, vAt + uStep * d).rgb * w; n += w; }
        gl_FragColor = vec4(sum / n, 1.); }`}),m=new Et(new $n(1,1),new Wt({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:{uShade:{value:A.texture},uDark:{value:.3},uTouch:{value:1},uTable:e.uTable,uInk:{value:new Fe("#1d3550")}},vertexShader:"uniform vec2 uTable; varying vec2 vAt, vOn; void main(){ vAt = uv; vec3 p = vec3(position.x * 2. * uTable.y + uTable.x, 0., -position.y * 2. * uTable.y); vOn = p.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_Position.z = gl_Position.w * .9999; }",fragmentShader:`uniform sampler2D uShade; uniform float uDark, uTouch; uniform vec3 uInk; varying vec2 vAt, vOn;
      void main(){ vec3 s = texture2D(uShade, vAt).rgb; float d = length(vOn - vec2(.04, -.02)), near = exp(-pow(d / .92, 4.)) * uTouch, wide = exp(-pow(d / 1.7, 2.)) * uTouch;
        float a = clamp(s.r + s.g * .92 + s.b * .80, 0., 1.) * .82 + near * 1.5 + wide * .16; vec2 e = smoothstep(vec2(0.), vec2(.06), vAt) * smoothstep(vec2(0.), vec2(.06), 1. - vAt); gl_FragColor = vec4(uInk, uDark * a * e.x * e.y);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        // A grain far too fine to see keeps the soft edge from breaking up into rings. It is just as large as the smallest step a
        // colour can take, so it does its work out to the very end of the shadow and leaves the ground beyond it clean.
        gl_FragColor.rgb *= gl_FragColor.a;
        gl_FragColor += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 256.;
      }`}));m.frustumCulled=!1,m.renderOrder=-1,d.material=c;let g=(w,p,f)=>{let y=[],B=i.getRenderTarget();w.traverse(C=>{if(C.isMesh){let M=p(C);y.push([C,C.visible,C.material]),C.visible=C.visible&&!!M,C.material=M||null}}),i.setRenderTarget(a);let E=f();return i.setRenderTarget(B),y.forEach(([C,M,u])=>{C.visible=M,C.material=u}),E};return{floor:m,draw(w,p){g(w,y=>y.userData.table,()=>{i.clear(),i.render(w,p)});let f=i.getRenderTarget();c.uniforms.uFrom.value=a.texture,c.uniforms.uStep.value.set(1,0),i.setRenderTarget(o),i.render(h,l),c.uniforms.uFrom.value=o.texture,c.uniforms.uStep.value.set(0,1),i.setRenderTarget(A),i.render(h,l),i.setRenderTarget(f)},prepare(w,p){return[g(w,f=>f.userData.table,()=>i.compileAsync(w,p)),g(w,f=>f.customDepthMaterial,()=>i.compileAsync(w,p)),g(h,()=>c,()=>i.compileAsync(h,l))]}}}var ig=i=>new Promise(e=>{let t=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);i.flush();let n=()=>{(i.isContextLost()?i.WAIT_FAILED:i.clientWaitSync(t,0,0))===i.TIMEOUT_EXPIRED?setTimeout(n,8):(i.deleteSync(t),e())};n()});function sg({canvas:i,low:e=!1,look:t=null,onFail:n}={}){let s;try{s=new Va({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(me){return n&&n(me),null}s.outputColorSpace=Nt,s.toneMapping=Ds,s.toneMappingExposure=1.04,s.shadowMap.enabled=!0,s.shadowMap.type=xi,s.shadowMap.autoUpdate=!1,s.setClearColor(0,0);let r=new pi;r.environment=Uc(s),i.addEventListener("webglcontextrestored",()=>{r.environment=Uc(s),F[0]=-1});let a=new Ht(26,1,.1,60),o=new Xi("#fff4e6",2.15),A=Xa;o.castShadow=!0,o.shadow.mapSize.set(e?1024:2048,e?1024:2048),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=.03;let l=new Xi("#bfe0ff",1.1);l.position.set(5,3,-5),r.add(o,o.target,l,new Is("#cfdcea",.35));let d=zm(),h=EA(7),c=Om();d.uSun.value.set(A.x/A.y,A.z/A.y);let m=new Sn;r.add(m),c.pose(2.2);let g=yA(1040,4,Qc(t&&t.plaid||Nc),{aniso:8}),w=Km(e,c,d,t,h,g),p=Zm(e,c),f=eg(c,d,e),y=$m(e,d,g),B=tg(e);m.add(w,p,f,y),r.add(B);let E=ng(s,d,[w,f,y],e);r.add(E.floor);let C={pour:1,gather:1,wrap:1,cover:1,tie:1,warm:0,turn:0,lean:0,y:0,scale:1,shadow:1,steam:1,mist:0,across:0,down:0,camHeight:2.5,camDistance:11.2,lookY:1.45},M={},u={w:1,h:1},S=new Float32Array(22),F=new Float32Array(22).fill(-1),T=new Fe,D={v:0,x:0,target:0},_={x:0,y:0,tx:0,ty:0},I=0,U=1,O=1,Y=!0;function G(me,be,Be=Math.min(window.devicePixelRatio||1,e?1.5:2)){U=Be,s.setPixelRatio(Be*O),s.setSize(me,be,!1),u.w=me,u.h=be,a.aspect=me/be,a.updateProjectionMatrix()}function Q(me,be,Be=!1){let ae=C;if(ae.gather!==M.gather||ae.tie!==M.tie||ae.wrap!==M.wrap){let $e=it(.86,1,ae.gather);c.pose(ae.gather<1&&!$e?ae.gather:ae.gather+$e*(it(0,.405,ae.wrap)+.2*ae.tie*it(.4,.6,ae.wrap)))}let tt=Math.atan((1+2*ae.down)*Math.tan(a.fov*Math.PI/360))-Math.atan(ae.camHeight/ae.camDistance),It=Math.max(4.4,(ae.lookY+ae.camHeight+ae.camDistance*Math.tan(tt)-ae.y)/ae.scale+.35);(ae.gather!==M.gather||ae.pour!==M.pour||It!==M.sky&&ae.pour>0&&ae.pour<1)&&(p.userData.shape(ae.pour,ae.gather,It),w.userData.heap.value=.55*it(.02,.3,ae.pour)*(1-it(.3,.8,ae.gather)),w.userData.dull.value=it(.02,.22,ae.gather)*(1-it(.55,.95,ae.gather))),ae.tie!==M.tie&&f.userData.shape(ae.tie),ae.wrap!==M.wrap&&y.userData.shape(ae.wrap),ae.cover!==M.cover&&w.userData.cover(ae.cover),Object.assign(M,{gather:ae.gather,pour:ae.pour,tie:ae.tie,wrap:ae.wrap,cover:ae.cover,sky:It});let Ze=Math.min(be,1/30);D.v+=((D.target-D.x)*210-D.v*17)*Ze,D.x+=D.v*Ze,_.x+=(_.tx-_.x)*(1-Math.exp(-Ze*5)),_.y+=(_.ty-_.y)*(1-Math.exp(-Ze*5)),I+=((D.target?1:0)-I)*(1-Math.exp(-Ze*(D.target?7:1.1))),d.uPress.value=D.x*it(.6,1,ae.gather),m.scale.setScalar(ae.scale),m.position.set(0,ae.y,0),m.rotation.set(_.y*.05,ae.turn*st+_.x*.22,ae.lean+_.x*-.035),w.material.emissive.set("#ff3b1d"),w.material.emissiveIntensity=ae.warm*(.075+.03*Math.sin(me*1.7))+I*.06;let vt=pt(5,2.35,it(.5,1,ae.gather))*ae.scale,gt=pt(.4,1.55,it(.4,1,ae.gather))*ae.scale+ae.y;if(o.target.position.set(0,gt,0),o.position.copy(A).add(o.target.position),vt!==M.reach&&(Object.assign(o.shadow.camera,{left:-vt,right:vt,top:vt,bottom:-vt,near:.5,far:18}),o.shadow.camera.updateProjectionMatrix(),M.reach=vt),d.uTable.value.set(1*ae.scale,pt(6.6,4.4,it(.5,1,ae.gather))*ae.scale),E.floor.material.uniforms.uDark.value=.3*ae.shadow,E.floor.material.uniforms.uTouch.value=qt((ae.gather-.7)/.3,0,1),B.material.uniforms.uTime.value=me,B.material.uniforms.uHeat.value=qt((ae.warm*.8+I*.4)*ae.steam,0,1),B.material.uniforms.uWind.value=_.x,B.material.uniforms.uMist.value=ae.mist,B.visible=B.material.uniforms.uHeat.value>.01,B.position.set(0,ae.y+(Xs-.35)*ae.scale,0),B.scale.setScalar(ae.scale),a.position.set(Math.sin(Js)*ae.camDistance,ae.camHeight+ae.lookY,Math.cos(Js)*ae.camDistance),a.lookAt(0,ae.lookY,0),a.setViewOffset(u.w,u.h,-ae.across*u.w,-ae.down*u.h,u.w,u.h),E.floor.visible=ae.shadow>.003,Be)return;m.updateMatrixWorld(!0),S.set(m.matrixWorld.elements),S.set([ae.gather,ae.pour,ae.tie,ae.wrap,d.uPress.value,ae.cover],16);let Mt=!1;for(let $e=0;$e<S.length;$e++)Math.abs(S[$e]-F[$e])>1e-5&&(Mt=!0);Mt&&(F.set(S),Y=!0),Y&&E.floor.visible&&(E.draw(r,a),Y=!1),Mt&&(s.shadowMap.needsUpdate=!0),s.render(r,a)}let P={skip:40,n:0,slow:0,sum:0,late:0,good:0,wait:3,trial:!1,before:0,from:1,steps:0,usual:0},J=.78,re=me=>{O=me>.97?1:me,G(u.w,u.h,U)},Ae=()=>{let me=O*J;return me<.45||me*U<.75?!1:(re(me),!0)};function Ee(me){if(me<=0||me>.25){P.n=P.slow=P.sum=0;return}if(P.skip>0){P.skip--;return}P.n++,P.sum+=me,me>Math.max(.026,P.usual*1.25)&&P.slow++;let be=P.trial?16:30;if(P.n<be)return;let Be=P.sum/P.n,ae=P.slow>be*.55,tt=P.slow<be*.15;if(P.n=P.slow=P.sum=0,P.usual&&Be<P.usual*.8&&(P.usual=0),!ae){P.late=P.before=0,P.good=tt?P.good+1:0,P.trial?P.good>2&&(P.trial=!1,P.good=0):O<1?P.good>=P.wait&&(P.trial=!0,P.good=0,re(O/J)):P.good>40&&(P.wait=Math.max(3,P.wait/2),P.good=0);return}if(P.good=0,P.trial){P.trial=!1,P.wait=Math.min(96,P.wait*2),re(O*J);return}++P.late<2&&!P.before||((!P.before||Be<P.before*.93)&&(P.before=Be,P.from=O,P.steps=0,P.wait=Math.min(96,P.wait*1.5)),(P.steps++>1||!Ae())&&(P.usual=Be,P.before=P.late=0,O!==P.from&&re(P.from)))}let X=setTimeout(function me(){X=c.more()?setTimeout(me,40):0},400),q=0,te=0,le=0,ee=[{pour:1,gather:0,wrap:0,cover:0,tie:0},{pour:1,gather:1,wrap:1,cover:1,tie:1,warm:1,steam:1,shadow:1,y:0}],Te=(me,be)=>{let Be={...C};Object.assign(C,me),be(),Object.assign(C,Be)};async function Je(){let me=null;Te(ee[1],()=>{Q(le,0,!0),me=Promise.all([s.compileAsync(r,a),...E.prepare(r,a)])}),await me,s.setScissorTest(!0),s.setScissor(0,0,1,1),ee.forEach(be=>Te(be,()=>Q(le,0))),s.setScissorTest(!1),Q(le,0),await ig(s.getContext())}let Ie=me=>{q=requestAnimationFrame(Ie);let be=te?(me-te)/1e3:0;te=me,le+=Math.min(be,.1),Ee(be),Q(le,be)};return{state:C,resize:G,renderer:s,warm:Je,render:(me=le)=>Q(me,1/60),start(){q||(te=0,P.skip=Math.max(P.skip,12),q=requestAnimationFrame(Ie))},stop(){cancelAnimationFrame(q),q=0},get running(){return!!q},get quality(){return O},press(me){D.target=me?1:0},bump(me){D.v+=me},ink(me,be=me,Be=0){E.floor.material.uniforms.uInk.value.set(me).lerp(T.set(be),Be)},point(me,be){_.tx=qt(me,-1,1),_.ty=qt(be,-1,1)},dispose(){cancelAnimationFrame(q),clearTimeout(X),s.dispose()}}}return Zc(rg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
