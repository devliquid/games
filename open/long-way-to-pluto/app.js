(()=>{var Bm=Object.defineProperty;var zm=(n,e)=>{for(var t in e)Bm(n,t,{get:e[t],enumerable:!0})};var ef=0,Yh=1,tf=2;var Vs=1,nf=2,Nr=3,Ii=0,hn=1,un=2,ji=0,bs=1,$n=2,Jh=3,Zh=4,sf=5;var Ws=100,rf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,df=203,$h=204,Kh=205,ff=206,pf=207,mf=208,gf=209,yf=210,xf=211,vf=212,_f=213,Mf=214,il=0,sl=1,rl=2,_r=3,al=4,ol=5,ll=6,cl=7,Gl=0,Sf=1,bf=2,Pi=0,Qh=1,jh=2,eu=3,tu=4,nu=5,iu=6,su=7;var ru=300,Xs=301,Dr=302,Vl=303,Wl=304,Mr=1e3,Yn=1001,hl=1002,rn=1003,wf=1004;var Ja=1005;var cn=1006,Xl=1007;var hi=1008;var Un=1009,au=1010,ou=1011,Ur=1012,ql=1013,ui=1014,Kn=1015,di=1016,Yl=1017,Jl=1018,qs=1020,lu=35902,cu=35899,hu=1021,uu=1022,fi=1023,Ki=1026,es=1027,Zl=1028,$l=1029,ws=1030,Kl=1031;var Ql=1033,Za=33776,$a=33777,Ka=33778,Qa=33779,jl=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,ja=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,yc=37816,xc=37817,vc=37818,_c=37819,Mc=37820,Sc=37821,bc=36492,wc=36494,Tc=36495,Ec=36283,Ac=36284,eo=36285,Rc=36286;var pa=2300,ul=2301,el=2302,Dh=2303,Uh=2400,Fh=2401,Oh=2402;var Tf=3200;var to=0,Ef=1,ts="",vn="srgb",ma="srgb-linear",ga="linear",St="srgb";var tl=7680;var Af=519,Rf=512,Cf=513,If=514,du=515,Pf=516,Lf=517,fu=518,pu=519,Nf=35044;var mu="300 es",Jn=2e3,Sr=2001;function Hm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Df(){let n=br("canvas");return n.style.display="block",n}var gd={},wr=null;function gu(...n){let e="THREE."+n.shift();wr?wr("log",e,...n):console.log(e,...n)}function Uf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Uf(n);let e="THREE."+n.shift();if(wr)wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=Uf(n);let e="THREE."+n.shift();if(wr)wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ua(...n){let e=n.join(" ");e in gd||(gd[e]=!0,je(...n))}function Ff(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Of={[il]:il,[rl]:ll,[al]:al,[_r]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:_r},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lh=Math.PI/180,dl=180/Math.PI;function Fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Vm(n,e){return(n%e+e)%e}function ch(n,e,t){return(1-t)*n+t*e}function kf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(n,e){if(e.constructor===Float32Array)return n;let t=yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Xm(n,e){if(e.constructor===Float32Array)return n;let t=yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(p!==y||l!==d||c!==f||h!==g){let u=l*d+c*f+h*g+p*y;u<0&&(d=-d,f=-f,g=-g,y=-y,u=-u);let m=1-o;if(u<.9995){let _=Math.acos(u),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,p=p*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,p=p*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*f-c*d,e[t+1]=l*g+h*d+c*p-o*f,e[t+2]=c*g+h*f+o*d-l*p,e[t+3]=h*g-o*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"YZX":this._x=d*h*p+c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p-d*f*g;break;case"XZY":this._x=d*h*p-c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p+d*f*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hh.copy(this).projectOnVector(e),this.sub(hh)}reflect(e){return this.sub(hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new L,yd=new qt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],f=i[5],g=i[8],y=s[0],u=s[3],m=s[6],_=s[1],w=s[4],v=s[7],T=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+l*T,r[3]=a*u+o*w+l*E,r[6]=a*m+o*v+l*x,r[1]=c*y+h*_+p*T,r[4]=c*u+h*w+p*E,r[7]=c*m+h*v+p*x,r[2]=d*y+f*_+g*T,r[5]=d*u+f*w+g*E,r[8]=d*m+f*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*p+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=p*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(e,t)),this}rotate(e){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uh=new tt,xd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let n={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ma]:{primaries:e,whitePoint:i,transfer:ga,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var yt=qm();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sr===void 0&&(sr=br("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dh(s[a].image)):r.push(dh(s[a]))}else r=dh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Jm=0,fh=new L,An=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=cn,a=hi,o=fi,l=Un,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Fr(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ru;An.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],g=l[9],y=l[2],u=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(g+u)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(f+1)/2,T=(m+1)/2,E=(h+d)/4,x=(p+y)/4,S=(g+u)/4;return w>v&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=x/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((u-g)*(u-g)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(u-g)/_,this.y=(p-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,p,d,f,g,y,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,d,f,g,y,u)}set(e,t,i,s,r,a,o,l,c,h,p,d,f,g,y,u){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*p,g=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,g=c*h,y=c*p;t[0]=d+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,g=c*h,y=c*p;t[0]=d-y*o,t[4]=-a*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*p,g=o*h,y=o*p;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*p,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-d*p,t[8]=g*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+g,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+y,t[5]=a*h,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,$m)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(i,zn),ls.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(i,zn)),ls.normalize(),Ao.crossVectors(zn,ls),s[0]=ls.x,s[4]=Ao.x,s[8]=zn.x,s[1]=ls.y,s[5]=Ao.y,s[9]=zn.y,s[2]=ls.z,s[6]=Ao.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],f=i[13],g=i[2],y=i[6],u=i[10],m=i[14],_=i[3],w=i[7],v=i[11],T=i[15],E=s[0],x=s[4],S=s[8],D=s[12],C=s[1],U=s[5],O=s[9],ee=s[13],P=s[2],Y=s[6],Q=s[10],X=s[14],pe=s[3],j=s[7],de=s[11],ge=s[15];return r[0]=a*E+o*C+l*P+c*pe,r[4]=a*x+o*U+l*Y+c*j,r[8]=a*S+o*O+l*Q+c*de,r[12]=a*D+o*ee+l*X+c*ge,r[1]=h*E+p*C+d*P+f*pe,r[5]=h*x+p*U+d*Y+f*j,r[9]=h*S+p*O+d*Q+f*de,r[13]=h*D+p*ee+d*X+f*ge,r[2]=g*E+y*C+u*P+m*pe,r[6]=g*x+y*U+u*Y+m*j,r[10]=g*S+y*O+u*Q+m*de,r[14]=g*D+y*ee+u*X+m*ge,r[3]=_*E+w*C+v*P+T*pe,r[7]=_*x+w*U+v*Y+T*j,r[11]=_*S+w*O+v*Q+T*de,r[15]=_*D+w*ee+v*X+T*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],f=e[14],g=e[3],y=e[7],u=e[11],m=e[15],_=l*f-c*d,w=o*f-c*p,v=o*d-l*p,T=a*f-c*h,E=a*d-l*h,x=a*p-o*h;return t*(y*_-u*w+m*v)-i*(g*_-u*T+m*E)+s*(g*w-y*T+m*x)-r*(g*v-y*E+u*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],f=e[11],g=e[12],y=e[13],u=e[14],m=e[15],_=t*o-i*a,w=t*l-s*a,v=t*c-r*a,T=i*l-s*o,E=i*c-r*o,x=s*c-r*l,S=h*y-p*g,D=h*u-d*g,C=h*m-f*g,U=p*u-d*y,O=p*m-f*y,ee=d*m-f*u,P=_*ee-w*O+v*U+T*C-E*D+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/P;return e[0]=(o*ee-l*O+c*U)*Y,e[1]=(s*O-i*ee-r*U)*Y,e[2]=(y*x-u*E+m*T)*Y,e[3]=(d*E-p*x-f*T)*Y,e[4]=(l*C-a*ee-c*D)*Y,e[5]=(t*ee-s*C+r*D)*Y,e[6]=(u*v-g*x-m*w)*Y,e[7]=(h*x-d*v+f*w)*Y,e[8]=(a*O-o*C+c*S)*Y,e[9]=(i*C-t*O-r*S)*Y,e[10]=(g*E-y*v+m*_)*Y,e[11]=(p*v-h*E-f*_)*Y,e[12]=(o*D-a*U-l*S)*Y,e[13]=(t*U-i*D+s*S)*Y,e[14]=(y*w-g*T-u*_)*Y,e[15]=(h*T-p*w+d*_)*Y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,f=r*h,g=r*p,y=a*h,u=a*p,m=o*p,_=l*c,w=l*h,v=l*p,T=i.x,E=i.y,x=i.z;return s[0]=(1-(y+m))*T,s[1]=(f+v)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+m))*E,s[6]=(u+_)*E,s[7]=0,s[8]=(g+w)*x,s[9]=(u-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,h=1/o,p=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=p,si.elements[9]*=p,si.elements[10]*=p,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Sr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Jn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Sr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rr=new L,si=new xt,Zm=new L(0,0,0),$m=new L(1,1,1),ls=new L,Ao=new L,zn=new L,_d=new xt,Md=new qt,an=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Km=0,Sd=new L,ar=new qt,Xi=new xt,Ro=new L,ia=new L,Qm=new L,jm=new qt,bd=new L(1,0,0),wd=new L(0,1,0),Td=new L(0,0,1),Ed={type:"added"},e0={type:"removed"},or={type:"childadded",child:null},ph={type:"childremoved",child:null},Yt=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new an,i=new qt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new tt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ro.copy(e):Ro.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ia,Ro,this.up):Xi.lookAt(Ro,ia,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Xi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),or.child=e,this.dispatchEvent(or),or.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new L(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let u=t.getJointPose(y,i),m=this._getHandJoint(c,y);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Co={h:0,s:0,l:0};function mh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Vm(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mh(a,r,e+1/3),this.g=mh(a,r,e),this.b=mh(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=Bf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return yt.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=vn){yt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Co);let i=ch(cs.h,Co.h,t),s=ch(cs.s,Co.s,t),r=ch(cs.l,Co.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Qe;Qe.NAMES=Bf;var va=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Dn=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new L,qi=new L,gh=new L,Yi=new L,lr=new L,cr=new L,Ad=new L,yh=new L,xh=new L,vh=new L,_h=new Tt,Mh=new Tt,Sh=new Tt,fs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),qi.subVectors(i,t),gh.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(qi),l=ri.dot(gh),c=qi.dot(qi),h=qi.dot(gh),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _h.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),qi.subVectors(e,t),ri.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ri.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,i),cr.subVectors(r,i),yh.subVectors(e,i);let l=lr.dot(yh),c=cr.dot(yh);if(l<=0&&c<=0)return t.copy(i);xh.subVectors(e,s);let h=lr.dot(xh),p=cr.dot(xh);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(lr,a);vh.subVectors(e,r);let f=lr.dot(vh),g=cr.dot(vh);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(cr,o);let u=h*g-f*p;if(u<=0&&p-h>=0&&f-g>=0)return Ad.subVectors(r,s),o=(p-h)/(p-h+(f-g)),t.copy(s).addScaledVector(Ad,o);let m=1/(u+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(lr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Po.subVectors(this.max,sa),hr.subVectors(e.a,sa),ur.subVectors(e.b,sa),dr.subVectors(e.c,sa),hs.subVectors(ur,hr),us.subVectors(dr,ur),Ds.subVectors(hr,dr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ds.z,Ds.y,hs.z,0,-hs.x,us.z,0,-us.x,Ds.z,0,-Ds.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ds.y,Ds.x,0];return!bh(t,hr,ur,dr,Po)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,hr,ur,dr,Po))?!1:(Lo.crossVectors(hs,us),t=[Lo.x,Lo.y,Lo.z],bh(t,hr,ur,dr,Po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],ai=new L,Io=new Ai,hr=new L,ur=new L,dr=new L,hs=new L,us=new L,Ds=new L,sa=new L,Po=new L,Lo=new L,Us=new L;function bh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Us.fromArray(n,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xt=new L,No=new Te,n0=0,Gt=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nf,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xm(e,this.array)}};var _a=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ma=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},i0=new Ai,ra=new L,wh=new L,Ri=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):i0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ra,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(wh)),this.expandByPoint(ra.copy(e.center).sub(wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s0=0,qn=new xt,Th=new Yt,fr=new L,Hn=new Ai,aa=new Ai,sn=new L,bt=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hm(e)?Ma:_a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Hn.min,aa.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,aa.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(aa.min),Hn.expandByPoint(aa.max))}Hn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(e,c),sn.add(fr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new L,l[D]=new L;let h=new L,p=new L,d=new L,f=new Te,g=new Te,y=new Te,u=new L,m=new L;function _(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),p.sub(h),d.sub(h),g.sub(f),y.sub(f);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(u.copy(p).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(O),o[D].add(u),o[C].add(u),o[U].add(u),l[D].add(m),l[C].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,C=w.length;D<C;++D){let U=w[D],O=U.start,ee=U.count;for(let P=O,Y=O+ee;P<Y;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new L,T=new L,E=new L,x=new L;function S(D){E.fromBufferAttribute(s,D),x.copy(E);let C=o[D];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(x,C);let O=T.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,O)}for(let D=0,C=i.count;D<C;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,p=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),u=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,u=l.length;y<u;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Gt(d,h,p)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eh=new L,r0=new L,a0=new tt,oi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eh.subVectors(i,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a0.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o0=0,li=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=bs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Kh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new L,Ah=new L,Do=new L,Uo=new L,Ar=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ah.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),Uo.copy(this.origin).sub(Ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Do),o=Uo.dot(this.direction),l=-Uo.dot(Do),c=Uo.lengthSq(),h=Math.abs(1-a*a),p,d,f,g;if(h>0)if(p=a*l-o,d=a*o-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let y=1/h;p*=y,d*=y,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ah).addScaledVector(Do,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,u=t.z-a.z,m=i.x-a.x,_=i.y-a.y,w=i.z-a.z,v=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,S,D,C,U,O,ee,P,Y,Q,X,pe;if(v>=T&&v>=E?(D=l,O=p,Y=g,pe=m,l>=0?(x=c,S=h,C=d,U=f,ee=y,P=u,Q=_,X=w):(x=h,S=c,C=f,U=d,ee=u,P=y,Q=w,X=_)):T>=E?(D=c,O=d,Y=y,pe=_,c>=0?(x=h,S=l,C=f,U=p,ee=u,P=g,Q=w,X=m):(x=l,S=h,C=p,U=f,ee=g,P=u,Q=m,X=w)):(D=h,O=f,Y=u,pe=w,h>=0?(x=l,S=c,C=p,U=d,ee=g,P=y,Q=m,X=_):(x=c,S=l,C=d,U=p,ee=y,P=g,Q=_,X=m)),D===0)return null;let j=x/D,de=S/D,ge=1/D,De=C-j*O,_e=U-de*O,G=ee-j*Y,z=P-de*Y,fe=Q-j*pe,Se=X-de*pe,ve=fe*z-Se*G,ce=De*Se-_e*fe,Pe=G*_e-z*De;if(s){if(ve<0||ce<0||Pe<0)return null}else if((ve<0||ce<0||Pe<0)&&(ve>0||ce>0||Pe>0))return null;let Ae=ve+ce+Pe;if(Ae===0)return null;let ze=ge*(ve*O+ce*Y+Pe*pe);return(Ae>0?ze<0:ze>0)?null:this.at(ze/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gl=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new xt,Fs=new Ar,Fo=new Ri,Cd=new L,Oo=new L,ko=new L,Bo=new L,Rh=new L,zo=new L,Id=new L,Ho=new L,nt=class extends Yt{constructor(e=new bt,t=new gl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Rh.fromBufferAttribute(p,e),a?zo.addScaledVector(Rh,h):zo.addScaledVector(Rh.sub(t),h))}t.add(zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(Fo.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Fo,Cd)===null||Fs.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let u=d[g],m=a[u.materialIndex],_=Math.max(u.start,f.start),w=Math.min(o.count,Math.min(u.start+u.count,f.start+f.count));for(let v=_,T=w;v<T;v+=3){let E=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=Go(this,m,e,i,c,h,p,E,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let u=g,m=y;u<m;u+=3){let _=o.getX(u),w=o.getX(u+1),v=o.getX(u+2);s=Go(this,a,e,i,c,h,p,_,w,v),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let u=d[g],m=a[u.materialIndex],_=Math.max(u.start,f.start),w=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let v=_,T=w;v<T;v+=3){let E=v,x=v+1,S=v+2;s=Go(this,m,e,i,c,h,p,E,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let u=g,m=y;u<m;u+=3){let _=u,w=u+1,v=u+2;s=Go(this,a,e,i,c,h,p,_,w,v),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function l0(n,e,t,i,s,r,a,o){let l;if(e.side===hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:n}}function Go(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Oo),n.getVertexPosition(l,ko),n.getVertexPosition(c,Bo);let h=l0(n,e,t,i,Oo,ko,Bo,Id);if(h){let p=new L;fs.getBarycoord(Id,Oo,ko,Bo,p),s&&(h.uv=fs.getInterpolatedAttribute(s,o,l,c,p,new Te)),r&&(h.uv1=fs.getInterpolatedAttribute(r,o,l,c,p,new Te)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,p,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};fs.getNormal(Oo,ko,Bo,d.normal),h.face=d,h.barycoord=p}return h}var ps=class extends An{constructor(e=null,t=1,i=1,s,r,a,o,l,c=rn,h=rn,p,d){super(null,a,o,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends Gt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new xt,Pd=new xt,Vo=[],Ld=new Ai,c0=new xt,oa=new nt,la=new Ri,ks=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),Ld.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),la.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Pd.multiplyMatrices(i,pr),oa.matrixWorld=Pd,oa.raycast(e,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,Zl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new Ri,h0=new Te(.5,.5),Wo=new L,ms=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],g=r[8],y=r[9],u=r[10],m=r[11],_=r[12],w=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-g,T-_).normalize(),s[1].setComponents(c+a,f+h,m+g,T+_).normalize(),s[2].setComponents(c+o,f+p,m+y,T+w).normalize(),s[3].setComponents(c-o,f-p,m-y,T-w).normalize(),i)s[4].setComponents(l,d,u,v).normalize(),s[5].setComponents(c-l,f-d,m-u,T-v).normalize();else if(s[4].setComponents(c-l,f-d,m-u,T-v).normalize(),t===Jn)s[5].setComponents(c+l,f+d,m+u,T+v).normalize();else if(t===Sr)s[5].setComponents(l,d,u,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=h0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Wo.x=s.normal.x>0?e.max.x:e.min.x,Wo.y=s.normal.y>0?e.max.y:e.min.y,Wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new xt,yl=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ms),i[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Zn=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new L,vl=new L,Dd=new xt,ca=new Ar,Xo=new Ri,Ch=new L,Ud=new L,Bs=class extends Yt{constructor(e=new bt,t=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)xl.fromBufferAttribute(t,s-1),vl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=xl.distanceTo(vl);e.setAttribute("lineDistance",new ot(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;Dd.copy(s).invert(),ca.copy(e.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,u=g-1;y<u;y+=c){let m=h.getX(y),_=h.getX(y+1),w=qo(this,e,ca,l,m,_,y);w&&t.push(w)}if(this.isLineLoop){let y=h.getX(g-1),u=h.getX(f),m=qo(this,e,ca,l,y,u,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,u=g-1;y<u;y+=c){let m=qo(this,e,ca,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=qo(this,e,ca,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),vl.fromBufferAttribute(o,r),t.distanceSqToSegment(xl,vl,Ch,Ud)>i)return;Ch.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:Ud.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Fd=new L,Od=new L,ba=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Od.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fd.distanceTo(Od);e.setAttribute("lineDistance",new ot(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gs=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_l=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kd=new xt,kh=new Ar,Yo=new Ri,Jo=new L,wa=class extends Yt{constructor(e=new bt,t=new _l){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;kd.copy(s).invert(),kh.copy(e.ray).applyMatrix4(kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let u=c.getX(g);Jo.fromBufferAttribute(p,u),Bd(Jo,u,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let g=d,y=f;g<y;g++)Jo.fromBufferAttribute(p,g),Bd(Jo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bd(n,e,t,i,s,r,a){let o=kh.distanceSqToPoint(n);if(o<t){let l=new L;kh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ta=class extends An{constructor(e=[],t=Xs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qi=class extends An{constructor(e,t,i=ui,s,r,a,o=rn,l=rn,c,h=Ki,p=1){if(h!==Ki&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends Qi{constructor(e,t=ui,i=Xs,s,r,a=rn,o=rn,l,c=Ki){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Aa=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vt=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function g(y,u,m,_,w,v,T,E,x,S,D){let C=v/x,U=T/S,O=v/2,ee=T/2,P=E/2,Y=x+1,Q=S+1,X=0,pe=0,j=new L;for(let de=0;de<Q;de++){let ge=de*U-ee;for(let De=0;De<Y;De++){let _e=De*C-O;j[y]=_e*_,j[u]=ge*w,j[m]=P,c.push(j.x,j.y,j.z),j[y]=0,j[u]=0,j[m]=E>0?1:-1,h.push(j.x,j.y,j.z),p.push(De/x),p.push(1-de/S),X+=1}}for(let de=0;de<S;de++)for(let ge=0;ge<x;ge++){let De=d+ge+Y*de,_e=d+ge+Y*(de+1),G=d+(ge+1)+Y*(de+1),z=d+(ge+1)+Y*de;l.push(De,_e,z),l.push(_e,G,z),pe+=6}o.addGroup(f,pe,D),f+=pe,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ra=class n extends bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=i+p/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],g=0,y=[],u=i/2,m=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function _(){let v=new L,T=new L,E=0,x=(t-e)/i;for(let S=0;S<=r;S++){let D=[],C=S/r,U=C*(t-e)+e;for(let O=0;O<=s;O++){let ee=O/s,P=ee*l+o,Y=Math.sin(P),Q=Math.cos(P);T.x=U*Y,T.y=-C*i+u,T.z=U*Q,p.push(T.x,T.y,T.z),v.set(Y,x,Q).normalize(),d.push(v.x,v.y,v.z),f.push(ee,1-C),D.push(g++)}y.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let C=y[D][S],U=y[D+1][S],O=y[D+1][S+1],ee=y[D][S+1];(e>0||D!==0)&&(h.push(C,U,ee),E+=3),(t>0||D!==r-1)&&(h.push(U,O,ee),E+=3)}c.addGroup(m,E,0),m+=E}function w(v){let T=g,E=new Te,x=new L,S=0,D=v===!0?e:t,C=v===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,u*C,0),d.push(0,C,0),f.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let P=O/s*l+o,Y=Math.cos(P),Q=Math.sin(P);x.x=D*Q,x.y=u*C,x.z=D*Y,p.push(x.x,x.y,x.z),d.push(0,C,0),E.x=Y*.5+.5,E.y=Q*.5*C+.5,f.push(E.x,E.y),g++}for(let O=0;O<s;O++){let ee=T+O,P=U+O;v===!0?h.push(P,P+1,ee):h.push(P+1,P,ee),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ml=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new L,v=new L,T=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],w),f(t[E+1],v),f(t[E+2],T),l(w,v,T,_)}function l(_,w,v,T){let E=T+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let D=_.clone().lerp(v,S/E),C=w.clone().lerp(v,S/E),U=E-S;for(let O=0;O<=U;O++)O===0&&S===E?x[S][O]=D:x[S][O]=D.clone().lerp(C,O/U)}for(let S=0;S<E;S++)for(let D=0;D<2*(E-S)-1;D++){let C=Math.floor(D/2);D%2===0?(d(x[S][C+1]),d(x[S+1][C]),d(x[S][C])):(d(x[S][C+1]),d(x[S+1][C+1]),d(x[S+1][C]))}}function c(_){let w=new L;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(_),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let _=new L;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let v=u(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(v,1-T)}g(),p()}function p(){for(let _=0;_<a.length;_+=6){let w=a[_+0],v=a[_+2],T=a[_+4],E=Math.max(w,v,T),x=Math.min(w,v,T);E>.9&&x<.1&&(w<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,w){let v=_*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function g(){let _=new L,w=new L,v=new L,T=new L,E=new Te,x=new Te,S=new Te;for(let D=0,C=0;D<r.length;D+=9,C+=6){_.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),E.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(_).add(w).add(v).divideScalar(3);let U=u(T);y(E,C+0,_,U),y(x,C+2,w,U),y(S,C+4,v,U)}}function y(_,w,v,T){T<0&&_.x===1&&(a[w]=_.x-1),v.x===0&&v.z===0&&(a[w]=T/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new xt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends Gn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sl=class extends Rr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var zd=new L,Hd=new L,Ih=new xu,Ph=new xu,Lh=new xu,bl=class extends Gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hd.subVectors(s[0],s[1]).add(s[0]),c=Hd);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(d),f),u=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),u<1e-4&&(u=y),Ih.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,g,y,u),Ph.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,g,y,u),Lh.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,g,y,u)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Ph.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),Lh.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return i.set(Ih.calc(l),Ph.calc(l),Lh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function u0(n,e){let t=1-n;return t*t*e}function d0(n,e){return 2*(1-n)*n*e}function f0(n,e){return n*n*e}function da(n,e,t,i){return u0(n,e)+d0(n,t)+f0(n,i)}function p0(n,e){let t=1-n;return t*t*t*e}function m0(n,e){let t=1-n;return 3*t*t*n*e}function g0(n,e){return 3*(1-n)*n*n*e}function y0(n,e){return n*n*n*e}function fa(n,e,t,i,s){return p0(n,e)+m0(n,t)+g0(n,i)+y0(n,s)}var Ca=class extends Gn{constructor(e=new Te,t=new Te,i=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(e,s.x,r.x,a.x,o.x),fa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends Gn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(e,s.x,r.x,a.x,o.x),fa(e,s.y,r.y,a.y,o.y),fa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Gn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Gn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Gn{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(da(e,s.x,r.x,a.x),da(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Gn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(da(e,s.x,r.x,a.x),da(e,s.y,r.y,a.y),da(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Gd(o,l.x,c.x,h.x,p.x),Gd(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:bl,CubicBezierCurve:Ca,CubicBezierCurve3:wl,EllipseCurve:Rr,LineCurve:Ia,LineCurve3:Tl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:El,SplineCurve:La}),Al=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Na=class extends Al{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ia(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Pa(this.currentPoint.clone(),new Te(e,t),new Te(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ca(this.currentPoint.clone(),new Te(e,t),new Te(i,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new La(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Rr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class extends Na{constructor(e){super(e),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}};function x0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=zf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=b0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,p=l;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>p&&(p=g)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function zf(n,e,t,i,s){let r;if(s===D0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Vd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Vd(a/i|0,n[a],n[a+1],r);return r&&Cr(r,r.next)&&(Fa(r),r=r.next),r}function zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Cr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Da(n,e,t,i,s,r,a){if(!n)return;!a&&r&&R0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?_0(n,i,s,r):v0(n)){e.push(l.i,n.i,c.i),Fa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=M0(zs(n),e),Da(n,e,t,i,s,r,2)):a===2&&S0(n,e,t,i,s,r):Da(zs(n),e,t,i,s,r,1);break}}}function v0(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=f&&ha(s,o,r,l,a,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,p,d),y=Math.max(o,l,c),u=Math.max(h,p,d),m=zh(f,g,e,t,i),_=zh(y,u,e,t,i),w=n.prevZ,v=n.nextZ;for(;w&&w.z>=m&&v&&v.z<=_;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=u&&w!==s&&w!==a&&ha(o,h,l,p,c,d,w.x,w.y)&&Dt(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=y&&v.y>=g&&v.y<=u&&v!==s&&v!==a&&ha(o,h,l,p,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=u&&w!==s&&w!==a&&ha(o,h,l,p,c,d,w.x,w.y)&&Dt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=u&&v!==s&&v!==a&&ha(o,h,l,p,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function M0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Cr(i,s)&&Gf(i,t,t.next,s)&&Ua(i,s)&&Ua(s,i)&&(e.push(i.i,t.i,s.i),Fa(t),Fa(t.next),t=n=s),t=t.next}while(t!==n);return zs(t)}function S0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&P0(a,o)){let l=Vf(a,o);a=zs(a,a.next),l=zs(l,l.next),Da(a,e,t,i,s,r,0),Da(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function b0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=zf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(I0(c))}s.sort(w0);for(let r=0;r<s.length;r++)t=T0(s[r],t);return t}function w0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function T0(n,e){let t=E0(n,e);if(!t)return e;let i=Vf(t,n);return zs(i,i.next),zs(t,t.next)}function E0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Cr(n,t))return t;do{if(Cr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Hf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Ua(t,n)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&A0(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function A0(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function R0(n,e,t,i){let s=n;do s.z===0&&(s.z=zh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function zh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function I0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ha(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Hf(n,e,t,i,s,r,a,o)}function P0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!L0(n,e)&&(Ua(n,e)&&Ua(e,n)&&N0(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Cr(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cr(n,e){return n.x===e.x&&n.y===e.y}function Gf(n,e,t,i){let s=$o(Dt(n,e,t)),r=$o(Dt(n,e,i)),a=$o(Dt(t,i,n)),o=$o(Dt(t,i,e));return!!(s!==r&&a!==o||s===0&&Zo(n,t,e)||r===0&&Zo(n,i,e)||a===0&&Zo(t,n,i)||o===0&&Zo(t,e,i))}function Zo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $o(n){return n>0?1:n<0?-1:0}function L0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ua(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function N0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Vf(n,e){let t=Hh(n.i,n.x,n.y),i=Hh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vd(n,e,t,i){let s=Hh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gh=class{static triangulate(e,t,i=2){return x0(e,t,i)}},Ti=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Wd(e),Xd(i,e);let a=e.length;t.forEach(Wd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xd(i,t[l]);let o=Gh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Xd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Oa=class n extends bt{constructor(e=new ys([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:U0,w,v=!1,T,E,x,S;if(m){w=m.getSpacedPoints(h),v=!0,d=!1;let $=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,$),E=new L,x=new L,S=new L}d||(u=0,f=0,g=0,y=0);let D=o.extractPoints(c),C=D.shape,U=D.holes;if(!Ti.isClockWise(C)){C=C.reverse();for(let $=0,he=U.length;$<he;$++){let W=U[$];Ti.isClockWise(W)&&(U[$]=W.reverse())}}function ee($){let W=10000000000000001e-36,ae=$[0];for(let ue=1;ue<=$.length;ue++){let Re=ue%$.length,Me=$[Re],Le=Me.x-ae.x,Ie=Me.y-ae.y,be=Le*Le+Ie*Ie,I=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(ae.x),Math.abs(ae.y)),Ve=W*I*I;if(be<=Ve){$.splice(Re,1),ue--;continue}ae=Me}}ee(C),U.forEach(ee);let P=U.length,Y=C;for(let $=0;$<P;$++){let he=U[$];C=C.concat(he)}function Q($,he,W){return he||et("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(he,W)}let X=C.length;function pe($,he,W){let ae,ue,Re,Me=$.x-he.x,Le=$.y-he.y,Ie=W.x-$.x,be=W.y-$.y,I=Me*Me+Le*Le,Ve=Me*be-Le*Ie;if(Math.abs(Ve)>Number.EPSILON){let ke=Math.sqrt(I),it=Math.sqrt(Ie*Ie+be*be),we=he.x-Le/ke,ct=he.y+Me/ke,Ze=W.x-be/it,Ke=W.y+Ie/it,A=((Ze-we)*be-(Ke-ct)*Ie)/(Me*be-Le*Ie);ae=we+Me*A-$.x,ue=ct+Le*A-$.y;let M=ae*ae+ue*ue;if(M<=2)return new Te(ae,ue);Re=Math.sqrt(M/2)}else{let ke=!1;Me>Number.EPSILON?Ie>Number.EPSILON&&(ke=!0):Me<-Number.EPSILON?Ie<-Number.EPSILON&&(ke=!0):Math.sign(Le)===Math.sign(be)&&(ke=!0),ke?(ae=-Le,ue=Me,Re=Math.sqrt(I)):(ae=Me,ue=Le,Re=Math.sqrt(I/2))}return new Te(ae/Re,ue/Re)}let j=[];for(let $=0,he=Y.length,W=he-1,ae=$+1;$<he;$++,W++,ae++)W===he&&(W=0),ae===he&&(ae=0),j[$]=pe(Y[$],Y[W],Y[ae]);let de=[],ge,De=j.concat();for(let $=0,he=P;$<he;$++){let W=U[$];ge=[];for(let ae=0,ue=W.length,Re=ue-1,Me=ae+1;ae<ue;ae++,Re++,Me++)Re===ue&&(Re=0),Me===ue&&(Me=0),ge[ae]=pe(W[ae],W[Re],W[Me]);de.push(ge),De=De.concat(ge)}let _e;if(u===0)_e=Ti.triangulateShape(Y,U);else{let $=[],he=[];for(let W=0;W<u;W++){let ae=W/u,ue=f*Math.cos(ae*Math.PI/2),Re=g*Math.sin(ae*Math.PI/2)+y;for(let Me=0,Le=Y.length;Me<Le;Me++){let Ie=Q(Y[Me],j[Me],Re);ce(Ie.x,Ie.y,-ue),ae===0&&$.push(Ie)}for(let Me=0,Le=P;Me<Le;Me++){let Ie=U[Me];ge=de[Me];let be=[];for(let I=0,Ve=Ie.length;I<Ve;I++){let ke=Q(Ie[I],ge[I],Re);ce(ke.x,ke.y,-ue),ae===0&&be.push(ke)}ae===0&&he.push(be)}}_e=Ti.triangulateShape($,he)}let G=_e.length,z=g+y;for(let $=0;$<X;$++){let he=d?Q(C[$],De[$],z):C[$];v?(x.copy(T.normals[0]).multiplyScalar(he.x),E.copy(T.binormals[0]).multiplyScalar(he.y),S.copy(w[0]).add(x).add(E),ce(S.x,S.y,S.z)):ce(he.x,he.y,0)}for(let $=1;$<=h;$++)for(let he=0;he<X;he++){let W=d?Q(C[he],De[he],z):C[he];v?(x.copy(T.normals[$]).multiplyScalar(W.x),E.copy(T.binormals[$]).multiplyScalar(W.y),S.copy(w[$]).add(x).add(E),ce(S.x,S.y,S.z)):ce(W.x,W.y,p/h*$)}for(let $=u-1;$>=0;$--){let he=$/u,W=f*Math.cos(he*Math.PI/2),ae=g*Math.sin(he*Math.PI/2)+y;for(let ue=0,Re=Y.length;ue<Re;ue++){let Me=Q(Y[ue],j[ue],ae);ce(Me.x,Me.y,p+W)}for(let ue=0,Re=U.length;ue<Re;ue++){let Me=U[ue];ge=de[ue];for(let Le=0,Ie=Me.length;Le<Ie;Le++){let be=Q(Me[Le],ge[Le],ae);v?ce(be.x,be.y+w[h-1].y,w[h-1].x+W):ce(be.x,be.y,p+W)}}}fe(),Se();function fe(){let $=s.length/3;if(d){let he=0,W=X*he;for(let ae=0;ae<G;ae++){let ue=_e[ae];Pe(ue[2]+W,ue[1]+W,ue[0]+W)}he=h+u*2,W=X*he;for(let ae=0;ae<G;ae++){let ue=_e[ae];Pe(ue[0]+W,ue[1]+W,ue[2]+W)}}else{for(let he=0;he<G;he++){let W=_e[he];Pe(W[2],W[1],W[0])}for(let he=0;he<G;he++){let W=_e[he];Pe(W[0]+X*h,W[1]+X*h,W[2]+X*h)}}i.addGroup($,s.length/3-$,0)}function Se(){let $=s.length/3,he=0;ve(Y,he),he+=Y.length;for(let W=0,ae=U.length;W<ae;W++){let ue=U[W];ve(ue,he),he+=ue.length}i.addGroup($,s.length/3-$,1)}function ve($,he){let W=$.length;for(;--W>=0;){let ae=W,ue=W-1;ue<0&&(ue=$.length-1);for(let Re=0,Me=h+u*2;Re<Me;Re++){let Le=X*Re,Ie=X*(Re+1),be=he+ae+Le,I=he+ue+Le,Ve=he+ue+Ie,ke=he+ae+Ie;Ae(be,I,Ve,ke)}}}function ce($,he,W){l.push($),l.push(he),l.push(W)}function Pe($,he,W){ze($),ze(he),ze(W);let ae=s.length/3,ue=_.generateTopUV(i,s,ae-3,ae-2,ae-1);Xe(ue[0]),Xe(ue[1]),Xe(ue[2])}function Ae($,he,W,ae){ze($),ze(he),ze(ae),ze(he),ze(W),ze(ae);let ue=s.length/3,Re=_.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);Xe(Re[0]),Xe(Re[1]),Xe(Re[3]),Xe(Re[1]),Xe(Re[2]),Xe(Re[3])}function ze($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Xe($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return F0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bh[s.type]().fromJSON(s)),new n(i,e.options)}},U0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],u=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-p),new Te(d,1-g),new Te(y,1-m)]:[new Te(o,1-l),new Te(h,1-p),new Te(f,1-g),new Te(u,1-m)]}};function F0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hs=class n extends Ml{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ka=class n extends bt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new L,d=new Te,f=new L,g=new L,y=new L,u=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:u=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-u,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:u=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-u,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let _=0;_<=t;_++){let w=i+_*h*s,v=Math.sin(w),T=Math.cos(w);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*v,p.y=e[E].y,p.z=e[E].x*T,a.push(p.x,p.y,p.z),d.x=_/t,d.y=E/(e.length-1),o.push(d.x,d.y);let x=l[3*E+0]*v,S=l[3*E+1],D=l[3*E+0]*T;c.push(x,S,D)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let v=w+_*e.length,T=v,E=v+e.length,x=v+e.length+1,S=v+1;r.push(T,E,S),r.push(x,S,E)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ci=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,f=[],g=[],y=[],u=[];for(let m=0;m<h;m++){let _=m*d-a;for(let w=0;w<c;w++){let v=w*p-r;g.push(v,-_,0),y.push(0,0,1),u.push(w/o),u.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+c*m,v=_+c*(m+1),T=_+1+c*(m+1),E=_+1+c*m;f.push(w,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ba=class n extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/s,f=new L,g=new Te;for(let y=0;y<=s;y++){for(let u=0;u<=i;u++){let m=r+u/i*a;f.x=p*Math.cos(m),f.y=p*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}p+=d}for(let y=0;y<s;y++){let u=y*(i+1);for(let m=0;m<i;m++){let _=m+u,w=_,v=_+i+1,T=_+i+2,E=_+1;o.push(w,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},za=class n extends bt{constructor(e=new ys([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function c(h){let p=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let u=0,m=g.length;u<m;u++){let _=g[u];Ti.isClockWise(_)===!0&&(g[u]=_.reverse())}let y=Ti.triangulateShape(f,g);for(let u=0,m=g.length;u<m;u++){let _=g[u];f=f.concat(_)}for(let u=0,m=f.length;u<m;u++){let _=f[u];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let u=0,m=y.length;u<m;u++){let _=y[u],w=_[0]+p,v=_[1]+p,T=_[2]+p;i.push(w,v,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return O0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function O0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ci=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new L,d=new L,f=[],g=[],y=[],u=[];for(let m=0;m<=i;m++){let _=[],w=m/i,v=a+w*o,T=e*Math.cos(v),E=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let D=S/t,C=s+D*r;p.x=-E*Math.cos(C),p.y=T,p.z=E*Math.sin(C),g.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),u.push(D+x,1-w),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let w=h[m][_+1],v=h[m][_],T=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&f.push(w,v,E),(m!==i-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new L,f=new L,g=new L;for(let y=0;y<=i;y++){let u=a+y/i*o;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(u))*Math.cos(_),f.y=(e+t*Math.cos(u))*Math.sin(_),f.z=t*Math.sin(u),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),p.push(m/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let u=1;u<=s;u++){let m=(s+1)*y+u-1,_=(s+1)*(y-1)+u-1,w=(s+1)*(y-1)+u,v=(s+1)*y+u;l.push(m,_,v),l.push(_,w,v)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qd(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=Ys(n[t]);for(let s in i)e[s]=i[s]}return e}function qd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Wf={clone:Ys,merge:_n},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ha=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,o=2*t-i;break;case Oh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=e,l=2*i-t;break;case Oh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,u=y*g,m=-d*u+2*d*y-d*g,_=(1+d)*u+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*u+(1.5+f)*y+.5*g,v=f*u-f*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+w*a[l+T]+v*a[p+T];return r}},Ll=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},Nl=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends xs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(i-t)/(s-t),y=1-g;for(let u=0;u!==o;++u)r[u]=a[c+u]*y+a[l+u]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],u=a[l+g],m=f*d+g*2,_=p[m],w=p[m+1],v=e*d+g*2,T=h[v],E=h[v+1],x=G0(i,t,_,T,s);r[g]=Xf(x,y,w,E,u)}return r}};function Xf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function H0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function G0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Xf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=H0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ko(e.settings)&&(i.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ko(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ko(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,f=p+i;for(let g=0;g!==i;++g){let y=t[p+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Jd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ul;var vs=class extends Vn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=pa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Vn{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=pa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};kl.prototype.ValueTypeName="vector";var nl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Zd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Zd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Zd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new Bl,Ir=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new WeakMap,zl=class extends Ir{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=nl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=gr.get(a);p===void 0&&(p=[],gr.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=br("img");function l(){h(),t&&t(this);let p=gr.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onLoad&&f.onLoad(this)}gr.delete(this),r.manager.itemEnd(e)}function c(p){h(),s&&s(p),nl.remove(`image:${e}`);let d=gr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(p)}gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Va=class extends Ir{constructor(e){super(e)}load(e,t,i,s){let r=new An,a=new zl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Pr=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wa=class extends Pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nh=new xt,$d=new L,Kd=new L,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new L,jo=new qt,wi=new L,qa=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,jo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Qo,jo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new L,Qd=new Te,jd=new Te,Kt=class extends qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,jd),t.subVectors(jd,Qd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vh=class extends Xa{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Ya=class extends Pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wh=class extends Xa{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yr=-90,xr=1,Lr=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(yr,xr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(yr,xr,e,t);r.layers=this.layers,this.add(r);let a=new Kt(yr,xr,e,t);a.layers=this.layers,this.add(a);let o=new Kt(yr,xr,e,t);o.layers=this.layers,this.add(o);let l=new Kt(yr,xr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(yr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",V0=new RegExp("["+_u+"]","g"),Mu="[^"+_u+"]",W0="[^"+_u.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Mu),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Z0=new RegExp("^"+X0+q0+Y0+J0+"$"),$0=["material","materials","bones","map"],Xh=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(e){let t=Z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Xh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R1=new Float32Array(1);var qh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Su(n,e,t,i){let s=K0(i);switch(t){case hu:return n*e;case Zl:return n*e/s.components*s.byteLength;case $l:return n*e/s.components*s.byteLength;case ws:return n*e*2/s.components*s.byteLength;case Kl:return n*e*2/s.components*s.byteLength;case uu:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case Ql:return n*e*4/s.components*s.byteLength;case Za:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(n,16)*Math.max(e,8)/4;case jl:case tc:return Math.max(n,8)*Math.max(e,8)/2;case ic:case sc:case ac:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case ja:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bc:case wc:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ec:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eo:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(n){switch(n){case Un:case au:return{byteLength:1,components:1};case Ur:case ou:case di:return{byteLength:2,components:1};case Yl:case Jl:return{byteLength:2,components:4};case ui:case ql:case Kn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function j0(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,h);else{p.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<p.length;f++){let g=p[d],y=p[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,p[d]=y)}p.length=d+1;for(let f=0,g=p.length;f<g;f++){let y=p[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cy=`#if defined( USE_POINTS_UV )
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
#endif`,hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:eg,alphahash_pars_fragment:tg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:ag,aomap_pars_fragment:og,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:_g,color_pars_vertex:Mg,color_vertex:Sg,common:bg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Eg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Ng,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Xg,envmap_vertex:Ug,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:kg,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Zg,lights_physical_fragment:$g,lights_physical_pars_fragment:Kg,lights_fragment_begin:Qg,lights_fragment_maps:jg,lights_fragment_end:ey,lightprobes_pars_fragment:ty,logdepthbuf_fragment:ny,logdepthbuf_pars_fragment:iy,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:ry,map_fragment:ay,map_pars_fragment:oy,map_particle_fragment:ly,map_particle_pars_fragment:cy,metalnessmap_fragment:hy,metalnessmap_pars_fragment:uy,morphinstance_vertex:dy,morphcolor_vertex:fy,morphnormal_vertex:py,morphtarget_pars_vertex:my,morphtarget_vertex:gy,normal_fragment_begin:yy,normal_fragment_maps:xy,normal_pars_fragment:vy,normal_pars_vertex:_y,normal_vertex:My,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ey,opaque_fragment:Ay,packing:Ry,premultiplied_alpha_fragment:Cy,project_vertex:Iy,dithering_fragment:Py,dithering_pars_fragment:Ly,roughnessmap_fragment:Ny,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Fy,shadowmap_vertex:Oy,shadowmask_pars_fragment:ky,skinbase_vertex:By,skinning_pars_vertex:zy,skinning_vertex:Hy,skinnormal_vertex:Gy,specularmap_fragment:Vy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:qy,transmission_fragment:Yy,transmission_pars_fragment:Jy,uv_pars_fragment:Zy,uv_pars_vertex:$y,uv_vertex:Ky,worldpos_vertex:Qy,background_vert:jy,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:yx,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:_x,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:bx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ex,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Ix,sprite_vert:Px,sprite_frag:Lx},Oe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ni={basic:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:_n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:_n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:_n([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:_n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:_n([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:_n([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:_n([Oe.common,Oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:_n([Oe.lights,Oe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ni.physical={uniforms:_n([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Cc={r:0,b:0,g:0},Nx=new xt,mp=new tt;mp.set(-1,0,0,0,1,0,0,0,1);function Dx(n,e,t,i,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,h=null,p=0,d=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let v=_.backgroundBlurriness>0;w=e.get(w,v)}return w}function g(_){let w=!1,v=f(_);v===null?u(a,o):v&&v.isColor&&(u(v,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new nt(new Vt(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Ys(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=yt.getTransfer(v.colorSpace)!==St,(h!==v||p!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new Ci(2,2),new Ft({name:"BackgroundMaterial",uniforms:Ys(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function u(_,w){_.getRGB(Cc,vu(n)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,u(a,o)},render:g,addToRenderList:y,dispose:m}}function Ux(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,O,ee,P,Y){let Q=!1,X=p(U,P,ee,O);r!==X&&(r=X,c(r.object)),Q=f(U,P,ee,Y),Q&&g(U,P,ee,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(U,O,ee,P),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function p(U,O,ee,P){let Y=P.wireframe===!0,Q=i[O.id];Q===void 0&&(Q={},i[O.id]=Q);let X=U.isInstancedMesh===!0?U.id:0,pe=Q[X];pe===void 0&&(pe={},Q[X]=pe);let j=pe[ee.id];j===void 0&&(j={},pe[ee.id]=j);let de=j[Y];return de===void 0&&(de=d(l()),j[Y]=de),de}function d(U){let O=[],ee=[],P=[];for(let Y=0;Y<t;Y++)O[Y]=0,ee[Y]=0,P[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ee,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,O,ee,P){let Y=r.attributes,Q=O.attributes,X=0,pe=ee.getAttributes();for(let j in pe)if(pe[j].location>=0){let ge=Y[j],De=Q[j];if(De===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(De=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(De=U.instanceColor)),ge===void 0||ge.attribute!==De||De&&ge.data!==De.data)return!0;X++}return r.attributesNum!==X||r.index!==P}function g(U,O,ee,P){let Y={},Q=O.attributes,X=0,pe=ee.getAttributes();for(let j in pe)if(pe[j].location>=0){let ge=Q[j];ge===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor));let De={};De.attribute=ge,ge&&ge.data&&(De.data=ge.data),Y[j]=De,X++}r.attributes=Y,r.attributesNum=X,r.index=P}function y(){let U=r.newAttributes;for(let O=0,ee=U.length;O<ee;O++)U[O]=0}function u(U){m(U,0)}function m(U,O){let ee=r.newAttributes,P=r.enabledAttributes,Y=r.attributeDivisors;ee[U]=1,P[U]===0&&(n.enableVertexAttribArray(U),P[U]=1),Y[U]!==O&&(n.vertexAttribDivisor(U,O),Y[U]=O)}function _(){let U=r.newAttributes,O=r.enabledAttributes;for(let ee=0,P=O.length;ee<P;ee++)O[ee]!==U[ee]&&(n.disableVertexAttribArray(ee),O[ee]=0)}function w(U,O,ee,P,Y,Q,X){X===!0?n.vertexAttribIPointer(U,O,ee,Y,Q):n.vertexAttribPointer(U,O,ee,P,Y,Q)}function v(U,O,ee,P){y();let Y=P.attributes,Q=ee.getAttributes(),X=O.defaultAttributeValues;for(let pe in Q){let j=Q[pe];if(j.location>=0){let de=Y[pe];if(de===void 0&&(pe==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),pe==="instanceColor"&&U.instanceColor&&(de=U.instanceColor)),de!==void 0){let ge=de.normalized,De=de.itemSize,_e=e.get(de);if(_e===void 0)continue;let G=_e.buffer,z=_e.type,fe=_e.bytesPerElement,Se=z===n.INT||z===n.UNSIGNED_INT||de.gpuType===ql;if(de.isInterleavedBufferAttribute){let ve=de.data,ce=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Pe=de.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ae=0;Ae<j.locationSize;Ae++)m(j.location+Ae,ve.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ae=0;Ae<j.locationSize;Ae++)u(j.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Ae=0;Ae<j.locationSize;Ae++)w(j.location+Ae,De/j.locationSize,z,ge,ce*fe,(Pe+De/j.locationSize*Ae)*fe,Se)}else{if(de.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)m(j.location+ve,de.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ve=0;ve<j.locationSize;ve++)u(j.location+ve);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ve=0;ve<j.locationSize;ve++)w(j.location+ve,De/j.locationSize,z,ge,De*fe,De/j.locationSize*ve*fe,Se)}}else if(X!==void 0){let ge=X[pe];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(j.location,ge);break;case 3:n.vertexAttrib3fv(j.location,ge);break;case 4:n.vertexAttrib4fv(j.location,ge);break;default:n.vertexAttrib1fv(j.location,ge)}}}}_()}function T(){D();for(let U in i){let O=i[U];for(let ee in O){let P=O[ee];for(let Y in P){let Q=P[Y];for(let X in Q)h(Q[X].object),delete Q[X];delete P[Y]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let ee in O){let P=O[ee];for(let Y in P){let Q=P[Y];for(let X in Q)h(Q[X].object),delete Q[X];delete P[Y]}}delete i[U.id]}function x(U){for(let O in i){let ee=i[O];for(let P in ee){let Y=ee[P];if(Y[U.id]===void 0)continue;let Q=Y[U.id];for(let X in Q)h(Q[X].object),delete Q[X];delete Y[U.id]}}}function S(U){for(let O in i){let ee=i[O],P=U.isInstancedMesh===!0?U.id:0,Y=ee[P];if(Y!==void 0){for(let Q in Y){let X=Y[Q];for(let pe in X)h(X[pe].object),delete X[pe];delete Y[Q]}delete ee[P],Object.keys(ee).length===0&&delete i[O]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:u,disableUnusedAttributes:_}}function Fx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ox(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==fi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Un&&x!==Kn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:v,maxSamples:T,samples:E}}function kx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new oi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||i!==0||s;return s=d,i=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let g=p.clippingPlanes,y=p.clipIntersection,u=p.clipShadows,m=n.get(p);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let _=r?0:i,w=_*4,v=m.clippingState||null;l.value=v,v=h(g,d,w,f);for(let T=0;T!==w;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,f,g){let y=p!==null?p.length:0,u=null;if(y!==0){if(u=l.value,g!==!0||u===null){let m=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(u===null||u.length<m)&&(u=new Float32Array(m));for(let w=0,v=f;w!==y;++w,v+=4)a.copy(p[w]).applyMatrix4(_,o),a.normal.toArray(u,v),u[v+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,u}}var so=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vt(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:ji});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=cn),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yf=256,Bx=3,zx=20,gp=256,yp=16,Hx=3,Gx=new L,Vx=new Qe,kr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new nt(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Gx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Vx));let u=new Lr(i,s,h);return u.position.copy(o),u.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yf,kf(e))}_fromTexture(e,t){e.mapping===Xs||e.mapping===Dr?this._setSize(e.image.length===0?Yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Jf(e,!1,!1),i=Math.log2(e)-Bx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xs||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wx(),this._integrationMaterial=Xx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Hx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Jf(n,e,t){return new so(n,{minFilter:hi,generateMipmaps:e,type:di,colorSpace:ma,depthBuffer:t})}function ro(n,e,t){return new Ft({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:hn,blending:ji,depthTest:!1,depthWrite:!1})}function Wx(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Xx(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function qx(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zx}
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
	`)}function Zf(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Wl)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new so(g.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Vl||f===Wl,y=f===Xs||f===Dr;if(g||y){let u=t.get(d),m=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new kr(n)),u=g?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new kr(n)),u=g?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function o(d,f){return f===Vl?d.mapping=Xs:f===Wl&&(d.mapping=Dr),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Jx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ua("WebGLRenderer: "+i+" extension not supported."),s}}}function Zx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let u in g.attributes)e.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let u in y)e.update(y[u],n.ARRAY_BUFFER)}function p(g){let y=g.index,u=g.attributes.position,m=0;if(u===void 0)return;let _=y!==null?y.array.length:u.array.length/3-1,w=u.count>=65535?Ma:_a,v=new w(Math.ceil(_/3)*6,1),T=v.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,D=0;S<_;S+=3){let C=x[S+0],U=x[S+1],O=x[S+2];T[D++]=C,T[D++]=U,T[D++]=U,T[D++]=O,T[D++]=O,T[D++]=C}}else{m=u.version;for(let x=0,S=0;x<_;x+=3){let D=x+0,C=x+1,U=x+2;T[S++]=D,T[S++]=C,T[S++]=C,T[S++]=U,T[S++]=U,T[S++]=D}}v.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,v)}function d(g){let y=r.get(g);if(y){let u=g.index;u!==null&&y.version<u.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function $x(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*a,f),t.update(d,i,f))}function h(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let y=0;for(let u=0;u<f;u++)y+=d[u];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Qx(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let v=o.attributes.position.count*w,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*p),x=new ya(E,v,T,p);x.type=Kn,x.needsUpdate=!0;let S=w*4;for(let C=0;C<p;C++){let U=u[C],O=m[C],ee=_[C],P=v*T*4*C;for(let Y=0;Y<U.count;Y++){let Q=Y*S;f===!0&&(s.fromBufferAttribute(U,Y),E[P+Q+0]=s.x,E[P+Q+1]=s.y,E[P+Q+2]=s.z,E[P+Q+3]=0),g===!0&&(s.fromBufferAttribute(O,Y),E[P+Q+4]=s.x,E[P+Q+5]=s.y,E[P+Q+6]=s.z,E[P+Q+7]=0),y===!0&&(s.fromBufferAttribute(ee,Y),E[P+Q+8]=s.x,E[P+Q+9]=s.y,E[P+Q+10]=s.z,E[P+Q+11]=ee.itemSize===4?s.w:1)}}d={count:p,texture:x,size:new Te(v,T)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jx(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ev={[Qh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function tv(n,e,t,i,s,r){let a=new Rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new bt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let p=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(h,p),f=new Ms(-1,1,1,-1,0,1),g=null,y=null,u=!1,m,_=null,w=[],v=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){w=T,v=w.length>0&&w[0].isRenderPass===!0;let E=a.width,x=a.height;w.length>0&&o===null&&(o=new Rn(E,x,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(E,x,{type:di,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Qi(E,x),r===!0&&(c.format=es,c.type=qs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<w.length;D++){let C=w[D];C.setSize&&C.setSize(E,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(u||T.toneMapping===Pi&&w.length===0)return!1;if(_=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return v===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Pi,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=m,u=!0;let x=a,S=o;for(let D=0;D<w.length;D++){let C=w[D];C.enabled!==!1&&(C.render(T,S,x,E),C.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,p.defines={},yt.getTransfer(g)===St&&(p.defines.SRGB_TRANSFER="");let D=ev[y];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var xp=new An,vp=new Qi(1,1),_p=new Ea(1),Mp=new ya,Sp=new ml,bp=new Ta,Kf=[],Qf=[],jf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lc(n,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),jt(t,i)}}function ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),jt(t,i)}}function lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),jt(t,i)}}function cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Nc(n){return n.version===0&&(n.compareFunction=pu,n.needsUpdate=!0),n}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nc(vp):r=xp,t.setTexture2D(e||r,s)}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sp,s)}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nc(_p):r=bp,t.setTextureCube(e||r,s)}function _v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mp,s)}function Mv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return _v}}function Sv(n,e){n.uniform1fv(this.addr,e)}function bv(n,e){let t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function wv(n,e){let t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function Tv(n,e){let t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Ev(n,e){let t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Av(n,e){let t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rv(n,e){let t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cv(n,e){n.uniform1iv(this.addr,e)}function Iv(n,e){n.uniform2iv(this.addr,e)}function Pv(n,e){n.uniform3iv(this.addr,e)}function Lv(n,e){n.uniform4iv(this.addr,e)}function Nv(n,e){n.uniform1uiv(this.addr,e)}function Dv(n,e){n.uniform2uiv(this.addr,e)}function Uv(n,e){n.uniform3uiv(this.addr,e)}function Fv(n,e){n.uniform4uiv(this.addr,e)}function Ov(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nc(vp):a=xp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function kv(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sp,r[a])}function Bv(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nc(_p):a=bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zv(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mp,r[a])}function Hv(n){switch(n){case 5126:return Sv;case 35664:return bv;case 35665:return wv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Nv;case 36294:return Dv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}var Tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function Gv(n,e,t){let i=n.name,s=i.length;for(bu.lastIndex=0;;){let r=bu.exec(i),a=bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new Tu(o,n,e):new Eu(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Au(o),np(t,p)),t=p}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Gv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vv=37297,Wv=0;function Xv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var sp=new tt;function qv(n){yt._getMatrix(sp,yt.workingColorSpace,n);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case ga:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xv(n.getShaderSource(e),o)}else return r}function Yv(n,e){let t=qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[Qh]:"Linear",[jh]:"Reinhard",[eu]:"Cineon",[tu]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function Zv(n,e){let t=Jv[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new L;function $v(){yt.getLuminanceCoefficients(Ic);let n=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Qv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function io(n){return n!==""}function ap(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(n){return n.replace(e_,t_)}function t_(n,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ru(t)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(n_,i_)}function i_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var s_={[Vs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function r_(n){return s_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a_={[Dr]:"ENVMAP_MODE_REFRACTION"};function o_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l_={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function c_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":l_[n.combine]||"ENVMAP_BLENDING_NONE"}function h_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=r_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o_(t),p=c_(t),d=Kv(t),f=Qv(r),g=s.createProgram(),y,u,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),y.length>0&&(y+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),u.length>0&&(u+=`
`)):(y=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),u=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?lt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Zv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=Ru(a),a=ap(a,t),a=op(a,t),o=Ru(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,u=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=m+y+a,w=m+u+o,v=ip(s,s.VERTEX_SHADER,_),T=ip(s,s.FRAGMENT_SHADER,w);s.attachShader(g,v),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(v)||"",ee=s.getShaderInfoLog(T)||"",P=U.trim(),Y=O.trim(),Q=ee.trim(),X=!0,pe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,T);else{let j=rp(s,v,"vertex"),de=rp(s,T,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+j+`
`+de)}else P!==""?je("WebGLProgram: Program Info Log:",P):(Y===""||Q==="")&&(pe=!1);pe&&(C.diagnostics={runnable:X,programLog:P,vertexShader:{log:Y,prefix:y},fragmentShader:{log:Q,prefix:u}})}s.deleteShader(v),s.deleteShader(T),x=new Or(s,g),S=jv(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Vv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var u_=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Iu(e),t.set(e,i)),i}},Iu=class{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}};function d_(n){return n===ws||n===ja||n===eo}function f_(n,e,t,i,s,r){let a=new xa,o=new Cu,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,D,C,U,O){let ee=C.fog,P=U.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||Y,Q),pe=d[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let de=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ge=de!==void 0?de.length:0,De=0;P.morphAttributes.position!==void 0&&(De=1),P.morphAttributes.normal!==void 0&&(De=2),P.morphAttributes.color!==void 0&&(De=3);let _e,G,z,fe;if(pe){let ie=Ni[pe];_e=ie.vertexShader,G=ie.fragmentShader}else{_e=x.vertexShader,G=x.fragmentShader;let ie=o.getVertexShaderStage(x),Be=o.getFragmentShaderStage(x);o.update(x,ie,Be),z=ie.id,fe=Be.id}let Se=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),ce=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Ae=!!x.map,ze=!!x.matcap,Xe=!!X,$=Xe&&X.isPMREMTexture===!0,he=!!x.aoMap,W=!!x.lightMap,ae=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,Re=!!x.displacementMap,Me=!!x.emissiveMap,Le=!!x.metalnessMap,Ie=!!x.roughnessMap,be=x.anisotropy>0,I=x.clearcoat>0,Ve=x.diffuseRoughness>0,ke=x.dispersion>0,it=x.retroreflectivity>0,we=x.iridescence>0,ct=x.sheen>0,Ze=x.transmission>0,Ke=be&&!!x.anisotropyMap,A=I&&!!x.clearcoatMap,M=I&&!!x.clearcoatNormalMap,J=I&&!!x.clearcoatRoughnessMap,Ee=Ve&&!!x.diffuseRoughnessMap,me=we&&!!x.iridescenceMap,B=we&&!!x.iridescenceThicknessMap,V=ct&&!!x.sheenColorMap,N=ct&&!!x.sheenRoughnessMap,H=!!x.specularMap,oe=!!x.specularColorMap,R=!!x.specularIntensityMap,ne=Ze&&!!x.transmissionMap,k=Ze&&!!x.thicknessMap,xe=!!x.gradientMap,ye=!!x.alphaMap,re=x.alphaTest>0,Ne=!!x.alphaHash,Ce=!!x.extensions,le=Pi;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(le=n.toneMapping);let q=$?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,te={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:_e,fragmentShader:G,defines:x.defines,customVertexShaderID:z,customFragmentShaderID:fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:ce,instancingColor:ce&&U.instanceColor!==null,instancingMorph:ce&&U.morphTexture!==null,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:ze,envMap:Xe,envMapMode:Xe&&X.mapping,envMapPMREM:$,envMapMaxLod:$?q.length-1:null,envMapSize:$?q[0].width:null,aoMap:he,lightMap:W,bumpMap:ae,normalMap:ue,displacementMap:Re,emissiveMap:Me,normalMapObjectSpace:ue&&x.normalMapType===Ef,normalMapTangentSpace:ue&&x.normalMapType===to,packedNormalMap:ue&&x.normalMapType===to&&d_(x.normalMap.format),metalnessMap:Le,roughnessMap:Ie,anisotropy:be,anisotropyMap:Ke,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:J,diffuseRoughness:Ve,diffuseRoughnessMap:Ee,dispersion:ke,retroreflection:it,iridescence:we,iridescenceMap:me,iridescenceThicknessMap:B,sheen:ct,sheenColorMap:V,sheenRoughnessMap:N,specularMap:H,specularColorMap:oe,specularIntensityMap:R,transmission:Ze,transmissionMap:ne,thicknessMap:k,gradientMap:xe,opaque:x.transparent===!1&&x.blending===bs&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:re,alphaHash:Ne,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:he&&f(x.aoMap.channel),lightMapUv:W&&f(x.lightMap.channel),bumpMapUv:ae&&f(x.bumpMap.channel),normalMapUv:ue&&f(x.normalMap.channel),displacementMapUv:Re&&f(x.displacementMap.channel),emissiveMapUv:Me&&f(x.emissiveMap.channel),metalnessMapUv:Le&&f(x.metalnessMap.channel),roughnessMapUv:Ie&&f(x.roughnessMap.channel),anisotropyMapUv:Ke&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:B&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:V&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:N&&f(x.sheenRoughnessMap.channel),specularMapUv:H&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:R&&f(x.specularIntensityMap.channel),transmissionMapUv:ne&&f(x.transmissionMap.channel),thicknessMapUv:k&&f(x.thicknessMap.channel),alphaMapUv:ye&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ue||be),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ae||ye),fog:!!ee,useFog:x.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:De,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Me&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ce&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&x.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(u(S,x),m(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function u(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=d[x.type],D;if(S){let C=Ni[S];D=Wf.clone(C.uniforms)}else D=x.uniforms;return D}function w(x,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new h_(n,S,x,s),c.push(D),h.set(S,D)),D}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:E}}function p_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function m_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,u,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:u,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=u,_.group=m),e++,_}function l(d,f,g,y,u,m,_){_.reversedDepth===!0&&(u=-u);let w=o(d,f,g,y,u,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,y,u,m){let _=o(d,f,g,y,u,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||m_),i.length>1&&i.sort(f||hp),s.length>1&&s.sort(f||hp)}function p(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function g_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new up,n.set(i,[a])):s>=r.length?(a=new up,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function y_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Qe};break;case"SpotLight":t={position:new L,direction:new L,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function x_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var v_=0;function __(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M_(n){let e=new y_,t=x_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new xt,a=new xt;function o(c){let h=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,y=0,u=0,m=0,_=0,w=0,v=0,T=0,E=0,x=0,S=0,D=0,C=0;c.sort(__);for(let O=0,ee=c.length;O<ee;O++){let P=c[O],Y=P.color,Q=P.intensity,X=P.distance,pe=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ws?pe=P.shadow.map.texture:pe=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=Y.r*Q,p+=Y.g*Q,d+=Y.b*Q;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],Q);C++}else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let de=P.shadow,ge=t.get(P);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),i.sunShadow[g]=ge,i.sunShadowMap[g]=pe;let De=de.getViewportCount();for(let _e=0;_e<De;_e++)i.sunShadowMatrix[y+_e]=de.getMatrix(_e),i.sunShadowCascade[y+_e]=de._cascadeData[_e];y+=De,g++}i.sun[f]=j,f++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let de=P.shadow,ge=t.get(P);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize=de.mapSize,i.directionalShadow[u]=ge,i.directionalShadowMap[u]=pe,i.directionalShadowMatrix[u]=P.shadow.matrix,T++}i.directional[u]=j,u++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(Y).multiplyScalar(Q),j.distance=X,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[_]=j;let de=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,de.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[_]=de.matrix,P.castShadow){let ge=t.get(P);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize=de.mapSize,i.spotShadow[_]=ge,i.spotShadowMap[_]=pe,x++}_++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(Y).multiplyScalar(Q),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=j,w++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let de=P.shadow,ge=t.get(P);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize=de.mapSize,ge.shadowCameraNear=de.camera.near,ge.shadowCameraFar=de.camera.far,i.pointShadow[m]=ge,i.pointShadowMap[m]=pe,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=j,m++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(Q),j.groundColor.copy(P.groundColor).multiplyScalar(Q),i.hemi[v]=j,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let U=i.hash;(U.sunLength!==f||U.directionalLength!==u||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==w||U.hemiLength!==v||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==S||U.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=u,i.spot.length=_,i.rectArea.length=w,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,U.sunLength=f,U.directionalLength=u,U.pointLength=m,U.spotLength=_,U.rectAreaLength=w,U.hemiLength=v,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=S,U.numLightProbes=C,i.version=v_++)}function l(c,h){let p=0,d=0,f=0,g=0,y=0,u=0,m=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let v=c[_];if(v.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),p++}else if(v.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(v.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let T=i.hemi[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),u++}}}return{setup:o,setupView:l,state:i}}function dp(n){let e=new M_(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dp(n),e.set(s,[o])):r>=a.length?(o=new dp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],E_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fp=new xt,no=new L,wu=new L;function A_(n,e,t){let i=new ms,s=new Te,r=new Te,a=new Tt,o=new Cl,l=new Il,c={},h=t.maxTextureSize,p={[Ii]:hn,[hn]:Ii,[un]:un},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:b_,fragmentShader:w_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(E,x,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;this.type===nf&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let ee=m!==this.type;ee&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(Y=>Y.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,Y=E.length;P<Y;P++){let Q=E[P],X=Q.shadow;if(X===void 0){je("WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let pe=X.getFrameExtents();s.multiply(pe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,X.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||ee===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Nr){if(Q.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Rn(s.x,s.y,{format:ws,type:di,minFilter:cn,magFilter:cn,generateMipmaps:!1}),X.map.texture.name=Q.name+".shadowMap",X.map.depthTexture=new Qi(s.x,s.y,Kn),X.map.depthTexture.name=Q.name+".shadowMapDepth",X.map.depthTexture.format=Ki,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn}else Q.isPointLight?(X.map=new so(s.x),X.map.depthTexture=new Ea(s.x,ui)):(X.map=new Rn(s.x,s.y),X.map.depthTexture=new Qi(s.x,s.y,ui)),X.map.depthTexture.name=Q.name+".shadowMap",X.map.depthTexture.format=Ki,this.type===Vs?(X.map.depthTexture.compareFunction=j?fu:du,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let de=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Q.isPointLight!==!0&&X.updateMatrices(Q,S);let ge=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let De=0;De<de;De++){let _e=X.getCamera(De);if(Q.isPointLight){let G=X.camera,z=X.matrix,fe=Q.distance||G.far;fe!==G.far&&(G.far=fe,G.updateProjectionMatrix()),no.setFromMatrixPosition(Q.matrixWorld),G.position.copy(no),wu.copy(G.position),wu.add(T_[De]),G.up.copy(E_[De]),G.lookAt(wu),G.updateMatrixWorld(),z.makeTranslation(-no.x,-no.y,-no.z),fp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X._frustum.setFromProjectionMatrix(fp,G.coordinateSystem,G.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,De),n.clear();else{De===0&&(n.setRenderTarget(X.map),n.clear());let G=X.getViewport(De);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),O.viewport(a)}i=X.getFrustum(De),v(x,S,_e,Q,ge,this.type)}X.isPointLightShadow!==!0&&this.type===Nr&&_(X,S),X.needsUpdate=!1}m=this.type,u.needsUpdate=!1,n.setRenderTarget(D,C,U)};function _(E,x){let S=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:ws,type:di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,f,y,null)}function w(E,x,S,D){let C=null,U=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,ee=x.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let Y=P[ee];Y===void 0&&(Y=C.clone(),P[ee]=Y,x.addEventListener("dispose",T)),C=Y}if(C.visible=x.visible,C.wireframe=x.wireframe,D===Nr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:p[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=S}return C}function v(E,x,S,D,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Nr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=e.update(E),Y=E.material;if(Array.isArray(Y)){let Q=P.groups;for(let X=0,pe=Q.length;X<pe;X++){let j=Q[X],de=Y[j.materialIndex];if(de&&de.visible){let ge=w(E,de,D,U);E.onBeforeShadow(n,E,x,S,P,ge,j),n.renderBufferDirect(S,null,P,ge,E,j),E.onAfterShadow(n,E,x,S,P,ge,j)}}}else if(Y.visible){let Q=w(E,Y,D,U);E.onBeforeShadow(n,E,x,S,P,Q,null),n.renderBufferDirect(S,null,P,Q,E,null),E.onAfterShadow(n,E,x,S,P,Q,null)}}let ee=E.children;for(let P=0,Y=ee.length;P<Y;P++)v(ee[P],x,S,D,C,U)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let D=c[S],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function R_(n,e){function t(){let R=!1,ne=new Tt,k=null,xe=new Tt(0,0,0,0);return{setMask:function(ye){k!==ye&&!R&&(n.colorMask(ye,ye,ye,ye),k=ye)},setLocked:function(ye){R=ye},setClear:function(ye,re,Ne,Ce,le){le===!0&&(ye*=Ce,re*=Ce,Ne*=Ce),ne.set(ye,re,Ne,Ce),xe.equals(ne)===!1&&(n.clearColor(ye,re,Ne,Ce),xe.copy(ne))},reset:function(){R=!1,k=null,xe.set(-1,0,0,0)}}}function i(){let R=!1,ne=!1,k=null,xe=null,ye=null;return{setReversed:function(re){if(ne!==re){let Ne=e.get("EXT_clip_control");re?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ne=re;let Ce=ye;ye=null,this.setClear(Ce)}},getReversed:function(){return ne},setTest:function(re){re?ve(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(re){k!==re&&!R&&(n.depthMask(re),k=re)},setFunc:function(re){if(ne&&(re=Of[re]),xe!==re){switch(re){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=re}},setLocked:function(re){R=re},setClear:function(re){ye!==re&&(ye=re,ne&&(re=1-re),n.clearDepth(re))},reset:function(){R=!1,k=null,xe=null,ye=null,ne=!1}}}function s(){let R=!1,ne=null,k=null,xe=null,ye=null,re=null,Ne=null,Ce=null,le=null;return{setTest:function(q){R||(q?ve(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(q){ne!==q&&!R&&(n.stencilMask(q),ne=q)},setFunc:function(q,te,ie){(k!==q||xe!==te||ye!==ie)&&(n.stencilFunc(q,te,ie),k=q,xe=te,ye=ie)},setOp:function(q,te,ie){(re!==q||Ne!==te||Ce!==ie)&&(n.stencilOp(q,te,ie),re=q,Ne=te,Ce=ie)},setLocked:function(q){R=q},setClear:function(q){le!==q&&(n.clearStencil(q),le=q)},reset:function(){R=!1,ne=null,k=null,xe=null,ye=null,re=null,Ne=null,Ce=null,le=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},d={},f=new WeakMap,g=[],y=null,u=!1,m=null,_=null,w=null,v=null,T=null,E=null,x=null,S=new Qe(0,0,0),D=0,C=!1,U=null,O=null,ee=null,P=null,Y=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,pe=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=pe>=1):j.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=pe>=2);let de=null,ge={},De=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),G=new Tt().fromArray(De),z=new Tt().fromArray(_e);function fe(R,ne,k,xe){let ye=new Uint8Array(4),re=n.createTexture();n.bindTexture(R,re),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<k;Ne++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ne+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return re}let Se={};Se[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(_r),ae(!1),ue(Yh),ve(n.CULL_FACE),he(ji);function ve(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function ce(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Pe(R,ne){return d[R]!==ne?(n.bindFramebuffer(R,ne),d[R]=ne,R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ae(R,ne){let k=g,xe=!1;if(R){k=f.get(ne),k===void 0&&(k=[],f.set(ne,k));let ye=R.textures;if(k.length!==ye.length||k[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ne=ye.length;re<Ne;re++)k[re]=n.COLOR_ATTACHMENT0+re;k.length=ye.length,xe=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,xe=!0);xe&&n.drawBuffers(k)}function ze(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let Xe={[Ws]:n.FUNC_ADD,[rf]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};Xe[of]=n.MIN,Xe[lf]=n.MAX;let $={[cf]:n.ZERO,[hf]:n.ONE,[uf]:n.SRC_COLOR,[$h]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[mf]:n.DST_COLOR,[ff]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[Kh]:n.ONE_MINUS_SRC_ALPHA,[gf]:n.ONE_MINUS_DST_COLOR,[pf]:n.ONE_MINUS_DST_ALPHA,[xf]:n.CONSTANT_COLOR,[vf]:n.ONE_MINUS_CONSTANT_COLOR,[_f]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function he(R,ne,k,xe,ye,re,Ne,Ce,le,q){if(R===ji){u===!0&&(ce(n.BLEND),u=!1);return}if(u===!1&&(ve(n.BLEND),u=!0),R!==sf){if(R!==m||q!==C){if((_!==Ws||T!==Ws)&&(n.blendEquation(n.FUNC_ADD),_=Ws,T=Ws),q)switch(R){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.ONE,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",R);break}else switch(R){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",R);break}w=null,v=null,E=null,x=null,S.set(0,0,0),D=0,m=R,C=q}return}ye=ye||ne,re=re||k,Ne=Ne||xe,(ne!==_||ye!==T)&&(n.blendEquationSeparate(Xe[ne],Xe[ye]),_=ne,T=ye),(k!==w||xe!==v||re!==E||Ne!==x)&&(n.blendFuncSeparate($[k],$[xe],$[re],$[Ne]),w=k,v=xe,E=re,x=Ne),(Ce.equals(S)===!1||le!==D)&&(n.blendColor(Ce.r,Ce.g,Ce.b,le),S.copy(Ce),D=le),m=R,C=!1}function W(R,ne){R.side===un?ce(n.CULL_FACE):ve(n.CULL_FACE);let k=R.side===hn;ne&&(k=!k),ae(k),R.blending===bs&&R.transparent===!1?he(ji):he(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let xe=R.stencilWrite;o.setTest(xe),xe&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Me(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function ue(R){R!==ef?(ve(n.CULL_FACE),R!==O&&(R===Yh?n.cullFace(n.BACK):R===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),O=R}function Re(R){R!==ee&&(X&&n.lineWidth(R),ee=R)}function Me(R,ne,k){R?(ve(n.POLYGON_OFFSET_FILL),(P!==ne||Y!==k)&&(P=ne,Y=k,a.getReversed()&&(ne=-ne,k=-k),n.polygonOffset(ne,k))):ce(n.POLYGON_OFFSET_FILL)}function Le(R){R?ve(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function Ie(R){R===void 0&&(R=n.TEXTURE0+Q-1),de!==R&&(n.activeTexture(R),de=R)}function be(R,ne,k){k===void 0&&(de===null?k=n.TEXTURE0+Q-1:k=de);let xe=ge[k];xe===void 0&&(xe={type:void 0,texture:void 0},ge[k]=xe),(xe.type!==R||xe.texture!==ne)&&(de!==k&&(n.activeTexture(k),de=k),n.bindTexture(R,ne||Se[R]),xe.type=R,xe.texture=ne)}function I(){let R=ge[de];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ve(){try{n.compressedTexImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function it(){try{n.texSubImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function we(){try{n.texSubImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function Ke(){try{n.texStorage2D(...arguments)}catch(R){et("WebGLState:",R)}}function A(){try{n.texStorage3D(...arguments)}catch(R){et("WebGLState:",R)}}function M(){try{n.texImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function J(){try{n.texImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function Ee(R){return p[R]!==void 0?p[R]:n.getParameter(R)}function me(R,ne){p[R]!==ne&&(n.pixelStorei(R,ne),p[R]=ne)}function B(R){G.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),G.copy(R))}function V(R){z.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),z.copy(R))}function N(R,ne){let k=c.get(ne);k===void 0&&(k=new WeakMap,c.set(ne,k));let xe=k.get(R);xe===void 0&&(xe=n.getUniformBlockIndex(ne,R.name),n.uniformBlockBinding(ne,xe,xe),k.set(R,xe))}function H(R,ne,k){let ye=c.get(ne).get(R);l[ye]!==k&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,k),l[ye]=k)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},de=null,ge={},d={},l={},f=new WeakMap,g=[],y=null,u=!1,m=null,_=null,w=null,v=null,T=null,E=null,x=null,S=new Qe(0,0,0),D=0,C=!1,U=null,O=null,ee=null,P=null,Y=null,G.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:ce,bindFramebuffer:Pe,drawBuffers:Ae,useProgram:ze,setBlending:he,setMaterial:W,setFlipSided:ae,setCullFace:ue,setLineWidth:Re,setPolygonOffset:Me,setScissorTest:Le,activeTexture:Ie,bindTexture:be,unbindTexture:I,compressedTexImage2D:Ve,compressedTexImage3D:ke,texImage2D:M,texImage3D:J,pixelStorei:me,getParameter:Ee,updateUBOMapping:N,uniformBlockBinding:H,texStorage2D:Ke,texStorage3D:A,texSubImage2D:it,texSubImage3D:we,compressedTexSubImage2D:ct,compressedTexSubImage3D:Ze,scissor:B,viewport:V,reset:oe}}function C_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,p=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(A=>g.delete(A)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return u?new OffscreenCanvas(A,M):br("canvas")}function _(A,M,J){let Ee=1,me=Ke(A);if((me.width>J||me.height>J)&&(Ee=J/Math.max(me.width,me.height)),Ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let B=Math.floor(Ee*me.width),V=Math.floor(Ee*me.height);d===void 0&&(d=m(B,V));let N=M?m(B,V):d;return N.width=B,N.height=V,N.getContext("2d").drawImage(A,0,0,B,V),je("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+B+"x"+V+")."),N}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),A;return A}function w(A){return A.generateMipmaps}function v(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,M,J,Ee,me,B=!1){if(A!==null){if(n[A]!==void 0)return n[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let V;Ee&&(V=e.get("EXT_texture_norm16"),V||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=M;if(M===n.RED&&(J===n.FLOAT&&(N=n.R32F),J===n.HALF_FLOAT&&(N=n.R16F),J===n.UNSIGNED_BYTE&&(N=n.R8),J===n.UNSIGNED_SHORT&&V&&(N=V.R16_EXT),J===n.SHORT&&V&&(N=V.R16_SNORM_EXT)),M===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.R8UI),J===n.UNSIGNED_SHORT&&(N=n.R16UI),J===n.UNSIGNED_INT&&(N=n.R32UI),J===n.BYTE&&(N=n.R8I),J===n.SHORT&&(N=n.R16I),J===n.INT&&(N=n.R32I)),M===n.RG&&(J===n.FLOAT&&(N=n.RG32F),J===n.HALF_FLOAT&&(N=n.RG16F),J===n.UNSIGNED_BYTE&&(N=n.RG8),J===n.UNSIGNED_SHORT&&V&&(N=V.RG16_EXT),J===n.SHORT&&V&&(N=V.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.RG8UI),J===n.UNSIGNED_SHORT&&(N=n.RG16UI),J===n.UNSIGNED_INT&&(N=n.RG32UI),J===n.BYTE&&(N=n.RG8I),J===n.SHORT&&(N=n.RG16I),J===n.INT&&(N=n.RG32I)),M===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.RGB8UI),J===n.UNSIGNED_SHORT&&(N=n.RGB16UI),J===n.UNSIGNED_INT&&(N=n.RGB32UI),J===n.BYTE&&(N=n.RGB8I),J===n.SHORT&&(N=n.RGB16I),J===n.INT&&(N=n.RGB32I)),M===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),J===n.UNSIGNED_INT&&(N=n.RGBA32UI),J===n.BYTE&&(N=n.RGBA8I),J===n.SHORT&&(N=n.RGBA16I),J===n.INT&&(N=n.RGBA32I)),M===n.RGB&&(J===n.UNSIGNED_SHORT&&V&&(N=V.RGB16_EXT),J===n.SHORT&&V&&(N=V.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),M===n.RGBA){let H=B?ga:yt.getTransfer(me);J===n.FLOAT&&(N=n.RGBA32F),J===n.HALF_FLOAT&&(N=n.RGBA16F),J===n.UNSIGNED_BYTE&&(N=H===St?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&V&&(N=V.RGBA16_EXT),J===n.SHORT&&V&&(N=V.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function x(A,M){let J;return A?M===null||M===ui||M===qs?J=n.DEPTH24_STENCIL8:M===Kn?J=n.DEPTH32F_STENCIL8:M===Ur&&(J=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===qs?J=n.DEPTH_COMPONENT24:M===Kn?J=n.DEPTH_COMPONENT32F:M===Ur&&(J=n.DEPTH_COMPONENT16),J}function S(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function D(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),y.register(A,M,M)}function C(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function U(A){ee(A.target)}function O(A){P(A.target)}function ee(A){A.removeEventListener("dispose",U),C(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function P(A){A.removeEventListener("dispose",O),C(A),pe(A)}function Y(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):ee(M))}g.clear(),p.clear()}function Q(A){let M=i.get(A);if(M.__webglInit===void 0)return;let J=A.source,Ee=f.get(J);if(Ee){let me=Ee[M.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(A),Object.keys(Ee).length===0&&f.delete(J)}i.remove(A)}function X(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let J=A.source,Ee=f.get(J);delete Ee[M.__cacheKey],a.memory.textures--}function pe(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let J=A.depthTexture;if(J&&J.renderTarget===A&&ee(J),A.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(M.__webglFramebuffer[me]))for(let B=0;B<M.__webglFramebuffer[me].length;B++)n.deleteFramebuffer(M.__webglFramebuffer[me][B]);else n.deleteFramebuffer(M.__webglFramebuffer[me]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[me])}else{if(Array.isArray(M.__webglFramebuffer))for(let me=0;me<M.__webglFramebuffer.length;me++)n.deleteFramebuffer(M.__webglFramebuffer[me]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let me=0;me<M.__webglColorRenderbuffer.length;me++)M.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[me]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Ee=A.textures;for(let me=0,B=Ee.length;me<B;me++){let V=i.get(Ee[me]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(Ee[me])}i.remove(A)}let j=0;function de(){j=0}function ge(){return j}function De(A){j=A}function _e(){let A=j;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,A}function G(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function z(A,M){let J=i.get(A);if(A.isVideoTexture&&ct(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&J.__version!==A.version){let Ee=A.image;if(Ee===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{W(J,A,M);return}}else A.isExternalTexture&&(J.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+M)}function fe(A,M){let J=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&J.__version!==A.version){W(J,A,M);return}else A.isExternalTexture&&(J.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+M)}function Se(A,M){let J=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&J.__version!==A.version){W(J,A,M);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+M)}function ve(A,M){let J=i.get(A);if(A.version>0&&J.__version!==A.version){ae(J,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+M)}let ce={[Mr]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},Pe={[rn]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Xl]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},Ae={[Rf]:n.NEVER,[pu]:n.ALWAYS,[Cf]:n.LESS,[du]:n.LEQUAL,[If]:n.EQUAL,[fu]:n.GEQUAL,[Pf]:n.GREATER,[Lf]:n.NOTEQUAL};function ze(A,M){if(M.type===Kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===Xl||M.magFilter===Ja||M.magFilter===hi||M.minFilter===cn||M.minFilter===Xl||M.minFilter===Ja||M.minFilter===hi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ce[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ce[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ce[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Pe[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Pe[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===rn||M.minFilter!==Ja&&M.minFilter!==hi||M.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(A,M){let J=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U),D(M));let Ee=M.source,me=f.get(Ee);me===void 0&&(me={},f.set(Ee,me));let B=G(M);if(B!==A.__cacheKey){me[B]===void 0&&(me[B]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),me[B].usedTimes++;let V=me[A.__cacheKey];V!==void 0&&(me[A.__cacheKey].usedTimes--,V.usedTimes===0&&X(M)),A.__cacheKey=B,A.__webglTexture=me[B].texture}return J}function $(A,M,J){return Math.floor(Math.floor(A/J)/M)}function he(A,M,J,Ee){let B=A.updateRanges;if(B.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,J,Ee,M.data);else{B.sort((R,ne)=>R.start-ne.start);let V=0;for(let R=1;R<B.length;R++){let ne=B[V],k=B[R],xe=ne.start+ne.count,ye=$(k.start,M.width,4),re=$(ne.start,M.width,4);k.start<=xe+1&&ye===re&&$(k.start+k.count-1,M.width,4)===ye?ne.count=Math.max(ne.count,k.start+k.count-ne.start):(++V,B[V]=k)}B.length=V+1;let N=t.getParameter(n.UNPACK_ROW_LENGTH),H=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let R=0,ne=B.length;R<ne;R++){let k=B[R],xe=Math.floor(k.start/4),ye=Math.ceil(k.count/4),re=xe%M.width,Ne=Math.floor(xe/M.width),Ce=ye,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,re,Ne,Ce,le,J,Ee,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,N),t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function W(A,M,J){let Ee=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Ee=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Ee=n.TEXTURE_3D);let me=Xe(A,M),B=M.source;t.bindTexture(Ee,A.__webglTexture,n.TEXTURE0+J);let V=i.get(B);if(B.version!==V.__version||me===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let le=yt.getPrimaries(yt.workingColorSpace),q=M.colorSpace===ts?null:yt.getPrimaries(M.colorSpace),te=M.colorSpace===ts||le===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let H=_(M.image,!1,s.maxTextureSize);H=Ze(M,H);let oe=r.convert(M.format,M.colorSpace),R=r.convert(M.type),ne=E(M.internalFormat,oe,R,M.normalized,M.colorSpace,M.isVideoTexture);ze(Ee,M);let k,xe=M.mipmaps,ye=M.isVideoTexture!==!0,re=V.__version===void 0||me===!0,Ne=B.dataReady,Ce=S(M,H);if(M.isDepthTexture)ne=x(M.format===es,M.type),re&&(ye?t.texStorage2D(n.TEXTURE_2D,1,ne,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,oe,R,null));else if(M.isDataTexture)if(xe.length>0){ye&&re&&t.texStorage2D(n.TEXTURE_2D,Ce,ne,xe[0].width,xe[0].height);for(let le=0,q=xe.length;le<q;le++)k=xe[le],ye?Ne&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,k.width,k.height,oe,R,k.data):t.texImage2D(n.TEXTURE_2D,le,ne,k.width,k.height,0,oe,R,k.data);M.generateMipmaps=!1}else ye?(re&&t.texStorage2D(n.TEXTURE_2D,Ce,ne,H.width,H.height),Ne&&he(M,H,oe,R)):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,oe,R,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ne,xe[0].width,xe[0].height,H.depth);for(let le=0,q=xe.length;le<q;le++)if(k=xe[le],M.format!==fi)if(oe!==null)if(ye){if(Ne)if(M.layerUpdates.size>0){let te=Su(k.width,k.height,M.format,M.type);for(let ie of M.layerUpdates){let Be=k.data.subarray(ie*te/k.data.BYTES_PER_ELEMENT,(ie+1)*te/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,ie,k.width,k.height,1,oe,Be)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,k.width,k.height,H.depth,oe,k.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ne,k.width,k.height,H.depth,0,k.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,k.width,k.height,H.depth,oe,R,k.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ne,k.width,k.height,H.depth,0,oe,R,k.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ye&&re&&t.texStorage2D(n.TEXTURE_2D,Ce,ne,xe[0].width,xe[0].height);for(let le=0,q=xe.length;le<q;le++)k=xe[le],M.format!==fi?oe!==null?ye?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,k.width,k.height,oe,k.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ne,k.width,k.height,0,k.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ne&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,k.width,k.height,oe,R,k.data):t.texImage2D(n.TEXTURE_2D,le,ne,k.width,k.height,0,oe,R,k.data)}else if(M.isDataArrayTexture)if(ye){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ne,H.width,H.height,H.depth),Ne)if(M.layerUpdates.size>0){let le=Su(H.width,H.height,M.format,M.type);for(let q of M.layerUpdates){let te=H.data.subarray(q*le/H.data.BYTES_PER_ELEMENT,(q+1)*le/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,q,H.width,H.height,1,oe,R,te)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,oe,R,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,H.width,H.height,H.depth,0,oe,R,H.data);else if(M.isData3DTexture)ye?(re&&t.texStorage3D(n.TEXTURE_3D,Ce,ne,H.width,H.height,H.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,oe,R,H.data)):t.texImage3D(n.TEXTURE_3D,0,ne,H.width,H.height,H.depth,0,oe,R,H.data);else if(M.isFramebufferTexture){if(re)if(ye)t.texStorage2D(n.TEXTURE_2D,Ce,ne,H.width,H.height);else{let le=H.width,q=H.height;for(let te=0;te<Ce;te++)t.texImage2D(n.TEXTURE_2D,te,ne,le,q,0,oe,R,null),le>>=1,q>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),H.parentNode!==le){le.appendChild(H),p.add(M),le.onpaint=q=>{let te=q.changedElements;for(let ie of p)te.includes(ie.image)&&(ie.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,H);else{let te=n.RGBA,ie=n.RGBA,Be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,te,ie,Be,H)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ye&&re){let le=Ke(xe[0]);t.texStorage2D(n.TEXTURE_2D,Ce,ne,le.width,le.height)}for(let le=0,q=xe.length;le<q;le++)k=xe[le],ye?Ne&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe,R,k):t.texImage2D(n.TEXTURE_2D,le,ne,oe,R,k);M.generateMipmaps=!1}else if(ye){if(re){let le=Ke(H);t.texStorage2D(n.TEXTURE_2D,Ce,ne,le.width,le.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,R,H)}else t.texImage2D(n.TEXTURE_2D,0,ne,oe,R,H);w(M)&&M.mipmapsAutoUpdate===!0&&v(Ee),V.__version=B.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ae(A,M,J){if(M.image.length!==6)return;let Ee=Xe(A,M),me=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+J);let B=i.get(me);if(me.version!==B.__version||Ee===!0){t.activeTexture(n.TEXTURE0+J);let V=yt.getPrimaries(yt.workingColorSpace),N=M.colorSpace===ts?null:yt.getPrimaries(M.colorSpace),H=M.colorSpace===ts||V===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let oe=M.isCompressedTexture||M.image[0].isCompressedTexture,R=M.image[0]&&M.image[0].isDataTexture,ne=[];for(let ie=0;ie<6;ie++)!oe&&!R?ne[ie]=_(M.image[ie],!0,s.maxCubemapSize):ne[ie]=R?M.image[ie].image:M.image[ie],ne[ie]=Ze(M,ne[ie]);let k=ne[0],xe=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),re=E(M.internalFormat,xe,ye,M.normalized,M.colorSpace),Ne=M.isVideoTexture!==!0,Ce=B.__version===void 0||Ee===!0,le=me.dataReady,q=S(M,k);ze(n.TEXTURE_CUBE_MAP,M);let te;if(M.isDepthTexture){if(re=x(M.format===es,M.type),Ce)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,re,k.width,k.height);else for(let ie=0;ie<6;ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,re,k.width,k.height,0,xe,ye,null)}else if(oe){Ne&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,q,re,k.width,k.height);for(let ie=0;ie<6;ie++){te=ne[ie].mipmaps;for(let Be=0;Be<te.length;Be++){let at=te[Be];M.format!==fi?xe!==null?Ne?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,at.width,at.height,xe,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,re,at.width,at.height,0,at.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,at.width,at.height,xe,ye,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,re,at.width,at.height,0,xe,ye,at.data)}}}else{if(te=M.mipmaps,Ne&&Ce){te.length>0&&q++;let ie=Ke(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,q,re,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(R){Ne?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ne[ie].width,ne[ie].height,xe,ye,ne[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,re,ne[ie].width,ne[ie].height,0,xe,ye,ne[ie].data);for(let Be=0;Be<te.length;Be++){let dt=te[Be].image[ie].image;Ne?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,dt.width,dt.height,xe,ye,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,re,dt.width,dt.height,0,xe,ye,dt.data)}}else{Ne?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe,ye,ne[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,re,xe,ye,ne[ie]);for(let Be=0;Be<te.length;Be++){let at=te[Be];Ne?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,xe,ye,at.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,re,xe,ye,at.image[ie])}}}w(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),B.__version=me.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ue(A,M,J,Ee,me,B){let V=r.convert(J.format,J.colorSpace),N=r.convert(J.type),H=E(J.internalFormat,V,N,J.normalized,J.colorSpace),oe=i.get(M),R=i.get(J);if(R.__renderTarget=M,!oe.__hasExternalTextures){let ne=Math.max(1,M.width>>B),k=Math.max(1,M.height>>B);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,B,H,ne,k,M.depth,0,V,N,null):t.texImage2D(me,B,H,ne,k,0,V,N,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),we(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,me,R.__webglTexture,0,it(M)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ee,me,R.__webglTexture,B),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(A,M,J){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let Ee=M.depthTexture,me=Ee&&Ee.isDepthTexture?Ee.type:null,B=x(M.stencilBuffer,me),V=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(M),B,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(M),B,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,B,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,A)}else{let Ee=M.textures;for(let me=0;me<Ee.length;me++){let B=Ee[me],V=r.convert(B.format,B.colorSpace),N=r.convert(B.type),H=E(B.internalFormat,V,N,B.normalized,B.colorSpace);we(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(M),H,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(M),H,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,H,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(A,M,J){let Ee=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(M.depthTexture);me.__renderTarget=M;let B=Ee?M.depthTexture.image[0]:M.depthTexture.image;(!me.__webglTexture||B.width!==M.width||B.height!==M.height)&&(B.width=M.width,B.height=M.height,M.depthTexture.needsUpdate=!0),Ee?ve(M.depthTexture,0):z(M.depthTexture,0);let V=me.__webglTexture,N=it(M),H=Ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,oe=M.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ki)we(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,H,V,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,oe,H,V,0);else if(M.depthTexture.format===es)we(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,H,V,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,oe,H,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(A){let M=i.get(A),J=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Ee=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Ee){let me=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Ee.removeEventListener("dispose",me)};Ee.addEventListener("dispose",me),M.__depthDisposeCallback=me}M.__boundDepthTexture=Ee}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(J)for(let Ee=0;Ee<6;Ee++)Me(M.__webglFramebuffer[Ee],A,Ee);else A.texture.mipmaps.length>0?Me(M.__webglFramebuffer[0],A,0):Me(M.__webglFramebuffer,A,0);else if(J){M.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Ee]),M.__webglDepthbuffer[Ee]===void 0)M.__webglDepthbuffer[Ee]=n.createRenderbuffer(),Re(M.__webglDepthbuffer[Ee],A,!1);else{let me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=M.__webglDepthbuffer[Ee];n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,B)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Re(M.__webglDepthbuffer,A,!1);else{let me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,B)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(A,M,J){let Ee=i.get(A);M!==void 0&&ue(Ee.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Le(A)}function be(A){let M=A.texture,J=i.get(A),Ee=i.get(M);A.addEventListener("dispose",O),D(A);let me=A.textures,B=A.isWebGLCubeRenderTarget===!0,V=me.length>1;if(V||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture()),Ee.__version=M.version,a.memory.textures++),B){J.__webglFramebuffer=[];for(let N=0;N<6;N++)if(M.mipmaps.length>0){J.__webglFramebuffer[N]=[];for(let H=0;H<M.mipmaps.length;H++)J.__webglFramebuffer[N][H]=n.createFramebuffer()}else J.__webglFramebuffer[N]=n.createFramebuffer()}else{if(M.mipmaps.length>0){J.__webglFramebuffer=[];for(let N=0;N<M.mipmaps.length;N++)J.__webglFramebuffer[N]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(V)for(let N=0,H=me.length;N<H;N++){let oe=i.get(me[N]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&we(A)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let N=0;N<me.length;N++){let H=me[N];J.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[N]);let oe=r.convert(H.format,H.colorSpace),R=r.convert(H.type),ne=E(H.internalFormat,oe,R,H.normalized,H.colorSpace,A.isXRRenderTarget===!0),k=it(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,ne,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,J.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(J.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(B){t.bindTexture(n.TEXTURE_CUBE_MAP,Ee.__webglTexture),ze(n.TEXTURE_CUBE_MAP,M);for(let N=0;N<6;N++)if(M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ue(J.__webglFramebuffer[N][H],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,H);else ue(J.__webglFramebuffer[N],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);w(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(V){for(let N=0,H=me.length;N<H;N++){let oe=me[N],R=i.get(oe),ne=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,R.__webglTexture),ze(ne,oe),ue(J.__webglFramebuffer,A,oe,n.COLOR_ATTACHMENT0+N,ne,0),w(oe)&&v(ne)}t.unbindTexture()}else{let N=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(N=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Ee.__webglTexture),ze(N,M),M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ue(J.__webglFramebuffer[H],A,M,n.COLOR_ATTACHMENT0,N,H);else ue(J.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,N,0);w(M)?v(N):M.mipmaps.length>0&&n.texParameteri(N,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Le(A)}function I(A){let M=A.textures;for(let J=0,Ee=M.length;J<Ee;J++){let me=M[J];if(w(me)&&me.mipmapsAutoUpdate===!0){let B=T(A),V=i.get(me).__webglTexture;t.bindTexture(B,V),v(B),t.unbindTexture()}}}let Ve=[];function ke(A){if(A.samples>0){if(we(A)===!1){let M=A.textures,J=A.width,Ee=A.height,me=n.COLOR_BUFFER_BIT,B=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(A),N=M.length>1;if(N)for(let oe=0;oe<M.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let oe=0;oe<M.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[oe]);let R=i.get(M[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,J,Ee,0,0,J,Ee,me,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ve.push(B),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let oe=0;oe<M.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,V.__webglColorRenderbuffer[oe]);let R=i.get(M[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function it(A){return Math.min(s.maxSamples,A.samples)}function we(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ct(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ze(A,M){let J=A.colorSpace,Ee=A.format,me=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||J!==ma&&J!==ts&&(yt.getTransfer(J)===St?(Ee!==fi||me!==Un)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",J)),M}function Ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=de,this.getTextureUnits=ge,this.setTextureUnits=De,this.setTexture2D=z,this.setTexture2DArray=fe,this.setTexture3D=Se,this.setTextureCube=ve,this.rebindTextures=Ie,this.setupRenderTarget=be,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=we,this.dispose=Y}function I_(n,e){function t(i,s=ts){let r,a=yt.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===ou)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===fi)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Za||i===$a||i===Ka||i===Qa)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===ja||i===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ac)return r.COMPRESSED_R11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===yc||i===xc||i===vc||i===_c||i===Mc||i===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===wc||i===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Ac||i===eo||i===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",u=new Pu,m={},_=t.getContextAttributes(),w=null,v=null,T=[],E=[],x=new Te,S=null,D=null,C=new Kt;C.viewport=new Tt;let U=new Kt;U.viewport=new Tt;let O=[C,U],ee=new Hl,P=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let z=T[G];return z===void 0&&(z=new Er,T[G]=z),z.getTargetRaySpace()},this.getControllerGrip=function(G){let z=T[G];return z===void 0&&(z=new Er,T[G]=z),z.getGripSpace()},this.getHand=function(G){let z=T[G];return z===void 0&&(z=new Er,T[G]=z),z.getHandSpace()};function Q(G){let z=E.indexOf(G.inputSource);if(z===-1)return;let fe=T[z];fe!==void 0&&(fe.update(G.inputSource,G.frame,c||a),fe.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",pe);for(let G=0;G<T.length;G++){let z=E[G];z!==null&&(E[G]=null,T[G].disconnect(z))}P=null,Y=null,u.reset();for(let G in m)delete m[G];if(e.setRenderTarget(w),f=null,d=null,p=null,s=null,v=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",pe),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Se=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?es:Ki,Se=_.stencil?qs:ui);let ce={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Rn(d.textureWidth,d.textureHeight,{format:fi,type:Un,depthTexture:new Qi(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Rn(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function pe(G){for(let z=0;z<G.removed.length;z++){let fe=G.removed[z],Se=E.indexOf(fe);Se>=0&&(E[Se]=null,T[Se].disconnect(fe))}for(let z=0;z<G.added.length;z++){let fe=G.added[z],Se=E.indexOf(fe);if(Se===-1){for(let ce=0;ce<T.length;ce++)if(ce>=E.length){E.push(fe),Se=ce;break}else if(E[ce]===null){E[ce]=fe,Se=ce;break}if(Se===-1)break}let ve=T[Se];ve&&ve.connect(fe)}}function j(G,z){z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let z=G.near,fe=G.far;u.texture!==null&&(u.depthNear>0&&(z=u.depthNear),u.depthFar>0&&(fe=u.depthFar)),ee.near=U.near=C.near=z,ee.far=U.far=C.far=fe,(P!==ee.near||Y!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),P=ee.near,Y=ee.far),ee.layers.mask=G.layers.mask|6,C.layers.mask=ee.layers.mask&-5,U.layers.mask=ee.layers.mask&-3;let Se=G.parent,ve=ee.cameras;j(ee,Se);for(let ce=0;ce<ve.length;ce++)j(ve[ce],Se);ee.projectionMatrix.copy(C.projectionMatrix),ee.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),de(G,ee,Se)};function de(G,z,fe){fe===null?G.matrix.copy(z.matrixWorld):(G.matrix.copy(fe.matrixWorld),G.matrix.invert(),G.matrix.multiply(z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=dl*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(ee)},this.getCameraTexture=function(G){return m[G]};let ge=null;function De(G,z){if(h=z.getViewerPose(c||a),g=z,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Se=!1;fe.length!==ee.cameras.length&&(ee.cameras.length=0,Se=!0);for(let Ae=0;Ae<fe.length;Ae++){let ze=fe[Ae],Xe=null;if(f!==null)Xe=f.getViewport(ze);else{let he=p.getViewSubImage(d,ze);Xe=he.viewport,Ae===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let $=O[Ae];$===void 0&&($=new Kt,$.layers.enable(Ae),$.viewport=new Tt,O[Ae]=$),$.matrix.fromArray(ze.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ze.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ae===0&&(ee.matrix.copy($.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),Se===!0&&ee.cameras.push($)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Ae=p.getDepthInformation(fe[0]);Ae&&Ae.isValid&&Ae.texture&&u.init(Ae,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Ae=0;Ae<fe.length;Ae++){let ze=fe[Ae].camera;if(ze){let Xe=m[ze];Xe||(Xe=new Aa,m[ze]=Xe);let $=p.getCameraImage(ze);Xe.sourceTexture=$}}}}for(let fe=0;fe<T.length;fe++){let Se=E[fe],ve=T[fe];Se!==null&&ve!==void 0&&ve.update(Se,z,c||a)}ge&&ge(G,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}let _e=new pp;_e.setAnimationLoop(De),this.setAnimationLoop=function(G){ge=G},this.dispose=function(){}}},N_=new xt,wp=new tt;wp.set(-1,0,0,0,1,0,0,0,1);function D_(n,e){function t(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function i(u,m){m.color.getRGB(u.fogColor.value,vu(n)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,_,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),p(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),d(u,m),m.isMeshPhysicalMaterial&&f(u,m,v)):m.isMeshMatcapMaterial?(r(u,m),g(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),y(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(a(u,m),m.isLineDashedMaterial&&o(u,m)):m.isPointsMaterial?l(u,m,_,w):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,t(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===hn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,t(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===hn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,t(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,t(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let _=e.get(m),w=_.envMap,v=_.envMapRotation;w&&(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(wp),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,u.aoMapTransform))}function a(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform))}function o(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function l(u,m,_,w){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*_,u.scale.value=w*.5,m.map&&(u.map.value=m.map,t(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function p(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function d(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function f(u,m,_){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function y(u,m){let _=e.get(m).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U_(n,e,t,i){let s={},r={};function a(_,w){let v=w.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,w){let v=s[_.id];v===void 0&&(g(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",u));let T=w.program;i.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let w=n.createBuffer(),v=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],v=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,x=v.length;E<x;E++){let S=v[E];if(Array.isArray(S))for(let D=0,C=S.length;D<C;D++)h(S[D],E,D,T);else h(S,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,v,T){if(d(_,w,v,T)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let C=x[D],U=y(C,!0);p(C,_.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function p(_,w,v){typeof _=="number"||typeof _=="boolean"?w[v]=_:_.isMatrix3?(w[v]=_.elements[0],w[v+1]=_.elements[1],w[v+2]=_.elements[2],w[v+3]=0,w[v+4]=_.elements[3],w[v+5]=_.elements[4],w[v+6]=_.elements[5],w[v+7]=0,w[v+8]=_.elements[6],w[v+9]=_.elements[7],w[v+10]=_.elements[8],w[v+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-v),v):_.toArray(w,v)}function d(_,w,v,T){let E=_.value,x=w+"_"+v;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let S=T[x],D=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(D=!0);return D}return f(E,T,x)}function f(_,w,v){if(w[v]===void 0)return typeof _=="number"||typeof _=="boolean"?w[v]=_:ArrayBuffer.isView(_)?w[v]=_.slice():w[v]=_.clone(),!0;{let T=w[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let w=_.uniforms,v=0,T=16;for(let x=0,S=w.length;x<S;x++){let D=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,U=D.length;C<U;C++){let O=D[C],ee=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(w[x])||Array.isArray(O.value),Y=v;for(let X=0,pe=ee.length;X<pe;X++){let j=ee[X],de=y(j,P),ge=v%T,De=ge%de.boundary,_e=ge+De;v+=De,_e!==0&&T-_e<de.storage&&(v+=T-_e),X===0&&(Y=v),v+=de.storage}let Q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Q((v-Y)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Y}}let E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function y(_,w){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function u(_){let w=_.target;w.removeEventListener("dispose",u),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function O_(){return Li===null&&(Li=new ps(F_,16,16,ws,di),Li.name="DFG_LUT",Li.minFilter=cn,Li.magFilter=cn,Li.wrapS=Yn,Li.wrapT=Yn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Pc=class{constructor(e={}){let{canvas:t=Df(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,u=new Set([Ql,Kl,$l]),m=new Set([Un,ui,Ur,qs,Yl,Jl]),_=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,O=null,ee=null,P=null,Y=null;this._outputColorSpace=vn;let Q=0,X=0,pe=null,j=-1,de=null,ge=new Tt,De=new Tt,_e=null,G=new Qe(0),z=0,fe=t.width,Se=t.height,ve=1,ce=null,Pe=null,Ae=new Tt(0,0,fe,Se),ze=new Tt(0,0,fe,Se),Xe=!1,$=new ms,he=new yl,W=!1,ae=!1,ue=new xt,Re=new L,Me=new Tt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function be(){return pe===null?ve:1}let I=i;function Ve(b,F){return t.getContext(b,F)}let ke,it,we,ct,Ze,Ke,A,M,J,Ee,me,B,V,N,H,oe,R,ne,k,xe,ye,re,Ne;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",ie,!1),I===null){let F="webgl2";if(I=Ve(F,b),I===null)throw Ve(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(b){throw t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),et("WebGLRenderer: "+b.message),b}function Ce(){ke=new Jx(I),ke.init(),ye=new I_(I,ke),it=new Ox(I,ke,e,ye),we=new R_(I,ke),it.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),ee=I.createFramebuffer(),P=I.createFramebuffer(),Y=I.createFramebuffer(),ct=new Kx(I),Ze=new p_,Ke=new C_(I,ke,we,Ze,it,ye,ct),A=new Yx(C),M=new j0(I),re=new Ux(I,M),J=new Zx(I,M,ct,re),Ee=new jx(I,J,M,re,ct),ne=new Qx(I,it,Ke),H=new kx(Ze),me=new f_(C,A,ke,it,re,H),B=new D_(C,Ze),V=new g_,N=new S_(ke),R=new Dx(C,A,we,Ee,g,l),oe=new A_(C,Ee,it),Ne=new U_(I,ct,it,we),k=new Fx(I,ke,ct),xe=new $x(I,ke,ct),ct.programs=me.programs,C.capabilities=it,C.extensions=ke,C.properties=Ze,C.renderLists=V,C.shadowMap=oe,C.state=we,C.info=ct}y!==Un&&(D=new tv(y,t.width,t.height,o,s,r));let le=new Lu(C,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(fe,Se,!1))},this.getSize=function(b){return b.set(fe,Se)},this.setSize=function(b,F,se=!0){if(le.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=b,Se=F,t.width=Math.floor(b*ve),t.height=Math.floor(F*ve),se===!0&&(t.style.width=b+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(fe*ve,Se*ve).floor()},this.setDrawingBufferSize=function(b,F,se){fe=b,Se=F,ve=se,t.width=Math.floor(b*se),t.height=Math.floor(F*se),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(y===Un){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ge)},this.getViewport=function(b){return b.copy(Ae)},this.setViewport=function(b,F,se,Z){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,F,se,Z),we.viewport(ge.copy(Ae).multiplyScalar(be()).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,F,se,Z){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,F,se,Z),we.scissor(De.copy(ze).multiplyScalar(be()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(b){we.setScissorTest(Xe=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){Pe=b},this.getClearColor=function(b){return b.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,se=!0){let Z=0;if(b){let K=!1;if(pe!==null){let Fe=pe.texture.format;K=u.has(Fe)}if(K){let Fe=pe.texture.type,qe=m.has(Fe),Ue=R.getClearColor(),He=R.getClearAlpha(),$e=Ue.r,rt=Ue.g,mt=Ue.b;qe?(_[0]=$e,_[1]=rt,_[2]=mt,_[3]=He,I.clearBufferuiv(I.COLOR,0,_)):(w[0]=$e,w[1]=rt,w[2]=mt,w[3]=He,I.clearBufferiv(I.COLOR,0,w))}else Z|=I.COLOR_BUFFER_BIT}F&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),R.dispose(),V.dispose(),N.dispose(),Ke.dispose(),Ze.dispose(),A.dispose(),Ee.dispose(),J.dispose(),re.dispose(),Ne.dispose(),me.dispose(),le.dispose(),le.removeEventListener("sessionstart",tn),le.removeEventListener("sessionend",as),Bn.stop()};function q(b){b.preventDefault(),gu("WebGLRenderer: Context Lost."),U=!0}function te(){gu("WebGLRenderer: Context Restored."),U=!1;let b=ct.autoReset,F=oe.enabled,se=oe.autoUpdate,Z=oe.needsUpdate,K=oe.type;Ce(),ct.autoReset=b,oe.enabled=F,oe.autoUpdate=se,oe.needsUpdate=Z,oe.type=K}function ie(b){et("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Be(b){let F=b.target;F.removeEventListener("dispose",Be),at(F)}function at(b){dt(b),Ze.remove(b)}function dt(b){let F=Ze.get(b).programs;F!==void 0&&(F.forEach(function(se){me.releaseProgram(se)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,se,Z,K,Fe){F===null&&(F=Le);let qe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ue=Fm(b,F,se,Z,K);we.setMaterial(Z,qe);let He=se.index,$e=1;if(Z.wireframe===!0){if(He=J.getWireframeAttribute(se),He===void 0)return;$e=2}let rt=se.drawRange,mt=se.attributes.position,Ye=rt.start*$e,gt=(rt.start+rt.count)*$e;Fe!==null&&(Ye=Math.max(Ye,Fe.start*$e),gt=Math.min(gt,(Fe.start+Fe.count)*$e)),He!==null?(Ye=Math.max(Ye,0),gt=Math.min(gt,He.count)):mt!=null&&(Ye=Math.max(Ye,0),gt=Math.min(gt,mt.count));let Wt=gt-Ye;if(Wt<0||Wt===1/0)return;re.setup(K,Z,Ue,se,He);let Rt,Et=k;if(He!==null&&(Rt=M.get(He),Et=xe,Et.setIndex(Rt)),K.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*be()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(K.isLine){let mn=Z.linewidth;mn===void 0&&(mn=1),we.setLineWidth(mn*be()),K.isLineSegments?Et.setMode(I.LINES):K.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else K.isPoints?Et.setMode(I.POINTS):K.isSprite&&Et.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let mn=K._multiDrawStarts,Je=K._multiDrawCounts,En=K._multiDrawCount,Mt=He?M.get(He).bytesPerElement:1,Ls=Ze.get(Z).currentProgram.getUniforms();for(let gn=0;gn<En;gn++)Ls.setValue(I,"_gl_DrawID",gn),Et.render(mn[gn]/Mt,Je[gn])}else if(K.isInstancedMesh)Et.renderInstances(Ye,Wt,K.count);else if(se.isInstancedBufferGeometry){let mn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Je=Math.min(se.instanceCount,mn);Et.renderInstances(Ye,Wt,Je)}else Et.render(Ye,Wt)};function Ht(b,F,se,Z){O!==null&&b.isNodeMaterial&&O.setObject(Z,b),W===!0&&H.setState(b,se,!1),b.transparent===!0&&b.side===un&&b.forceSinglePass===!1?(b.side=hn,b.needsUpdate=!0,na(b,F,Z),b.side=Ii,b.needsUpdate=!0,na(b,F,Z),b.side=un):na(b,F,Z)}this.compile=function(b,F,se=null){se===null&&(se=b),O!==null&&O.renderStart(b,F,se),E=N.get(se),E.init(F),S.push(E),se.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),b!==se&&b.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ae=this.localClippingEnabled,W=H.init(this.clippingPlanes,ae),W===!0&&H.setGlobalState(this.clippingPlanes,F),O!==null&&oe.render(E.state.shadowsArray,se,F);let Z=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Fe=K.material;if(Fe)if(Array.isArray(Fe))for(let qe=0;qe<Fe.length;qe++){let Ue=Fe[qe];Ht(Ue,se,F,K),Z.add(Ue)}else Ht(Fe,se,F,K),Z.add(Fe)}),E=S.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(b,F,se=null){let Z=this.compile(b,F,se);return new Promise(K=>{function Fe(){if(Z.forEach(function(qe){let He=Ze.get(qe).currentProgram;(He===void 0||He.isReady())&&Z.delete(qe)}),Z.size===0){K(b);return}setTimeout(Fe,10)}ke.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let en=null;function ni(b){en&&en(b)}function tn(){Bn.stop()}function as(){Bn.start()}let Bn=new pp;Bn.setAnimationLoop(ni),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(b){en=b,le.setAnimationLoop(b),b===null?Bn.stop():Bn.start()},le.addEventListener("sessionstart",tn),le.addEventListener("sessionend",as),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(b,F);let se=le.enabled===!0&&le.isPresenting===!0,Z=D!==null&&(pe===null||se)&&D.begin(C,pe);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,F,pe),E=N.get(b,S.length),E.init(F),E.state.textureUnits=Ke.getTextureUnits(),S.push(E),ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):$.setFromProjectionMatrix(ue,Jn,F.reversedDepth),ae=this.localClippingEnabled,W=H.init(this.clippingPlanes,ae),T=V.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let qe=C.xr.getDepthSensingMesh();qe!==null&&Gi(qe,F,-1/0,C.sortObjects)}Gi(b,F,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(ce,Pe),Ie=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ie&&R.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),W===!0&&H.beginShadows();let K=E.state.shadowsArray;if(oe.render(K,b,F),W===!0&&H.endShadows(),(Z&&D.hasRenderPass())===!1){let qe=T.opaque,Ue=T.transmissive;if(E.setupLights(),F.isArrayCamera){let He=F.cameras;if(Ue.length>0)for(let $e=0,rt=He.length;$e<rt;$e++){let mt=He[$e];ta(qe,Ue,b,mt)}Ie&&R.render(b);for(let $e=0,rt=He.length;$e<rt;$e++){let mt=He[$e];Ps(T,b,mt,mt.viewport)}}else Ue.length>0&&ta(qe,Ue,b,F),Ie&&R.render(b),Ps(T,b,F)}pe!==null&&X===0&&(Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe)),Z&&D.end(C),b.isScene===!0&&b.onAfterRender(C,b,F),re.resetDefaultState(),j=-1,de=null,S.pop(),S.length>0?(E=S[S.length-1],Ke.setTextureUnits(E.state.textureUnits),W===!0&&H.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Gi(b,F,se,Z){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let qe=F.isArrayCamera?he:$;if(!b.frustumCulled||b.intersectsFrustum(qe)){Z&&Me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ue);let Ue=Ee.update(b),He=b.material;He.visible&&T.push(b,Ue,He,se,Me.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let qe=F.isArrayCamera?he:$;if(!b.frustumCulled||b.intersectsFrustum(qe)){let Ue=Ee.update(b),He=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Me.copy(b.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Me.copy(Ue.boundingSphere.center)),Me.applyMatrix4(b.matrixWorld).applyMatrix4(ue)),Array.isArray(He)){let $e=Ue.groups;for(let rt=0,mt=$e.length;rt<mt;rt++){let Ye=$e[rt],gt=He[Ye.materialIndex];gt&&gt.visible&&T.push(b,Ue,gt,se,Me.z,Ye,F)}}else He.visible&&T.push(b,Ue,He,se,Me.z,null,F)}}}let Fe=b.children;for(let qe=0,Ue=Fe.length;qe<Ue;qe++)Gi(Fe[qe],F,se,Z)}function Ps(b,F,se,Z){let{opaque:K,transmissive:Fe,transparent:qe}=b;E.setupLightsView(se),W===!0&&H.setGlobalState(C.clippingPlanes,se),Z&&we.viewport(ge.copy(Z)),K.length>0&&Vi(K,F,se),Fe.length>0&&Vi(Fe,F,se),qe.length>0&&Vi(qe,F,se),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function ta(b,F,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Ye=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Rn(1,1,{generateMipmaps:!0,type:Ye?di:Un,minFilter:hi,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Fe=E.state.transmissionRenderTarget[Z.id],qe=Z.viewport||ge;Fe.setSize(qe.z*C.transmissionResolutionScale,qe.w*C.transmissionResolutionScale);let Ue=C.getRenderTarget(),He=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(Fe),C.getClearColor(G),z=C.getClearAlpha(),z<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&R.render(se);let rt=C.toneMapping;C.toneMapping=Pi;let mt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),W===!0&&H.setGlobalState(C.clippingPlanes,Z),Vi(b,se,Z),Ke.updateMultisampleRenderTarget(Fe),Ke.updateRenderTargetMipmap(Fe),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let gt=0,Wt=F.length;gt<Wt;gt++){let Rt=F[gt],{object:Et,geometry:mn,material:Je,group:En}=Rt;if(Je.side===un&&Et.layers.test(Z.layers)){let Mt=Je.side;Je.side=hn,Je.needsUpdate=!0,hd(Et,se,Z,mn,Je,En),Je.side=Mt,Je.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ke.updateMultisampleRenderTarget(Fe),Ke.updateRenderTargetMipmap(Fe))}C.setRenderTarget(Ue,He,$e),C.setClearColor(G,z),mt!==void 0&&(Z.viewport=mt),C.toneMapping=rt}function Vi(b,F,se){let Z=F.isScene===!0?F.overrideMaterial:null;for(let K=0,Fe=b.length;K<Fe;K++){let qe=b[K],{object:Ue,geometry:He,group:$e}=qe,rt=qe.material;rt.allowOverride===!0&&Z!==null&&(rt=Z),Ue.layers.test(se.layers)&&hd(Ue,F,se,He,rt,$e)}}function hd(b,F,se,Z,K,Fe){O!==null&&K.isNodeMaterial&&O.setObject(b,K),b.onBeforeRender(C,F,se,Z,K,Fe),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(C,F,se,Z,b,Fe),K.transparent===!0&&K.side===un&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,C.renderBufferDirect(se,F,Z,K,b,Fe),K.side=Ii,K.needsUpdate=!0,C.renderBufferDirect(se,F,Z,K,b,Fe),K.side=un):C.renderBufferDirect(se,F,Z,K,b,Fe),b.onAfterRender(C,F,se,Z,K,Fe)}function ud(b){let F=0;for(let se of b)se.texture!==null&&F++;return F}function na(b,F,se){F.isScene!==!0&&(F=Le);let Z=Ze.get(b),K=E.state.lights,Fe=E.state.shadowsArray,qe=K.state.version,Ue=me.getParameters(b,K.state,Fe,F,se,E.state.lightProbeGridArray),He=me.getProgramCacheKey(Ue),$e=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;let rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=A.get(b.envMap||Z.environment,rt),Z.envMapRotation=Z.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",Be),$e=new Map,Z.programs=$e,Z.programVariants=new Map);let mt=$e.get(He);if(mt!==void 0){if(Z.currentProgram===mt&&Z.lightsStateVersion===qe)return fd(b,Ue),mt}else Ue.uniforms=me.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,se,Ue),b.onBeforeCompile(Ue,C),mt=me.acquireProgram(Ue,He),$e.set(He,mt),Z.uniforms=Ue.uniforms;let Ye=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=H.uniform),fd(b,Ue),Z.needsLights=km(b),Z.lightsStateVersion=qe,Z.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.sunLights.value=K.state.sun,Ye.sunLightShadows.value=K.state.sunShadow,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.sunShadowMatrix.value=K.state.sunShadowMatrix,Ye.sunShadowCascade.value=K.state.sunShadowCascade,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=ud(E.state.lightProbeGridArray),Z.currentProgram=mt,Z.uniformsList=null,mt}function Um(b,F,se,Z,K){let Fe=Ze.get(b),qe=Fe.currentProgram.id+","+Z+","+K,Ue=Fe.programVariants.get(qe);return Ue===void 0?(Ue=na(b,F,se),Fe.programVariants.set(qe,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=Z,Fe.toneMapping=K),Ue}function dd(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Or.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function fd(b,F){let se=Ze.get(b);se.outputColorSpace=F.outputColorSpace,se.batching=F.batching,se.batchingColor=F.batchingColor,se.instancing=F.instancing,se.instancingColor=F.instancingColor,se.instancingMorph=F.instancingMorph,se.skinning=F.skinning,se.morphTargets=F.morphTargets,se.morphNormals=F.morphNormals,se.morphColors=F.morphColors,se.morphTargetsCount=F.morphTargetsCount,se.numClippingPlanes=F.numClippingPlanes,se.numIntersection=F.numClipIntersection,se.vertexAlphas=F.vertexAlphas,se.vertexTangents=F.vertexTangents,se.toneMapping=F.toneMapping}function Fm(b,F,se,Z,K){F.isScene!==!0&&(F=Le),Ke.resetTextureUnits();let Fe=F.fog,qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,Ue=pe===null?C.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:yt.workingColorSpace,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,$e=A.get(Z.envMap||qe,He),rt=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,mt=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ye=!!se.morphAttributes.position,gt=!!se.morphAttributes.normal,Wt=!!se.morphAttributes.color,Rt=Pi;Z.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let Et=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mn=Et!==void 0?Et.length:0,Je=Ze.get(Z),En=E.state.lights;if(W===!0&&(ae===!0||b!==de)){let Nt=b===de&&Z.id===j;H.setState(Z,b,Nt)}let Mt=!1,Ls=!1;Z.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==En.state.version||K.isBatchedMesh&&Je.batching===!1||!K.isBatchedMesh&&Je.batching===!0||K.isBatchedMesh&&Je.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Je.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Je.instancing===!1||!K.isInstancedMesh&&Je.instancing===!0||K.isSkinnedMesh&&Je.skinning===!1||!K.isSkinnedMesh&&Je.skinning===!0||K.isInstancedMesh&&Je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Je.instancingMorph===!1&&K.morphTexture!==null||Je.envMap!==$e||Z.fog===!0&&Je.fog!==Fe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==H.numPlanes||Je.numIntersection!==H.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==mt||Je.morphTargets!==Ye||Je.morphNormals!==gt||Je.morphColors!==Wt||Je.morphTargetsCount!==mn||Je.numLightProbeGrids!==ud(E.state.lightProbeGridArray)?Mt=!0:(Je.outputColorSpace!==Ue||Je.toneMapping!==Rt)&&(Ls=!0):(Mt=!0,Je.__version=Z.version);let gn=Je.currentProgram;(Mt===!0||Ls===!0)&&(gn=Ls===!0?Um(Z,F,K,Ue,Rt):na(Z,F,K),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,gn,Je));let Eo=!1,os=!1,Ns=!1,vt=gn.getUniforms(),ln=Je.uniforms;if(we.useProgram(gn.program)&&(Eo=!0,os=!0,Ns=!0),Z.id!==j&&(j=Z.id,os=!0),Eo||de!==b){we.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),vt.setValue(I,"projectionMatrix",b.projectionMatrix),vt.setValue(I,"viewMatrix",b.matrixWorldInverse);let nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(I,Re.setFromMatrixPosition(b.matrixWorld)),it.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&vt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),de!==b&&(de=b,os=!0,Ns=!0)}if(Je.needsLights&&(En.state.sunShadowMap.length>0&&vt.setValue(I,"sunShadowMap",En.state.sunShadowMap,Ke),En.state.directionalShadowMap.length>0&&vt.setValue(I,"directionalShadowMap",En.state.directionalShadowMap,Ke),En.state.spotShadowMap.length>0&&vt.setValue(I,"spotShadowMap",En.state.spotShadowMap,Ke),En.state.pointShadowMap.length>0&&vt.setValue(I,"pointShadowMap",En.state.pointShadowMap,Ke)),K.isSkinnedMesh){vt.setOptional(I,K,"bindMatrix"),vt.setOptional(I,K,"bindMatrixInverse");let Nt=K.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),vt.setValue(I,"boneTexture",Nt.boneTexture,Ke))}K.isBatchedMesh&&(vt.setOptional(I,K,"batchingTexture"),vt.setValue(I,"batchingTexture",K._matricesTexture,Ke),vt.setOptional(I,K,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",K._indirectTexture,Ke),vt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",K._colorsTexture,Ke));let ii=se.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ne.update(K,se,gn),(os||Je.receiveShadow!==K.receiveShadow)&&(Je.receiveShadow=K.receiveShadow,vt.setValue(I,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=O_()),os){if(vt.setValue(I,"toneMappingExposure",C.toneMappingExposure),Je.needsLights&&Om(ln,Ns),Fe&&Z.fog===!0&&B.refreshFogUniforms(ln,Fe),B.refreshMaterialUniforms(ln,Z,ve,Se,E.state.transmissionRenderTarget[b.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Nt=v,nn=0;for(let Wi of E.state.lightProbeGridArray)Wi.texture!==null&&(Nt.textures[nn]=Wi.texture,Nt.min[nn]=Wi.boundingBox.min,Nt.max[nn]=Wi.boundingBox.max,Nt.resolution[nn]=Wi.resolution,nn++);for(let Wi in Nt)Nt[Wi].length=nn;ln.probesSH.value=Nt.textures,ln.probesMin.value=Nt.min,ln.probesMax.value=Nt.max,ln.probesResolution.value=Nt.resolution}Or.upload(I,dd(Je),ln,Ke)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Or.upload(I,dd(Je),ln,Ke),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&vt.setValue(I,"center",K.center),vt.setValue(I,"modelViewMatrix",K.modelViewMatrix),vt.setValue(I,"normalMatrix",K.normalMatrix),vt.setValue(I,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Nt=Z.uniformsGroups;for(let nn=0,Wi=Nt.length;nn<Wi;nn++){let md=Nt[nn];Ne.update(md,gn),Ne.bind(md,gn)}}return gn}function Om(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function km(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(b,F,se){let Z=Ze.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ze.get(b.texture).__webglTexture=F,Ze.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let se=Ze.get(b);se.__webglFramebuffer=F,se.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,se=0){pe=b,Q=F,X=se;let Z=null,K=!1,Fe=!1;if(b){let Ue=Ze.get(b);if(Ue.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(I.FRAMEBUFFER,Ue.__webglFramebuffer),ge.copy(b.viewport),De.copy(b.scissor),_e=b.scissorTest,we.viewport(ge),we.scissor(De),we.setScissorTest(_e),j=-1;return}else if(Ue.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(Ue.__hasExternalTextures)Ke.rebindTextures(b,Ze.get(b.texture).__webglTexture,Ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let rt=b.depthTexture;if(Ue.__boundDepthTexture!==rt){if(rt!==null&&Ze.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}let He=b.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let $e=Ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[F])?Z=$e[F][se]:Z=$e[F],K=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?Z=Ze.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?Z=$e[se]:Z=$e,ge.copy(b.viewport),De.copy(b.scissor),_e=b.scissorTest}else ge.copy(Ae).multiplyScalar(ve).floor(),De.copy(ze).multiplyScalar(ve).floor(),_e=Xe;if(se!==0&&(Z=ee),we.bindFramebuffer(I.FRAMEBUFFER,Z)&&we.drawBuffers(b,Z),we.viewport(ge),we.scissor(De),we.setScissorTest(_e),K){let Ue=Ze.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ue.__webglTexture,se)}else if(Fe){let Ue=F;for(let He=0;He<b.textures.length;He++){let $e=Ze.get(b.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,$e.__webglTexture,se,Ue)}}else if(b!==null&&se!==0){let Ue=Ze.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,se)}j=-1};function pd(b){let F=Ze.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=it.textureFormatReadable(b.format),F.__typeReadable=it.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,se,Z,K,Fe,qe,Ue=0){if(!(b&&b.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(He=He[qe],Array.isArray(He)&&(He=He[0])),He){we.bindFramebuffer(I.FRAMEBUFFER,He);try{let $e=b.textures[Ue],rt=$e.format,mt=$e.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue);let Ye=pd($e);if(Ye.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-Z&&se>=0&&se<=b.height-K&&I.readPixels(F,se,Z,K,ye.convert(rt),ye.convert(mt),Fe)}finally{let $e=pe!==null?Ze.get(pe).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,F,se,Z,K,Fe,qe,Ue=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(He=He[qe],Array.isArray(He)&&(He=He[0])),He)if(F>=0&&F<=b.width-Z&&se>=0&&se<=b.height-K){we.bindFramebuffer(I.FRAMEBUFFER,He);let $e=b.textures[Ue],rt=$e.format,mt=$e.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue);let Ye=pd($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,gt),I.bufferData(I.PIXEL_PACK_BUFFER,Fe.byteLength,I.STREAM_READ),I.readPixels(F,se,Z,K,ye.convert(rt),ye.convert(mt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Wt=pe!==null?Ze.get(pe).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,Wt);let Rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ff(I,Rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,gt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Fe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(gt),I.deleteSync(Rt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,se=0){let Z=Math.pow(2,-se),K=Math.floor(b.image.width*Z),Fe=Math.floor(b.image.height*Z),qe=F!==null?F.x:0,Ue=F!==null?F.y:0;Ke.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,se,0,0,qe,Ue,K,Fe),we.unbindTexture()},this.copyTextureToTexture=function(b,F,se=null,Z=null,K=0,Fe=0){let qe,Ue,He,$e,rt,mt,Ye,gt,Wt,Rt=b.isCompressedTexture?b.mipmaps[Fe]:b.image;if(se!==null)qe=se.max.x-se.min.x,Ue=se.max.y-se.min.y,He=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,rt=se.min.y,mt=se.isBox3?se.min.z:0;else{let vt=Math.pow(2,-K);qe=Math.floor(Rt.width*vt),Ue=Math.floor(Rt.height*vt),b.isDataArrayTexture?He=Rt.depth:b.isData3DTexture?He=Math.floor(Rt.depth*vt):He=1,$e=0,rt=0,mt=0}Z!==null?(Ye=Z.x,gt=Z.y,Wt=Z.z):(Ye=0,gt=0,Wt=0);let Et=ye.convert(F.format),mn=ye.convert(F.type),Je;F.isData3DTexture?(Ke.setTexture3D(F,0),Je=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ke.setTexture2DArray(F,0),Je=I.TEXTURE_2D_ARRAY):(Ke.setTexture2D(F,0),Je=I.TEXTURE_2D),we.activeTexture(I.TEXTURE0),we.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),we.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),we.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let En=we.getParameter(I.UNPACK_ROW_LENGTH),Mt=we.getParameter(I.UNPACK_IMAGE_HEIGHT),Ls=we.getParameter(I.UNPACK_SKIP_PIXELS),gn=we.getParameter(I.UNPACK_SKIP_ROWS),Eo=we.getParameter(I.UNPACK_SKIP_IMAGES);we.pixelStorei(I.UNPACK_ROW_LENGTH,Rt.width),we.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt.height),we.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),we.pixelStorei(I.UNPACK_SKIP_ROWS,rt),we.pixelStorei(I.UNPACK_SKIP_IMAGES,mt);let os=b.isDataArrayTexture||b.isData3DTexture,Ns=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let vt=Ze.get(b),ln=Ze.get(F),ii=Ze.get(vt.__renderTarget),Nt=Ze.get(ln.__renderTarget);we.bindFramebuffer(I.READ_FRAMEBUFFER,ii.__webglFramebuffer),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let nn=0;nn<He;nn++)os&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.get(b).__webglTexture,K,mt+nn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.get(F).__webglTexture,Fe,Wt+nn)),I.blitFramebuffer($e,rt,$e+qe,rt+Ue,Ye,gt,Ye+qe,gt+Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||Ze.has(b)){let vt=Ze.get(b),ln=Ze.get(F);we.bindFramebuffer(I.READ_FRAMEBUFFER,P),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,Y);for(let ii=0;ii<He;ii++)os?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.__webglTexture,K,mt+ii):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,K),Ns?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,Fe,Wt+ii):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,Fe),K!==0?I.blitFramebuffer($e,rt,$e+qe,rt+Ue,Ye,gt,Ye+qe,gt+Ue,I.COLOR_BUFFER_BIT,I.NEAREST):Ns?I.copyTexSubImage3D(Je,Fe,Ye,gt,Wt+ii,$e,rt,qe,Ue):I.copyTexSubImage2D(Je,Fe,Ye,gt,$e,rt,qe,Ue);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ns?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Je,Fe,Ye,gt,Wt,qe,Ue,He,Et,mn,Rt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Je,Fe,Ye,gt,Wt,qe,Ue,He,Et,Rt.data):I.texSubImage3D(Je,Fe,Ye,gt,Wt,qe,Ue,He,Et,mn,Rt):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Fe,Ye,gt,qe,Ue,Et,mn,Rt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Fe,Ye,gt,Rt.width,Rt.height,Et,Rt.data):I.texSubImage2D(I.TEXTURE_2D,Fe,Ye,gt,qe,Ue,Et,mn,Rt);we.pixelStorei(I.UNPACK_ROW_LENGTH,En),we.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt),we.pixelStorei(I.UNPACK_SKIP_PIXELS,Ls),we.pixelStorei(I.UNPACK_SKIP_ROWS,gn),we.pixelStorei(I.UNPACK_SKIP_IMAGES,Eo),Fe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&I.generateMipmap(Je),we.unbindTexture()},this.initRenderTarget=function(b){Ze.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){Q=0,X=0,pe=null,we.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Nu=299792.458,Ep=59064e5,pi=1495978707e-1,zr=(Date.now()-Date.UTC(2025,0,1))/315576e5,Jt=(n,e,t,i,s)=>({id:n,name:e,r:t,x:i,...s}),Zs=[Jt("sun","Sun",695700,0,{kind:"sun",day:609,tilt:7.25,planet:!0,line:"A ball of plasma so big that 1.3 million Earths would fit inside.",facts:[["Surface","5,500 °C"],["Core","15 million °C"],["One turn","25 days at the middle, about 35 near the poles"],["Age","4.6 billion years"],["Share of everything","99.8% of the solar system’s mass"]],g:28,places:[["Sunspot group",17,-38,"A cooler patch, about 3,500 °C, where tangled magnetism holds the heat down. It only looks dark because everything around it is brighter. Many are wider than Earth."],["Sunspot pair",-14,52,"Spots often come in pairs, like the two ends of a magnet poking through the surface. Their number rises and falls over about 11 years."],["Prominence",22,-86,"A loop of glowing plasma held up by the Sun’s magnetic field. A big one could arch over many Earths in a row, and can last for weeks."],["Granules",-4,4,"The grainy pattern is boiling plasma. Each grain is about 1,000 km across, rises, cools and sinks again within about 10 minutes. (Drawn larger here so you can see them.)"],["Bright region",24,118,"Bright, magnetically busy areas called faculae crowd around sunspots. They more than make up for the light the spots block."],["Coronal hole",68,20,"Near the poles the magnetic field opens out into space, and the fastest solar wind streams away at up to 800 km a second."]]}),Jt("mercury","Mercury",2439.7,579e5,{day:1407.6,tilt:.03,planet:!0,tex:"mercury",bump:1.6,line:"The smallest planet and the fastest, racing round the Sun at 47 km a second.",facts:[["Year","88 Earth days"],["One turn","59 Earth days"],["Temperature","430 °C by day, −180 °C at night"],["Moons","None"]],g:3.7,places:[["Caloris Basin",30.5,170,"One of the biggest impact scars in the solar system, about 1,550 km wide. The shock went right through the planet and jumbled the ground on the far side."],["Rachmaninoff",27.6,57.4,"A double-ringed crater about 290 km wide. Its floor holds some of the youngest lava plains on Mercury."],["Kuiper",-11.3,-31.1,"A bright, fresh crater named for astronomer Gerard Kuiper, who worked on the first mission to fly past Mercury."],["Hokusai",57.8,16.8,"Splashes from this impact spread bright rays for thousands of kilometres across the planet. Named for the Japanese artist."],["Debussy",-33.9,12.5,"A rayed crater about 80 km wide, named for the composer. Mercury’s craters are named after artists, writers and musicians."],["Beethoven Basin",-20.8,-123.9,"About 630 km across and one of the largest old basins on Mercury."]]}),Jt("venus","Venus",6051.8,1082e5,{day:-5832.5,tilt:2.6,planet:!0,tex:"venus",under:"venus_under",underName:"See under the clouds",atmo:[1,.82,.5],atmoK:.9,flow:.5,line:"Nearly Earth’s twin in size, but the hottest planet of all, wrapped in clouds of acid.",facts:[["Year","225 Earth days"],["One turn","243 Earth days, backwards"],["Temperature","465 °C, day and night"],["Air pressure","92 times Earth’s"],["Moons","None"]],g:8.87,places:[["Maxwell Montes",65.2,3.3,"The highest mountains on Venus, about 11 km tall. It is the only big feature there named after a man: physicist James Clerk Maxwell.",1],["Ishtar Terra",70,-20,"A highland about the size of Australia, named for the Babylonian goddess of love.",1],["Aphrodite Terra",-6,100,"The largest highland on Venus, about as big as Africa and stretched along the equator.",1],["Maat Mons",.5,-165.4,"A volcano about 8 km high. Old radar images suggest one of its vents changed shape in 1991: a sign Venus still erupts.",1],["Beta Regio",25.3,-77.2,"A huge volcanic rise, split by a deep rift valley.",1],["Artemis Corona",-35,135,"A mysterious ring about 2,600 km wide, probably pushed up by hot rock rising from below.",1],["Venera 13 landing",-7.5,-57,"A Soviet lander touched down here in 1982 and survived 127 minutes, sending back colour pictures of flat, broken rock.",1],["Cloud tops",10,30,"The clouds are droplets of sulphuric acid. They whip around the planet in about four days, some sixty times faster than the ground below.",0]]}),Jt("earth","Earth",6371,1496e5,{day:23.934,tilt:23.4,planet:!0,tex:"earth",earth:!0,underName:"Clear the clouds away",atmo:[.32,.58,1],atmoK:1.15,line:"Everyone you have ever heard of lived here.",facts:[["Year","365.25 days"],["One turn","23 h 56 min"],["Temperature","15 °C on average"],["Moons","1"],["Water","Covers 71% of the surface"]],g:9.81,places:[["Mount Everest",28,86.9,"The highest point above the sea, 8,849 m. At this size it would stick out from the globe by less than a pixel."],["Mariana Trench",11.4,142.2,"The deepest place in the ocean, nearly 11 km down. Everest would fit inside with room to spare."],["Amazon Rainforest",-4,-62,"The largest rainforest, home to about one in ten known species."],["Sahara",23,12,"The largest hot desert, about the size of the United States. Its dust blows across the ocean and feeds the Amazon."],["Grand Canyon",36.1,-112.1,"Cut by the Colorado River, up to 1.8 km deep. The oldest rock at the bottom is about 1.8 billion years old."],["Great Barrier Reef",-18.3,147.7,"The largest structure made by living things, stretching about 2,300 km."],["Antarctica",-82,30,"Holds most of the world’s fresh water as ice, nearly 5 km thick in places."],["Chicxulub crater",21.3,-89.5,"An asteroid about 10 km wide struck here 66 million years ago and ended the age of the big dinosaurs."],["Cape Canaveral",28.5,-80.6,"Apollo 11 left for the Moon from next door, at Kennedy Space Center, on 16 July 1969."],["Greenland",72,-40,"The largest island. Its ice sheet is up to 3 km thick."]]}),Jt("moon","Moon",1737.4,149984400,{parent:"earth",orbit:[.16,.09],day:655.7,tilt:6.7,tex:"moon",bump:1.8,line:"Your measuring stick. At true size on this map, it is exactly one pixel wide.",facts:[["From Earth","384,400 km"],["One turn","27.3 days, the same as its orbit, so one side always faces us"],["Temperature","120 °C by day, −130 °C at night"],["Visitors","12 people have walked here"]],g:1.62,places:[["Sea of Tranquility",8.5,31.4,"Apollo 11 landed near its southern edge on 20 July 1969. The “seas” are really plains of old, dark lava."],["Tranquility Base",.67,23.47,"Where Neil Armstrong and Buzz Aldrin first stepped onto another world. Their footprints are still there: no wind blows them away."],["Tycho",-43.3,-11.4,"A young crater, about 108 million years old and 85 km wide. Its bright rays reach across much of the near side."],["Copernicus",9.6,-20.1,"A 93 km crater with stepped walls and mountains in the middle. You can find it with binoculars."],["Ocean of Storms",18,-57,"The largest dark lava plain. Apollo 12 landed here."],["Sea of Rains",33,-16,"An ancient basin about 1,100 km wide, flooded with lava. It makes the “right eye” of the Man in the Moon."],["Hadley Rille",26.1,3.6,"A winding lava channel over 100 km long. Apollo 15 drove the first Moon car beside it."],["South Pole–Aitken Basin",-53,-169,"The biggest and oldest known scar on the Moon, about 2,500 km wide, on the side never seen from Earth."],["Tsiolkovskiy",-20.4,129.1,"A dark-floored crater on the far side, first photographed in 1959."]]}),Jt("mars","Mars",3389.5,2279e5,{day:24.623,tilt:25.2,planet:!0,tex:"mars",bump:1,atmo:[.85,.6,.45],atmoK:.35,line:"A cold desert with the biggest volcano and the grandest canyon of any planet.",facts:[["Year","687 Earth days"],["One turn","24 h 37 min"],["Temperature","−63 °C on average"],["Moons","2 tiny ones, Phobos and Deimos"]],g:3.71,places:[["Olympus Mons",18.65,-133.8,"The tallest volcano known, about 22 km high and as wide as Arizona. Its slopes are so gentle you might not notice you were climbing."],["Valles Marineris",-13.9,-59.2,"A canyon 4,000 km long and up to 7 km deep. On Earth it would reach from New York to Los Angeles."],["Hellas Basin",-42.4,70.5,"A giant impact basin about 2,300 km wide, with the lowest ground on Mars."],["Jezero Crater",18.4,77.5,"Once a lake. The rover Perseverance landed here in 2021 to look for signs of ancient life, and brought a small helicopter."],["Gale Crater",-5.4,137.8,"The rover Curiosity has been climbing the mountain in the middle since 2012 and found that this place could once have supported life."],["North Polar Cap",87,0,"Layers of water ice, about 1,000 km across, with a frost of frozen carbon dioxide each winter."],["Syrtis Major",8.4,69.5,"A dark volcanic plain, and the first feature ever drawn on another planet, by Christiaan Huygens in 1659."],["Tharsis Volcanoes",.8,-113,"Three huge volcanoes in a row on a bulge the size of a continent."],["Cydonia",40.7,-9.5,"Home of the “Face on Mars”, a hill that looked like a face in a shadowy 1976 photo. Sharper pictures showed an ordinary hill."],["Elysium Planitia",4.5,135.6,"NASA’s InSight lander listened to more than 1,300 marsquakes here."]]}),Jt("jupiter","Jupiter",69911,7785e5,{day:9.925,tilt:3.1,planet:!0,tex:"jupiter",flat:.935,flow:1,atmo:[.8,.72,.6],atmoK:.35,line:"More than twice as heavy as all the other planets put together.",facts:[["Year","11.9 Earth years"],["One turn","9 h 56 min, the fastest of any planet"],["Cloud tops","−110 °C"],["Moons","More than 90"]],g:24.8,places:[["Great Red Spot",-17,-48.4,"A storm wider than Earth, with winds over 400 km/h. It has been watched since at least 1831 and is slowly shrinking."],["North Equatorial Belt",11,30,"A dark belt where air sinks, stained brown by chemicals nobody has fully worked out."],["Equatorial Zone",0,-100,"Bright high clouds of ammonia ice, blown along at more than 300 km/h."],["String of Pearls",-38,80,"A row of white oval storms that circles the planet in the south."],["Polar storms",80,0,"At the north pole, NASA’s Juno found eight giant cyclones packed in a ring around a ninth."],["Below the clouds",-8,150,"There is no ground to stand on. Go deep enough and hydrogen is squeezed until it behaves like liquid metal."]]}),Jt("io","Io",1821.6,778921700,{parent:"jupiter",day:42.46,tilt:0,tex:"io",bump:.5,line:"The most volcanic place known, squeezed and stretched by Jupiter’s pull.",facts:[["From Jupiter","421,700 km"],["One turn","1.8 days"],["Volcanoes","More than 400 active"]],g:1.8,places:[["Pele",-18.7,104.7,"A volcano whose plume rises about 300 km. The great red ring is sulphur falling back down."],["Loki Patera",13,51.2,"A lake of lava about 200 km wide, the most powerful volcano in the solar system."],["Prometheus",-1.5,-153.9,"So reliable it has been called the Old Faithful of Io. Its plume has been seen by every spacecraft that looked."],["Tvashtar",62,-122,"New Horizons, on its way to Pluto in 2007, caught a plume here over 300 km high."]]}),Jt("europa","Europa",1560.8,779171e3,{parent:"jupiter",day:85.2,tilt:0,tex:"europa",bump:.5,line:"An ice shell over a salty ocean that may hold twice as much water as Earth’s.",facts:[["From Jupiter","671,000 km"],["One turn","3.6 days"],["Surface","−160 °C, almost no craters"]],g:1.31,places:[["Pwyll",-25.2,88.6,"A young crater about 25 km wide with bright rays of clean ice."],["Conamara Chaos",9.7,87.3,"Broken rafts of ice that drifted and froze in place, as if the shell had partly melted."],["Agenor Linea",-43,136,"An unusually bright band across the ice, 1,400 km long."],["The hidden ocean",5,-20,"NASA’s Europa Clipper left Earth in October 2024 and should arrive in 2030 to find out whether life could survive below the ice."]]}),Jt("ganymede","Ganymede",2634.1,779570400,{parent:"jupiter",day:171.7,tilt:0,tex:"ganymede",bump:.7,line:"The largest moon of all, bigger than the planet Mercury.",facts:[["From Jupiter","1,070,400 km"],["One turn","7.2 days"],["Special","The only moon with its own magnetic field"]],g:1.43,places:[["Galileo Regio",36,-138,"A dark, ancient plain about 3,200 km across, named for the man who found this moon in 1610."],["Tros",11,-27,"A bright crater about 94 km wide, splashing pale ice over darker ground."],["Osiris",-38,-166,"A crater with some of the brightest rays on Ganymede."]]}),Jt("callisto","Callisto",2410.3,780382700,{parent:"jupiter",day:400.5,tilt:0,tex:"callisto",bump:.7,line:"Its surface has hardly changed in four billion years.",facts:[["From Jupiter","1,882,700 km"],["One turn","16.7 days"],["Surface","The most cratered object known"]],g:1.24,places:[["Valhalla",14.7,-56,"A giant bull’s-eye. Its ripples from one ancient impact spread about 3,800 km across."],["Asgard",32.2,-139.9,"The second biggest ringed impact, about 1,600 km wide."],["Lofn",-56.5,-22.3,"A bright, younger crater in the icy south."]]}),Jt("saturn","Saturn",58232,1432e6,{day:10.656,tilt:26.7,look:.3,planet:!0,tex:"saturn",flat:.902,flow:.7,atmo:[.95,.85,.62],atmoK:.3,ring:[74500,140220,"saturn_ring"],line:"The least dense planet. In a big enough bathtub, it would float.",facts:[["Year","29.4 Earth years"],["One turn","10 h 39 min"],["Cloud tops","−140 °C"],["Moons","More than 270"],["Rings","Wide as Earth to the Moon, nearly, but only about 10 m thick"]],g:10.4,places:[["The Hexagon",78,0,"A six-sided jet stream around the north pole. Each side is wider than Earth."],["Great White Spots",35,70,"About every 30 years a storm breaks out big enough to wrap the whole planet. The last was in 2010."],["Equatorial jet",2,-60,"Winds here reach about 1,800 km/h, faster than sound travels on Earth."],{ring:105e3,at:60,n:"B Ring",t:"The brightest and heaviest ring: countless pieces of nearly pure water ice, from grains to boulders the size of houses."},{ring:119900,at:35,n:"Cassini Division",t:"A gap 4,800 km wide, swept by the pull of the moon Mimas. Found in 1675."},{ring:129e3,at:100,n:"A Ring",t:"The outer bright ring. Tiny moons plough gaps through it."},{ring:84e3,at:120,n:"C Ring",t:"A faint, see-through inner ring. The rings are slowly raining onto Saturn and may be gone in a few hundred million years."}]}),Jt("titan","Titan",2574.7,1433221900,{parent:"saturn",day:382.7,tilt:0,tex:"titan",under:"titan_under",underName:"See through the haze",atmo:[.95,.62,.28],atmoK:1.3,line:"The only moon with thick air, and the only other world with rain, rivers and seas.",facts:[["From Saturn","1,221,900 km"],["One turn","15.9 days"],["Surface","−179 °C"],["Rain","Liquid methane"]],g:1.35,places:[["Xanadu",-13,-100,"A bright highland about the size of Australia, carved by rivers of methane.",1],["Huygens landing",-10.6,167.7,"In January 2005 a European probe parachuted down here: the most distant landing ever made.",1],["Shangri-La",-10,-165,"A dark plain of sand dunes. NASA’s flying Dragonfly drone is planned to explore here in the 2030s.",1],["Kraken Mare",68,50,"A sea of liquid methane and ethane, larger than the Caspian Sea.",1],["Orange haze",20,20,"Sunlight turns methane into a smog of complex molecules, like the air above early Earth.",0]]}),Jt("uranus","Uranus",25362,2867e6,{day:17.24,tilt:97.8,look:-.12,yaw:-.62,planet:!0,tex:"uranus",flat:.977,flow:.25,atmo:[.6,.88,.92],atmoK:.5,ring:[41800,51600,null],line:"Tipped right over, it rolls around the Sun on its side.",facts:[["Year","84 Earth years"],["One turn","17 h 14 min"],["Cloud tops","−195 °C"],["Moons","At least 28"],["Seasons","Each pole gets 42 years of sun, then 42 of dark"]],g:8.87,places:[["Polar haze",75,0,"A bright cap of haze builds up as the pole turns toward the Sun over many years."],["Methane sky",5,60,"Methane gas soaks up red light, which leaves this pale blue-green."],["The deep",-25,-60,"Far below, pressure may squeeze carbon into diamonds that fall like rain."],{ring:51149,at:80,n:"Epsilon Ring",t:"The brightest of 13 dark, narrow rings. They were found by accident in 1977 when a star blinked as Uranus passed in front."}]}),Jt("neptune","Neptune",24622,4515e6,{day:16.11,tilt:28.3,planet:!0,tex:"neptune",flat:.983,flow:.8,atmo:[.45,.68,1],atmoK:.6,line:"The windiest planet, and the first found with maths before anyone saw it.",facts:[["Year","165 Earth years"],["One turn","16 h 7 min"],["Cloud tops","−200 °C"],["Moons","16"],["Colour","Paler than old photos suggest: those were made extra blue to show the clouds"]],g:11.15,places:[["Great Dark Spot",-17,16,"A storm as wide as Earth, seen by Voyager 2 in 1989. By 1994 it had vanished. Others have come and gone since."],["Fastest winds",-3,-70,"Winds blow at up to 2,000 km/h, the fastest measured on any planet."],["Bright clouds",28,90,"Streaks of methane ice, high enough to cast shadows on the blue below."]]}),Jt("triton","Triton",1353.4,4515e6+354800,{parent:"neptune",orbit:[.42,-.35],day:-141,tilt:0,tex:"triton",bump:.4,line:"It orbits backwards: most likely a captured cousin of Pluto.",facts:[["From Neptune","354,800 km"],["One turn","5.9 days"],["Surface","−235 °C, among the coldest places measured"]],g:.78,places:[["Southern ice cap",-45,10,"Pinkish frozen nitrogen. Voyager 2 saw dark geysers here shooting 8 km high."],["Cantaloupe terrain",12,-5,"Dimpled ground like the skin of a melon, found nowhere else."]]}),Jt("pluto","Pluto",1188.3,59064e5,{day:153.3,tilt:119.6,look:-.25,yaw:-.95,planet:!0,tex:"pluto",lon0:180,bump:.5,atmo:[.45,.6,.95],atmoK:.3,line:"Smaller than our Moon, and far livelier than anyone expected.",facts:[["Year","248 Earth years"],["One turn","6.4 days"],["Temperature","−230 °C"],["Moons","5"],["Status","Dwarf planet since 2006"]],g:.62,places:[["Tombaugh Regio",12,188,"The famous heart, named for Clyde Tombaugh, who found Pluto in 1930 at the age of 24."],["Sputnik Planitia",25,176,"A plain of soft nitrogen ice that slowly churns, so its surface is always being made new. It has no craters at all."],["Belton Regio",-5,110,"A dark, whale-shaped stretch of old ground, stained reddish by tar-like molecules."],["Tenzing Montes",-15,177,"Mountains of water ice up to about 6 km high. At this cold, ice is as hard as rock."],["Wright Mons",-21,173,"Possibly a volcano that erupted ice instead of lava, about 150 km across."]]}),Jt("charon","Charon",606,59064e5+19596,{parent:"pluto",day:153.3,tilt:119.6,look:-.25,yaw:-.95,tex:"charon",bump:.5,line:"So big beside Pluto that the two circle a point in the space between them.",facts:[["From Pluto","19,600 km"],["One turn","6.4 days, always facing Pluto"]],g:.29,places:[["Mordor Macula",78,60,"A reddish cap, stained by gas that escaped from Pluto. (Shown grey here.) The team nicknamed it after a dark land in a book."],["Serenity Chasma",18,-25,"Part of a belt of canyons more than 1,000 km long, from when an ocean inside froze and split the crust."]]}),Jt("ceres","Ceres",473,4137e5,{minor:!0,day:9.07,tilt:4,flat:.93,tex:"ceres",bump:.9,rocks:5,line:"The largest thing in the asteroid belt, and a dwarf planet in its own right.",facts:[["Year","4.6 Earth years"],["One turn","9 h 4 min"],["Surface","−105 °C on average"],["Visitor","NASA’s Dawn, from 2015 to 2018"]],g:.28,hint:"The rocks around it are for show. Real ones are usually a million kilometres apart.",places:[["Occator",19.8,-120.7,"A 92 km crater with gleaming salt in the middle, left behind by brine that seeped up from below."],["Ahuna Mons",-10.5,-43.8,"A lone mountain about 4 km high: a volcano that squeezed out salty mud instead of lava."],["Kerwan",-10.8,123.9,"The largest clear crater on Ceres, about 280 km wide, and so old it has slumped nearly flat."]]}),Jt("vesta","Vesta",262.7,3533e5,{minor:!0,day:5.342,tilt:29,flat:.8,tex:"vesta",bump:.9,rocks:9,line:"A baby planet that never finished growing.",facts:[["Year","3.6 Earth years"],["One turn","5 h 20 min"],["Visitor","NASA’s Dawn, in 2011 and 2012"],["On Earth","About one meteorite in twenty comes from here"]],g:.25,hint:"The rocks around it are for show. Real ones are usually a million kilometres apart.",places:[["The Snowman",10,-19,"Three craters in a row, like a snowman lying down. The biggest, Marcia, is about 60 km wide."],["Equatorial troughs",-3,70,"Grooves up to 20 km wide run around the middle, left by the shock of the giant hits at the south pole."],["Rheasilvia",-72,-60,"A crater nearly as wide as Vesta itself. The peak in the middle is over 20 km high, a rival for Olympus Mons."]]})],Js=(n,e,t,i,s)=>({id:n,name:e,x:i,craft:t,r:3474.8,day:60,tilt:0,tiny:!0,...s}),Tp=[["Golden Record",[0,.04,.21],"A gold-plated disc with greetings in 55 languages, music from Bach to Chuck Berry, whale song, and a map showing where we live."],["Big dish",[.1,.25,0],"3.7 metres across and always pointed at Earth. The transmitter uses about as much power as the light bulb in a fridge."],["Cameras",[.75,-.12,.05],"They took our first close looks at the outer planets. Voyager 1’s were turned off in 1990, right after its last picture of home."],["Nuclear batteries",[-.57,-.18,0],"Sunlight is too weak out here, so warmth from plutonium makes the electricity. A little less every year."],["Magnetometer boom",[-.15,-.1,-.85],"Shortened here: the real one is 13 metres long, to keep the sensor away from the craft’s own magnetism."]];Zs.push(Js("parker","Parker Solar Probe","parker",686e4,{line:"It dives through the Sun’s atmosphere, again and again.",facts:[["Launched","August 2018"],["Size","3 m tall, about as big as a small car"],["Top speed","690,000 km/h"],["Heat shield","About 1,000 °C on the hot side"]],places:[["Heat shield",[-.56,0,0],"11 cm of carbon foam, painted white. The front glows with heat while everything behind it sits near room temperature."],["Solar panels",[.06,.38,0],"Cooled by water, and folded almost completely away near the Sun. A few centimetres of sunlight is plenty there."],["Antennas",[-.32,-.55,.45],"Four thin rods that poke out past the shield and listen to the crackle of the Sun’s plasma."]]}),Js("webb","Webb Space Telescope","webb",1511e5,{line:"The largest telescope in space, cold enough to see heat from the first galaxies.",facts:[["Launched","25 December 2021"],["Mirror","6.5 m wide, in 18 pieces"],["Sunshield","As big as a tennis court"],["Temperature","−230 °C on the shady side"]],look:.32,turned:.5,places:[["Gold mirror",[0,.3,.03],"Eighteen beryllium hexagons with a coat of gold so thin that all of it together weighs about as much as a golf ball."],["Sunshield",[.36,-.17,.2],"Five layers, each as thin as a hair. The hot side is around 85 °C and the cold side about −230 °C."],["Small mirror",[0,.34,.72],"It catches the light from the big mirror and sends it back through the middle to the cameras."]]}),Js("horizons","New Horizons","horizons",(60.7+2.9*zr)*pi,{line:"The piano-sized craft that showed us Pluto.",facts:[["Launched","January 2006"],["Pluto flyby","14 July 2015"],["Weight at launch","478 kg"],["Aboard","Some of the ashes of Clyde Tombaugh, who found Pluto"]],look:.45,places:[["Dish",[.15,.3,0],"2.1 metres wide. Sending all the Pluto pictures home took more than 15 months."],["Nuclear battery",[0,0,-.8],"There is far too little sunlight for solar panels this far out."],["LORRI camera",[.42,.02,.2],"The telescope camera that took the famous picture of Pluto’s heart."]]}),Js("voyager2","Voyager 2","voyager",(138.7+3.2*zr)*pi,{line:"The only craft ever to visit all four giant planets.",facts:[["Launched","20 August 1977"],["Visited","Jupiter, Saturn, Uranus and Neptune"],["Left the Sun’s bubble","November 2018"],["Speed","15 km a second"]],look:.35,places:Tp}),Js("voyager1","Voyager 1","voyager",(165.9+3.57*zr)*pi,{line:"The farthest thing human hands have ever made.",facts:[["Launched","5 September 1977"],["Visited","Jupiter and Saturn"],["Left the Sun’s bubble","August 2012"],["Speed","17 km a second"]],look:.35,places:Tp}),Js("halleyNear","Halley’s Comet","halley",.587*pi,{comet:1,fit:.36,day:52.8,line:"As it looks near the Sun: awake, and trailing millions of kilometres of light.",facts:[["Solid part","15 km long"],["Comes back","Every 75 years or so"],["Last here","February 1986"],["Next here","July 2061"],["First record","240 BC, in China"]],places:[["Nucleus",[0,.45,.4],"A lump of ice and dust, blacker than coal. The craft Giotto flew within 600 km of it in 1986 and got sandblasted on the way."],["Coma",[-1.7,1.1,0],"Ice turning to gas makes a glowing cloud wider than Jupiter around a heart smaller than a city.",9],["Blue tail",[4.6,.1,0],"Gas, blown straight away from the Sun by the solar wind. It can point ahead of the comet on the way out.",9],["Dust tail",[4.7,1.4,0],"Dust drifts off more slowly and curves behind. When Earth crosses this trail each May and October, we see shooting stars.",9]]}),Js("halleyFar","Halley’s Comet","halley",35.1*pi,{day:52.8,line:"Out here it is just a dark, frozen lump. No tail, no glow.",facts:[["Solid part","15 km long"],["Farthest point","Passed in December 2023"],["Speed out here","About 0.9 km a second"],["Next near the Sun","July 2061"]],places:[["Frozen surface",[0,.5,.35],"With no warmth to turn ice into gas, the comet sleeps. Now it is falling back toward the Sun, faster every year."]]}));var oo=[["Parker Solar Probe’s closest pass",686e4,"On 24 December 2024 this NASA craft dived to 6.1 million km from the Sun’s surface at 690,000 km/h, the fastest thing people have ever made.","parker"],["Halley’s Comet at its closest",.587*pi,"Every 75 years or so the comet swings in this close, wakes up and grows its tails. It was here in 1986 and will be back in the summer of 2061.","halleyNear"],["Webb Space Telescope",1511e5,"It hangs about 1.5 million km beyond Earth, 430 pixels away here, looking back at the first galaxies.","webb"],["Farthest people have been",150006771,"In April 2026 the four Artemis II astronauts swung behind the Moon, 406,771 km from home. That is 117 pixels."],["Vesta",3533e5,"The second heaviest thing in the asteroid belt, 525 km wide: a seventh of a pixel. Pieces of it have landed on Earth as meteorites.","vesta"],["Ceres",4137e5,"The biggest object in the asteroid belt and a dwarf planet, yet only about a quarter of a pixel wide. It holds a third of the belt’s mass.","ceres"],["Where Halley’s Comet turns round",35.1*pi,"The comet passed its farthest point in December 2023 and is now falling back toward the Sun. Look for it in the summer of 2061.","halleyFar"],["Pale Blue Dot",62e8,"From about 6 billion km away, in February 1990, Voyager 1 looked back and took a picture of Earth. It filled less than one pixel, as it does here."],["Arrokoth",44.6*pi,"A snowman-shaped lump 36 km long. New Horizons flew past on New Year’s Day 2019: the most distant object ever visited."],["New Horizons, about now",(60.7+2.9*zr)*pi,"The craft that gave us our first good look at Pluto in 2015, still flying outward.","horizons"],["Voyager 2, about now",(138.7+3.2*zr)*pi,"Launched in 1977. The only visitor Uranus and Neptune have ever had.","voyager2"],["Voyager 1, about now",(165.9+3.57*zr)*pi,"The farthest thing people have made. Its radio signal takes nearly a day to reach us. It carries a golden record of sounds from Earth. You have reached the edge of the map.","voyager1"]],Ap=[[2e7,"Each pixel is as wide as the Moon. You have crossed about 5,700 of them since the Sun."],[41e6,"Nothing is broken. This is what most of the solar system looks like."],[82e6,"Light, the fastest thing there is, needs about 12 seconds to cross 1,000 pixels. Press “Ride” to go along with it."],[13e7,"Next stop is home. Look for a blue dot with a one-pixel neighbour."],[185e6,"Nearly all of human history happened inside the four blue pixels behind you."],[208e6,"A spacecraft needs about seven months for the trip from Earth to Mars."],[3e8,"The asteroid belt starts around here. It holds more than a million rocks, and every one is smaller than a pixel."],[48e7,"That was the asteroid belt. All its rocks together weigh about 3% as much as the Moon."],[6e8,"At motorway speed, driving here from the Sun would take more than 600 years."],[72e7,"Jupiter is close now. Every other planet would fit inside it."],[95e7,"Sunlight is about 40 times weaker here than on Earth."],[12e8,"A billion kilometres done. Voyager 1 flies at 17 km a second, and still needs more than two days for every 1,000 pixels."],[17e8,"Home is about 446,000 pixels behind you."],[215e7,"For most of history the planets stopped at Saturn. Nobody knew there was anything out here."],[26e8,"William Herschel found Uranus from his back garden in 1781. At first he took it for a comet."],[32e8,"Only one spacecraft has ever come this way: Voyager 2."],[37e8,"The sunlight here set off nearly three and a half hours ago."],[415e7,"In 1846 astronomers worked out where an unseen planet had to be, pointed a telescope, and found Neptune that same night."],[5e9,"Neptune has gone around the Sun only once since it was discovered."],[555e7,"New Horizons took nine and a half years to get to Pluto, and flew past it in a day."],[608e7,"That was Pluto. The next star is about 6,800 times farther from the Sun: 11.6 billion pixels that way."]];var mi=`
vec3 m289(vec3 x){return x-floor(x/289.)*289.;} vec4 m289(vec4 x){return x-floor(x/289.)*289.;}
vec4 perm(vec4 x){return m289((x*34.+1.)*x);}
float sn(vec3 v){ // simplex noise (Ashima Arts / Ian McEwan, MIT)
  const vec2 C=vec2(1./6.,1./3.); vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz), l=1.-g; vec3 i1=min(g,l.zxy), i2=max(g,l.zxy);
  vec3 x1=x0-i1+C.xxx, x2=x0-i2+C.yyy, x3=x0-.5; i=m289(i);
  vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  vec3 ns=.142857142857*vec3(2.,.5,1.)-vec3(0.,.5,1.)*0.; ns=vec3(.285714285714,-.928571428571,.142857142857);
  vec4 j=p-49.*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z), y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.y, y=y_*ns.x+ns.y, h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy), b1=vec4(x.zw,y.zw), s0=floor(b0)*2.+1., s1=floor(b1)*2.+1., sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy, a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);
  vec4 n=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  p0*=n.x;p1*=n.y;p2*=n.z;p3*=n.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){return sn(p)*.55+sn(p*2.1+7.)*.28+sn(p*4.3+13.)*.17;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 srgb(vec3 c){return pow(max(c,0.),vec3(1./2.2));}
`,Hr=`
uniform float uR; varying vec3 vO,vN,vP; varying vec2 vUv;
void main(){ vO=position; vUv=uv; vN=normalize(normalMatrix*normal); vP=mat3(modelMatrix)*position/uR;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,Rp=`uniform vec2 uCut; uniform float uSpin; // a slice taken out of the ball, so you can look inside
void cut(vec3 o){ if(uCut.x<.001) return; float c=cos(uSpin),s=sin(uSpin); float a=atan(o.x*c+o.z*s,o.z*c-o.x*s)-uCut.y; a=mod(a+3.14159265,6.2831853)-3.14159265; if(abs(a)<uCut.x) discard; }`,Cp=`precision highp float; varying vec3 vO; uniform float uLr[6],uLg[6],uT,uReady,uShade,uPx; uniform vec3 uLc[6]; uniform int uN; ${mi}
void main(){ float r=length(vO.xy); vec3 p=vec3(vO.xy,uShade*3.); float w=.006*sn(p*9.)+.003*sn(p*23.); vec3 c=vec3(0.); float g=0., lo=0., edge=1., aa=1.6/uPx; bool got=false;
  for(int i=0;i<6;i++){ if(i>=uN) break; float hi=uLr[i]; float q=r+(i==uN-1?0.:w*min(1.,(hi-lo)*8.)); if(!got&&(q<=hi||i==uN-1)){ c=uLc[i]; g=uLg[i]; float t=clamp((q-lo)/max(hi-lo,.001),0.,1.); c*=mix(1.12,.86,t); if(i<uN-1) edge=smoothstep(0.,aa*1.6+.002,hi-q); got=true; } if(!got) lo=hi; }
  c=lin(c); float n=.5+.5*fbm(p*5.+vec3(0.,0.,uT*.04*g)), f=.5+.5*sn(p*26.); c*=mix(.72+.40*n+.12*f,.78+.42*n,g); c*=mix(.62+.38*edge,1.,g*.4); c*=mix(uShade,1.,g*.75)*(1.+g*.35);
  gl_FragColor=vec4(srgb(1.-exp(-c*1.55))*uReady,1.); }`,Ip=`precision highp float;
uniform sampler2D uMap,uNight,uClouds,uSea,uUnder,uRing; uniform vec3 uL,uAxis,uAtmo; uniform vec4 uRingR;
uniform float uT,uBump,uFlow,uAtmoK,uIsEarth,uUnderMix,uPx,uReady,uHasRing,uSeed; uniform vec2 uTexel;
uniform vec4 uOcc[4]; uniform vec3 uLs; uniform float uSunA; ${Rp}
varying vec3 vO,vN,vP; varying vec2 vUv; ${mi}
float lum(vec2 u){return dot(texture2D(uMap,u).rgb,vec3(.3,.6,.1));}
vec3 flowMap(vec2 uv,vec3 o){
  // Bands of wind blowing at different speeds: two copies of the map drift and take turns fading in.
  float lat=asin(clamp(o.y,-1.,1.)); float wind=sin(lat*13.+uSeed)*.7+cos(lat*5.)*.6;
  float ph=uT*.035; float a=fract(ph), b=fract(ph+.5); float w=abs(a-.5)*2.;
  vec3 q=o*vec3(7.,16.,7.); float e=smoothstep(1.5,1.0,abs(lat));
  vec2 sw=vec2(sn(q+vec3(0.,0.,uT*.05)),sn(q+vec3(31.,uT*.05,0.)))*vec2(.0022,.0016)*uFlow*e;
  vec2 dA=vec2(wind*(a-.5)*.022*uFlow*e,0.)+sw*(a-.5)*2., dB=vec2(wind*(b-.5)*.022*uFlow*e,0.)+sw*(b-.5)*2.;
  return mix(texture2D(uMap,uv-dA).rgb,texture2D(uMap,uv-dB).rgb,w);
}
void main(){ cut(vO);
  vec3 N=normalize(vN),L=uL; float mu=max(N.z,0.); vec3 col;
  if(uFlow>0.) col=flowMap(vUv,normalize(vO)); else col=texture2D(uMap,vUv).rgb;
  if(uUnderMix>0.&&uIsEarth<.5) col=mix(col,texture2D(uUnder,vUv).rgb,uUnderMix);
  col=lin(col);
  float raw=dot(N,L); vec3 Nb=N;
  if(uBump>0.){ // the photographs' own light and dark stand in for hills and craters
    vec2 e=uTexel*1.5; float dx=lum(vUv+vec2(e.x,0.))-lum(vUv-vec2(e.x,0.)), dy=lum(vUv+vec2(0.,e.y))-lum(vUv-vec2(0.,e.y));
    vec3 T=normalize(cross(uAxis,N)+vec3(1e-5)), B=cross(N,T);
    float pole=smoothstep(.0,.35,length(cross(uAxis,N)));
    Nb=normalize(N-uBump*pole*(dx*T+dy*B)*smoothstep(30.,160.,uPx));
    // fine grit so the ground doesn't go blurry close up
    float near=smoothstep(350.,900.,uPx); if(near>0.) col*=1.+near*.16*(sn(vO*140.)+.6*sn(vO*310.));
  }
  float d=dot(Nb,L); float lit=smoothstep(-.06,.12,raw)*max(d,0.);
  float soft=uAtmoK>0.?smoothstep(-.18,.9,raw):lit; float day=mix(lit,max(lit,soft*.9),min(uAtmoK,1.));
  vec3 spec=vec3(0.);
  if(uIsEarth>.5){
    vec3 o=normalize(vO); float clear=1.-uUnderMix;
    vec2 cu=vUv+vec2(uT*.0009,0.); cu+=vec2(sn(o*5.+uT*.02),sn(o*5.+40.-uT*.02))*.0016;
    float c=texture2D(uClouds,cu).r; c=smoothstep(.06,.85,c)*clear;
    float shade=texture2D(uClouds,cu+vec2(.0025,.0015)).r*clear;
    float sea=texture2D(uSea,vUv).r; vec3 H=normalize(L+vec3(0.,0.,1.));
    spec=vec3(1.,.86,.62)*sea*(pow(max(dot(N,H),0.),160.)*.3+pow(max(dot(N,H),0.),22.)*.10)*(1.-c)*smoothstep(0.,.2,raw);
    col=mix(col*vec3(.92,1.,1.12)*(1.-shade*.35),vec3(.93,.95,1.),c);
    vec3 city=lin(texture2D(uNight,vUv).rgb); city=max(city-vec3(.012,.012,.03),0.)*vec3(1.5,1.15,.7)*2.6;
    spec+=city*smoothstep(.06,-.16,raw)*(1.-c*.85);
    // green curtains of aurora round both poles
    float la=abs(o.y); float ring=smoothstep(.055,0.,abs(la-.925-.012*sn(vec3(o.xz*4.,uT*.12))));
    spec+=vec3(.12,.9,.42)*ring*(.35+.65*max(0.,sn(vec3(o.xz*16.,uT*.35))))*smoothstep(.0,-.3,raw)*.5;
  }
  if(uHasRing>.5){ float t=-dot(vP,uAxis)/dot(L,uAxis); if(t>0.){ float r=length(vP+t*L);
      float u=(r-uRingR.x)/(uRingR.y-uRingR.x); if(u>0.&&u<1.) day*=1.-.82*texture2D(uRing,vec2(u,.5)).a; } }
  { float sun=1.; for(int i=0;i<4;i++) if(uOcc[i].w>0.){ vec3 c=uOcc[i].xyz-vP; float b=dot(c,uLs); if(b>0.){ // a moon in the way: soft shadow, dark in the middle
      float s=length(c-b*uLs)/b, m=uOcc[i].w/b, a=abs(uSunA-m), e=uSunA+m; sun*=1.-(1.-smoothstep(a,e,s))*min(1.,m*m/(uSunA*uSunA)); } } day*=.015+.985*sun; spec*=mix(1.,sun,step(0.,raw)); }
  vec3 outc=col*(day*1.25+.012)+spec;
  if(uAtmoK>0.){ float rim=pow(1.-mu,2.6); float ad=smoothstep(-.25,.45,raw);
    vec3 sunset=mix(vec3(1.,.42,.16),uAtmo,max(smoothstep(-.1,.28,raw),1.-step(.8,uAtmoK)));
    outc=mix(outc,lin(mix(sunset,uAtmo,.35))*1.25,clamp(rim*ad*uAtmoK*.8,0.,.92)); }
  outc=mix(col*1.1,outc,smoothstep(1.5,8.,uPx)); // a dot a few pixels wide shows its plain colour
  outc=1.-exp(-outc*1.55);
  gl_FragColor=vec4(srgb(outc)*uReady,1.);
}`,Pp=`precision highp float;
uniform sampler2D uRing; uniform vec3 uL,uAxis; uniform vec4 uRingR; uniform float uReady,uT; varying vec3 vP; ${mi}
void main(){ float r=length(vP); float u=(r-uRingR.x)/(uRingR.y-uRingR.x); if(u<0.||u>1.)discard;
  vec4 c=texture2D(uRing,vec2(u,.5)); float b=dot(vP,uL); float d2=dot(vP,vP)-b*b;
  float sh=b<0.?smoothstep(.93,1.0,sqrt(max(d2,0.))):1.;
  float grain=.94+.06*sn(vec3(r*160.,0.,1.));
  gl_FragColor=vec4(srgb(lin(c.rgb)*2.1*grain*(sh*.97+.03)),c.a*uReady*(sh*.6+.4)); }`,Lp=`precision highp float; varying vec2 vQ; uniform vec3 uL,uAtmo; uniform float uAtmoK,uReady,uPx;
void main(){ float r=length(vQ); float h=max(r-1.,0.); vec2 d=vQ/max(r,.001);
  float lit=smoothstep(-.55,.75,dot(d,normalize(uL.xy))*length(uL.xy)+uL.z*.35);
  float a=(exp(-h*48.)*.75+exp(-h*13.)*.2)*uAtmoK*lit*smoothstep(1.35,1.1,r)*uReady*smoothstep(6.,30.,uPx);
  gl_FragColor=vec4(uAtmo*a,a); }`,Dc="varying vec2 vQ; uniform float uSpan; void main(){ vQ=position.xy*uSpan; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Np=`precision highp float; uniform float uT,uPx; uniform vec4 uSpots[7]; ${Rp}
varying vec3 vO,vN; ${mi}
vec3 heat(float h){ // deep red, orange, yellow, white
  vec3 c=mix(vec3(.10,.006,0.),vec3(.78,.09,.004),smoothstep(0.,.32,h)); c=mix(c,vec3(1.,.33,.02),smoothstep(.28,.56,h));
  c=mix(c,vec3(1.,.70,.17),smoothstep(.54,.8,h)); return mix(c,vec3(1.,.95,.72),smoothstep(.8,1.08,h)); }
void main(){ cut(vO);
  vec3 o=normalize(vO); float t=uT; float mu=max(normalize(vN).z,0.);
  // plasma folding over itself: noise that is pushed around by slower noise
  vec3 w=vec3(sn(o*2.3+vec3(0.,t*.03,0.)),sn(o*2.3+vec3(17.,0.,t*.03)),sn(o*2.3+vec3(t*.03,41.,0.)));
  float big=fbm(o*2.6+w*.42+vec3(t*.018));
  vec3 q=o*8.+w*1.1; vec3 w2=vec3(sn(q+t*.09),sn(q+19.-t*.08),sn(q+37.+t*.07));
  float mid=fbm(o*10.+w*.9+w2*.55+vec3(0.,t*.05,0.));
  float fil=1.-abs(sn(o*15.+w2*.9+vec3(t*.07,0.,0.)));
  float fine=smoothstep(60.,260.,uPx), vfine=smoothstep(260.,700.,uPx);
  float cells=fine*(1.-abs(sn(o*46.+w2*.5+vec3(0.,0.,t*.28)))-.5);
  if(vfine>0.) cells+=vfine*.55*(1.-abs(sn(o*105.+w2+vec3(t*.45,0.,0.)))-.5);
  float h=.55+big*.2+mid*.17+(fil-.6)*.2+cells*.20;
  for(int i=0;i<7;i++){ // sunspots: dark heart, streaky edge, bright surroundings
    vec3 s=uSpots[i].xyz; float R=uSpots[i].w; float d=distance(o,s)/R; if(d<5.){
      float dd=d+.28*sn(o*26.+s*9.)+.12*sn(o*60.+t*.1);
      h+=.17*smoothstep(4.5,1.6,d)*(.6+.6*mid); float pen=smoothstep(1.75,.95,dd), um=smoothstep(1.,.55,dd);
      h=mix(h,.30+.12*cells+.05*fil,pen*.85); h=mix(h,.05,um*.94); } }
  h+=smoothstep(.55,.95,mid*big*5.)*.12; h-=smoothstep(.80,.97,abs(o.y))*.10;
  h=mix(h-.24,h+.05,pow(mu,.55)); vec3 c=heat(h);
  c+=vec3(1.,.30,.05)*pow(1.-mu,3.)*.5;
  gl_FragColor=vec4(srgb(c),1.);
}`,Dp=`precision highp float; varying vec2 vQ; uniform float uT,uPx; ${mi}
void main(){ float r=length(vQ); if(r<.97)discard; float h=max(r-1.,0.); vec3 d=vec3(vQ/r,0.); float t=uT;
  float ray=sn(d*2.2+vec3(0.,0.,t*.03))*.5+sn(d*6.+vec3(0.,h*.6-t*.05,t*.04))*.3+sn(d*17.+vec3(0.,h-t*.08,t*.05))*.2;
  float glow=exp(-h*3.1)*(.40+.34*ray)+exp(-h*11.)*.40+exp(-h*60.)*.7;
  float tall=.018+.075*pow(max(0.,sn(d*4.5+vec3(0.,0.,t*.06))),2.)+.022*max(0.,sn(d*19.+vec3(0.,0.,t*.22)));
  float fl=smoothstep(tall,tall*.15,h)*(.55+.45*sn(vec3(vQ*20.,t*.4-h*22.)));
  vec3 c=vec3(1.,.50,.14)*glow+vec3(1.,.23,.04)*max(fl,0.)*1.0;
  gl_FragColor=vec4(c*smoothstep(3.4,1.9,r)*mix(.55,1.,smoothstep(3.,60.,uPx)),1.); }`,Up=`precision highp float; varying vec2 vQ; uniform float uT; ${mi}
void main(){ float r=length(vQ); float x=vQ.x; // tails stream to the right, away from the Sun
  float coma=exp(-r*1.15)*.75+exp(-r*.42)*.16; vec3 c=vec3(.72,.92,.86)*coma;
  float t=uT; float w=.32+max(x,0.)*.055; float y=vQ.y-.02*x;
  float ion=exp(-pow(y/w,2.))*smoothstep(-.6,1.2,x)*exp(-max(x,0.)*.13);
  float str=.62+.38*sn(vec3(x*.35-t*.55,y*5./(.5+w),t*.05))+.22*sn(vec3(x*.9-t*1.3,y*13./(.5+w),3.));
  c+=vec3(.30,.55,1.)*ion*max(str,0.)*.75;
  float yd=vQ.y-.055*x*x*step(0.,x)-.02*x; float wd=.42+max(x,0.)*.17;
  float dust=exp(-pow(yd/wd,2.))*smoothstep(-.8,1.6,x)*exp(-max(x,0.)*.2);
  c+=vec3(1.,.86,.62)*dust*(.86+.14*sn(vec3(x*.5-t*.12,yd*3.,9.)))*.5;
  float jets=max(0.,sn(vec3(vQ/max(r,.01)*2.2,t*.1)))*exp(-r*1.6)*.5; c+=vec3(.9,.95,.9)*jets;
  gl_FragColor=vec4(c*smoothstep(14.,9.,r),1.); }`,Fp=`precision highp float; varying vec2 vUv; varying vec3 vN; uniform float uT,uA,uSeed; ${mi}
void main(){ float a=vUv.x; float n=sn(vec3(a*7.-uT*.25,vUv.y*2.,uSeed+uT*.1))*.5+sn(vec3(a*22.-uT*.7,vUv.y*4.,uSeed))*.3;
  float e=pow(abs(normalize(vN).z),1.6); float s=(.55+n)*e*uA; gl_FragColor=vec4(vec3(1.,.24,.05)*max(s,0.)*1.1,1.); }`;var Fu={};zm(Fu,{halley:()=>V_,horizons:()=>B_,parker:()=>H_,rocks:()=>Uu,voyager:()=>k_,webb:()=>z_});var Di=(n,e,t,i={})=>new Cn({color:n,metalness:e,roughness:t,...i}),st={white:Di(15328990,.05,.55,{side:un}),gold:Di(14723132,.85,.32),foil:Di(12159546,.75,.45,{flatShading:!0}),black:Di(1842208,.3,.6),grey:Di(9145747,.6,.45),record:Di(16762178,1,.18,{emissive:4861952}),blue:Di(1780838,.5,.3),shield:Di(14274528,.55,.3,{side:un}),silver:Di(13093585,.9,.25,{side:un}),mirror:Di(16763226,.72,.22,{emissive:7030024})},_t=(n,e,t,i=[0,0,0],s=[0,0,0])=>{let r=new nt(e,t);return r.position.set(...i),r.rotation.set(...s),n.add(r),r},Fn=(n,e,t,i,s)=>{let r=new L(...e),a=new L(...t),o=new nt(new At(i,i,r.distanceTo(a),8),s);return o.position.copy(r).add(a).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new L(0,1,0),a.sub(r).normalize()),n.add(o),o},Du=(n,e)=>new ka(Array.from({length:15},(t,i)=>new Te(n*i/14+.001,e*(i/14)**2)),56);function k_(){let n=new Ut;_t(n,Du(.42,.13),st.white,[0,.12,0]),_t(n,new At(.05,.07,.07,24),st.grey,[0,.36,0]);for(let e of[0,2.1,4.2])Fn(n,[Math.cos(e)*.3,.19,Math.sin(e)*.3],[Math.cos(e)*.04,.36,Math.sin(e)*.04],.006,st.grey);_t(n,new At(.2,.2,.12,10),st.black,[0,.04,0]),_t(n,new At(.205,.205,.05,10),st.foil,[0,.04,0]),_t(n,new At(.075,.075,.012,40),st.record,[0,.04,.2],[Math.PI/2,0,0]),Fn(n,[.18,.02,0],[.68,-.02,0],.012,st.grey),Fn(n,[.18,.08,.03],[.68,0,0],.006,st.grey),_t(n,new Vt(.14,.1,.12),st.foil,[.72,-.04,0]),_t(n,new At(.035,.035,.16,20),st.black,[.75,-.09,.05],[Math.PI/2,0,0]),_t(n,new At(.025,.025,.14,20),st.grey,[.69,-.1,.05],[Math.PI/2,0,0]),Fn(n,[-.18,0,0],[-.6,-.2,0],.012,st.grey);for(let e=0;e<3;e++){let t=-.42-e*.15,i=-.115-e*.07;_t(n,new At(.052,.052,.13,18),st.black,[t,i,0],[0,0,1.13]);for(let s=0;s<6;s++)_t(n,new Vt(.004,.12,.15),st.grey,[t,i,0],[0,0,1.13]).rotateY(s*Math.PI/6)}for(let e=0;e<3;e++){let t=e*2.094;Fn(n,[Math.cos(t)*.022,0,-.18+Math.sin(t)*.022],[Math.cos(t)*.008-.22,-.14,-1.15],.003,st.gold)}return Fn(n,[.05,-.02,.1],[.55,-.62,.5],.004,st.grey),Fn(n,[-.05,-.02,.1],[-.5,-.66,.5],.004,st.grey),n}function B_(){let n=new Ut,e=new ys([[-.42,-.34],[.42,-.34],[.16,.42],[-.16,.42]].map(i=>new Te(...i))),t=new Oa(e,{depth:.24,bevelEnabled:!1});t.rotateX(-Math.PI/2),_t(n,t,st.foil,[0,-.12,0]),_t(n,Du(.4,.1),st.white,[0,.2,0]),_t(n,new At(.03,.06,.16,20),st.grey,[0,.4,0]),_t(n,new At(.09,.12,.12,24),st.grey,[0,.17,0]);for(let i of[.5,2.6,4.7])Fn(n,[Math.cos(i)*.26,.25,Math.sin(i)*.26],[0,.44,0],.006,st.grey);_t(n,new At(.075,.075,.5,20),st.black,[0,0,-.72],[Math.PI/2,0,0]);for(let i=0;i<4;i++)_t(n,new Vt(.004,.48,.3),st.black,[0,0,-.72],[Math.PI/2,0,0]).rotateY(i*Math.PI/4);return _t(n,new At(.075,.075,.2,24),st.black,[.36,.02,.2],[0,0,Math.PI/2]),_t(n,new Vt(.16,.12,.14),st.grey,[-.38,.02,.22]),n}function z_(){let n=new Ut,e=new Ut,t=.118,i=new At(t*.97,t*.97,.02,6);i.rotateX(Math.PI/2);for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)Math.abs(a+o)>2||a===0&&o===0||_t(e,i,st.mirror,[t*Math.sqrt(3)*(a+o/2),t*1.5*o,.06*((a*a+o*o+a*o)*.11)]);_t(e,new Vt(.62,.55,.05),st.black,[0,0,-.06]),_t(e,new At(.05,.035,.1,20),st.black,[0,0,.04],[Math.PI/2,0,0]);let s=[0,0,.72];for(let a of[[0,.5,.02],[-.42,-.3,.02],[.42,-.3,.02]])Fn(e,a,s,.008,st.black);_t(e,new At(.045,.045,.02,24),st.mirror,s,[Math.PI/2,0,0]),e.position.set(0,.34,0),n.add(e);let r=new ys([[0,1.05],[.62,.25],[.5,-.45],[0,-1.05],[-.5,-.45],[-.62,.25]].map(a=>new Te(...a)));for(let a=0;a<5;a++){let o=new za(r);o.rotateX(-Math.PI/2),_t(n,o,a?st.silver:st.shield,[0,-.32+a*.035,.05]).scale.setScalar(1-a*.035)}return _t(n,new Vt(.26,.16,.26),st.foil,[0,-.44,0]),_t(n,new Vt(.5,.012,.2),st.blue,[0,-.5,-.36]),Fn(n,[0,-.3,0],[0,.1,-.05],.04,st.black),n}function H_(){let n=new Ut,e=new Ut;_t(e,new At(.5,.5,.06,6),st.white,[0,.52,0]),_t(e,new At(.46,.46,.05,6),st.black,[0,.465,0]);for(let t=0;t<6;t++){let i=t*Math.PI/3,s=i+Math.PI/3;Fn(e,[Math.cos(i)*.4,.45,Math.sin(i)*.4],[Math.cos(i)*.2,.08,Math.sin(i)*.2],.009,st.grey),Fn(e,[Math.cos(i)*.4,.45,Math.sin(i)*.4],[Math.cos(s)*.2,.08,Math.sin(s)*.2],.006,st.grey)}_t(e,new At(.2,.2,.42,6),st.foil,[0,-.13,0]),_t(e,new At(.21,.21,.08,6),st.black,[0,.02,0]);for(let t of[-1,1]){let i=_t(e,new Vt(.34,.012,.16),st.blue,[t*.38,-.06,0],[0,0,t*-.55]);_t(i,new Vt(.35,.006,.17),st.grey,[0,-.008,0])}for(let t of[.8,2.3,3.9,5.5])Fn(e,[Math.cos(t)*.3,.44,Math.sin(t)*.3],[Math.cos(t)*.85,.3,Math.sin(t)*.85],.006,st.grey);return _t(e,Du(.13,.04),st.white,[0,-.13,.22],[Math.PI/2,0,0]),Fn(e,[0,-.34,0],[0,-1,0],.008,st.grey),e.rotation.z=Math.PI/2,n.add(e),n}function kp(n,e,t,i){let s=new Hs(1,e),r=s.attributes.position,a=new L,o=f=>{let g=Math.sin(n*91.7+f*47.3)*43758.5;return g-Math.floor(g)},l=Array.from({length:26},(f,g)=>({d:new L(o(g)-.5,o(g+40)-.5,o(g+80)-.5).normalize(),f:1.6+o(g+120)*(g<9?3:17),o:o(g+160)*6.28,a:(g<9?.1:.022)*i})),c=Array.from({length:12},(f,g)=>({d:new L(o(g+200)-.5,o(g+240)-.5,o(g+280)-.5).normalize(),r:.16+o(g+320)*.3}));for(let f=0;f<r.count;f++){a.fromBufferAttribute(r,f).normalize();let g=1;for(let y of l)g+=y.a*Math.sin(a.dot(y.d)*y.f+y.o);for(let y of c){let u=a.distanceTo(y.d)/y.r;u<1.25&&(g+=i*y.r*(u<1?.3*(u*u-1):.12*(1.25-u)))}g=Math.min(1.32,Math.max(.74,g)),a.multiplyScalar(g),r.setXYZ(f,a.x*t[0],a.y*t[1],a.z*t[2])}s.computeVertexNormals();let h=s.attributes.normal,p=new Map,d=f=>r.getX(f).toFixed(4)+r.getY(f).toFixed(4)+r.getZ(f).toFixed(4);for(let f=0;f<r.count;f++){let g=d(f),y=p.get(g)??p.set(g,new L).get(g);y.x+=h.getX(f),y.y+=h.getY(f),y.z+=h.getZ(f)}for(let f=0;f<r.count;f++){let g=p.get(d(f));a.copy(g).normalize(),h.setXYZ(f,a.x,a.y,a.z)}return s}var G_=new Cn({color:7433318,roughness:.95,metalness:0,envMapIntensity:.12});function V_(){let n=new Ut;return _t(n,kp(3,24,[1.15,.58,.6],1.25),new Cn({color:5985614,roughness:1,envMapIntensity:.15})),n}function Uu(n){let e=new Ut,t=[1,2,3,4].map(i=>kp(i+n,9,[1,.7+.08*i,.8],1.3));e.userData.rocks=[];for(let i=0;i<22;i++){let s=l=>{let c=Math.sin((i+1)*12.9+l*78.2+n)*43758.5;return c-Math.floor(c)},r=new nt(t[i%4],G_),a=s(1)*6.28,o=1.45+s(2)*2.1;r.position.set(Math.cos(a)*o,(s(3)-.5)*1.7,Math.sin(a)*o*.8),r.scale.setScalar(.018+s(4)**3*.1),r.userData.w=new L(s(5)-.5,s(6)-.5,s(7)-.5).multiplyScalar(1.3),e.add(r),e.userData.rocks.push(r)}return e}var Uc=class extends Dn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Vt;e.deleteAttribute("uv");let t=new Cn({side:hn}),i=new Cn,s=new Ya(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ks(e,i,6),o=new Yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nt(e,Gr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nt(e,Gr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new nt(e,Gr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let p=new nt(e,Gr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new nt(e,Gr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new nt(e,Gr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Gr(n){return new Ha({color:0,emissive:16777215,emissiveIntensity:n})}var Bp=1495978707e-1,Ts=Math.PI/180,In=864e5,Vp=Date.UTC(2e3,0,1,12),Fc={mercury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],venus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],earth:[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],jupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],uranus:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589],neptune:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664],pluto:[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684,-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]},Wr=[Date.UTC(1910,3,20),Date.UTC(1986,1,9,11),Date.UTC(2061,6,28),Date.UTC(2134,2,27)];function zp(n,e,t,i,s,r,a){let o=a??(()=>{let u=((i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,m=e>.8?Math.PI*Math.sign(u||1):u;for(let _=0;_<60;_++){let w=(m-e*Math.sin(m)-u)/(1-e*Math.cos(m));if(m-=w,Math.abs(w)<1e-10)break}return m})(),l=n*(Math.cos(o)-e),c=n*Math.sqrt(1-e*e)*Math.sin(o),h=Math.cos(s),p=Math.sin(s),d=Math.cos(r),f=Math.sin(r),g=Math.cos(t),y=Math.sin(t);return[(h*d-p*f*g)*l+(-p*d-h*f*g)*c,(h*f+p*d*g)*l+(-p*f+h*d*g)*c,p*y*l+h*y*c]}function Mn(n,e,t){if(n==="halley"){let p=Math.max(1,Wr.findIndex(g=>g>e)),d=Wr[p]-Wr[p-1],f=2*Math.PI*(e-Wr[p-1])/d;return zp(17.834,.96714,162.26*Ts,f,111.33*Ts,58.42*Ts,t)}let i=(e-Vp)/In/36525,s=Fc[n].slice(0,6).map((p,d)=>p+Fc[n][d+6]*i),[r,a,o,l,c,h]=s;return zp(r,a,o*Ts,(l-c)*Ts,(c-h)*Ts,h*Ts,t)}var Xr=(n,e,t)=>{let i=Mn(n,t),s=Mn(e,t);return Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])};function Oc(n,e){let t=Xr(n,"earth",e),i=Xr(n,"earth",e+In);for(let s=2;s<1200;s++){let r=Xr(n,"earth",e+s*In);if(i<t&&i<=r)return[e+(s-1)*In,i];t=i,i=r}return null}var Hp=[...Object.keys(Fc),"halley"],Gp={halley:"Halley’s Comet"},W_={mercury:"#a8a29a",venus:"#e8c988",earth:"#6fa8ff",mars:"#e08a5c",jupiter:"#d9b896",saturn:"#e6d3a0",uranus:"#9fdfe4",neptune:"#6f9cf0",pluto:"#cbb3a4",halley:"#9fc9ff"},X_={mercury:7,venus:11,earth:12,mars:9,jupiter:22,saturn:19,uranus:15,neptune:15,pluto:6,halley:4},Vr=Date.UTC(1900,0,1),lo=Date.UTC(2100,11,31);function Wp(n){let e=z=>document.getElementById(z),t=e("sky"),i=e("skymap"),s=i.getContext("2d"),r=!1,a=Date.now(),o=0,l=!0,c=1,h=0,p=0,d="earth",f="",g=null,y,u,m=0,_={},w=null,v=0,T={},E=z=>Math.min(lo,Math.max(Vr,z)),x=z=>Math.floor(z/In)*In+In/2,S=()=>{let z=new Date;return Date.UTC(z.getFullYear(),z.getMonth(),z.getDate(),12)},D=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}),C=z=>D.format(z),U=z=>{let fe=z*Bp/1e6;return new Intl.NumberFormat("en-US",{maximumFractionDigits:(fe<1e3,0)}).format(fe)+" million km"},O=()=>y>820?u/2-24:u*.4,ee=()=>Math.min(y-30,u-210)/2,P=()=>ee()*.93*c,Y=z=>{let fe=Math.hypot(z[0],z[1])||1e-9,Se=(l?(fe/40)**.42:fe/40)*P();return[y/2+h+z[0]/fe*Se,O()+p-z[1]/fe*Se]};function Q(){y=innerWidth,u=innerHeight;let z=Math.min(devicePixelRatio,2);i.width=y*z,i.height=u*z,s.setTransform(z,0,0,z,0,0)}function X(z){return _[z]??=Array.from({length:361},(fe,Se)=>Mn(z,Vp,Se*Ts))}function pe(z){z!==r&&(r=z,t.hidden=!z,o=0,z&&(g??=n.snaps(Object.keys(Fc).concat("sun"),160),a=S(),c=1,h=p=0,d="earth",Q(),f="",j(),e("skyclose").focus({preventScroll:!0})),n.mapOpen(z))}function j(){for(let z of t.querySelectorAll("[data-play]"))z.classList.toggle("on",+z.dataset.play===o);e("skyspread").classList.toggle("on",!l)}function de(){let z=d+Math.floor(a/In)+(o?Math.floor(performance.now()/400):"");if(z===f)return;f=z;let fe=Mn(d,a),Se=Math.hypot(...fe),ve=Gp[d]??d[0].toUpperCase()+d.slice(1);e("skyname").textContent=ve;let ce="";if(d==="earth")ce=`${U(Se)} from the Sun on this day. Click another planet to see how far away it is.`;else{let Pe=Xr(d,"earth",a),Ae=Pe*Bp/299792.458/60;if(ce=`${U(Pe)} from Earth. Light, or a radio call, takes ${Ae<90?Math.round(Ae)+" minutes":(Ae/60).toFixed(1)+" hours"} each way.`,!o&&d==="halley"){let ze=Wr.find(Xe=>Xe>a);ce+=` Next closest to the Sun: ${C(ze)}.`}else if(!o){let ze=Oc(d,x(a));ze&&(ce+=` Next closest to Earth: ${C(ze[0])}, at ${U(ze[1])}.`)}}e("skytext").textContent=ce,e("skygo").textContent="Fly to "+ve,e("skynear").hidden=d==="earth"}function ge(z){if(!r)return;let fe=Math.min(.1,(z-m)/1e3||0);m=z,o&&(a=E(a+o*fe*In),(a===Vr||a===lo)&&(o=0,j())),s.fillStyle="#060608",s.fillRect(0,0,y,u);let[Se,ve]=Y([0,0,0]),ce=s.createRadialGradient(Se,ve,0,Se,ve,90);ce.addColorStop(0,"#ffb54588"),ce.addColorStop(.3,"#ff8c2a33"),ce.addColorStop(1,"#ff8c2a00"),s.fillStyle=ce,s.fillRect(Se-90,ve-90,180,180);for(let $ of Hp)s.beginPath(),X($).forEach((he,W)=>{let ae=Y(he);W?s.lineTo(...ae):s.moveTo(...ae)}),s.closePath(),s.strokeStyle=W_[$]+($===d?"cc":"55"),s.lineWidth=$===d?1.6:1,s.setLineDash($==="halley"?[3,6]:[]),s.stroke();s.setLineDash([]);let Pe=Y(Mn("earth",a));if(d!=="earth"){let $=Y(Mn(d,a));s.strokeStyle="#ffffff80",s.setLineDash([2,5]),s.beginPath(),s.moveTo(...Pe),s.lineTo(...$),s.stroke(),s.setLineDash([])}let Ae=g?.sun;Ae&&(s.globalCompositeOperation="lighter",s.drawImage(Ae,Se-23,ve-23,46,46),s.globalCompositeOperation="source-over"),s.font="500 15px Jost,sans-serif",s.textAlign="center";let ze=[];for(let $ of[...Hp].sort((he,W)=>(W===d)-(he===d))){let he=Mn($,a),[W,ae]=T[$]=Y(he),ue=Math.atan2(ae-ve,W-Se),Re=X_[$]*Math.min(1.8,Math.max(1,c**.4));if($==="halley"){let be=Math.hypot(...he),I=Math.max(0,1-be/5)*95;if(s.save(),s.translate(W,ae),s.rotate(ue),I>2){let Ve=s.createLinearGradient(0,0,I,0);Ve.addColorStop(0,"#d5e8ffcc"),Ve.addColorStop(1,"#7db4ff00"),s.fillStyle=Ve,s.beginPath(),s.moveTo(0,-3),s.lineTo(I,-I*.11),s.lineTo(I,I*.11),s.lineTo(0,3),s.fill()}s.fillStyle="#e8f1ff",s.beginPath(),s.arc(0,0,3.2,0,7),s.fill(),s.restore()}else if(g?.[$]){s.save(),s.translate(W,ae),s.rotate(ue);let be=Re*2*(g[$].fit??1.25);s.drawImage(g[$],-be/2,-be/2,be,be),s.restore()}$===d&&(s.strokeStyle="#ffb545",s.lineWidth=1.5,s.beginPath(),s.arc(W,ae,Re+7,0,7),s.stroke());let Me=Gp[$]??$[0].toUpperCase()+$.slice(1),Le=s.measureText(Me).width/2+3,Ie=[W-Le,ae+Re+6,W+Le,ae+Re+24];ze.some(be=>Ie[0]<be[2]&&Ie[2]>be[0]&&Ie[1]<be[3]&&Ie[3]>be[1])||(ze.push(Ie),s.fillStyle=$===d?"#ffb545":"#d9d2c5",s.fillText(Me,W,ae+Re+20))}let Xe=new Date(a).toISOString().slice(0,10);document.activeElement!==e("skydate")&&e("skydate").value!==Xe&&(e("skydate").value=Xe),(document.activeElement!==e("skyslide")||o)&&(e("skyslide").value=Math.round((a-Vr)/In)),e("skywhen").textContent=C(a),de()}e("skyslide").max=Math.round((lo-Vr)/In),e("skyslide").oninput=z=>{o=0,a=Vr+z.target.value*In+In/2,j()},e("skydate").min="1900-01-01",e("skydate").max="2100-12-31",e("skydate").onchange=z=>{let fe=Date.parse(z.target.value+"T12:00Z");fe>=Vr&&fe<=lo&&(o=0,a=fe,j())};for(let z of t.querySelectorAll("[data-play]"))z.onclick=()=>{o=o===+z.dataset.play?0:+z.dataset.play,j(),f=""};e("skytoday").onclick=()=>{o=0,a=S(),j()},e("skyspread").onclick=()=>{l=!l,h=p=0,c=1,j()},e("skynear").onclick=()=>{o=0;let z=d==="halley"?[Wr.find(fe=>fe>a+In)]:Oc(d,x(a)+In);z&&z[0]<=lo&&(a=z[0]),j(),f=""},e("skygo").onclick=()=>{pe(!1),n.flyTo(n.byId[d==="halley"?"halleyNear":d])},e("skyclose").onclick=()=>pe(!1),e("skyopen").onclick=()=>{n.endTour(),n.endOthers(),pe(!0)};let De=(z,fe,Se)=>{let ve=Math.min(60,Math.max(.7,c*z));z=ve/c,h=fe-y/2-(fe-y/2-h)*z,p=Se-O()-(Se-O()-p)*z,c=ve,c<=1&&(h*=.6,p*=.6)};i.addEventListener("wheel",z=>{z.preventDefault(),De(Math.exp(-Math.max(-240,Math.min(240,z.deltaY*(z.deltaMode?32:1)))*.0018),z.clientX,z.clientY)},{passive:!1});let _e=new Map,G=0;return i.onpointerdown=z=>{if(i.setPointerCapture(z.pointerId),_e.set(z.pointerId,[z.clientX,z.clientY]),w=[z.clientX,z.clientY],v=0,_e.size===2){let[fe,Se]=[..._e.values()];G=Math.hypot(fe[0]-Se[0],fe[1]-Se[1]),v=99}},i.onpointermove=z=>{if(!_e.has(z.pointerId))return;if(_e.set(z.pointerId,[z.clientX,z.clientY]),_e.size===2){let[ve,ce]=[..._e.values()],Pe=Math.hypot(ve[0]-ce[0],ve[1]-ce[1]);De(Pe/G,(ve[0]+ce[0])/2,(ve[1]+ce[1])/2),G=Pe;return}let fe=z.clientX-w[0],Se=z.clientY-w[1];w=[z.clientX,z.clientY],v+=Math.hypot(fe,Se),h+=fe,p+=Se},i.onpointerup=i.onpointercancel=z=>{if(_e.delete(z.pointerId),v<5&&z.type==="pointerup"){let fe=null,Se=34;for(let ve in T){let ce=Math.hypot(T[ve][0]-z.clientX,T[ve][1]-z.clientY);ce<Se&&(Se=ce,fe=ve)}fe&&(d=fe,f="")}},addEventListener("resize",()=>r&&Q()),{draw:ge,show:pe,get open(){return r},get state(){return{t:a,sel:d,k:c,spread:l,play:o,pts:T}},set(z){z.t&&(a=z.t),z.sel&&(d=z.sel),f=""}}}var q_={sun:[41.2,260,.5],mercury:[98,620,.05],venus:[55,300,.32],earth:[65.4,700,.16],moon:[82.4,480,.02],mars:[73.4,420,.22],jupiter:[36.7,280,.38],io:[58.3,520,.2],europa:[110,820,.04],ganymede:[77.8,520,.04],callisto:[69.3,420,.03],saturn:[49,480,.26],titan:[51.9,340,.3],uranus:[87.3,760,.16],neptune:[61.7,560,.42],triton:[103.8,700,.06],pluto:[92.5,560,.05],charon:[123.5,520,.03]},Y_=[55,230,.05],J_=[146.8,900,.02];function Xp(n){let e,t,i,s,r,a=!1,o="",l=document.getElementById("sound");function c(){e=new AudioContext,t=e.createGain(),t.gain.value=0,t.connect(e.destination),i=e.createBiquadFilter(),i.type="lowpass",i.frequency.value=300,i.Q.value=.6,i.connect(t),r=[[1,.2,"sine"],[1.003,.13,"triangle"],[1.5,.07,"sine"],[2.004,.055,"triangle"],[3.01,.022,"sine"]].map(([m,_,w],v)=>{let T=e.createOscillator(),E=e.createGain(),x=e.createOscillator(),S=e.createGain();return T.type=w,T.frequency.value=55*m,E.gain.value=_,x.frequency.value=.043+v*.021,S.gain.value=_*.55,x.connect(S).connect(E.gain),T.connect(E).connect(i),T.start(),x.start(),{o:T,m}});let d=e.createBuffer(1,e.sampleRate*4,e.sampleRate),f=d.getChannelData(0),g=0;for(let m=0;m<f.length;m++)g=(g+(Math.random()*2-1)*.03)/1.012,f[m]=g*4;for(let m=0;m<4e3;m++){let _=m/4e3;f[f.length-4e3+m]=f[f.length-4e3+m]*(1-_)+f[m]*_}let y=e.createBufferSource();y.buffer=d,y.loop=!0,y.loopStart=4e3/e.sampleRate,y.loopEnd=4;let u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=330,u.Q.value=.5,s=e.createGain(),s.gain.value=0,y.connect(u).connect(s).connect(t),y.start()}function h(){if(!a)return;let d=n.focus(),f=d?.id??"space";if(f===o)return;o=f;let[g,y,u]=q_[f]??(d?J_:Y_),m=e.currentTime;for(let _ of r)_.o.frequency.setTargetAtTime(g*_.m,m,1.3);i.frequency.setTargetAtTime(y,m,1.2),s.gain.setTargetAtTime(u,m,1.5)}setInterval(h,250);let p=d=>{a=d,a&&!e&&c(),e?.resume(),t?.gain.setTargetAtTime(a?.5:0,e.currentTime,a?1.2:.25),o="",l.textContent=a?"Hum on":"Hum off",l.classList.toggle("on",a),l.setAttribute("aria-pressed",a)};return l.onclick=()=>p(!a),{set:p,get on(){return a},quiet(d){a&&t.gain.setTargetAtTime(d?.2:.5,e.currentTime,.4)},get level(){return e?{state:e.state,gain:t.gain.value,hz:r[0].o.frequency.value}:null},chime(){if(!a)return;let d=e.currentTime;[523,659,784].forEach((f,g)=>{let y=e.createOscillator(),u=e.createGain();y.frequency.value=f,u.gain.setValueAtTime(0,d+g*.09),u.gain.linearRampToValueAtTime(.16,d+g*.09+.02),u.gain.exponentialRampToValueAtTime(.001,d+g*.09+.9),y.connect(u).connect(e.destination),y.start(d+g*.09),y.stop(d+g*.09+1)})}}}var Ui=[["sun","Sunspot group","It looks dark, but it glows at 3,500 °C. Most of them are wider than Earth."],["mercury","Caloris Basin","A blow so hard that the far side of the planet cracked too."],["venus","Maxwell Montes","The tallest mountains on a world you can’t see the ground of. Clear a way to look first."],["earth","Mariana Trench","Everest would vanish in here, with water to spare."],["earth","Chicxulub crater","The spot where the dinosaurs’ luck ran out."],["moon","Tranquility Base","Footprints from 1969, still fresh."],["moon","Tycho","A young crater with bright splashes across half the face you know."],["mars","Olympus Mons","A volcano nearly three times as high as Everest."],["mars","Cydonia","A hill that once fooled people into seeing a face."],["ceres","Occator","Salt that shines like headlights on the asteroid belt’s only dwarf planet."],["jupiter","Great Red Spot","A storm older than anyone alive."],["io","Pele","A volcano with a red ring the size of Alaska around it."],["saturn","Cassini Division","A dark gap in something bright, swept clean by a small moon."],["saturn","The Hexagon","Nature drew this with six straight sides."],["titan","Huygens landing","The most distant landing ever made, under an orange sky. Look through the haze."],["uranus","Epsilon Ring","Found by accident, when a star blinked."],["neptune","Great Dark Spot","A storm as wide as Earth that has already disappeared."],["halleyNear","Blue tail","It always points away from the Sun, whichever way its owner is going."],["pluto","Tombaugh Regio","Far from home, someone left a heart."],["voyager1","Golden Record","A mixtape for strangers, on the farthest thing we ever made."]],qp="long-way-to-pluto-hunt";function Yp(n){let e=p=>document.getElementById(p),t=e("huntlist"),i=p=>p[0]+"/"+p[1],s=new Set,r=0;try{s=new Set(JSON.parse(localStorage.getItem(qp)??"[]").filter(p=>Ui.some(d=>i(d)===p)))}catch{}let a=()=>{try{localStorage.setItem(qp,JSON.stringify([...s]))}catch{}};function o(){e("huntopen").textContent=s.size?`Hunt ${s.size} of ${Ui.length}`:"Hunt",e("huntcount").textContent=s.size===Ui.length?"You found all twenty. That makes you the most travelled person in history.":`${s.size} of ${Ui.length} found. Read a clue, find the place, and point at it.`,e("huntreset").hidden=!s.size,t.replaceChildren(...Ui.map(p=>{let d=document.createElement("li"),f=document.createElement("div"),g=s.has(i(p));if(d.classList.toggle("done",g),g){let u=document.createElement("b");u.textContent=p[1],f.append(u)}let y=document.createElement("p");if(y.textContent=p[2],f.append(y),d.append(f),!g){let u=document.createElement("button");u.textContent="Hint",u.title="Fly to the right world",u.onclick=()=>{n.endTour(),n.flyTo(n.byId[p[0]])},d.append(u)}return d}))}let l=0,c=p=>{e("toast").textContent=p,e("toast").hidden=!1,clearTimeout(l),l=setTimeout(()=>{e("toast").hidden=!0},3800)},h=p=>{e("hunt").hidden=!p,e("huntopen").classList.toggle("on",p)};return e("huntopen").onclick=()=>h(e("hunt").hidden),e("huntclose").onclick=()=>h(!1),e("huntreset").onclick=()=>{s.clear(),a(),o()},o(),{seen(p,d){clearTimeout(r);let f=Ui.find(g=>g[0]===p&&g[1]===d);!f||s.has(i(f))||(r=setTimeout(()=>{s.add(i(f)),a(),o(),n.chime(),c(s.size===Ui.length?"That was the last one. You found them all!":`Found: ${d}. ${Ui.length-s.size} to go.`)},450))},left(){clearTimeout(r)},open:h,get got(){return[...s]}}}var Sn=[["sun","This is the Sun, and nearly everything there is. It holds 99.8 percent of all the matter in the solar system. The light leaving it now will reach Earth in a little over eight minutes."],["mercury","Mercury is the smallest planet, and the quickest. A year here lasts 88 days. With almost no air to hold the heat, it swings from oven to deep freeze and back."],["venus","Venus is about the size of Earth, but its thick air traps heat so well that lead would melt on the ground. Nobody can see through these clouds, so spacecraft mapped it with radar.","under"],["earth","Home. Everything anyone has ever done, apart from a few short trips, happened here. On our map it is less than four pixels wide."],["moon","The Moon is our measuring stick: exactly one pixel. Twelve people have walked on it, and their footprints are still there."],["mars","Mars is a cold desert with a volcano nearly three times as high as Everest. Long ago rivers ran here, and robots are searching the old lake beds for signs of life."],["ceres","This is Ceres, the largest thing in the asteroid belt. Films make the belt look crowded, but the real rocks are so far apart that spacecraft fly straight through."],["jupiter","Jupiter, the giant. That little ball beside it is Earth, at the same scale. The Great Red Spot alone could swallow our whole world.","twin"],["io","Jupiter’s moon Io is pulled and squeezed until its insides melt. It has more than 400 active volcanoes, some throwing sulphur hundreds of kilometres high."],["saturn","Saturn’s rings would nearly reach from here to the Moon, yet they are only about ten metres thick. They are made of ice, from grains to pieces as big as a house."],["titan","Titan is Saturn’s largest moon, and the only one with thick air. It rains there, but the rain is liquid methane. In 2005 a small probe landed on it.","under"],["uranus","Uranus lies on its side, perhaps knocked over long ago. Each pole has 42 years of sunlight, followed by 42 years of dark."],["neptune","Neptune was found with a pencil. Astronomers worked out where an unseen planet had to be, pointed a telescope there, and found it the same night."],["pluto","And here is Pluto. It took New Horizons nine and a half years to get here, and what it found was a surprise: mountains of ice, and a heart."],["voyager1","Far beyond Pluto, Voyager 1 is still flying after almost fifty years. On its side is a golden record with music and greetings from Earth, in case anybody ever finds it."],[null,"That is the solar system: a few small worlds, and an enormous amount of room. Now go and explore it yourself."]];function Jp(n){let e=y=>document.getElementById(y),t=-1,i=0,s="",r=!1,a=()=>t>=0,o=y=>Sn[y][1].split(" ").length/2.6;function l(){if(t<0)return;let[y,,u]=Sn[t];y&&(u==="under"&&n.under(n.byId[y],!1),u==="twin"&&n.twin(null))}let c=()=>{r||n.voice.say(Sn[t][1],()=>{i=Math.max(1.2,Math.min(i,1.6))})};function h(y){if(l(),n.voice.stop(),y>=Sn.length)return g();t=Math.max(0,y);let[u,m]=Sn[t];r=!1,s="fly",e("tourtext").textContent=u?"Next stop: "+n.byId[u].name:m,e("tourstep").textContent=`${t+1} of ${Sn.length}`,e("tourback").disabled=!t,e("tournext").textContent=t===Sn.length-1?"Finish":"Next",d(),u?n.flyTo(n.byId[u]):n.overview()}function p(){let[y,u,m]=Sn[t];s="talk",e("tourtext").textContent=u,i=Math.max(7,o(t)),m==="twin"&&n.twin(n.byId[y]),c()}let d=()=>{e("tourpause").textContent=r?"Carry on":"Pause"};function f(){n.closePanels(),n.endOthers(),document.body.classList.add("touring"),e("tour").hidden=!1,h(0),n.voice.unlock(Sn[0][1]),e("tournext").focus({preventScroll:!0})}function g(){a()&&(l(),n.voice.stop(),t=-1,document.body.classList.remove("touring"),e("tour").hidden=!0)}return e("touropen").onclick=e("tourstart").onclick=f,e("tourend").onclick=g,e("tournext").onclick=()=>h(t+1),e("tourback").onclick=()=>h(t-1),e("tourpause").onclick=()=>{r=!r,d(),n.voice.pause(r)},{end:g,start:f,voiceChanged(y){a()&&y&&s==="talk"&&c()},tick(y){if(!a())return;if(s==="fly"){n.flying()||p();return}if(r)return;let u=Math.max(7,o(t));i>0&&(i-=y),Sn[t][2]==="under"&&i<u*.62&&n.under(n.byId[Sn[t][0]],!0),i<=0&&!n.voice.talking&&h(t+1)},get on(){return a()},get step(){return t},get phase(){return s},get voice(){return n.voice.audio},skipWait(){i=0,n.voice.stop()}}}var Es={sun:[["Core",.25,"#fff6d8","Fifteen million degrees. Hydrogen is squeezed into helium here, and that makes all the sunlight there is.",1],["Radiative zone",.7,"#ffc24a","So thick that light bounces around in here for many thousands of years before it gets out.",.9],["Convective zone",1,"#ff7a1c","Hot plasma boils up, cools at the surface and sinks again, like soup on a stove.",.8]],mercury:[["Iron core",.82,"#ffb35a","Mercury is mostly core: a huge ball of iron, part of it still liquid.",.7],["Rocky mantle",.98,"#7c4b33","A surprisingly thin coat of rock. A giant crash may have knocked the rest away long ago.",.15],["Crust",1,"#8d857c","Old, hard and covered in craters.",0]],venus:[["Iron core",.52,"#ffd27a","About as big as Earth’s core. Yet Venus has no magnetic field of its own, perhaps because it turns so slowly.",.8],["Mantle",.99,"#b4491f","Hot rock that creeps slowly and feeds the volcanoes.",.35],["Crust",1,"#c98d52","One solid shell, with no moving plates like Earth’s.",0]],earth:[["Inner core",.192,"#fff3c4","A ball of solid iron and nickel, as hot as the surface of the Sun. The enormous pressure keeps it from melting.",1],["Outer core",.546,"#ffb02e","Liquid iron, always churning. It makes the magnetic field that shields us and turns compass needles.",.85],["Mantle",.985,"#c4451c","Most of the Earth is this: hot rock that flows about as fast as your fingernails grow, and carries the continents along.",.35],["Crust",1,"#8a6a4a","Everything we know lives on this shell. If Earth were an apple, the crust would be thinner than the skin.",0]],moon:[["Core",.2,"#ffb75c","A small core of iron, still partly melted.",.6],["Mantle",.975,"#7a5a48","Rock that was once an ocean of magma. Moonquakes start deep in here.",.12],["Crust",1,"#a9a49c","About 40 kilometres thick, and thicker on the far side. Nobody is quite sure why.",0]],mars:[["Liquid core",.5,"#ffb347","The InSight lander listened to marsquakes and found that the core is bigger and lighter than expected.",.7],["Mantle",.985,"#a5472a","It has cooled so much that Mars is nearly silent now.",.2],["Crust",1,"#c1693c","About 50 kilometres thick on average. It holds up volcanoes far taller than any on Earth.",0]],jupiter:[["Fuzzy core",.4,"#fff0c9","NASA’s Juno found that the core is not a neat ball. Rock and ice have partly dissolved into the hydrogen around them.",.9],["Metallic hydrogen",.82,"#d98a45","Hydrogen squeezed so hard that it conducts electricity like a metal. It powers the strongest magnetic field of any planet.",.5],["Hydrogen and helium",.99,"#c9a27c","Gas that slowly thickens into liquid. There is no surface to land on anywhere.",.15],["Clouds",1,"#e8d5b8","All the stripes and storms sit in a skin only about 50 kilometres deep, though their winds reach much deeper.",0]],io:[["Iron core",.5,"#ffc870","Iron and sulphur, about half as wide as Io.",.7],["Mantle",.985,"#d5401a","Jupiter’s pull kneads this rock until it melts. That heat drives hundreds of volcanoes.",.6],["Crust",1,"#d9c469","A cold crust, always being buried under fresh lava and sulphur.",0]],europa:[["Iron core",.38,"#ffb75c","A core of iron, warmed by the constant squeezing.",.6],["Rock",.92,"#7d5a45","A rocky inside, perhaps with hot springs on the sea floor.",.1],["Hidden ocean",.985,"#2f7fd6","Salty water, about 100 kilometres deep: probably twice as much as in all of Earth’s oceans.",.25],["Ice shell",1,"#e9f2f7","Ice many kilometres thick, cracked by the tides below.",0]],ganymede:[["Iron core",.27,"#ffd27a","Liquid iron that gives Ganymede its own magnetic field. No other moon has one.",.8],["Rock",.65,"#7d5a45","A thick mantle of rock.",.08],["Deep ice",.92,"#a9c7da","Ice squeezed into forms you never see on Earth.",.04],["Hidden ocean",.96,"#2f7fd6","A salty ocean between two layers of ice. The Hubble telescope found it by watching the auroras rock.",.22],["Ice crust",1,"#cfd6d8","Dirty ice, grooved and cratered.",0]],callisto:[["Rock and ice",.92,"#7b7168","Rock and ice never fully separated. Callisto stayed too cold to melt.",.05],["Possible ocean",.95,"#3b78b8","There may be a thin salty sea down here.",.18],["Ice crust",1,"#8f877d","The oldest landscape in the solar system.",0]],saturn:[["Fuzzy core",.55,"#fff0c9","Ripples in the rings show that the core is spread out and mixed, more than half as wide as Saturn.",.85],["Metallic hydrogen",.7,"#d9954f","Hydrogen that behaves like liquid metal. Drops of helium probably rain down through it.",.5],["Hydrogen and helium",.985,"#d8bd8a","Mostly hydrogen, so light that Saturn as a whole would float in water.",.15],["Clouds",1,"#efe0b4","Golden haze of ammonia ice.",0]],titan:[["Rocky core",.8,"#7d5f48","Rock mixed with water, not very dense.",.08],["Deep ice",.89,"#a9c7da","Ice under high pressure.",.04],["Hidden water",.97,"#2f7fd6","Below the methane seas, Titan probably hides a layer of water or slush as well.",.2],["Ice crust",1,"#c8935a","Water ice as hard as rock, dusted with tar-like sand.",0]],uranus:[["Rocky core",.2,"#ffd9a0","A small core of rock, perhaps the size of Earth.",.8],["Icy mantle",.75,"#3f8fb0","Water, ammonia and methane, hot and squeezed into a strange thick fluid. Diamonds may form and sink in here.",.35],["Hydrogen and helium",1,"#a7dfe2","A deep atmosphere, colored by methane.",.05]],neptune:[["Rocky core",.25,"#ffd9a0","Rock and iron, a little heavier than the whole Earth.",.8],["Icy mantle",.82,"#2f62b8","It is called icy, but it is thousands of degrees hot: a dense fluid of water, ammonia and methane.",.35],["Hydrogen and helium",1,"#7aa6ee","The heat rising from below drives the fastest winds of any planet.",.05]],triton:[["Rocky core",.72,"#7d5f48","Rock and metal fill most of Triton.",.08],["Possible ocean",.88,"#2f7fd6","Being captured by Neptune must have heated it enough to melt the ice. Some may still be liquid.",.2],["Ice crust",1,"#e5cfc5","Water ice below, frozen nitrogen on top.",0]],pluto:[["Rocky core",.7,"#7d5f48","A big core of rock. Its faint warmth keeps Pluto alive.",.1],["Possible ocean",.84,"#2f7fd6","There may be an ocean under the heart. That would explain why the heart sits where it does.",.2],["Ice crust",1,"#e0cdb8","Water ice as hard as rock, with softer nitrogen ice in the low places.",0]],charon:[["Rocky core",.68,"#7d6a5c","Rock, about two thirds of the way out.",.06],["Ice",1,"#b9b6b2","An ocean froze solid in here. Ice takes up more room than water, so it split the crust.",0]],ceres:[["Muddy rock",.9,"#6e6257","Rock and clay. Ceres never got hot enough to sort itself into neat layers.",.05],["Salty brine",.915,"#5f8fae","Pockets of salty water. Some of it seeped up to make the bright spots.",.15],["Crust",1,"#8f8a84","A mix of ice, salt and rock.",0]],vesta:[["Iron core",.42,"#ffb75c","Vesta melted when it was young, so its iron sank to the middle, just like in a planet.",.55],["Mantle",.92,"#7f8a4c","Green rock called olivine.",.08],["Crust",1,"#b3a897","Old lava. Chips of it have landed on Earth as meteorites.",0]]},Zt=(n,e,t,i)=>({name:n,spot:e,text:t,air:0,ground:["#8b857c","#5e5953"],shape:"craters",rocks:260,yaw:0,day:.3,...i}),Qn={mercury:Zt("Mercury","A plain between craters","The Sun looks three times as wide here as it does at home, in a sky that stays black all day. One sunrise to the next takes 176 Earth days.",{ground:["#8d8073","#55493f"],yaw:-25,day:.17,au:.387,see:[["earth",22,24,"Home, from Mercury: a bright blue-white star. Its Moon is a faint speck beside it.",.012]]}),venus:Zt("Venus","On the lava plains","Heavy air, a dim orange sky, and rock hot enough to melt lead. The Sun is only a glow in the clouds. A lander from Earth lasted about two hours.",{shape:"slabs",ground:["#a06a38","#4e3018"],air:3,sky:["#c77b28","#e39a45","#ffb85e"],fog:1.1,overcast:1,rocks:420,day:.4,au:.723}),earth:Zt("Earth","A green valley","Blue sky, white clouds, grass, and air you can breathe. In the whole solar system, this is the only view you could enjoy without a suit.",{shape:"hills",ground:["#5d8038","#2f4f20"],air:1,sky:["#2c67bd","#a9cbea","#ff9a4a"],fog:.3,clouds:1,rocks:60,day:.3,au:1,see:[["moon",20,30,"Our Moon, half a degree wide. You can cover it with the tip of your little finger."]]}),moon:Zt("The Moon","The near side","The Earth hangs in a black sky, almost four times as wide as the Moon looks from home. It never rises or sets here. It only turns, and goes through its phases.",{behind:140,fov:38,pitch:.13,ground:["#a19c94","#5d5954"],day:.16,yaw:8,au:1,see:[["earth",14,21,"Home. Everyone you know is on that ball. It is nearly four times as wide as the Moon looks from there."]]}),mars:Zt("Mars","Near an old crater rim","Watch the Sun go down. On Earth sunsets are red and the day is blue. On Mars it is the other way round: the fine dust lets blue light through around the Sun.",{fov:52,pitch:.12,shape:"mars",ground:["#b4683a","#6c3a22"],air:.7,sky:["#a9805a","#d9b083","#8fb8e8"],fog:.35,rocks:520,day:.925,yaw:36,au:1.524,see:[["earth",8,26,"The evening star here is Earth. Look closely and you would see our Moon next to it.",.01]]}),ceres:Zt("Ceres","Near Occator crater","The ground curves away so fast that the horizon is only about a kilometre off. Jump, and you would be in the air for more than twenty seconds.",{ground:["#77726c","#46423e"],yaw:-20,day:.22,au:2.77}),vesta:Zt("Vesta","On an old crater rim","A small world with steep slopes and big hills. The pull is so weak that you could lift a car.",{ground:["#9b9184","#5a5248"],yaw:-20,day:.24,au:2.36,steep:1.7}),jupiter:Zt("Jupiter","A deck above the clouds","There is nothing to stand on here, so we built you a deck. Below it the clouds go down and down, until the gas is as thick as a liquid. You would weigh two and a half times as much.",{shape:"clouds",ground:["#f0dcc0","#b98256"],air:1.2,sky:["#5d6f93","#e3cba8","#ffc58a"],fog:.2,rocks:0,day:.24,yaw:-12,au:5.2,see:[["io",18,30,"Io, seen from Jupiter’s clouds. It looks about as big as our Moon does from Earth.",.59],["europa",-14,38,"Europa, a small bright pearl.",.31]]}),io:Zt("Io","The sulphur plains","Jupiter fills the sky, nearly forty times as wide as our Moon looks from home. On the horizon, a volcano throws sulphur hundreds of kilometres high.",{behind:140,shape:"plains",ground:["#d9c05c","#97602a"],yaw:6,day:.16,au:5.2,plume:"io",rocks:200,see:[["jupiter",12,27,"Jupiter, about 19 degrees wide. It never moves from this spot, but you can watch it turn and see its storms go by."]]}),europa:Zt("Europa","Among the ice ridges","Ice as far as you can see, cracked and pushed into long ridges by the tide. An ocean lies somewhere below your boots.",{behind:165,fov:52,shape:"ridges",ground:["#dfe7ea","#9a7660"],yaw:-8,day:.16,au:5.2,rocks:160,see:[["jupiter",-12,28,"Jupiter, 12 degrees wide: twenty-four full Moons side by side."]]}),ganymede:Zt("Ganymede","The grooved ground","Long parallel grooves of old ice run to the horizon, on the largest moon there is.",{behind:140,fov:44,shape:"grooves",ground:["#a79d90","#5f564d"],yaw:5,day:.16,au:5.2,see:[["jupiter",14,26,"Jupiter, more than 7 degrees wide."]]}),callisto:Zt("Callisto","Among the ice spires","Bright, frosty knobs of ice stand on dark dust. Nothing much has happened here for four billion years.",{behind:140,fov:44,shape:"knobs",ground:["#6b6258","#3b352f"],yaw:5,day:.16,au:5.2,frost:1,see:[["jupiter",14,25,"Jupiter, still more than 4 degrees wide."]]}),saturn:Zt("Saturn","A deck above the clouds","Another deck, above golden clouds of ammonia ice. The rings arch right across the sky. Your weight would feel nearly normal here.",{shape:"clouds",ground:["#f2e2b6","#bb9a5e"],air:1.1,sky:["#6b7c96","#ead9ab","#ffd38a"],fog:.2,rocks:0,day:.24,yaw:0,au:9.58,arch:1}),enceladus:Zt("Enceladus","By the tiger stripes","Fresh snow, a tiny moon, and Saturn enormous overhead. Jets of water spray out of cracks in the ice. The snow you stand on fell from them.",{behind:140,pitch:.24,fov:70,shape:"ridges",ground:["#f3f8fb","#b9d3e2"],yaw:4,day:.16,au:9.58,plume:"jets",rocks:110,g:.113,r:252,see:[["saturn",10,30,"Saturn, 28 degrees wide. From here the rings are edge-on, so all you see is a thin bright line.",28.3]]}),titan:Zt("Titan","A dry river bed","Thick orange smog hides the Sun and Saturn too. The round stones are water ice, frozen as hard as rock. When it rains, the drops are methane, as big as marbles, and they fall as slowly as snow.",{shape:"river",ground:["#a8733a","#573617"],air:2.4,sky:["#a8651d","#d08a35","#ffc068"],fog:.9,overcast:1,rocks:620,round:1,day:.4,au:9.58}),uranus:Zt("Uranus","A deck above the clouds","A calm-looking pale sea of methane cloud. The Sun is a tiny, fierce point: nearly four hundred times fainter than at home, but still far brighter than a full Moon.",{shape:"clouds",ground:["#cdeef0","#7fb9c4"],air:1.1,sky:["#2f7f95","#b5e4e6","#e9fbff"],fog:.25,rocks:0,day:.28,yaw:-10,au:19.2}),neptune:Zt("Neptune","A deck above the clouds","White streaks of methane ice race over the blue. The wind out here would be faster than a jet fighter, so hold on to the rail.",{shape:"clouds",ground:["#a9c6fa","#3c66c4"],air:1.1,sky:["#1b3f97","#8db1f3","#dbe8ff"],fog:.2,rocks:0,day:.25,yaw:-10,au:30.1}),triton:Zt("Triton","Cantaloupe country","Pinkish ice, and dark geysers blowing nitrogen gas eight kilometres up before the thin wind bends them over. Neptune glows blue overhead.",{behind:140,fov:50,shape:"melon",ground:["#dcc3b8","#94776b"],yaw:4,day:.16,au:30.1,plume:"triton",rocks:90,haze:.25,see:[["neptune",12,27,"Neptune, 8 degrees wide."]]}),pluto:Zt("Pluto","At the edge of the heart","Mountains of water ice stand beside a plain of frozen nitrogen. The Sun is only a dot, yet it still gives enough light to read by. Thin blue haze glows above the horizon.",{behind:140,fov:46,shape:"pluto",ground:["#e3d3bf","#8d6248"],yaw:6,day:.16,au:39.5,rocks:120,haze:1,see:[["charon",16,27,"Charon, seven times as wide as our Moon looks from home. It never moves, because the two always face each other."]]}),charon:Zt("Charon","Facing Pluto","Pluto stands still in the sky, day and night. Between the two worlds there is only a gap of eighteen thousand kilometres, less than a trip halfway around the Earth.",{behind:140,fov:46,ground:["#96928d","#565350"],yaw:5,day:.16,au:39.5,see:[["pluto",13,27,"Pluto, almost 7 degrees wide, always hanging in the same place."]]})},Fi={voyager2:{name:"Voyager 2",craft:"voyager2",line:"The grand tour of all four giants",end:[289.8,-37.3,138.7],steps:[["1977-08-20","earth","August 1977. The giant planets are lining up in a way that happens once in about 175 years. Voyager 2 sets off to visit them all, using each one’s pull to throw it on to the next."],["1979-07-09","jupiter","July 1979. Voyager 2 passes Jupiter and watches volcanoes erupting on the moon Io. The planet’s pull speeds it up and bends its path toward Saturn."],["1981-08-25","saturn","August 1981. Saturn. Up close, the rings turn out to be thousands of narrow ringlets. Then the camera platform jams, and engineers fix it from more than a billion kilometres away."],["1986-01-24","uranus","January 1986. The first and only visit to Uranus. In a few hours Voyager discovers ten new moons, and a magnetic field tipped over sideways."],["1989-08-25","neptune","August 1989. Neptune, twelve years after launch. Voyager skims past just 4,950 kilometres above the clouds, and finds geysers on the frozen moon Triton."],["2018-11-05",null,"November 2018. Voyager 2 crosses the edge of the Sun’s bubble and enters the space between the stars. It is still calling home."]]},voyager1:{name:"Voyager 1",craft:"voyager1",line:"The farthest traveler",end:[255.7,35.1,165.9],steps:[["1977-09-05","earth","September 1977. Voyager 1 leaves two weeks after its twin, on a faster path. It carries a golden record with greetings from Earth."],["1979-03-05","jupiter","March 1979. Jupiter. A picture taken to check the route shows a strange umbrella over Io: the first volcano ever seen erupting on another world."],["1980-11-12","saturn","November 1980. Saturn, and a close look at its moon Titan. The detour throws Voyager 1 up and out of the plane of the planets, so there will be no more stops."],["1990-02-14",null,"February 1990. Before its cameras are switched off for good, Voyager 1 turns around and takes a last family portrait. Earth is a pale blue dot, smaller than one pixel."],["2012-08-25",null,"August 2012. Voyager 1 leaves the Sun’s bubble: the first thing made by people to reach the space between the stars. In about 40,000 years it will drift past another star."]]},horizons:{name:"New Horizons",craft:"horizons",line:"Nine years to Pluto",end:[287.6,2.2,60.7],steps:[["2006-01-19","earth","January 2006. The fastest launch ever made. New Horizons passes the Moon’s distance in nine hours. The Apollo astronauts needed three days."],["2007-02-28","jupiter","February 2007. A swing past Jupiter saves three years. On the way it films a volcano on Io, then it goes to sleep for most of the trip."],["2015-07-14","pluto","July 2015. After nine and a half years, Pluto. Everything has to work in a single day. It finds ice mountains, blue haze, and a heart."],["2019-01-01",null,"New Year’s Day 2019. New Horizons flies past Arrokoth, two small balls gently stuck together. No spacecraft has ever explored anything farther away."]]},apollo:{name:"Apollo 11",craft:"moon",line:"To the Moon and back",moon:!0,steps:[["1969-07-16T13:32","earth","16 July 1969. Three men sit on top of the tallest rocket yet flown. Neil Armstrong, Buzz Aldrin and Michael Collins leave for the Moon."],["1969-07-18T03:30",null,"Coasting. The engine is off for nearly the whole trip. Earth slows them down as they climb, and shrinks to a ball they can hide behind a thumb."],["1969-07-19T17:21","moon","19 July. Behind the Moon, out of touch with everyone, they fire the engine to slow down. If it fails, they swing back to Earth. It works."],["1969-07-20T20:17","moon","20 July. Armstrong steers past a field of boulders and lands with less than a minute of fuel to spare. The Eagle has landed."],["1969-07-21T17:54","moon","21 July. After two and a half hours of walking on the Moon and a short night, they lift off with 21 kilos of rock. Collins is waiting in orbit."],["1969-07-24T16:50","earth","24 July. They hit the air at 40,000 kilometres an hour and splash down in the Pacific. Eight days, three hours, there and back."]]}},$s=[["Proxima Centauri",14.495,-62.68,4.247,"#ff9a6b",.7,"The nearest star after the Sun: a small red one, with at least one planet about the size of Earth. Voyager 1 would need about 75,000 years to get there."],["Alpha Centauri",14.66,-60.83,4.36,"#fff0c8",1.5,"Two stars much like our Sun, circling each other. Proxima is their distant little sister."],["Barnard’s Star",17.963,4.69,5.96,"#ff9a6b",.7,"It moves across our sky faster than any other star. Small planets circle it."],["Wolf 359",10.941,7.01,7.86,"#ff8a5c",.6,"So dim that you would need a telescope to see it, though it is one of our closest neighbours."],["Sirius",6.752,-16.72,8.6,"#cfe0ff",2.1,"The brightest star in our night sky. Its companion is a white dwarf: a dead star, as small as Earth and as heavy as the Sun."],["Epsilon Eridani",3.549,-9.46,10.5,"#ffd09a",1,"A young star with a belt of dust, much like our solar system when it was new."],["Procyon",7.655,5.22,11.46,"#fff6e0",1.6,"The bright star of the Little Dog."],["Tau Ceti",1.734,-15.94,11.9,"#ffe6b5",1.1,"A quiet star, a bit smaller than the Sun. People have listened here for radio messages since 1960. Nothing so far."],["Altair",19.846,8.87,16.7,"#e4ecff",1.7,"It spins so fast that it bulges in the middle: one turn takes about nine hours."],["Vega",18.616,38.78,25,"#cfdcff",1.9,"About 12,000 years from now, Vega will be our North Star."],["TRAPPIST-1",23.108,-5.04,40.7,"#ff7d52",.7,"A tiny red star with seven rocky planets, some of them at the right distance for liquid water."],["Arcturus",14.261,19.18,36.7,"#ffb870",2.2,"An old orange giant, 25 times as wide as the Sun. Our Sun will swell up like this in about five billion years."],["Aldebaran",4.599,16.51,65,"#ff9d5c",2.2,"The red eye of the Bull. If it stood where the Sun is, it would reach halfway to Mercury."],["The Pleiades",3.79,24.12,444,"#a9c4ff",2.6,"A cluster of young blue stars. The light you see tonight left them around the time of Galileo."],["Betelgeuse",5.919,7.41,550,"#ff7a45",2.8,"A red supergiant in Orion’s shoulder, so big that it would swallow Mars. Some day it will explode and shine as bright as the Moon."],["Polaris",2.53,89.26,446,"#fff2d2",2.2,"The North Star. The Earth’s axis happens to point right at it."],["Rigel",5.242,-8.2,860,"#b4caff",2.8,"Orion’s foot: a blue giant that shines more than a hundred thousand times as brightly as the Sun."],["Orion Nebula",5.588,-5.39,1344,"#e39bd0",3,"A glowing cloud where new stars are being born right now. You can see it without a telescope, as a fuzzy patch in Orion’s sword."],["Crab Nebula",5.575,22.02,6500,"#9fd0ff",2.6,"The remains of a star that people in China saw explode in the year 1054."]],Wn={bubble:"The edge of the Sun’s bubble, where the solar wind meets the gas between the stars. Only the two Voyagers have crossed it.",oort:"The Oort Cloud: probably trillions of icy lumps, so far out that the Sun can barely hold on to them. Some fall inward and become comets. Nobody has ever seen one out there.",near:"Our neighbourhood. If the Moon is one pixel, the nearest star is more than eleven billion pixels away. On an ordinary screen that is about three thousand kilometres of scrolling.",bright:"Most of the stars you know from the night sky are in here. The ones that look brightest are often not close at all. They are just enormous.",galaxy:"The Milky Way: a few hundred billion stars, a hundred thousand light years across. Everything on this page, Pluto and Voyager and all, is inside one dot. You are here.",heart:"The middle of the Milky Way, 26,700 light years away. A black hole as heavy as four million Suns sits there."},co="Here comes the Moon’s shadow. Inside the small dark spot the day turns to night for a few minutes. In the wide, soft shadow around it, the Sun looks like a bitten cookie.",Zp={"2017-08-21":"Across the United States, from Oregon to South Carolina.","2019-07-02":"Chile and Argentina.","2020-12-14":"Chile and Argentina.","2021-12-04":"Antarctica.","2023-04-20":"The tip of Western Australia, Timor and New Guinea.","2023-10-14":"From Oregon to Texas, then Central America, Colombia and Brazil.","2024-04-08":"Mexico, the United States from Texas to Maine, and Canada.","2024-10-02":"Easter Island, Chile and Argentina.","2026-02-17":"Antarctica.","2026-08-12":"Greenland, Iceland and Spain.","2027-02-06":"Chile, Argentina, and across the Atlantic to West Africa.","2027-08-02":"Southern Spain, North Africa, Egypt, Saudi Arabia and Yemen. More than six minutes of darkness near Luxor.","2028-01-26":"Ecuador, Peru, Brazil and the Guianas, then Portugal and Spain at sunset.","2028-07-22":"Right across Australia, over Sydney, and New Zealand.","2030-06-01":"Algeria, Tunisia, Greece, Turkey, Russia, China and Japan.","2030-11-25":"Namibia, Botswana, South Africa, and Australia.","2031-05-21":"Angola, Zambia, Tanzania, southern India, Sri Lanka, Malaysia and Indonesia.","2031-11-14":"The Pacific, ending in Panama.","2033-03-30":"Alaska and the Arctic.","2034-03-20":"From Nigeria across Egypt, Saudi Arabia, Iran and India to China.","2034-09-12":"Chile, Bolivia, Argentina, Paraguay and Brazil.","2035-03-09":"New Zealand and the Pacific.","2035-09-02":"China, Korea and Japan.","2044-08-23":"Greenland, Canada, Montana and North Dakota.","2045-08-12":"The United States from California to Florida, then the Caribbean and Brazil."};function Ou(n){let e=2166136261,t=2654435769;for(let i of new TextEncoder().encode(n))e=Math.imul(e^i,16777619)>>>0,t=Math.imul(t^i,16777633)>>>0;return e.toString(36)+t.toString(36)}function $p(n){let e=new Audio,t=["voice","tourvoice","flyvoice"].map(y=>document.getElementById(y)),i=!0,s=!1,r=0,a=null,o=0,l="";try{i=localStorage.getItem("pluto-voice")!=="off"}catch{}let c=y=>{let u=Ou(y);return window.VOICE?.[u]??`voice/${u}.mp3`};function h(){clearTimeout(o),o=0,l="",a=null,s&&(s=!1,clearTimeout(r),n.quiet(!1)),e.pause()}function p(){let y=a;h(),y?.()}e.onended=p,e.onerror=()=>s&&h();function d(y,u){return h(),i?(l=y,a=u,s=!0,n.quiet(!0),e.src=c(y),e.currentTime=0,r=setTimeout(h,6e4),e.play().catch(m=>{m.name!=="AbortError"&&l===y&&h()}),!0):!1}function f(){for(let y of t)y.classList.toggle("on",i),y.setAttribute("aria-pressed",i),y.textContent=i?"Voice on":"Voice off"}function g(y){i=y;try{localStorage.setItem("pluto-voice",i?"on":"off")}catch{}f(),i||h(),n.voiceChanged(i)}for(let y of t)y.onclick=()=>g(!i);return f(),{audio:e,say:d,stop:h,set:g,get on(){return i},get talking(){return s},get now(){return l},calm(){clearTimeout(o),o=0},soon(y){clearTimeout(o),l!==y&&(o=setTimeout(()=>{navigator.userActivation?.hasBeenActive!==!1&&d(y)},450))},unlock(y){i&&!s&&(e.src=c(y),e.play().then(()=>s||e.pause(),()=>{}))},pause(y){s&&(y?e.pause():e.play().catch(h))}}}var Oi=(n,e)=>n+". "+e;function Kp(){let n=Sn.map(e=>e[1]);for(let e of Zs)for(let t of e.places)n.push(Array.isArray(t)?Oi(t[0],e.tiny?t[2]:t[3]):Oi(t.n,t.t));for(let[e,,t]of oo)n.push(Oi(e,t));for(let e in Es)for(let[t,,,i]of Es[e])n.push(Oi(t,i));for(let e in Qn){n.push(Qn[e].text);for(let t of Qn[e].see??[])n.push(t[3])}for(let e in Fi)for(let t of Fi[e].steps)n.push(t[2]);for(let e of $s)n.push(Oi(e[0],e[6]));return n.push(...Object.values(Wn),co),[...new Set(n)]}var bn=Math.PI/180,Bu=6378.137,ku=.99664719,zu=1737.4,Qp=695700,Z_=1495978707e-1,Xn=36e5,$_=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950]],K_=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021]];function Hu(n){let e=(n+69e3)/864e5-10957.5,t=e/36525,i=(23.4393-.013*t)*bn,s=(357.5291+35999.0503*t)*bn,r=(280.46646+36000.76983*t+3032e-7*t*t+(1.914602-.004817*t)*Math.sin(s)+(.019993-101e-6*t)*Math.sin(2*s)+289e-6*Math.sin(3*s)-.0057)*bn,a=Z_*(1.00014-.01671*Math.cos(s)-14e-5*Math.cos(2*s)),o=(218.3164477+481267.88123421*t-.0015786*t*t)*bn,l=(297.8501921+445267.1114034*t-.0018819*t*t)*bn,c=(357.5291092+35999.0502909*t)*bn,h=(134.9633964+477198.8675055*t+.0087414*t*t)*bn,p=(93.272095+483202.0175233*t-.0036539*t*t)*bn,d=1-.002516*t,f=(119.75+131.849*t)*bn,g=(53.09+479264.29*t)*bn,y=(313.45+481266.484*t)*bn,u=3958*Math.sin(f)+1962*Math.sin(o-p)+318*Math.sin(g),m=0,_=-2235*Math.sin(o)+382*Math.sin(y)+175*(Math.sin(f-p)+Math.sin(f+p))+127*Math.sin(o-h)-115*Math.sin(o+h);for(let[v,T,E,x,S,D]of $_){let C=v*l+T*c+E*h+x*p,U=d**Math.abs(T);u+=S*U*Math.sin(C),m+=D*U*Math.cos(C)}for(let[v,T,E,x,S]of K_)_+=S*d**Math.abs(T)*Math.sin(v*l+T*c+E*h+x*p);let w=(v,T,E)=>{let x=Math.cos(T)*Math.cos(v),S=Math.cos(T)*Math.sin(v),D=Math.sin(T);return[E*x,E*(S*Math.cos(i)-D*Math.sin(i)),E*(S*Math.sin(i)+D*Math.cos(i))]};return{sun:w(r,0,a),moon:w(o+u/1e6*bn,_/1e6*bn,385000.56+m/1e3),turn:(280.46061837+360.98564736629*(n/864e5-10957.5))*bn}}var Q_=(n,e)=>n.map((t,i)=>t-e[i]),ho=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function kc(n){let e=Hu(n),t=Q_(e.moon,e.sun),i=Math.hypot(...t),s=t.map(o=>o/i),r=ho(e.moon,s),a=e.moon.map((o,l)=>o-r*s[l]);return{...e,u:s,L:i,miss:Math.hypot(...a)}}function Bc(n){let e=kc(n),t=[1,1,1/ku],i=e.moon.map((d,f)=>d*t[f]),s=e.u.map((d,f)=>d*t[f]),r=ho(s,s),a=ho(i,s),o=ho(i,i)-Bu*Bu,l=a*a-r*o;if(l<0)return null;let c=(-a-Math.sqrt(l))/r,h=e.moon.map((d,f)=>d+c*e.u[f]),p=(Math.atan2(h[1],h[0])-e.turn)/bn;return[Math.atan2(h[2]/ku/ku,Math.hypot(h[0],h[1]))/bn,((p+540)%360+360)%360-180,zu-c*(Qp-zu)/e.L]}function Ks(n,e=1){let t=a=>{let o=a;for(let l of[6*Xn,Xn,Xn/6,Xn/60]){let c=o,h=kc(o).miss;for(let p=-14;p<=14;p++){let d=kc(o+p*l).miss,f=Hu(o+p*l);d<h&&ho(f.sun,f.moon)>0&&(h=d,c=o+p*l)}o=c}return o},i=708.734132472*Xn,s=Date.UTC(2e3,0,6,18,14),r=Math.round((n-s)/i)-e;for(let a=0;a<40;a++,r+=e){let o=t(s+r*i);if(kc(o).miss>1.54*Bu||(o-n)*e<4*Xn)continue;let c=Bc(o);return{t:o,kind:c?c[2]>0?"total":"ring":"partial",spot:c}}}function jp(n){let e=v=>document.getElementById(v),t=v=>new L(v[0],v[2],-v[1]),i=new bt,s=new Bs(i,new Zn({color:16761692,transparent:!0,opacity:.8})),r=null,a=0,o=!0,l=0,c=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}),h=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"}),p=new L(-.36,.1,.93).normalize(),d=(v,T)=>{let E=v.clone().normalize(),x=T.clone().addScaledVector(E,-T.dot(E)).normalize();return new xt().makeBasis(E,x,E.clone().cross(x))},f=d(p,new L(0,1,0)),g=new L(0,1,0);function y(v){let T=Hu(a),E=new qt().setFromRotationMatrix(f.clone().multiply(d(t(T.sun),g).transpose()));v.root.quaternion.copy(E),v.spin=T.turn%(2*Math.PI),v.mesh.rotation.y=v.spin,s.rotation.y=v.spin;let x=v.u;x.uAxis.value.copy(g).applyQuaternion(E),x.uL.value=x.uLs.value=p,x.uSunA.value=Qp/Math.hypot(...T.sun);let S=t(T.moon).applyQuaternion(E).divideScalar(6371);x.uOcc.value[0].set(S.x,S.y,S.z,zu/6371)}function u(v){if(!v)return;r=v,a=r.t-3.2*Xn,o=!0;let T=[];for(let S=-230;S<=230;S++){let D=Bc(r.t+S*6e4);D&&T.push(n.onBall(D[0],D[1]).multiplyScalar(1.004))}i.setFromPoints(T),s.visible=T.length>1;let E=new Date(r.t).toISOString().slice(0,10),x={total:"A total eclipse of the Sun",ring:"A ring eclipse: the Moon is a little too far away to cover the whole Sun",partial:"A partial eclipse: the darkest part of the shadow misses the Earth"}[r.kind];e("ecltext").textContent=`${x}. ${Zp[E]??""}`,m()}function m(){e("eclwhen").textContent=c.format(a)+", "+h.format(a)+" UTC",e("eclplay").textContent=o?"Pause":"Play"}function _(v=Date.now()){n.endTour(),n.closePanels();let T=n.byId.earth;T.pose=y,T.root.add(s),document.body.classList.add("eclipsing"),e("ecl").hidden=!1,l=0,u(Ks(v,1)),n.under(T,!1),n.flyTo(T),n.voice.say(co)}function w(){if(!r)return;r=null;let v=n.byId.earth,T=v.u;v.pose=null,v.root.remove(s),T.uL.value=T.uLs.value=n.LIGHT,T.uOcc.value[0].w=0,v.righting=!0,document.body.classList.remove("eclipsing"),e("ecl").hidden=!0,n.voice.now===co&&n.voice.stop()}return e("eclnext").onclick=()=>u(Ks(r.t+24*Xn,1)),e("eclback").onclick=()=>u(Ks(r.t-24*Xn,-1)),e("ecltotal").onclick=()=>{let v=r;for(let T=0;T<30&&(v=Ks(v.t+24*Xn,1),!(!v||v.kind==="total"));T++);u(v)},e("eclplay").onclick=()=>{o=!o,m()},e("eclend").onclick=w,{start:_,end:w,load:u,find:Ks,get on(){return!!r},get now(){return r&&{...r,at:a}},set at(v){a=v,o=!1},tick(v){if(r){if(!n.flying()&&n.focus()?.id!=="earth"){(l+=v)>1.5&&w();return}l=0,o&&(a+=v*.3*Xn,a>r.t+3.2*Xn&&(a=r.t-3.2*Xn)),m()}}}}var dn=Math.PI/180,qr=(n,e,t)=>Math.min(t,Math.max(e,n)),wt=(n,e,t)=>(t=qr((t-n)/(e-n),0,1),t*t*(3-2*t)),ki=(n,e,t)=>n+(e-n)*t;function Vu(n){let e=n>>>0||1;return()=>(e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296)}function Gu(n){let e=Vu(n),t=Array.from({length:256},()=>{let r=e()*6.2832;return[Math.cos(r),Math.sin(r)]}),i=Array.from({length:256},(r,a)=>a);for(let r=255;r;r--){let a=e()*(r+1)|0;[i[r],i[a]]=[i[a],i[r]]}let s=(r,a)=>t[i[r+i[a&255]&255]];return(r,a)=>{let o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,p=u=>u*u*u*(u*(u*6-15)+10),d=s(o,l),f=s(o+1,l),g=s(o,l+1),y=s(o+1,l+1);return 1.45*ki(ki(d[0]*c+d[1]*h,f[0]*(c-1)+f[1]*h,p(c)),ki(g[0]*c+g[1]*(h-1),y[0]*(c-1)+y[1]*(h-1),p(c)),p(h))}}var j_=`precision highp float; varying vec2 v; uniform mat3 uM; uniform vec2 uTan; uniform vec3 uS,uZen,uHor,uSet,uGnd; uniform float uAir,uSunR,uPix,uOver,uClouds,uHaze,uT,uArch,uDay; uniform sampler2D uStars; ${mi}
void main(){ vec3 d=normalize(uM*vec3(v*uTan,-1.)); float up=d.y, a=length(cross(d,uS)); if(dot(d,uS)<0.) a=3.1416-a; float day=uDay, thick=min(uAir,1.);
  vec3 st=texture2D(uStars,vec2(atan(d.z,d.x)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5)).rgb; vec3 c=pow(st,vec3(1.4))*(1.-thick*min(1.,day*1.6))*mix(.55,1.,1.-day);
  if(uAir>0.){ float h=pow(clamp(up,0.,1.),.42); vec3 sky=mix(uHor,uZen,h)*day; float low=1.-smoothstep(-.05,.42,uS.y);
    vec2 da=normalize(d.xz), sa=normalize(uS.xz); float side=.5+.5*dot(da,sa); float band=exp(-max(up,0.)*mix(3.,7.,low));
    sky=mix(sky,uSet*(.35+.65*day),low*band*pow(side,5.)*.85*(1.-uOver)); sky+=uSet*exp(-a*mix(9.,4.5,low))*mix(.28,.75,low)*smoothstep(-.18,.02,uS.y)*(1.-uOver*.35);
    if(uOver>.5) sky+=uSet*exp(-a*1.6)*.22*day;
    if(uClouds>0.&&up>.015){ vec2 q=d.xz/(up+.06)*.55+vec2(uT*.006,0.); float n=fbm(vec3(q*.8,uT*.006))+.5*fbm(vec3(q*3.1,4.))+.2*fbm(vec3(q*9.,8.)); float m=smoothstep(.10,.62,n)*smoothstep(.015,.16,up); vec3 cc=mix(vec3(1.),uSet,low*.65)*(.62+.38*smoothstep(1.,.2,n))*(.06+.94*day); sky=mix(sky,cc,m*.88); }
    c=c*(1.-thick*.6)+sky; }
  if(uHaze>0.){ float s2=.35+.65*pow(max(dot(d,uS),0.),2.); float bands=.88+.12*sin(max(up,0.)*150.+sn(vec3(d.xz*2.,0.))); c+=vec3(.22,.42,.95)*exp(-max(up,0.)*11.)*bands*(.5+.5*s2)*uHaze*(.12+.88*day)*1.15; }
  if(uArch>0.&&up>0.){ // Saturn's rings from its own cloud tops: a band across the sky
    vec3 n=normalize(vec3(.13,.86,.50)); float e=dot(d,n); float t=e/ .19; if(t>-1.&&t<1.){ float q=t*.5+.5; float g=.55+.45*sn(vec3(q*26.,1.,0.)); g*=.75+.25*sn(vec3(q*90.,5.,0.)); float gap=smoothstep(.0,.02,abs(q-.72)); float ed=smoothstep(0.,.06,q)*smoothstep(1.,.95,q); c+=vec3(1.,.9,.7)*g*gap*ed*.55*(.15+.85*day)*smoothstep(0.,.12,up); } }
  if(uOver<.5){ float R=max(uSunR,uPix*1.25); float disc=smoothstep(R+uPix,R-uPix,a); float gl=exp(-a/(uSunR*2.+.012))*.8+exp(-a*26.)*.25+exp(-a*7.)*.07; float ray=pow(max(0.,1.-abs(sin(atan(dot(d,normalize(cross(uS,vec3(0.,1.,0.)))),d.y-uS.y)*4.))),18.)*exp(-a*22.)*.3; vec3 sc=mix(vec3(1.,.97,.9),uSet+.25,thick*(1.-smoothstep(0.,.3,uS.y))*.6); c+=sc*(disc*1.6+gl+ray*(1.-thick)); }
  if(up<0.) c=mix(c,uGnd,smoothstep(0.,-.012,up));
  gl_FragColor=vec4(c,1.); }`,e1=`precision highp float; varying vec2 vUv; uniform float uT,uMode; uniform vec3 uC; ${mi}
void main(){ vec2 p=vec2(vUv.x*2.-1.,vUv.y); float a=0.; vec3 c=uC;
  if(uMode<.5){ float r=length(vec2(p.x,p.y-.12)); float dome=smoothstep(.86,.78,r)*smoothstep(.35,.84,r)*step(.0,p.y); float jet=exp(-pow(p.x/(.035+.10*p.y),2.))*smoothstep(.95,.2,p.y); float fil=.7+.3*sn(vec3(atan(p.x,p.y+.05)*9.,r*3.-uT*.25,1.)); a=(dome*.5+jet*.75)*fil; c=mix(vec3(1.,.5,.18),uC,smoothstep(.0,.3,p.y)); }
  else if(uMode<1.5){ for(int i=0;i<7;i++){ float f=float(i); float x=(f-3.)*.26+.05*sin(f*7.); float s=(f-3.)*.09; float w=.012+.10*p.y; float hgt=.55+.4*fract(f*.37); a+=exp(-pow((p.x-x-s*p.y)/w,2.))*smoothstep(hgt,0.,p.y)*(.55+.45*sn(vec3((p.x-x)*9.,p.y*5.-uT*.9,f))); } a*=.6; }
  else { float bend=smoothstep(.52,.72,p.y); float top=.66; float col=exp(-pow((p.x+.55)/(.022+.02*p.y),2.))*smoothstep(top+.03,top-.05,p.y); float wind=exp(-pow((p.y-top-.02)/(.018+.05*max(p.x+.55,0.)),2.))*step(-.56,p.x)*smoothstep(1.,.1,p.x); a=max(col,wind)*(.75+.25*sn(vec3(p.x*7.-uT*.3,p.y*12.,2.))); }
  a=clamp(a,0.,1.)*smoothstep(0.,.03,vUv.y+.02)*smoothstep(1.,.9,abs(p.x)); gl_FragColor=vec4(c,a); }`;function em(n){let e=B=>document.getElementById(B),t=(B,V,N)=>new L(B,V,N),i=n.renderer,s=e("land"),r=e("space"),a=null,o=1,l=1,c=0,h=0,p=62,d=62,f=.3,g,y=null,u=null,m=null,_=null,w=0,v=null,T=[],E=[],x=9.81,S="",D=new Kt(62,1,.1,26e3),C=new Dn,U=new Dn,O=new Kt(62,1,.1,400),ee=new Dn,P={uM:{value:new tt},uTan:{value:new Te},uS:{value:t(0,1,0)},uZen:{value:new Qe},uHor:{value:new Qe},uSet:{value:new Qe},uGnd:{value:new Qe},uAir:{value:0},uSunR:{value:.004},uPix:{value:.001},uOver:{value:0},uClouds:{value:0},uHaze:{value:0},uT:{value:0},uArch:{value:0},uDay:{value:1},uStars:{value:n.blank}},Y=new nt(new Ci(2,2),new Ft({uniforms:P,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:j_}));Y.frustumCulled=!1,ee.add(Y),n.tex("stars").then(B=>{P.uStars.value=B});let Q=new Ss(16777215,3),X=new Wa(16777215,4473924,.3),pe=new Ss(16777215,0);Q.castShadow=!0,Q.shadow.mapSize.set(2048,2048),Object.assign(Q.shadow.camera,{left:-55,right:55,top:55,bottom:-55,near:10,far:500}),Q.shadow.normalBias=.06,Q.shadow.bias=-4e-4,C.add(Q,Q.target,X,pe),C.fog=new va(0,0);let j={uA:{value:new Qe},uB:{value:new Qe},uKind:{value:0},uFrost:{value:0}},de=B=>{let V=new Cn({roughness:1,metalness:0});return V.onBeforeCompile=N=>{Object.assign(N.uniforms,j),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${B?"vW=(instanceMatrix*vec4(position,1.)).xyz; vNo=vec3(0.,1.,0.);":"vW=position; vNo=normal;"}`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNo; uniform vec3 uA,uB; uniform float uKind,uFrost; ${mi}
float gBump;`).replace("#include <color_fragment>",`float dist=length(vW); float n1=fbm(vW*.021), n2=fbm(vW*.23+9.), n3=sn(vW*2.1), n4=sn(vW*9.), n5=sn(vW*31.); float f3=exp(-dist*.02), f4=exp(-dist*.07), f5=exp(-dist*.25);
      float k=.5+.42*n1+.30*n2+.14*n3*f3+.12*n4*f4${B?"+.18":""}; vec3 base=mix(uB,uA,clamp(k,0.,1.)); base*=1.+.12*n4*f4+.10*n5*f5+.10*sn(vW*4.3+3.)*f4;
      ${B?"":"float slope=1.-normalize(vNo).y; if(uKind<1.5) base=mix(base,uB*1.05,smoothstep(.12,.5,slope)*.6); if(uKind>.5&&uKind<1.5) base=mix(base,vec3(.86,.9,.94),smoothstep(520.,760.,vW.y+n1*160.)*smoothstep(.75,.35,slope)); if(uKind>1.5&&uKind<2.5){ float cr=abs(sn(vW*vec3(.02,0.,.05)+n2*.35)); base=mix(uB,base,smoothstep(.0,.07,cr)); } if(uKind>2.5&&uKind<3.5){ float w=smoothstep(8.,60.,vW.y); base=mix(base,vec3(.80,.80,.80),w*.75); }"}
      if(uKind>4.5) base=mix(uB*.8,uA*1.08,smoothstep(-190.,20.,vW.y+n1*40.+n2*14.)); if(uFrost>.5) base=mix(base,vec3(.86,.88,.9),smoothstep(5.,17.,vW.y+n2*4.)); diffuseColor.rgb=base; gBump=n2*.09+n3*.034*f3+n4*.0065*exp(-dist*.16)+n5*.0011*exp(-dist*.5);`).replace("#include <normal_fragment_maps>","vec3 dpx=dFdx(vViewPosition), dpy=dFdy(vViewPosition); vec3 r1=cross(dpy,normal), r2=cross(normal,dpx); float det=dot(dpx,r1); vec3 gr=sign(det)*(dFdx(gBump)*r1+dFdy(gBump)*r2); if(uKind<4.5) normal=normalize(abs(det)*normal+gr*exp(-length(vW)*.012));")},V.customProgramCacheKey=()=>"dirt"+B,V},ge=de(!1),De=de(!0),_e=[1,2,3].map(B=>{let V=new Hs(1,4),N=Gu(B*77),H=V.attributes.position;for(let oe=0;oe<H.count;oe++){let R=t().fromBufferAttribute(H,oe),ne=1+.3*N(R.x*1.3+B,R.y*1.3+R.z)+.16*N(R.z*2.9,R.x*2.9+R.y*2)+.05*N(R.x*8+R.y*5,R.z*8);R.multiplyScalar(ne),R.y*=.72,H.setXYZ(oe,R.x,R.y,R.z)}return V.computeVertexNormals(),V}),G=new ci(1,24,16),z={uT:P.uT,uMode:{value:0},uC:{value:new Qe("#fff1b8")}},fe=new nt(new Ci(1,1).translate(0,.5,0),new Ft({uniforms:z,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:e1}));fe.visible=!1,C.add(fe);let Se=new Ut,ve=B=>new Cn({color:B,roughness:.55}),ce=new nt(new ci(.38,40,24),ve(16742938)),Pe=new nt(new ci(.38,40,24),new Cn({color:5939967,roughness:.4,transparent:!0,opacity:.62}));for(let B=0;B<10;B++){let V=new nt(new At(.07,.07,1,16),ve(B%2?15921902:13777452));V.position.y=B+.5,V.castShadow=!0,Se.add(V)}let Ae=new nt(new Vt(2.6,.1,.1),ve(13619151));Ae.position.y=10.42,Se.add(Ae,ce,Pe),ce.castShadow=Pe.castShadow=!0,Se.visible=!1,C.add(Se);let ze=new Ut;{let B=new nt(new At(17,17,.5,72),new Cn({color:9147035,roughness:.6,metalness:.35}));B.position.y=-.25,B.receiveShadow=!0,ze.add(B);for(let V=-8;V<=8;V++)for(let N of[0,1]){let H=2*Math.sqrt(275.56000000000006-(V*2)**2),oe=new nt(new Vt(N?H:.04,.012,N?.04:H),ve(6186350));oe.position.set(N?0:V*2,.004,N?V*2:0),oe.receiveShadow=!0,ze.add(oe)}for(let V of[.55,1.1]){let N=new nt(new Gs(16.6,.045,10,120),ve(15262938));N.rotation.x=Math.PI/2,N.position.y=V,N.castShadow=!0,ze.add(N)}for(let V=0;V<40;V++){let N=new nt(new At(.04,.04,1.1,8),ve(15262938)),H=V/40*6.2832;N.position.set(Math.cos(H)*16.6,.55,Math.sin(H)*16.6),N.castShadow=!0,ze.add(N)}}ze.visible=!1,C.add(ze);let Xe=[],$=null;function he(B,V){let N=[...V].reduce((q,te)=>q*31+te.charCodeAt(0)|0,7),H=Gu(N),oe=Gu(N+9),R=Vu(N+3),ne=B.steep??1,k=(q,te,ie=5)=>{let Be=0,at=.5;for(let dt=0;dt<ie;dt++)Be+=at*H(q,te),q=q*2.03+7.1,te=te*2.03-3.7,at*=.5;return Be},xe=(q,te,ie=5)=>{let Be=0,at=.55;for(let dt=0;dt<ie;dt++){let Ht=1-Math.abs(H(q,te));Be+=at*Ht*Ht,q=q*2.1+5.3,te=te*2.1+1.7,at*=.48}return Be},ye=[];if(["craters","mars","knobs","pluto"].includes(B.shape)){let q={craters:210,mars:45,knobs:120,pluto:0}[B.shape];for(let te=0;te<q;te++){let ie=2.2*Math.pow(R(),-.85),Be=Math.min(ie,900),at=Be*1.7+9+5200*Math.pow(R(),2.4)*Math.min(1,.05+Be/90),dt=R()*6.2832;ye.push([Math.cos(dt)*at,Math.sin(dt)*at,Be,.5+.5*R()])}}let re=(q,te)=>{let ie=0;for(let[Be,at,dt,Ht]of ye){let en=q-Be,ni=te-at;if(Math.abs(en)>dt*2.2||Math.abs(ni)>dt*2.2)continue;let tn=Math.hypot(en,ni)/dt;if(tn>2.2)continue;let as=dt*(dt>200?.12:.2)*Ht;ie+=tn<1?as*(tn*tn*1.25-1+0):as*.25*Math.exp(-(tn-1)*3.4)}return ie},Ne={craters:(q,te,ie)=>(re(q,te)+k(q*.0016,te*.0016)*170*wt(150,2500,ie)+k(q*.02,te*.02)*3.2+oe(q*.13,te*.13)*.22)*ne,mars:(q,te,ie)=>re(q,te)+k(q*.012,te*.012)*5+wt(1800,3400,ie)*(wt(-.1,.28,k(q*55e-5+3,te*55e-5))*330+xe(q*.004,te*.004)*60)+Math.sin((q*.45+te*.8)*.32+H(q*.05,te*.05)*2.6)*.1*wt(60,12,ie)+oe(q*.16,te*.16)*.16,slabs:(q,te,ie)=>{let at=q/5.5+oe(q*.05,te*.05)*.6,dt=te/5.5+oe(te*.05,q*.05)*.6,Ht=Math.floor(at),en=Math.floor(dt),ni=9,tn=9,as=0;for(let Bn=-1;Bn<2;Bn++)for(let Gi=-1;Gi<2;Gi++){let Ps=Math.sin((Ht+Bn)*127.1+(en+Gi)*311.7)*43758.5,ta=Math.sin((Ht+Bn)*269.5+(en+Gi)*183.3)*43758.5,Vi=Math.hypot(Ht+Bn+Ps-Math.floor(Ps)-at,en+Gi+ta-Math.floor(ta)-dt);Vi<ni?(tn=ni,ni=Vi,as=Ps-Math.floor(Ps)):Vi<tn&&(tn=Vi)}return as*.55+wt(0,.13,tn-ni)*.34+k(q*.008,te*.008)*7*wt(20,200,ie)+wt(2200,5200,ie)*xe(q*6e-4,te*6e-4,6)*950*wt(-.1,.4,H(q*3e-4,te*3e-4))},hills:(q,te,ie)=>k(q*.006,te*.006)*16*wt(10,160,ie)+wt(500,1600,ie)*k(q*.0016,te*.0016)*190+wt(2400,5600,ie)*(xe(q*75e-5,te*75e-5,7)*1450-300)+oe(q*.2,te*.2)*.1,plains:(q,te,ie)=>k(q*.009,te*.009)*3.2+oe(q*.11,te*.11)*.2+wt(2600,5600,ie)*Math.pow(xe(q*42e-5,te*42e-5,6),2.2)*900,ridges:(q,te,ie)=>{let Be=k(q*.004,te*.004)*40,at=Math.abs(((q*.8+te*.55+Be)/95%1+1)%1-.5)*2,dt=Math.abs(((q*-.45+te*.9+Be*1.4)/230%1+1)%1-.5)*2,Ht=en=>Math.exp(-((1-en-.055)**2)/.0012)+Math.exp(-((1-en-.16)**2)/.003)*.8;return(Ht(at)*7+Ht(dt)*17)*(.6+.5*oe(q*.02,te*.02))*wt(16,80,ie)+k(q*.02,te*.02)*2.4+oe(q*.3,te*.3)*.12},grooves:(q,te,ie)=>{let Be=k(q*.0022,te*.0022)*90;return Math.pow(.5+.5*Math.sin((q*.35+te+Be)*.045),1.6)*24*wt(14,150,ie)+Math.pow(.5+.5*Math.sin((q*.35+te+Be)*.17),2)*4*wt(10,70,ie)+k(q*.02,te*.02)*3+wt(1500,4e3,ie)*k(q*.001,te*.001)*80+oe(q*.15,te*.15)*.2},knobs:(q,te,ie)=>re(q,te)+k(q*.015,te*.015)*3+Math.pow(wt(.28,.72,oe(q*.017,te*.017)),1.6)*62*wt(35,150,ie)*(.6+.5*H(q*.07,te*.07))+oe(q*.2,te*.2)*.18,river:(q,te,ie)=>{let Be=q-9*Math.sin(te*.03)+14*H(te*.01,4);return k(q*.02,te*.02)*2.2*wt(6,40,ie)+wt(16,90,Math.abs(Be))*(13+k(q*.011,te*.011)*22)+wt(900,3e3,ie)*k(q*.0011,te*.0011)*260+oe(q*.3,te*.3)*.06},melon:(q,te,ie)=>(Math.abs(H(q*.013,te*.013))*34+Math.abs(oe(q*.031,te*.031))*9)*wt(12,130,ie)+oe(q*.16,te*.16)*.2,pluto:(q,te,ie)=>{let Be=wt(-200,500,q*.72-te*.3-260+H(q*.0012,te*.0012)*420);return Be*wt(420,2100,ie)*(xe(q*.0019,te*.0019,6)*420-110)+(1-Be)*(Math.abs(oe(q*.008,te*.008))*3.2)+k(q*.03,te*.03)*.9+oe(q*.25,te*.25)*.1},clouds:(q,te,ie)=>-210+xe(q*.0013,te*.0013,6)*330*(.5+.5*oe(q*4e-4,te*4e-4))+k(q*.005,te*.005)*60}[B.shape],Ce=B.shape==="clouds"?null:Ne(0,0,0),le=1/(2*(B.r??n.byId[V]?.r??6e3)*1e3);return(q,te)=>{let ie=Math.hypot(q,te),Be=Ne(q,te,ie);return(Ce===null?Be:(Be-Ce)*(.12+.88*wt(7,34,ie)))-ie*ie*le}}function W(B,V){y&&(C.remove(y),y.geometry.dispose());for(let re of Xe.splice(0))C.remove(re),re.dispose();u=he(V,B);let N=210,H=360,oe=9e3,R=.5,ne=new Float32Array((N*H+1)*3),k=new Uint32Array((N-1)*H*6+H*3),xe=0;ne[1]=u(0,0);for(let re=0;re<N;re++){let Ne=R*Math.pow(oe/R,re/(N-1));for(let Ce=0;Ce<H;Ce++){let le=(Ce+(re&1)*.5)/H*6.283185,q=Math.cos(le)*Ne,te=Math.sin(le)*Ne,ie=(1+re*H+Ce)*3;ne[ie]=q,ne[ie+1]=u(q,te),ne[ie+2]=te}}for(let re=0;re<H;re++)k[xe++]=0,k[xe++]=1+(re+1)%H,k[xe++]=1+re;for(let re=0;re<N-1;re++)for(let Ne=0;Ne<H;Ne++){let Ce=(Ne+1)%H,le=1+re*H+Ne,q=1+re*H+Ce,te=le+H,ie=1+(re+1)*H+Ce;re&1?(k[xe++]=le,k[xe++]=ie,k[xe++]=te,k[xe++]=le,k[xe++]=q,k[xe++]=ie):(k[xe++]=le,k[xe++]=q,k[xe++]=te,k[xe++]=q,k[xe++]=ie,k[xe++]=te)}let ye=new bt;if(ye.setAttribute("position",new Gt(ne,3)),ye.setIndex(new Gt(k,1)),ye.computeVertexNormals(),y=new nt(ye,ge),y.receiveShadow=V.shape!=="clouds",y.frustumCulled=!1,C.add(y),V.rocks){let re=Vu(B.length*977+B.charCodeAt(1)),Ne=new xt,Ce=new an,le=_e.map(ie=>new ks(V.round?G:ie,De,Math.ceil(V.rocks/3))),q=[0,0,0],te=V.yaw*dn;for(let ie=0;ie<V.rocks;ie++){let Be=ie%3,at,dt,Ht,en,ni=0;do Ht=re()*6.2832,en=3.2*Math.pow(60,Math.pow(re(),.8)),at=Math.cos(Ht)*en,dt=Math.sin(Ht)*en;while(ni++<20&&Math.hypot(at-Math.sin(te+.3)*14,dt+Math.cos(te+.3)*14)<2.6);let tn=Math.min(.1*Math.pow(re()+.004,-.62),2.4)*(V.round?.9:1)*Math.min(2.2,.5+en/38);Ne.compose(t(at,u(at,dt)-tn*.22,dt),new qt().setFromEuler(Ce.set(re()*.7,re()*6.28,re()*.7)),t(tn*(.8+re()*.5),tn*(V.shape==="slabs"?.42:V.round?.7:.85),tn)),le[Be].setMatrixAt(q[Be]++,Ne)}le.forEach((ie,Be)=>{ie.count=q[Be],ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,Xe.push(ie),C.add(ie)})}if(ze.visible=V.shape==="clouds",fe.visible=!!V.plume,V.plume){let re=(V.yaw+(V.plume==="io"?-20:V.plume==="jets"?-14:-18))*dn,Ne=6200;z.uMode.value={io:0,jets:1,triton:2}[V.plume],z.uC.value.set(V.plume==="triton"?"#a08a7d":V.plume==="io"?"#cfe0ff":"#eaf6ff"),fe.material.blending=V.plume==="triton"?bs:$n,fe.material.needsUpdate=!0,fe.position.set(Math.sin(re)*Ne,-20,-Math.cos(re)*Ne),fe.rotation.y=-re,fe.scale.set(...V.plume==="jets"?[5200,1900,1]:V.plume==="io"?[4600,2700,1]:[4200,1900,1])}}function ae(B){if(!Qn[B])return;let V=!a;a=B,g=Qn[B];let N=g,H=n.byId[B];x=N.g??H.g,m=_=v=null,Se.visible=!1,S="",o=innerWidth,l=innerHeight;for(let R of T)U.remove(R.b.root),R.b.halo&&U.remove(R.b.halo);for(let R of E)R.e.remove();E=[],T=(N.see??[]).map(([R,ne,k,xe,ye])=>{let re=$[R]??=n.makeBody(R,"sky-"+R);U.add(re.root),re.halo&&U.add(re.halo);let Ne=n.byId[R],Ce=H&&(Ne.parent===B?Ne.far:H.parent===R?H.far:0);return ye??=2*Math.asin(Ne.R/Ce)/dn,re.u.uL.value=t(),re.u.uLs.value=t(),n.face(re),{b:re,deg:ye,text:xe,name:R==="moon"?"The Moon":Ne.name,dir:t(Math.sin(ne*dn)*Math.cos(k*dn),Math.sin(k*dn),-Math.cos(ne*dn)*Math.cos(k*dn))}});let oe=(R,ne,k,xe)=>{let ye=document.createElement("button"),re=document.createElement("i"),Ne=document.createElement("span");ye.className="spot",Ne.textContent=R,ye.append(re,Ne),e("landmarks").append(ye);let Ce={e:ye,dir:k,n:R};return n.explain(Ce,R,ne,xe),E.push(Ce),Ce};for(let R of T)oe(R.name,R.text,R.dir,R.text).deg=R.deg;N.overcast||(oe("The Sun",ue(N.au),P.uS.value).sun=!0),W(B,N),j.uA.value.set(N.ground[0]),j.uB.value.set(N.ground[1]),j.uKind.value={hills:1,ridges:2,pluto:3,clouds:5}[N.shape]??0,j.uFrost.value=N.frost??0,N.sky?(P.uZen.value.setStyle(N.sky[0],""),P.uHor.value.setStyle(N.sky[1],""),P.uSet.value.setStyle(N.sky[2],"")):P.uSet.value.setRGB(1,.95,.85,""),P.uAir.value=N.air,P.uOver.value=N.overcast??0,P.uClouds.value=N.clouds??0,P.uHaze.value=N.haze??0,P.uArch.value=N.arch??0,P.uSunR.value=.2666*dn/N.au,c=N.yaw*dn,h=N.pitch??.16,p=d=N.fov??62,f=N.day,e("landday").value=f*1e3,e("landname").textContent=N.name,e("landspot").textContent=N.spot,e("landtext").textContent=N.text,e("landpick").value=B,e("landnote").textContent=`Your weight here: ${n.weight(x)}. ${B==="earth"?"The pull you grew up with.":`The pull is ${(x/9.81).toFixed(x<1.2?2:1)} times Earth’s.`}`,e("landdeck").hidden=N.shape!=="clouds",V&&(document.body.classList.add("landed"),s.hidden=!1,n.endTour(),n.closePanels(),n.hideTip()),n.voice.say(N.text)}function ue(B){let V=1/B,N=1/B/B;return B===1?"The Sun as you know it: half a degree wide, about as big as the full Moon.":V>1?`${V.toFixed(1)} times as wide as from Earth, and ${N.toFixed(1)} times as bright.`:`Only ${V<.1?"a dot: "+Math.round(1/V)+" times narrower":Math.round(V*100)+"% as wide"} than from Earth, and ${N<.1?"1/"+new Intl.NumberFormat("en-US").format(+(1/N).toPrecision(2)):Math.round(N*100)+"%"} as bright.`.replace("% as wide than","% as wide as")}function Re(){if(a){a=null,s.hidden=!0,document.body.classList.remove("landed"),n.hideTip(),n.voice.stop();for(let B of E)B.e.remove();E=[]}}function Me(){let B=c+.3,V=Math.sin(B)*14,N=-Math.cos(B)*14,H=ze.visible?0:u(V,N);Se.position.set(V,H,N),Se.rotation.y=-B,Se.visible=!0;let oe=a==="earth";Pe.visible=!oe,ce.position.set(oe?.8:.85,10,0),Pe.position.set(-.85,10,0),_={t:-.9,a:0,b:0},v={yaw:B-.12,pitch:.3},d=62,e("landnote").textContent=oe?"A ball drops 10 metres.":"Orange falls the way it does here. Blue falls the way it would on Earth."}let Le=(B,V)=>{let N=Math.sqrt(20/V);if(B<N)return 10-V*B*B/2;let H=V*N*.36,oe=B-N;for(let R=0;R<5;R++){let ne=2*H/V;if(oe<ne)return H*oe-V*oe*oe/2;oe-=ne,H*=.36}return 0};function Ie(){m||(m={t:0},e("landnote").textContent="Up you go!")}let be=()=>{let B=(-9+62*Math.sin(Math.PI*f))*dn,V=ki(-78,52,f)*dn+(g.behind??0)*dn;return t(Math.sin(V)*Math.cos(B),Math.sin(B),-Math.cos(V)*Math.cos(B))},I=new qt,Ve=new qt,ke=t(),it=t(0,1,0);function we(B,V){if(!a)return;w+=V,o=innerWidth,l=innerHeight;let N=g;p+=(d-p)*(1-Math.exp(-V*9)),v&&(c+=(v.yaw-c)*(1-Math.exp(-V*4)),h+=(v.pitch-h)*(1-Math.exp(-V*4)),Math.abs(v.yaw-c)+Math.abs(v.pitch-h)<.004&&(v=null));let H=1.7+(ze.visible?0:u(0,0));if(m){m.t+=V;let Ce=3.13,le=Ce*m.t-x*m.t**2/2,q=2*Ce/x;m.t>=q?(m=null,e("landnote").textContent=`You rose ${(4.9/x).toFixed(4.9/x<1?2:1)} metres and were in the air for ${q.toFixed(1)} seconds. The same jump on Earth: half a metre, 0.6 seconds.`):(H+=le,e("landnote").textContent=`${le.toFixed(1)} m up, ${m.t.toFixed(1)} seconds in the air`)}if(_){_.t+=V;let Ce=Math.max(0,_.t),le=Math.sqrt(20/x),q=Math.sqrt(20/9.81);ce.position.y=.38+Le(Ce,x),Pe.position.y=.38+Le(Ce,9.81),!_.a&&Ce>le&&(_.a=1,a!=="earth"?e("landnote").textContent=`It took ${le.toFixed(1)} seconds to fall 10 metres here. On Earth: ${q.toFixed(1)} seconds.`:e("landnote").textContent=`It took ${q.toFixed(1)} seconds to fall 10 metres, and hit the ground at 50 km/h.`),Ce>Math.max(le,q)*3.2&&(_=null)}D.fov=O.fov=o<l?Math.min(100,p*1.25):p,D.aspect=O.aspect=o/l,D.updateProjectionMatrix(),O.updateProjectionMatrix(),D.position.set(0,H,0),D.rotation.set(h,-c,0,"YXZ"),D.updateMatrixWorld();let oe=be(),R=Math.tan(D.fov*dn/2),ne=2*R/l,k=N.air?wt(-.16,.22,oe.y):wt(-.02,.05,oe.y);P.uM.value.setFromMatrix4(D.matrixWorld),P.uTan.value.set(R*o/l,R),P.uS.value.copy(oe),P.uPix.value=ne,P.uT.value=w,P.uDay.value=k;let xe=1-wt(-.05,.42,oe.y),ye=P.uHor.value,re=P.uSet.value;if(N.air){let Ce=.4*xe*(1-(N.overcast??0));C.fog.color.setRGB(ki(ye.r,re.r,Ce)*k,ki(ye.g,re.g,Ce)*k,ki(ye.b,re.b,Ce)*k,vn),C.fog.density=22e-5*(N.fog??.5)*2,P.uGnd.value.setRGB(ki(ye.r,re.r,Ce)*k,ki(ye.g,re.g,Ce)*k,ki(ye.b,re.b,Ce)*k,"")}else C.fog.density=0,P.uGnd.value.set(N.ground[1]).multiplyScalar(.5*k);let Ne=N.au>25?.72:1;Q.position.copy(oe).multiplyScalar(220),Q.intensity=(N.overcast?1.15:3.3)*Ne*wt(-.03,.06,oe.y),Q.color.setRGB(1,1,1),N.air&&!N.overcast&&Q.color.lerp(re,xe*.55),X.intensity=N.overcast?1.9*k+.05:N.air?1.25*k*Math.min(1,N.air)+.06:.1,N.air?(X.color.setRGB(ye.r,ye.g,ye.b,vn),X.groundColor.set(N.ground[1])):(X.color.set(12174560),X.groundColor.set(N.ground[1])),pe.intensity=0,!N.air&&T[0]&&(pe.position.copy(T[0].dir).multiplyScalar(100),pe.intensity=qr(T[0].deg/60,0,.3)*(.5-.5*T[0].dir.dot(oe))),I.copy(D.quaternion).invert();for(let Ce of T){let le=Ce.b,q=100,te=Math.max(Math.tan(Ce.deg/2*dn)*q,ne*q*1.3),ie=ke.copy(Ce.dir).applyQuaternion(I);le.root.visible=ie.z<0&&(!N.air||k<2),le.root.position.copy(ie).multiplyScalar(q),le.root.scale.setScalar(te),Ve.setFromUnitVectors(t(0,0,1),t(-Ce.dir.x,-Ce.dir.y,-Ce.dir.z)),le.root.quaternion.copy(I).multiply(Ve).multiply(a==="enceladus"?Ze:ct),le.spin+=V*.03,le.mesh.rotation.y=le.spin;let Be=le.u,at=te/(ne*q);Be.uT.value=w,Be.uR.value=te,Be.uPx.value=at,Be.uReady.value=le.loaded?1:0,Be.uL.value.copy(oe).applyQuaternion(I),Be.uLs.value.copy(Be.uL.value),Be.uAxis.value.copy(it).applyQuaternion(le.root.quaternion);for(let dt of[le.mesh.material]){let Ht=N.air>.3?$n:ji;dt.blending!==Ht&&(dt.blending=Ht,dt.transparent=N.air>.3,dt.needsUpdate=!0)}le.halo&&(le.halo.visible=le.root.visible&&at>6,le.halo.position.copy(le.root.position),le.halo.scale.setScalar(te*le.span),le.halo.quaternion.identity())}i.autoClear=!1,i.clear(),i.render(ee,D),i.render(U,O),i.clearDepth(),i.render(C,D);for(let Ce of E){let le=ke.copy(Ce.dir).applyQuaternion(I),q=le.z<-.05&&(!Ce.sun||oe.y>-.02),te=o/2+le.x/-le.z/R*l/2+(Ce.sun?20:Ce.deg?Math.min(o*.3,Math.tan(Ce.deg/2*dn)/R*l/2)+15:0),ie=l/2-le.y/-le.z/R*l/2,Be=q&&te>10&&te<o-60&&ie>60&&ie<l-110;Ce.e.hidden===Be&&(Ce.e.hidden=!Be),Be&&(Ce.e.style.transform=`translate(${te.toFixed(1)}px,${ie.toFixed(1)}px)`)}n.placeTip()}let ct=new qt().setFromEuler(new an(.06,0,-.1)),Ze=new qt().setFromEuler(new an(.012,0,.16)),Ke=new Map,A=0,M=B=>{if(!a)return!1;if(r.setPointerCapture(B.pointerId),Ke.set(B.pointerId,[B.clientX,B.clientY]),v=null,n.hideTip(),Ke.size===2){let[V,N]=[...Ke.values()];A=Math.hypot(V[0]-N[0],V[1]-N[1])}return!0},J=B=>{if(!a)return!1;let V=Ke.get(B.pointerId);if(!V)return!0;let N=B.clientX-V[0],H=B.clientY-V[1];if(Ke.set(B.pointerId,[B.clientX,B.clientY]),Ke.size===2){let[R,ne]=[...Ke.values()],k=Math.hypot(R[0]-ne[0],R[1]-ne[1]);return d=qr(d*A/k,8,80),A=k,!0}let oe=p*dn/l;return c-=N*oe,h=qr(h+H*oe,-1.2,1.4),!0},Ee=B=>a?(Ke.delete(B.pointerId),!0):!1,me=B=>a?(B.preventDefault(),d=qr(d*Math.exp(qr(B.deltaY*(B.deltaMode?32:1),-240,240)*.0014),8,80),!0):!1;$={};for(let B in Qn){let V=document.createElement("option");V.value=B,V.textContent=Qn[B].name,e("landpick").append(V)}return e("landpick").onchange=B=>ae(B.target.value),e("landday").oninput=B=>{f=B.target.value/1e3},e("landdrop").onclick=Me,e("landjump").onclick=Ie,e("landclose").onclick=()=>{let B=a;Re(),n.back(B)},{open:ae,close:Re,draw:we,down:M,move:J,up:Ee,wheel:me,release:Me,hop:Ie,get on(){return!!a},get state(){return{id:a,yaw:c,pitch:h,fov:p,day:f,g:x,jumping:!!m,dropping:!!_,sun:be().y,worlds:T.map(B=>[B.name,B.deg]),ground:u?.(0,0)}},set(B){"day"in B&&(f=B.day,e("landday").value=f*1e3),"yaw"in B&&(c=B.yaw),"pitch"in B&&(h=B.pitch),"fov"in B&&(p=d=B.fov)},sunText:ue}}var tm=1495978707e-1,Qs=864e5,Hc=.00029591220828559,Yr=Math.PI/180,t1=(n,e)=>n.map((t,i)=>t-e[i]),js=n=>Math.hypot(...n),Xu=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],zc=(n,e,t)=>Math.min(t,Math.max(e,n)),nm=n=>n*n*(3-2*n),Gc=n=>n>1e-6?(1-Math.cos(Math.sqrt(n)))/n:n<-1e-6?(Math.cosh(Math.sqrt(-n))-1)/-n:.5-n/24,Vc=n=>{let e=Math.sqrt(Math.abs(n));return n>1e-6?(e-Math.sin(e))/e**3:n<-1e-6?(Math.sinh(e)-e)/e**3:1/6-n/120};function n1(n,e,t){let i=js(n),s=js(e),r=n[0]*e[1]-n[1]*e[0],a=Math.acos(zc(Xu(n,e)/i/s,-1,1));r<0&&(a=2*Math.PI-a);let o=Math.sin(a)*Math.sqrt(i*s/(1-Math.cos(a))),l=y=>i+s+o*(y*Vc(y)-1)/Math.sqrt(Gc(y)),c=y=>{let u=l(y);return u<0?-1e9:(u/Gc(y))**1.5*Vc(y)+o*Math.sqrt(u)-Math.sqrt(Hc)*t},h=-300,p=4*Math.PI**2-1e-6;for(let y=0;y<200;y++){let u=(h+p)/2;c(u)>0?p=u:h=u}let d=l((h+p)/2),f=1-d/i,g=o*Math.sqrt(d/Hc);return e.map((y,u)=>(y-f*n[u])/g)}function i1(n,e,t){let i=js(n),s=Xu(n,e)/i,r=2/i-Xu(e,e)/Hc,a=Math.sqrt(Hc),o=0,l=1,c=g=>{let y=r*g*g;return i*s/a*g*g*Gc(y)+(1-r*i)*g**3*Vc(y)+i*g-a*t};if(t<=0)return n;for(;c(l)<0;)l*=2;for(let g=0;g<80;g++){let y=(o+l)/2;c(y)<0?o=y:l=y}let h=(o+l)/2,p=r*h*h,d=1-h*h/i*Gc(p),f=t-h**3/a*Vc(p);return n.map((g,y)=>d*g+f*e[y])}var gi=n=>Date.parse(n.length>10?n+"Z":n+"T12:00Z");function Wc(n){let e=Fi[n],t=[],i=e.steps.filter(l=>l[1]).map(l=>[gi(l[0]),Mn(l[1],gi(l[0]))]),[s,r,a]=e.end,o=Date.UTC(2025,0,1);i.push([o,[a*Math.cos(r*Yr)*Math.cos(s*Yr),a*Math.cos(r*Yr)*Math.sin(s*Yr),a*Math.sin(r*Yr)]]);for(let l=0;l<i.length-1;l++){let[c,h]=i[l],[p,d]=i[l+1];t.push([c,p,h,n1(h,d,(p-c)/Qs)])}return l=>{let c=t.find(h=>l<=h[1])??t.at(-1);return i1(c[2],c[3],(l-c[0])/Qs)}}var Wu={mercury:"#a8a29a",venus:"#e8c988",earth:"#6fa8ff",mars:"#e08a5c",jupiter:"#d9b896",saturn:"#e6d3a0",uranus:"#9fdfe4",neptune:"#6f9cf0",pluto:"#cbb3a4"};function im(n){let e=_e=>document.getElementById(_e),t=e("fly"),i=e("flymap"),s=i.getContext("2d"),r=null,a,o,l=0,c=0,h=null,p=0,d=!1,f=2,g=null,y={},u,m,_=0,w={},v=0,T=[],E=null,x=0,S=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}),D=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});function C(){u=innerWidth,m=innerHeight;let _e=Math.min(devicePixelRatio,2);i.width=u*_e,i.height=m*_e,s.setTransform(_e,0,0,_e,0,0)}function U(_e="voyager2"){r||(n.endTour(),n.closePanels(),n.hideTip(),g??=n.snaps([...Object.keys(Wu),"sun","moon","voyager1","voyager2","horizons"],160),document.body.classList.add("flying"),t.hidden=!1),r=_e,a=Fi[_e],o=a.moon?null:Wc(_e),C(),T=[],f=a.moon?1:1.6,d=!1;for(let G of e("flypick").children)G.classList.toggle("on",G.value===_e);e("flyname").textContent=a.name,e("flyline").textContent=a.line,O(0,!0)}function O(_e,G){if(n.voice.stop(),_e>=a.steps.length){e("flytext").textContent=a.moon?"Home again. Pick another mission, or go back to the journey.":`${a.name} is still flying outward today. Pick another mission, or go back to the journey.`,l=a.steps.length;let fe=a.moon?c:Date.now();h={a:c,b:fe,k:0,T:a.moon?.1:5,n:_e},p=0,P();return}let z=gi(a.steps[_e][0]);if(G||z<=c){if(c=z,T=[],!G&&!a.moon)for(let fe=0,Se=gi(a.steps[0][0]);fe<=240;fe++)T.push(o(Se+(c-Se)*fe/240));a.moon&&(T=null),ee(_e)}else h={a:c,b:z,k:0,T:zc((z-c)/Qs/(a.moon?.16:260),4,9),n:_e},l=_e,p=0,e("flytext").textContent="On the way…",P()}function ee(_e){l=_e,h=null;let G=a.steps[_e];c=gi(G[0]),e("flytext").textContent=G[2],x=G[2].split(" ").length/2.6,p=1,p=n.voice.say(G[2],()=>{x=1.2})?2:1,G[1]&&(y[G[1]]??=n.snaps([G[1]],Math.min(900,Math.round(m*1.1)))[G[1]]),P()}function P(){e("flypause").textContent=d?"Carry on":"Pause",e("flyback").disabled=l<1,e("flynext").disabled=l>=a.steps.length,e("flystep").textContent=l<a.steps.length?`${l+1} of ${a.steps.length}`:""}function Y(){r&&(r=null,n.voice.stop(),t.hidden=!0,document.body.classList.remove("flying"))}let Q=gi("1969-07-16T13:32"),X=36e5,pe=_e=>{let G=(_e-gi("1969-07-19T17:21"))/Qs/27.32*2*Math.PI+.2;return[Math.cos(G),Math.sin(G)]};function j(_e){let G=(_e-Q)/X,z=[0,0],fe=(Pe,Ae)=>[Math.cos(Ae)*Pe,Math.sin(Ae)*Pe];if(G<0)return z;if(G<2.8)return fe(.034,G*4.2+2.2);if(G<75.8){let Pe=(G-2.8)/73,Ae=.034+(1-.034)*Math.pow(Pe,.62),ze=pe(gi("1969-07-19T17:21")),Xe=Math.atan2(ze[1],ze[0]),$=Xe-2.75*Math.pow(1-Pe,2.6),he=pe(_e),W=fe(Ae,$),ae=nm(zc((Pe-.9)/.1,0,1));return[W[0]+(he[0]+.03-W[0])*ae*.5,W[1]+(he[1]-W[1])*ae*.5]}if(G<135.4){let Pe=pe(_e),Ae=fe(.028,-G*3.1);return[Pe[0]+Ae[0],Pe[1]+Ae[1]]}let Se=zc((G-135.4)/59.9,0,1),ve=pe(Q+135.4*X),ce=Math.atan2(ve[1],ve[0]);return fe(1-(1-.018)*(1-Math.pow(1-Se,.62)),ce+2.6*Math.pow(Se,2.6))}let de=_e=>a.moon?j(_e):o(_e);function ge(_e,G){if(!r)return;let z=Math.min(.1,(_e-_)/1e3||0);_=_e,(innerWidth!==u||innerHeight!==m)&&C(),d||(h?(h.k=Math.min(1,h.k+z/h.T),c=h.a+(h.b-h.a)*nm(h.k),h.k>=1&&(h.n<a.steps.length?ee(h.n):h=null)):p&&(p===1||!n.voice.talking)&&(x-=z,x<=0&&(p=0,O(l+1))));let fe=!h&&l<a.steps.length?a.steps[l][1]:null;v+=((fe?1:0)-v)*(1-Math.exp(-z*3));let Se=de(c),ve=Math.hypot(Se[0],Se[1]),ce=a.moon?1.12:Math.max(1.5,ve*1.13);f*=Math.exp(Math.log(ce/f)*(1-Math.exp(-z*2.2)));let Pe=u<=820,Ae=Pe?u/2:u*.55,ze=Pe?m*.36:m*.47,Xe=Math.min(Pe?u*.47:u*.3,Pe?m*.3:m*.41)/f,$=be=>[Ae+be[0]*Xe,ze-be[1]*Xe];s.fillStyle="#060608",s.fillRect(0,0,u,m),s.lineWidth=1;let he=$([0,0]);if(a.moon)s.beginPath(),s.arc(...he,Xe,0,7),s.strokeStyle="#ffffff30",s.stroke();else{let be=s.createRadialGradient(...he,0,...he,70);be.addColorStop(0,"#ffb54577"),be.addColorStop(1,"#ff8c2a00"),s.fillStyle=be,s.fillRect(he[0]-70,he[1]-70,140,140);for(let I in Wu)w[I]??=Array.from({length:241},(ke,it)=>Mn(I,Date.UTC(2e3,0,1),it*1.5*Yr)),!(js(w[I][0])*Xe<5)&&(s.beginPath(),w[I].forEach((ke,it)=>it?s.lineTo(...$(ke)):s.moveTo(...$(ke))),s.strokeStyle=Wu[I]+"4d",s.stroke());s.globalCompositeOperation="lighter",s.drawImage(g.sun,he[0]-20,he[1]-20,40,40),s.globalCompositeOperation="source-over"}if(a.moon){s.beginPath();let be=!0;for(let I=Q;I<=c;I+=Math.max(X/20,(c-Q)/1500)){let Ve=(I-Q)/X;if(Ve>76&&Ve<135.3)continue;let ke=$(j(I));be?s.moveTo(...ke):s.lineTo(...ke),be=!1}}else{let be=T.at(-1);(!be||Math.hypot(Se[0]-be[0],Se[1]-be[1])*Xe>1.5)&&T.push(Se),s.beginPath(),T.forEach((I,Ve)=>Ve?s.lineTo(...$(I)):s.moveTo(...$(I))),s.lineTo(...$(Se))}s.strokeStyle="#ffb545",s.lineWidth=2,s.stroke(),s.font="500 15px Jost,sans-serif",s.textAlign="center";let W=[],ae=(be,I,Ve,ke)=>{let it=s.measureText(be).width/2+3,we=[I-it,Ve-14,I+it,Ve+4];W.some(ct=>we[0]<ct[2]&&we[2]>ct[0]&&we[1]<ct[3]&&we[3]>ct[1])||(W.push(we),s.fillStyle=ke,s.fillText(be,I,Ve))},ue=(be,I,Ve,ke,it)=>{let we=g[be],ct=ke*2*(we.fit??1.2);s.save(),s.translate(I,Ve),a.moon||s.rotate(Math.atan2(Ve-he[1],I-he[0])),s.drawImage(we,-ct/2,-ct/2,ct,ct),s.restore(),it&&ae(it,I,Ve+ke+17,"#d9d2c5")},Re=$(Se);if(ae(a.name,Re[0],Re[1]-24,"#ffb545"),a.moon){ue("earth",...he,Math.max(9,6371/384400*Xe),"Earth");let be=$(pe(c));ue("moon",...be,Math.max(6,1737/384400*Xe),"Moon"),s.fillStyle="#fff",s.beginPath(),s.arc(...Re,3.5,0,7),s.fill()}else{for(let I of["jupiter","saturn","uranus","neptune","pluto","earth","mars","venus","mercury"]){let Ve=$(Mn(I,c)),ke={jupiter:13,saturn:12,uranus:10,neptune:10,earth:8,venus:7,mars:6,mercury:5,pluto:6}[I];Math.hypot(Ve[0]-he[0],Ve[1]-he[1])>14&&ue(I,...Ve,ke,I[0].toUpperCase()+I.slice(1))}let be=g[a.craft];s.drawImage(be,Re[0]-17,Re[1]-17,34,34)}if(s.strokeStyle="#ffb545",s.lineWidth=1.5,s.beginPath(),s.arc(...Re,19,0,7),s.stroke(),v>.01&&(fe||h)){let be=fe??a.steps[l-1]?.[1]??a.steps[l]?.[1],I=be&&y[be];if(I){let Ve=Pe?u*.2:Math.min(m*.19,u*.115),ke=Pe?u*.76:u*.855,it=Pe?m*.17:m*.36,we=Ve*2*Math.min(I.fit,1.9);if(s.save(),s.globalAlpha=v,s.fillStyle="#060608",s.beginPath(),s.arc(ke,it,Ve*1.22,0,7),s.fill(),s.strokeStyle="#ffffff33",s.lineWidth=1,s.stroke(),s.clip(),s.drawImage(I,ke-we/2,it-we/2,we,we),g[a.craft]&&!a.moon){let ct=_e/9e3%1,Ze=62;s.drawImage(g[a.craft],ke-Ve*1.5+ct*Ve*3-Ze/2,it+Ve*.55-ct*Ve*.75-Ze/2,Ze,Ze)}s.restore()}}let Me=(be,I)=>{be.textContent!==I&&(be.textContent=I)};Me(e("flywhen"),S.format(c));let Le=a.moon?ve*384400:js(Se)*tm,Ie=a.moon?0:js(t1(o(c+Qs/2),o(c-Qs/2)))*tm/86400;Me(e("flyfar"),a.moon?`${D.format(Math.max(0,Le-6371))} km from Earth`:`${D.format(Le/1e6)} million km from the Sun`+(Ie>1&&c-gi(a.steps[0][0])>Qs?`, ${D.format(Ie)} km a second`:""))}for(let _e in Fi){let G=document.createElement("button");G.value=_e,G.textContent=Fi[_e].name,G.onclick=()=>U(_e),e("flypick").append(G)}e("flyopen").onclick=()=>U(),e("flyclose").onclick=Y,e("flynext").onclick=()=>{d=!1,h&&l<a.steps.length?(T=a.moon?null:T,c=gi(a.steps[l][0]),De(),ee(l)):O(l+1),P()},e("flyback").onclick=()=>{d=!1,O(Math.max(0,l-1))},e("flypause").onclick=()=>{d=!d,n.voice.pause(d),P()};function De(){if(!a.moon){T=[];for(let _e=0,G=gi(a.steps[0][0]);_e<=300;_e++)T.push(o(G+(c-G)*_e/300))}}return{open:U,stop:Y,draw:ge,route:Wc,get on(){return!!r},get state(){return{id:r,step:l,t:c,leg:!!h,paused:d,span:f,far:r&&js(de(c))}}}}var fn=Math.PI/180,Xc=(n,e,t)=>Math.min(t,Math.max(e,n)),Pn=(n,e,t)=>(t=Xc((t-n)/(e-n),0,1),t*t*(3-2*t)),qc=1/63241.077,qu=(n,e)=>new L(Math.cos(e*fn)*Math.cos(n*fn),Math.cos(e*fn)*Math.sin(n*fn),Math.sin(e*fn)),Yu=qu(266.405,-28.936),Ju=qu(192.859,27.128),rm=Ju.clone().cross(Yu),sm=(n,e,t)=>{let i=qu(n*15,e);return new L(i.dot(Yu),i.dot(Ju),-i.dot(rm)).multiplyScalar(t)},uo=n=>{let e=23.4393*fn,t=new L(n[0],n[1]*Math.cos(e)-n[2]*Math.sin(e),n[1]*Math.sin(e)+n[2]*Math.cos(e));return new L(t.dot(Yu),t.dot(Ju),-t.dot(rm)).multiplyScalar(qc)};function am(n){let e=ce=>document.getElementById(ce),t=new Dn,i=new Kt(50,1,.001,400),s=e("space"),r=!1,a=Math.log10(.0016),o=a,l=2.2,c=.5,h,p,d=!1,f=[],g=0,y=!0,u="",m=null,_=null,w=0,v=[],T=Math.log10(.0011),E=Math.log10(118e3),x=[["bubble","Sun’s bubble",.0038],["oort","Oort Cloud",3.4],["near","Nearest stars",24],["bright","Famous stars",1250],["galaxy","Milky Way",88e3]],S="attribute float s; attribute vec3 c; uniform float k,px,hi; varying vec3 vC; varying float vA; void main(){ vC=c; vec4 p=modelViewMatrix*vec4(position*k,1.); gl_Position=projectionMatrix*p; float q=s*px/max(-p.z,.05); vA=min(1.,q/1.3); gl_PointSize=clamp(q,1.3,hi); }",D="precision highp float; uniform float a; varying vec3 vC; varying float vA; void main(){ float r=length(gl_PointCoord-.5)*2.; float g=exp(-r*r*5.)+.35*exp(-r*r*26.); gl_FragColor=vec4(vC*g*a*vA*smoothstep(1.,.8,r),1.); }";function C(ce,Pe=60){let Ae=ce.length,ze=new Float32Array(Ae*3),Xe=new Float32Array(Ae*3),$=new Float32Array(Ae),he=new bt;ce.forEach(([ae,ue,Re],Me)=>{ze.set([ae.x,ae.y,ae.z],Me*3),Xe.set(ue,Me*3),$[Me]=Re}),he.setAttribute("position",new Gt(ze,3)),he.setAttribute("c",new Gt(Xe,3)),he.setAttribute("s",new Gt($,1));let W=new wa(he,new Ft({uniforms:{k:{value:1},px:{value:6},a:{value:1},hi:{value:Pe}},vertexShader:S,fragmentShader:D,transparent:!0,blending:$n,depthTest:!1,depthWrite:!1}));return W.frustumCulled=!1,t.add(W),W}let U=ce=>{let Pe=new Qe(ce);return[Pe.r,Pe.g,Pe.b]},O=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random()),ee=()=>new L(O(),O(),O()).normalize();function P(){d=!0;let ce=4,Pe=[1,.82,.6],Ae=[.62,.74,1],ze=[1,.45,.6];v.push([C([[new L,[1,.8,.45],15]],44),W=>1-.6*Pn(9e3,4e4,W)]);{let W=[];for(let ae=0;ae<7e3;ae++)W.push([ee().multiplyScalar((2e3+98e3*Math.random()**1.25)*qc),[.5,.62,.85],2.4]);v.push([C(W,3),ae=>Pn(.02,.7,ae)*(1-Pn(9,40,ae))*.8])}v.push([C($s.map(W=>[sm(W[1],W[2],W[3]),U(W[4]),17*W[5]]),60),W=>Pn(.8,4,W)*(1-Pn(9e3,3e4,W))]);{let W=[],ae=[];for(let ue=0;ue<2600;ue++){let Re=ue<260,Me=Re?5+32*Math.cbrt(Math.random()):1500*Math.cbrt(Math.random()),Le=ee().multiplyScalar(Me);Re||(Le.y*=.55);let Ie=Math.random();(Re?ae:W).push([Le,Ie<.55?[1,.6,.4]:Ie<.85?[1,.9,.72]:[.7,.8,1],Re?4:1.5+3*Math.random()**5])}v.push([C(W,9),ue=>Pn(2,9,ue)*(1-Pn(12e3,4e4,ue))*.75],[C(ae,9),ue=>Pn(2,9,ue)*(1-Pn(60,350,ue))*.75])}{let W=[],ue=(Le,Ie)=>Math.log(Le/10500)/Math.tan(12.5*fn)+Ie*Math.PI/2+.42,Re=(Le,Ie,be,I,Ve)=>W.push([new L(26700-Le*Math.cos(Ie),be,Le*Math.sin(Ie)),I,Ve]);for(let Le=0;Le<17e3;Le++){let Ie=O()*5200,be=O()*2e3,I=O()*1500*Math.exp(-Math.abs(Ie)/14e3),Ve=27*fn,ke=Ie*Math.cos(Ve)-be*Math.sin(Ve),it=Ie*Math.sin(Ve)+be*Math.cos(Ve),we=.035+.035*Math.random();W.push([new L(26700-ke,I,it),Pe.map(ct=>ct*we),13+8*Math.random()])}for(let Le=0;Le<52e3;Le++){let Ie=10500+Math.min(42e3,-Math.log(1-Math.random())*15500),be=Le&3,I=(be%2?2300:3e3)*(.55+Ie/34e3),Ve=ue(Ie,be)+O()*I/Ie,ke=Math.random(),it=.15*Math.exp(-(Ie-10500)/26e3)*(.45+1.1*Math.max(0,Math.sin(Ve*23+be)*Math.sin(Ie/900+Ve*7)));Re(Ie+O()*500,Ve,O()*330,(ke<.035?ze:ke<.62?Ae:Pe).map(we=>we*it*(ke<.035?2.6:1)),ke<.035?13:8+7*Math.random())}for(let Le=0;Le<26e3;Le++){let Ie=6e3-Math.log(1-Math.random())*13500;Re(Math.min(Ie,58e3),Math.random()*6.2832,O()*420,Pe.map(be=>be*.052),15)}for(let Le=0;Le<2600;Le++){let Ie=(Math.random()-.5)*11e3;Re(26700+Ie*.2+O()*420,Ie/26700,O()*250,Ae.map(be=>be*.035),9)}let Me=C(W,22);v.push([Me,Le=>Pn(1500,26e3,Le)])}{let W=[];for(let ue=0;ue<1500;ue++)W.push([ee().multiplyScalar(60),[.5,.55,.65].map(Re=>Re*(.3+.7*Math.random()**3)),90]);let ae=C(W,1.8);ae.userData.fixed=!0,v.push([ae,ue=>(1-Pn(3,60,ue))*.8])}let Xe=(W,ae,ue)=>{let Re=new bt().setFromPoints(Array.from({length:240},(Le,Ie)=>uo([Math.cos(Ie*1.5*fn)*W,Math.sin(Ie*1.5*fn)*W,0]))),Me=new gs(Re,new Zn({color:ae,transparent:!0,depthTest:!1}));Me.frustumCulled=!1,t.add(Me),v.push([Me,Le=>1-Pn(ue*.3,ue,Le)])};for(let[W,ae,ue]of[["jupiter",5.2,14268566],["saturn",9.58,15127456],["uranus",19.2,10477540],["neptune",30.1,7314672]])Xe(ae,ue,.06);{let W=Array.from({length:200},(ue,Re)=>uo(Mn("pluto",Date.UTC(2e3,0,1),Re*1.8*fn))),ae=new gs(new bt().setFromPoints(W),new Zn({color:13349796,transparent:!0,depthTest:!1}));ae.frustumCulled=!1,t.add(ae),v.push([ae,ue=>1-Pn(.02,.06,ue)])}{let W=new nt(new ci(120*qc,64,40),new Ft({transparent:!0,blending:$n,depthTest:!1,side:Ii,uniforms:{a:{value:1}},vertexShader:"varying vec3 n; void main(){ n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 n; uniform float a; void main(){ float r=pow(1.-abs(normalize(n).z),2.6); gl_FragColor=vec4(vec3(.35,.6,1.)*(r*.55+.03)*a,1.); }"}));W.frustumCulled=!1,t.add(W),v.push([W,ae=>1-Pn(.012,.09,ae)])}let $=Date.now(),he=(W,ae,ue,Re,Me,Le,Ie)=>{let be=document.createElement("button"),I=document.createElement("i"),Ve=document.createElement("span");be.className="spot",Ve.textContent=W,be.append(I,Ve),e("starmarks").append(be);let ke={e:be,v:ue,n:W,a:Re,b:Me};n.explain(ke,W,ae,Le),Ie&&(be.onclick=Ie),f.push(ke)};he("The Sun and its planets","Home. Zoom in all the way to go back to the journey.",new L,1e-4,9e3,null);for(let W of["voyager1","voyager2","horizons"]){let ae=n.byId[W],ue={voyager1:[255.7,35.1],voyager2:[289.8,-37.3],horizons:[287.6,2.2]}[W],Re=ae.x*3474.8/1495978707e-1;he(ae.name,ae.line,uo([Re*Math.cos(ue[1]*fn)*Math.cos(ue[0]*fn),Re*Math.cos(ue[1]*fn)*Math.sin(ue[0]*fn),Re*Math.sin(ue[1]*fn)]),1e-4,.02,null)}for(let[W,ae]of[["neptune",30],["pluto",35]])he(n.byId[W].name,n.byId[W].line,uo(Mn(W,$)),1e-4,.009,null);he("Edge of the Sun’s bubble",Wn.bubble,uo([0,0,120]),.0015,.03,Wn.bubble),he("Oort Cloud",Wn.oort,new L(0,1.05,.4),.35,9,Wn.oort);for(let W of $s){let ae=W[3];he(W[0],W[6],sm(W[1],W[2],ae),Math.max(1.4,ae*.32),ae<45?260:9e3,Oi(W[0],W[6]))}he("You are here",Wn.galaxy,new L,9001,1e9,Wn.galaxy),he("Middle of the Milky Way",Wn.heart,new L(26700,0,0),14e3,1e9,Wn.heart);for(let[W,ae,ue]of x){let Re=document.createElement("button");Re.textContent=ae,Re.dataset.k=W,Re.onclick=()=>{o=Math.log10(ue),W==="galaxy"&&(_=.82),Y(W)},e("starsteps").append(Re)}}function Y(ce){u=ce,e("startext").textContent=Wn[ce];for(let Pe of e("starsteps").children)Pe.classList.toggle("on",Pe.dataset.k===ce);n.voice.say(Wn[ce])}function Q(ce=.0038){d||P(),!r&&(r=!0,n.endTour(),n.closePanels(),n.hideTip(),a=T+.02,o=Math.log10(ce),l=2.2,c=.5,_=null,document.body.classList.add("starry"),e("stars").hidden=!1,Y("bubble"))}function X(ce=!0){if(r){r=!1,e("stars").hidden=!0,document.body.classList.remove("starry"),n.hideTip(),n.voice.stop();for(let Pe of f)Pe.e.hidden=!0;ce&&n.backFromStars()}}let pe=ce=>new Intl.NumberFormat("en-US",{maximumFractionDigits:ce<10?1:0}).format(ce),j=new L;function de(ce,Pe){if(!r)return;if(g+=Pe,h=innerWidth,p=innerHeight,a+=(o-a)*(1-Math.exp(-Pe*1.7)),o<=T&&a<T+.015)return X();let Ae=10**a;y&&!De.size&&(l+=Pe*.025),_!==null&&(c+=(_-c)*(1-Math.exp(-Pe*1.5)),Math.abs(_-c)<.004&&(_=null)),i.aspect=h/p,i.fov=h<p?72:50;let ze=Math.cos(c),Xe=Pn(9e3,8e4,Ae),$=j.set(.3*Xe*1,0,0);i.position.set(Math.sin(l)*ze,Math.sin(c),Math.cos(l)*ze).multiplyScalar(1).add($),i.lookAt($),i.updateProjectionMatrix(),i.updateMatrixWorld();for(let[Me,Le]of v){let Ie=Le(Ae);Me.visible=Ie>.004,Me.isPoints?(Me.material.uniforms.k.value=Me.userData.fixed?1:1/Ae,Me.material.uniforms.a.value=Ie,Me.material.uniforms.px.value=p/900*Math.min(devicePixelRatio,2)*(Me.userData.fixed,1),Me.userData.fixed&&Me.position.copy(i.position)):(Me.scale.setScalar(1/Ae),Me.isMesh?Me.material.uniforms.a.value=Ie:Me.material.opacity=Ie*.6)}n.renderer.autoClear=!1,n.renderer.clear(),n.renderer.render(t,i);let he=[[0,0,h>820?350:0,p]],W=Math.tan(i.fov*fn/2);for(let Me of f){let Le=Ae>Me.a&&Ae<Me.b;if(Le){let Ie=new L().copy(Me.v).divideScalar(Ae).applyMatrix4(i.matrixWorldInverse),be=h/2+Ie.x/-Ie.z/W*p/2,I=p/2-Ie.y/-Ie.z/W*p/2,Ve=[be-9,I-10,be+32+Me.n.length*7.4,I+12];Le=Ie.z<-.02&&be>8&&be<h-30&&I>56&&I<p-120&&!he.some(ke=>Ve[0]<ke[2]&&Ve[2]>ke[0]&&Ve[1]<ke[3]&&Ve[3]>ke[1]),Le&&(he.push(Ve),Me.e.style.transform=`translate(${be.toFixed(1)}px,${I.toFixed(1)}px)`)}Me.e.hidden===Le&&(Me.e.hidden=!Le,Le||n.hideTip(Me))}n.placeTip();let ae=Ae*2*W,ue=ae*94607e8,Re=(Me,Le)=>{Me.textContent!==Le&&(Me.textContent=Le)};Re(e("starwide"),ae<.06?`${pe(ae/qc)} Earth–Sun distances across`:`${pe(ae)} light years across`),Re(e("starlight"),ae<.06?ae*365.25<3?`Light needs ${pe(ae*8766)} hours to cross this view`:`Light needs ${pe(ae*365.25)} days to cross this view`:`Voyager 1 would need ${ge(ae*17600)} years to cross this view`)}let ge=ce=>ce>1e9?pe(ce/1e9)+" billion":ce>1e6?pe(ce/1e6)+" million":pe(+ce.toPrecision(2)),De=new Map,_e=0,G=ce=>{o=Xc(o+ce,T-.01,E)},z=ce=>{if(!r)return!1;if(s.setPointerCapture(ce.pointerId),De.set(ce.pointerId,[ce.clientX,ce.clientY]),_=null,n.hideTip(),De.size===2){let[Pe,Ae]=[...De.values()];_e=Math.hypot(Pe[0]-Ae[0],Pe[1]-Ae[1])}return!0},fe=ce=>{if(!r)return!1;let Pe=De.get(ce.pointerId);if(!Pe)return!0;let Ae=ce.clientX-Pe[0],ze=ce.clientY-Pe[1];if(De.set(ce.pointerId,[ce.clientX,ce.clientY]),De.size===2){let[Xe,$]=[...De.values()],he=Math.hypot(Xe[0]-$[0],Xe[1]-$[1]);return G(-Math.log10(he/_e)*1.6),_e=he,!0}return l-=Ae*.005,c=Xc(c+ze*.005,-1.5,1.5),!0},Se=ce=>r?(De.delete(ce.pointerId),!0):!1,ve=ce=>r?(ce.preventDefault(),G(Xc(ce.deltaY*(ce.deltaMode?32:1),-240,240)*.0011),!0):!1;return e("starsopen").onclick=()=>Q(),e("starsclose").onclick=()=>X(),{open:Q,close:X,draw:de,down:z,move:fe,up:Se,wheel:ve,get on(){return r},get state(){return{k:10**a,spots:f.filter(ce=>!ce.e.hidden).map(ce=>ce.n)}},set(ce){a=o=Math.log10(ce)},jump(ce){[...e("starsteps").children].find(Pe=>Pe.dataset.k===ce).click()}}}var om={mercury:87.969,venus:224.701,earth:365.2422,mars:686.98,ceres:1681.6,vesta:1325.7,jupiter:4332.59,saturn:10759.22,uranus:30688.5,neptune:60195,pluto:90560};function Yc(n,e,t=Date.now()){let i=(t-e)/864e5,s=om[n],r=Math.floor(i/s)+1;if(n==="earth"){let a=new Date(e),o=new Date(t),l=o.getUTCFullYear()-a.getUTCFullYear(),c=Date.UTC(o.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate());return c>t?l--:c=Date.UTC(o.getUTCFullYear()+1,a.getUTCMonth(),a.getUTCDate()),{years:i/s,whole:l,next:c,turns:l+1}}return{years:i/s,whole:r-1,next:e+r*s*864e5,turns:r}}function lm(n){let e=h=>document.getElementById(h),t={born:"",weight:100,unit:"lb"};try{t={...t,...JSON.parse(localStorage.getItem("pluto-you")??"{}")}}catch{}let i=()=>{let h=Date.parse(t.born+"T00:00Z");return h>Date.UTC(1890,0,1)&&h<Date.now()?h:null},s=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}),r=h=>{let p=t.weight*h/9.81;return`${p<10?p.toFixed(1):Math.round(p)} ${t.unit}`},a=h=>h<10?h.toFixed(2):h.toFixed(1);function o(){try{localStorage.setItem("pluto-you",JSON.stringify(t))}catch{}l(),n.cardAgain()}function l(){let h=i(),p=e("youlist");p.replaceChildren(),e("youhint").textContent=h?"Click a world to fly there.":"Type your birthday to see how old you are on every world.";for(let d of["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune","pluto"]){let f=n.byId[d],g=document.createElement("tr"),y=h&&Yc(d,h);[f.name,y?a(y.years):"",y?`${s.format(y.next)} (${y.turns})`:"",r(f.g)].forEach((m,_)=>{let w=document.createElement(_?"td":"th");if(_)w.textContent=m;else{let v=document.createElement("button");v.textContent=m,v.onclick=()=>{c(!1),n.endTour(),n.flyTo(f)},w.append(v)}g.append(w)}),p.append(g)}}function c(h){e("you").hidden=!h,e("youopen").classList.toggle("on",h),h&&l()}return e("youborn").value=t.born,e("youweight").value=t.weight,e("youunit").value=t.unit,e("youborn").max=new Date().toISOString().slice(0,10),e("youborn").onchange=h=>{t.born=h.target.value,o()},e("youweight").oninput=h=>{let p=+h.target.value;p>0&&p<2e3&&(t.weight=p,o())},e("youunit").onchange=h=>{let p=h.target.value;t.weight=Math.round(t.weight*(p==="kg"?.45359:2.20462)),t.unit=p,e("youweight").value=t.weight,o()},e("youopen").onclick=()=>{let h=e("you").hidden;n.closePanels(),c(h)},e("youclose").onclick=()=>c(!1),{open:c,weight:r,rows(h){let p=[],d=i(),f=h.parent??h.id;if(d&&om[f]){let g=Yc(f,d);p.push(["Your age",`${a(g.years)} ${h.id==="earth"?"years":n.byId[f].name+" years"}`],["Next birthday",`${s.format(g.next)}, turning ${g.turns}`])}return h.g&&h.id!=="earth"&&p.push(["Your weight",`${t.weight} ${t.unit} on Earth is ${r(h.g)} here`]),p}}}var We=n=>document.getElementById(n),Ot=(n,e,t)=>Math.min(t,Math.max(e,n)),zi=We("space"),kt;try{kt=new Pc({canvas:zi,antialias:!0,powerPreference:"high-performance"})}catch{throw document.body.innerHTML='<p style="padding:40px;font-size:20px">This page draws in 3D and needs WebGL, which this browser has turned off. Try another browser, or turn on hardware acceleration in its settings.</p>',new Error("no WebGL")}kt.setClearColor(394760);kt.autoClear=!1;kt.shadowMap.enabled=!0;kt.shadowMap.type=Vs;var ut=1,Bt=1,on=0,pt=0,Ge=1,Lt=1,Zu=0,ht=null,zt=null,wn=0,jn=null,er=0,Tn=0,Ct=null,nd=3,Qu=0,xi=!1,Zc=!1,pn=null,Ln=null,ss=null,ju=oo.at(-1)[1]/3474.8+400,So=3600,Zr=Ep/3474.8,ti=()=>ut*.86/Zr,On=n=>(n-pt)*Ge+on,Jr=n=>er-(n-Tn)*Ge,ei=new Dn,As=new Ms(-1,1,1,-1,1,2e5);As.position.z=1e5;var Kr=new L(-.74,.16,.65).normalize();{let n=new kr(kt),e=new Uc;ei.environment=n.fromScene(e,.04).texture,ei.environmentIntensity=.45,n.dispose();let t=new Ss(16774370,3.1);t.position.copy(Kr),ei.add(t,t.target)}var s1=new Va,r1={},bo=new ps(new Uint8Array([0,0,0,255]),1,1);bo.needsUpdate=!0;function $r(n,e="jpg"){return r1[n]??=new Promise(t=>s1.load(window.MAPS?.[n]??`tex/${n}.${e}`,i=>{i.wrapS=Mr,i.anisotropy=Math.min(8,kt.capabilities.getMaxAnisotropy()),kt.initTexture(i),t(i)},void 0,()=>{console.error("map missing: "+n),t(bo)}))}var cm=new ci(1,256,128),$c=new Ci(2,2),$t=(n,e,t)=>new L(n,e,t),go=()=>new qt,Qr=$t(0,1,0),nr=Math.PI/180,yo=(n,e,t=0)=>{let i=(.5+(e-t)/360)*2*Math.PI,s=Math.cos(n*nr);return $t(-Math.cos(i)*s,Math.sin(n*nr),Math.sin(i)*s)},Jc=(n,e,t)=>new Ft({uniforms:n,vertexShader:e,fragmentShader:t,transparent:!0,blending:$n,depthWrite:!1}),a1=[[17,-38,.085],[15,-31,.045],[-14,52,.06],[-16,60,.045],[21,135,.07],[-19,-140,.06],[-10,175,.035]],o1=[[22,-86,.13,.4],[-24,20,.085,1.2],[30,70,.1,2.2],[-12,130,.12,.2],[12,178,.09,1.7],[-32,-130,.11,.9],[48,-20,.07,2.6],[-6,-60,.06,.1],[40,150,.1,1.1]];function id(n,e=n.id){let t={...n,id:e,x:n.x/3474.8,R:n.r/3474.8,spin:0,stopped:!1,under01:0,underOn:!1,kick:$t(0,0,0),ready:0,marks:[]};t.root=new Ut,t.root.visible=!1,ei.add(t.root),t.base=go().setFromEuler(new an(n.look??.1,n.yaw??0,-n.tilt*nr,"YXZ")),t.root.quaternion.copy(t.base);let i=t.u={uT:{value:0},uR:{value:1},uPx:{value:1},uReady:{value:0},uL:{value:Kr},uCut:{value:new Te},uSpin:{value:0},uAxis:{value:$t(0,1,0)}};if(t.y=t.z=0,n.tiny)t.ready=1,t.loaded=!0,t.mesh=Fu[n.craft](),t.mesh.rotation.y=t.spin=n.turned??0,n.comet&&(t.halo=new nt($c,Jc({...i,uSpan:{value:14}},Dc,Up)),t.span=14);else if(n.kind==="sun")t.ready=1,t.loaded=!0,i.uSpots={value:a1.map(([s,r,a])=>new Tt(...yo(s,r),a))},t.mesh=new nt(cm,new Ft({uniforms:i,vertexShader:Hr,fragmentShader:Np})),t.halo=new nt($c,Jc({...i,uSpan:{value:3.4}},Dc,Dp)),t.span=3.4,t.loops=o1.map(([s,r,a,o],l)=>{let c=new Ut,h=yo(s,r),p=[];c.position.copy(h).multiplyScalar(.99),c.quaternion.setFromUnitVectors(Qr,h).multiply(go().setFromAxisAngle(Qr,o));for(let d=0;d<4;d++){let f=Jc({uT:i.uT,uA:{value:1},uSeed:{value:l*5+d*1.7}},Hr.replace("uniform float uR;","const float uR=1.;"),Fp),g=new nt(new Gs(a*(1-d*.13),.0075+.002*d,10,64,Math.PI),f);g.rotation.y=(d-1.5)*.16,g.scale.y=1+.22*Math.sin(l*2+d),g.renderOrder=3,c.add(g),p.push(f)}return t.mesh.add(c),{g:c,mats:p,i:l}});else{let s=[$r(n.tex).then(a=>{i.uMap.value=a,i.uTexel.value.set(1/a.image.width,1/a.image.height)})];for(let a of["uMap","uNight","uClouds","uSea","uUnder","uRing"])i[a]={value:bo};let r={uAtmoK:n.atmoK??0,uBump:n.bump??0,uFlow:n.flow??0,uSeed:n.r%7,uIsEarth:n.earth?1:0,uUnderMix:0,uHasRing:0};for(let a in r)i[a]={value:r[a]};if(i.uOcc={value:[0,0,0,0].map(()=>new Tt)},i.uLs={value:Kr},i.uSunA={value:695700/n.x},i.uAtmo={value:$t(...n.atmo??[0,0,0])},i.uTexel={value:new Te(1/4096,1/2048)},i.uRingR={value:new Tt(1,2,0,0)},t.mesh=new nt(cm,new Ft({uniforms:i,vertexShader:Hr,fragmentShader:Ip})),n.earth)for(let[a,o]of[["uNight","earth_night"],["uClouds","earth_clouds"],["uSea","earth_sea"]])s.push($r(o).then(l=>{i[a].value=l}));if(n.ring){let[a,o,l]=n.ring;i.uRingR.value.set(a/n.r,o/n.r,0,0),i.uHasRing.value=1,s.push((l?$r(l,"png"):Promise.resolve(l1(a,o))).then(p=>{p.wrapS=Yn,p.needsUpdate=!0,i.uRing.value=p}));let c=new Ba(a/n.r,o/n.r,360,1);c.rotateX(-Math.PI/2);let h=new nt(c,new Ft({uniforms:i,vertexShader:Hr,fragmentShader:Pp,transparent:!0,side:un,depthWrite:!1}));h.renderOrder=2,t.root.add(h)}n.atmo&&!(n.flat<.96)&&(t.halo=new nt($c,Jc({...i,uSpan:{value:1.36}},Dc,Lp)),t.span=1.36),Promise.all(s).then(()=>{t.loaded=!0})}return t.mesh.scale.y=n.flat??1,t.root.add(t.mesh),xo(t),n.rocks&&(t.rocks=Uu(n.rocks),t.root.add(t.rocks)),t.halo&&(t.halo.renderOrder=1,t.halo.visible=!1,ei.add(t.halo)),t}function xo(n,e=0){let t=n.places.find(r=>Array.isArray(r)&&r[4]!==1);if(!t||n.tiny)return;let i=yo(t[1],t[2],n.lon0),s=$t(0,0,1).applyQuaternion(n.root.quaternion.clone().invert());n.spin=Math.atan2(s.x,s.z)-Math.atan2(i.x,i.z)-.3-(n.stopped||xi?0:mm(n)*e)}var mm=n=>{let e=Math.abs(n.day);return Math.sign(n.day)*2*Math.PI/(Zc?e:34*(e/24)**.35)};function l1(n,e){let i=new Uint8Array(8192);for(let[r,a,o]of[[41837,4,45],[42234,4,45],[42571,4,45],[44718,5,70],[45661,5,70],[47176,4,45],[47627,5,70],[48300,5,70],[50024,4,35],[51149,13,190]]){let l=Math.round((r-n)/(e-n)*2048);for(let c=-a;c<=a;c++)i.set([150,152,160,o],Ot(l+c,0,2047)*4)}let s=new ps(i,2048,1);return s.magFilter=cn,s.minFilter=hi,s.generateMipmaps=!0,s.anisotropy=8,s}var Nn=Zs.map(n=>id(n)),kn=Object.fromEntries(Nn.map(n=>[n.id,n])),is=Nn.filter(n=>n.planet),Is=id(Zs.find(n=>n.id==="earth"),"twin"),yi=null,c1=new bt().setFromPoints(Array.from({length:256},(n,e)=>$t(Math.cos(e/128*Math.PI),0,Math.sin(e/128*Math.PI)))),wo=Nn.filter(n=>n.parent);wo.forEach((n,e)=>{let t=kn[n.parent];n.far=n.x-t.x,n.at=n.id==="moon"?.5:.5+e*1.9,n.oq=n.orbit?go().setFromEuler(new an(n.orbit[0],0,n.orbit[1])):t.base,n.path=new gs(c1,new Zn({color:13617339,transparent:!0,depthWrite:!1})),n.path.quaternion.copy(n.oq),n.path.renderOrder=1,n.path.frustumCulled=!1,ei.add(n.path)});function h1(n){for(let e of wo){let t=kn[e.parent],i=e.x,s=e.y;e.at+=(e.id==="triton"?-1:1)*2*Math.PI/Math.abs(e.day)*nd*n;let r=$t(Math.cos(e.at)*e.far,0,-Math.sin(e.at)*e.far).applyQuaternion(e.oq);e.x=t.x+r.x,e.y=r.y,e.z=r.z,Ct===e&&!zt&&(pt+=e.x-i,Tn+=e.y-s,nh+=e.x-i,ht&&!ht.body&&(ht.x+=e.x-i))}}function u1(){for(let n of wo){let e=kn[n.parent],t=n.far*Ge,i=On(e.x),s=Ot((t-26)/30,0,1)*Ot((5200-t)/2500,0,1);n.path.visible=s>0&&i+t>0&&i-t<ut,n.path.visible&&(n.path.position.set((e.x-pt)*Ge,-Tn*Ge,0),n.path.scale.setScalar(t),n.path.material.opacity=.26*s)}}var d1=Object.fromEntries(is.map(n=>{let e=n.id==="earth"?[]:wo.filter(t=>t.parent===n.id).slice(0,4);if(e.length){let t=$t(0,1,0).applyQuaternion(e[0].oq);n.u.uLs.value=Kr.clone().addScaledVector(t,-Kr.dot(t)*.97).normalize()}return[n.id,e]})),f1=.3,gm=.87,p1=new Ra(1,160,-Math.PI/2,Math.PI);function m1(n){let e=Es[n.id],t=(a,o)=>Array.from({length:6},(l,c)=>e[c]?a(e[c]):o),i=n.cutG=new Ut;n.cutBase=go().setFromEuler(new an(.3,0,-Ot(n.tilt,0,18)*nr));let s=$t(0,0,1).applyQuaternion(n.cutBase.clone().invert());n.cutC=Math.atan2(s.x,s.z)+f1,n.u.uCut.value.y=n.cutC,n.cutFaces=[-1,1].map(a=>{let o=new nt(p1,new Ft({side:un,vertexShader:Hr,fragmentShader:Cp,uniforms:{uT:n.u.uT,uR:n.u.uR,uPx:n.u.uPx,uReady:n.u.uReady,uShade:{value:a<0?.72:1},uN:{value:e.length},uLr:{value:t(l=>l[1],2)},uLg:{value:t(l=>l[4],0)},uLc:{value:t(l=>{let c=new Qe().setStyle(l[2],"");return $t(c.r,c.g,c.b)},$t(0,0,0))}}}));return o.scale.set(.9985,.9985*(n.flat??1),1),i.add(o),o});let r=n.cutC+gm;e.forEach((a,o)=>{let l=o?e[o-1][1]:0,c=(l+a[1])/2,h=(o?46-(o-1)*(92/Math.max(1,e.length-2)):4)*nr,p=Math.cos(h)*c;Mm(n,{n:a[0],t:a[3],p:$t(Math.sin(r)*p,Math.sin(h)*c*(n.flat??1),Math.cos(r)*p),ring:!0,solid:!0,cut:$t(-Math.cos(r),0,Math.sin(r))})}),n.root.add(i)}function vo(n,e){!Es[n.id]||!!n.cutOn===e||(e&&!n.cutG&&m1(n),n.cutOn=e,n.cut01??=0,n.righting=!0,n.kick.set(0,0,0),ss=null)}var sd=new Dn,rd=new Ft({depthTest:!1,depthWrite:!1,uniforms:{m:{value:bo},o:{value:0},a:{value:1},k:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D m;uniform float o,a,k;void main(){vec2 u=vec2(o+.12+(v.x-.5)*.42*min(a/1.8,1.),.5+(v.y-.5)*.84*min(1.8/a,1.));vec3 c=texture2D(m,u).rgb;gl_FragColor=vec4(pow(c,vec3(1.35))*.62*k+vec3(.022,.022,.03),1.);}"}),ym=new nt($c,rd);ym.frustumCulled=!1;sd.add(ym);var xm=0;$r("stars").then(n=>{rd.uniforms.m.value=n,xm=1});var sh=170,g1=Array.from({length:sh},()=>({x:Math.random(),y:Math.random(),d:.15+Math.random()**2*.85})),vm=new Float32Array(sh*6),_m=new Float32Array(sh*6),_o=new bt;_o.setAttribute("position",new Gt(vm,3));_o.setAttribute("color",new Gt(_m,3));var ad=new ba(_o,new Zn({vertexColors:!0,transparent:!0,blending:$n,depthTest:!1}));ad.frustumCulled=!1;ad.renderOrder=1;sd.add(ad);var vi=(n,e,t,i)=>{let s=document.createElement(n);return e&&(s.className=e),i&&(s.textContent=i),t.append(s),s},jc=(n,e,t)=>{n.style.transform=`translate(${e.toFixed(1)}px,${t.toFixed(1)}px)`},od=(n,e,t,i=Oi(e,t))=>{n.n=e,n.e.onpointerenter=n.e.onfocus=n.e.onclick=()=>v1(n,e,t,i),n.e.onpointerleave=n.e.onblur=()=>jr(n)};for(let n of Nn)n.minor||n.tiny||(n.label=vi("button","label"+(n.planet?"":" moon"),We("world"),n.name),n.label.onclick=()=>rs(n));var y1=oo.map(([n,e,t,i])=>{let s={e:vi("button","find",We("world"),n),x:e/3474.8};return od(s,n,i?t+" Click to fly there.":t,Oi(n,t)),i&&(s.body=kn[i],s.e.onclick=()=>rs(kn[i])),s}),x1=Ap.map(([n,e])=>({e:vi("p","note",We("world"),e),x:n/3474.8}));for(let n of Nn)for(let e of n.places){let t=!Array.isArray(e),i=t?{n:e.n,t:e.t,p:$t(Math.cos(e.at*nr),0,Math.sin(e.at*nr)).multiplyScalar(e.ring/n.r),ring:t}:n.tiny?{n:e[0],t:e[2],p:$t(...e[1]),free:e[3]===9,solid:!0}:{n:e[0],t:e[3],p:yo(e[1],e[2],n.lon0),layer:e[4]};t||(i.p.y*=n.flat??1),Mm(n,i)}function Mm(n,e){e.body=n,n.marks.push(e),e.e=vi("button","spot",We("marks")),vi("i","",e.e),vi("span","",e.e,e.n),e.e.setAttribute("aria-label",e.n+". "+e.t),e.e.hidden=!0,od(e,e.n,e.t),e.e.addEventListener("wheel",rh,{passive:!1})}var Rs=We("tip");function v1(n,e,t,i){Ln?.e.classList.remove("on"),Ln=n,n.e.classList.add("on"),Rs.replaceChildren(),vi("b","",Rs,e),Rs.append(t),Rs.hidden=!1,ld(),n.body&&!n.x&&ah.seen(n.body.id,e),i&&!((ir.on||ea.on)&&ih.talking)&&ih.soon(i)}function jr(n){Ln===n&&(n.e.classList.remove("on"),Ln=null,Rs.hidden=!0,ah.left(),ih.calm())}function ld(){if(!Ln)return;let n=Ln.e.getBoundingClientRect(),e=Rs.offsetWidth,t=Rs.offsetHeight,i=n.left+24,s=n.bottom+6;i+e>ut-12&&(i=n.right-e-24),s+t>Bt-100&&(s=n.top-t-8),jc(Rs,Ot(i,10,ut-e-10),Ot(s,10,Bt-t-10))}for(let n of is)n.dot=vi("i","",We("track")),n.dot.style.left=n.x/Zr*100+"%",n.nav=vi("button","",We("nav"),n.name),n.nav.onclick=()=>{ir.end(),rs(n)};var Sm=[["km",1,0],["miles",.621371,0],["Earth–Sun distances",1/1495978707e-1,2],["pixels",1/3474.8,0],["light",0,0]];We("unit").onclick=()=>{Qu=(Qu+1)%Sm.length};var po=[0,1,2].map(n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:n,minimumFractionDigits:n}));function _1(n){let e=n/Nu;return e<90?e.toFixed(1)+" s":e<5400?Math.floor(e/60)+" min "+Math.floor(e%60)+" s":Math.floor(e/3600)+" h "+Math.floor(e/60%60)+" min"}var bm=()=>/touring|eclipsing/.test(document.body.className),eh=n=>Math.min(So,.33*(n.fit??1)*Math.min(ut*(ut>820?.8:1.1),Bt-(bm()?300:90))/(n.R*(n.id==="saturn"?1.75:n.id==="uranus"?1.4:1)));function rs(n,e=eh(n)){Mi(),To(n.x,e,n),(n.R*Ge<20||!n.root.visible)&&xo(n,zt.T+1)}function To(n,e,t=null){ht=null,wn=0,Ct=t;let i=t?n-t.x:0,s=t?.y??0,r=Tn,a=1.25,o=a*a,l=pt,c=ut/Ge,h=ut/e,p=Math.hypot(n-pt,s-Tn),d,f;if(p<c*1e-4){let g=Math.log(h/c);d=Math.abs(g)/a,f=y=>[d?y/d:1,c*Math.exp(d?g*y/d:0)]}else{let g=(h*h-c*c+o*o*p*p)/(2*c*o*p),y=(h*h-c*c-o*o*p*p)/(2*h*o*p),u=-Math.asinh(g);d=(-Math.asinh(y)-u)/a,f=_=>{let w=a*_+u;return[c/o*(Math.cosh(u)*Math.tanh(w)-Math.sinh(u))/p,c*Math.cosh(u)/Math.cosh(w)]}}zt={t:0,T:Ot(d*.42,.6,8),S1:d,at:f,x1:n,z1:e,to:t,off:i,cam0:l,cy0:r}}function Mi(n="Ride at light speed"){jn=null,We("ride").classList.remove("on"),We("ride").textContent=n}function M1(){zt=null,wn=0,ht=null,Ct=null;let n=is.find(e=>e.x>pt+e.R+2)??null;jn={to:n},Lt=1,We("ride").classList.add("on"),We("ride").textContent=n?"Riding to "+n.name:"Riding outward"}We("ride").onclick=()=>jn?Mi():M1();We("go").onclick=()=>rs(kn.mercury);We("one").onclick=()=>{Mi(),To(pt,1)};var th=n=>{if(n<1&&Ge<ti()*1.01)return bi.open();zt=null,cd(on,n>1),Lt=Ot(Lt*n,ti(),So)};We("in").onclick=()=>th(1.7);We("out").onclick=()=>th(1/1.7);We("about").onclick=()=>We("info").showModal();We("spinall").onclick=()=>{if(xi=!xi,!xi)for(let n of Nn)n.stopped=!1;wm(),ss=null};var wm=()=>{We("spinall").textContent=xi?"Start all spins":"Stop all spins",We("spinall").classList.toggle("on",xi)};We("real").onclick=()=>{Zc=!Zc,We("real").classList.toggle("on",Zc)};We("track").onclick=n=>{let e=We("track").getBoundingClientRect();Mi(),To((n.clientX-e.left)/e.width*Zr,Math.min(Ge,1))};function cd(n,e){let t=null,i=1e9;if(e)for(let s of Nn){let r=Math.abs(On(s.x)-n);if(r>Math.max(s.R*Ge,90))continue;let a=r/(s.planet?1.6:1);a<i&&(i=a,t=s)}t&&(Ct=t),ht=t?{s:On(t.x),t:(t.y-Tn)*Ge,body:t}:{x:pt+(n-on)/Ge,s:n}}var fo=0,hm=0;function rh(n){if(Hi.wheel(n)||bi.wheel(n))return;n.preventDefault(),zt=null;let e=n.deltaMode===1?32:n.deltaMode===2?400:1,t=n.deltaY*e,i=n.deltaX*e;if(n.shiftKey&&!i||Math.abs(i)>Math.abs(t)){Mi(),ht=Ct=null,Lt=Ge,pt+=(i||t)/Ge;return}let s=Lt;Lt=Ot(Lt*Math.exp(-Ot(t,-240,240)*.0021*(n.ctrlKey?4:1)),ti(),So);let r=t<0,a=performance.now()-hm>300;if(hm=performance.now(),fo=!r&&!jn&&Lt===ti()&&Ge<Lt*1.02&&(fo||a)?fo+t:0,fo>350){fo=0,bi.open();return}Lt!==s&&!jn&&(!ht||r!==ht.inward||Math.abs(ht.px-n.clientX)>30)&&(cd(n.clientX,r),ht.inward=r,ht.px=n.clientX)}zi.addEventListener("wheel",rh,{passive:!1});We("world").addEventListener("wheel",rh,{passive:!1});var Bi=new Map,Pt=null,Kc=0;function Tm(n,e){let t=null,i=1e9;for(let s of Nn){if(s.behind)continue;let r=Math.hypot(On(s.x)-n,Jr(s.y)-e);r<Math.max(s.R*Ge,13)&&r<i&&(t=s,i=r)}return t}zi.onpointerdown=n=>{if(Hi.down(n)||bi.down(n))return;zi.setPointerCapture(n.pointerId),Bi.set(n.pointerId,[n.clientX,n.clientY]);let e=!!zt;if(zt=null,wn=0,Lt=Ge,ht=null,Ln&&jr(Ln),Bi.size===2){Pt=null;let[i,s]=[...Bi.values()];Kc=Math.hypot(i[0]-s[0],i[1]-s[1]);return}let t=Tm(n.clientX,n.clientY);Pt={b:t,turn:t&&t.R*Ge>24,x:n.clientX,y:n.clientY,moved:0,t:performance.now(),wasFlying:e},Pt.turn&&t.kick.set(0,0,0),zi.classList.add("drag")};zi.onpointermove=n=>{if(Hi.move(n)||bi.move(n))return;if(!Bi.has(n.pointerId)){let r=Tm(n.clientX,n.clientY);zi.classList.toggle("on",!!r&&r.R*Ge<=24);return}if(Bi.set(n.pointerId,[n.clientX,n.clientY]),Bi.size===2){let[r,a]=[...Bi.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);ht||cd((r[0]+a[0])/2,o>Kc),Lt=Ge=Ot(Ge*o/Kc,ti(),So),pt=(ht.body??ht).x-(ht.s-on)/Ge,Kc=o;return}if(!Pt)return;let e=n.clientX-Pt.x,t=n.clientY-Pt.y,i=performance.now(),s=Math.max(8,i-Pt.t)/1e3;if(Pt.x=n.clientX,Pt.y=n.clientY,Pt.t=i,Pt.moved+=Math.hypot(e,t),Pt.turn){if(Pt.moved<4)return;let r=Math.max(60,Pt.b.R*Ge);Em(Pt.b,t/r,e/r),Pt.b.kick.lerp($t(t/r/s,e/r/s,0),.4)}else jn&&Mi(),Pt.moved>4&&(Ct=null),pt-=e/Ge,wn=wn*.6-e/Ge/s*.4};zi.onpointerup=zi.onpointercancel=n=>{if(Hi.up(n)||bi.up(n)){Bi.clear();return}if(Bi.delete(n.pointerId),zi.classList.remove("drag"),!Pt)return;let e=Pt;Pt=null,e.moved<4&&n.type==="pointerup"&&!e.wasFlying&&(wn=0,e.b&&(e.turn?Am(e.b):rs(e.b))),performance.now()-e.t>90&&(wn=0,e.b?.kick.set(0,0,0))};var S1=go();function Em(n,e,t){let i=Math.hypot(e,t);i>1e-6&&n.root.quaternion.premultiply(S1.setFromAxisAngle($t(e/i,t/i,0),i)).normalize()}function Am(n){if(xi){xi=!1;for(let e of Nn)e.stopped=e!==n;wm()}else n.stopped=!n.stopped;ss=null}var tr=new Set;addEventListener("keydown",n=>{if(Mo.open){n.key==="Escape"&&Mo.show(!1);return}if(Hi.on||bi.on||ea.on){n.key==="Escape"&&(Hi.on&&We("landclose").click(),bi.close(),ea.stop());return}n.key==="Escape"&&(ed(),ir.end(),Cs.end(),pn?.cutOn&&vo(pn,!1)),!(We("info").open||/SELECT|INPUT/.test(n.target.tagName)||n.ctrlKey||n.metaKey||n.altKey)&&(n.key==="ArrowLeft"||n.key==="ArrowRight"?(tr.add(n.key),zt=Ct=null,jn&&Mi(),ht=null,n.preventDefault()):n.key==="+"||n.key==="="?th(1.4):n.key==="-"?th(1/1.4):/^\d$/.test(n.key)&&is[+n.key]?rs(is[+n.key]):n.key===" "&&n.target.tagName!=="BUTTON"&&(n.preventDefault(),We("spinall").click()))});addEventListener("keyup",n=>tr.delete(n.key));addEventListener("blur",()=>tr.clear());var Rm=n=>(n.id==="saturn"?n.R*2.45:n.R*1.14)+Is.R*1.25;function b1(n){let e=We("card");if(e.hidden=!n,!n)return;e.querySelector("h2").textContent=n.name,e.querySelector(".line").textContent=n.line;let t=e.querySelector("dl"),i=(s,r)=>{vi("dt","",t,s),vi("dd","",t,r)};t.replaceChildren(),n.tiny||i("Width",`${po[0].format(n.r*2)} km (${n.R*2<10?po[1].format(n.R*2):Math.round(n.R*2)} px)`),(n.planet&&!n.kind||n.minor)&&i("From the Sun",po[1].format(n.x*3474.8/1e6)+" million km");for(let s of n.facts)i(...s);if(!n.tiny)for(let s of oh.rows(n))i(...s);We("spin").textContent=xi||n.stopped?"Start its spin":"Stop its spin",We("spin").onclick=()=>Am(n),We("under").hidden=!n.underName,We("under").textContent=n.underName??"",We("under").classList.toggle("on",n.underOn),We("under").onclick=()=>Cm(n,!n.underOn),e.querySelector(".hint").textContent=n.tiny?"Drawn hugely larger than life: at this map’s scale it is far too small to see.":n.hint??"",We("cmp").hidden=n.id==="earth"||!!n.tiny,We("cmp").classList.toggle("on",yi===n),We("cmp").onclick=()=>Im(yi===n?null:n),We("cut").hidden=!Es[n.id],We("cut").textContent=n.cutOn?"Close it up":"Cut it open",We("cut").classList.toggle("on",!!n.cutOn),We("cut").onclick=()=>vo(n,!n.cutOn),We("stand").hidden=!Qn[n.id],We("stand").onclick=()=>Hi.open(n.id),We("eclopen").hidden=n.id!=="earth",We("eclopen").onclick=()=>{vo(n,!1),Cs.on?Cs.end():Cs.start(),ss=null},We("eclopen").classList.toggle("on",Cs.on),We("up").onclick=()=>{n.righting=!0,n.kick.set(0,0,0)}}async function Cm(n,e){n.underOn!==e&&(n.underOn=e,ss=null,n.under&&(n.u.uUnder.value=await $r(n.under)))}function Im(n){if(yi=n,ss=null,!n)return;let e=Rm(n),t=n.R+0,i=n.R*(n.id==="saturn"?2.45:1)+e+Is.R;To(n.x-(e+Is.R-t)/2,Math.min(eh(n),(ut>820?ut*.56:ut*.9)/i,.36*Bt/Math.max(n.R,Is.R)),n)}function Pm(){ut=innerWidth,Bt=innerHeight,on=ut>820?ut*.57:ut*.5,kt.setPixelRatio(Math.min(devicePixelRatio,2)),kt.setSize(ut,Bt,!1),Object.assign(As,{left:-on,right:ut-on,top:er=Bt/2,bottom:-Bt/2}),As.updateProjectionMatrix(),Ge=Math.max(Ge,ti()),Lt=Math.max(Lt,ti())}addEventListener("resize",Pm);function w1(n){if(zt){let e=zt;e.t+=n;let t=Ot(e.t/e.T,0,1),i=t*t*t*(t*(t*6-15)+10),[s,r]=e.at(i*e.S1),a=e.to?e.to.x+e.off:e.x1,o=e.to?.y??0,l=t>=1?1:s;pt=e.cam0+(a-e.cam0)*l,Tn=e.cy0+(o-e.cy0)*l,Ge=Lt=ut/r,t>=1&&(Ge=Lt=e.z1,zt=null)}else{Ct&&(Ct.R*Ge<12&&!ht||Math.abs(On(Ct.x)-ut/2)>ut/2+Ct.R*Ge)&&(Ct=null);let e=Ct?1.45*Bt/Ct.R:So;if(!Ct)for(let i of Nn){let s=i.R*Ge,r=On(i.x);r+s>0&&r-s<ut&&(e=Math.min(e,1.45*Bt/i.R))}Lt=Ot(Lt,ti(),e);let t=Math.log(Lt/Ge);if(Math.abs(t)>1e-4?(Ge*=Math.exp(t*(1-Math.exp(-n*11))),ht&&!jn&&(ht.body&&t>0&&(ht.s+=(on-ht.s)*(1-Math.exp(-n*3.2))),pt=(ht.body??ht).x-(ht.s-on)/Ge,ht.body&&(ht.t*=Math.exp(-n*6),Tn=ht.body.y-ht.t/Ge))):(Ge=Lt,Bi.size||(ht=null)),!ht?.body){let i=Ct?.y??0;Tn=i+(Tn-i)*Math.exp(-n*5),Math.abs(Tn-i)*Ge<.01&&(Tn=i)}if(tr.size&&(wn+=((tr.has("ArrowRight")?1:0)-(tr.has("ArrowLeft")?1:0))*5200/Ge*n),(!Pt||Pt.turn)&&(pt+=wn*n,wn*=Math.exp(-n*(tr.size?.6:1.9)),Math.abs(wn*Ge)<2&&(wn=0)),jn){let i=jn.to;pt+=Nu/3474.8*We("speed").value*n,i&&pt>=i.x&&(pt=i.x,Mi("Ride on from "+i.name))}}if(!zt&&Ge<ti()*8){let e=Ot(1-Math.log(Ge/ti())/Math.log(8),0,1);pt+=((on-.07*ut)/Ge-pt)*e*e*(3-2*e),ht&&(ht.s=On((ht.body??ht).x))}(pt<0||pt>ju)&&(pt=Ot(pt,0,ju),wn=0,jn&&Mi())}function um(n,e,t,i,s=n.y,r=n.z){n.behind=Ct?.parent===n.id&&Ct.z<0&&Ct.R*Ge>20;let a=n.R*Ge,o=(e-pt)*Ge,l=(s-Tn)*Ge,c=Ot(r*Ge,-88e3,88e3),h=a*Math.max(n.span??1,n.ring?2.5:1)+4,p=!n.behind&&!(n.tiny&&a<10)&&o+h>-on&&o-h<ut-on&&Math.abs(l)-h<Bt/2,d=Pt?.b===n;if(!n.stopped&&!xi&&!(Ln&&n.marks.includes(Ln))&&!(d&&Pt.turn&&Pt.moved>3)&&(n.spin+=mm(n)*t),n.root.visible=p,n.halo&&(n.halo.visible=p),n.loaded&&(n.ready=Math.min(1,n.ready+t*2)),!p)return;if(!d&&n.kick.lengthSq()>1e-5&&(Em(n,n.kick.x*t,n.kick.y*t),n.kick.multiplyScalar(Math.exp(-t*1.8))),n.righting){let u=n.cutOn?n.cutBase:n.base;n.root.quaternion.slerp(u,1-Math.exp(-t*5)),(n.root.quaternion.angleTo(u)<.002||d)&&(n.righting=!1)}let f=Math.max(a,Ge<.3&&n.planet?n.kind?2.2:1.4:.5);n.root.position.set(o,l,c),n.root.scale.setScalar(f),n.mesh.rotation.y=n.spin,n.halo&&(n.halo.position.set(o,l,n.comet?c-a*2:c-a*1.01*(n.cut01??0)),n.halo.scale.setScalar(f*n.span));let g=n.u;if(g.uT.value=i,g.uR.value=f,g.uPx.value=a,g.uAxis.value.copy(Qr).applyQuaternion(n.root.quaternion),g.uReady.value=n.ready,g.uSpin.value=n.spin,n.cutG){n.cut01+=((n.cutOn?1:0)-n.cut01)*(1-Math.exp(-t*4.5)),n.cut01<.004&&!n.cutOn&&(n.cut01=0);let u=n.cut01*gm;n.cutG.visible=u>0,g.uCut.value.x=u,n.cutFaces.forEach((m,_)=>{m.rotation.y=n.cutC+(_?u:-u)-Math.PI/2})}let y=d1[n.id];if(y?.length&&n.root.parent===ei&&n!==Is&&y.forEach((u,m)=>g.uOcc.value[m].set((u.x-n.x)/n.R,u.y/n.R,u.z/n.R,a>12?u.R/n.R:0)),n.pose?.(n),g.uUnderMix&&(n.under01+=((n.underOn?1:0)-n.under01)*(1-Math.exp(-t*4)),n.under01<.002&&(n.under01=0),g.uUnderMix.value=n.under01,g.uAtmoK.value=(n.atmoK??0)*(n.under?1-.8*n.under01:1),n.under&&(g.uFlow.value=(n.flow??0)*(n.under01?0:1))),n.rocks&&(n.rocks.visible=a>40,!xi))for(let u of n.rocks.userData.rocks)u.rotation.x+=u.userData.w.x*t,u.rotation.y+=u.userData.w.y*t;if(n.loops)for(let u of n.loops){let m=u.i?Math.max(0,Math.sin(i*.06+u.i*1.9)):.85+.15*Math.sin(i*.2);u.g.visible=a>25&&m>.02,u.g.scale.setScalar(.35+.75*m);let _=ns.copy(u.g.position).applyAxisAngle(Qr,n.spin).applyQuaternion(n.root.quaternion).z,w=1-.92*Ot((_-.25)/.45,0,1);for(let v of u.mats)v.uniforms.uA.value=Math.min(1,m*1.7)*w}}var Lm=(n,e)=>n[0]<e[2]&&n[2]>e[0]&&n[1]<e[3]&&n[3]>e[1],Qc=new Map,dm=n=>{if(!Qc.has(n)){let e=n.hidden;n.hidden=!1,Qc.set(n,n.offsetWidth),n.hidden=e}return Qc.get(n)},mo=[],ns=$t(0,0,0),T1=$t(0,0,0);function $u(n,e,t,i,s){let r=[e,t,e+i,t+s],a=e<ut&&e+i>0&&!mo.some(o=>Lm(r,o));return n.hidden===a&&(n.hidden=!a),a&&(mo.push(r),jc(n,e,t)),a}var Ku=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function E1(){let n=Jr(0),e=ut>820;mo.length=0,pn=Ct&&Ct.R*Ge>=42&&!(zt&&zt.t<zt.T*.6)?Ct:null;let t=1e9;if(!pn)for(let u of Nn){let m=u.R*Ge,_=On(u.x);if(m<42||_+m<0||_-m>ut||u.behind||Math.abs(Jr(u.y)-Bt/2)>Bt/2+m)continue;let w=Math.max(0,Math.abs(_-on)-m*.5);w<t&&w<ut*.3&&(t=w,pn=u)}let i=We("title"),s=On(0)+kn.sun.R*Ge,r=Ge<1.25&&Ge>(e?.75:.3)&&pt<2500;if(i.hidden=!r,r&&(pn=null),pn!==ss&&(b1(pn),ss=pn),yi&&yi!==pn&&!zt&&(yi=null),pn&&e&&mo.push([0,0,330,Bt]),r){let u=s+(e?110:40),m=n-(e?190:180);jc(i,u,m),mo.push([u-10,m-10,u+450,m+400])}for(let u of[...is,...wo]){let m=u.R*Ge,_=dm(u.label);if(m>Bt*.5||u.behind||pn===u||r&&u.kind){u.label.hidden=!0;continue}$u(u.label,On(u.x)-_/2,Math.min(Jr(u.y)+Math.max(m*(u.id==="saturn"?1.25:1),3)+10,Bt-140),_,28)}for(let u of y1)(Ge<.004&&u.x<Zr*1.02||Ge>60||u.body&&u.body===pn||!$u(u.e,On(u.x)-9.5,n-46,dm(u.e),30))&&(u.e.hidden=!0,jr(u));for(let u of x1)Ge>.35&&Ge<3.2?$u(u.e,On(u.x)-145,n-60,290,120):u.e.hidden=!0;let a=[];for(let u of Nn)for(let m of u.marks){let _=u===pn&&u.R*Ge>(u.tiny?45:105)&&u.ready>.5&&(m.cut?u.cutOn&&u.cut01>.9:!u.cutOn&&(m.layer===void 0||!!m.layer===u.underOn)),w,v,T;if(_){let S=u.R*Ge;ns.copy(m.p),m.free||(m.ring||ns.applyAxisAngle(Qr,u.spin),ns.applyQuaternion(u.root.quaternion)),T=ns.z,w=On(u.x)+ns.x*S,v=Jr(u.y)-ns.y*S,_=(m.cut?T1.copy(m.cut).applyQuaternion(u.root.quaternion).z>.06:m.solid?!0:m.ring?T>0||Math.hypot(ns.x,ns.y)>1.02:T>.1)&&w>(e?345:0)&&w<ut&&v>0&&v<Bt-96}if(m.e.hidden===_&&(m.e.hidden=!_,_||jr(m)),!_)continue;jc(m.e,w,v);let E=[w-8,v-11,w+30+m.n.length*7.4,v+11],x=a.some(S=>Lm(E,S));a.push(x?[w-8,v-8,w+8,v+8]:E),m.e.classList.toggle("quiet",x),m.e.style.opacity=m.ring||m.solid?1:Ot((T-.1)*5,0,1)}ld();let o=pt*3474.8,l=Sm[Qu],c=l[0]==="light";Ku(We("dist"),c?_1(o):po[l[2]].format(o*l[1])),Ku(We("unitname"),c?"for sunlight to get here":l[0]+(e?" from the Sun":""));let h=Math.abs(Ge-1)<.004,p=3474.8/Ge,d=u=>po[u<10?1:0].format(u);Ku(We("scale"),h?"True size: the Moon is 1 pixel":`Zoomed ${Ge>1?"in "+d(Ge):"out "+d(1/Ge)}×, 1 pixel is ${d(p)} km`),We("one").classList.toggle("on",h);let f=Ot((pt-on/Ge)/Zr,0,1),g=Ot((pt+(ut-on)/Ge)/Zr,0,1);We("here").style.left=`min(${f*100}%, calc(100% - 2px))`,We("here").style.width=(g-f)*100+"%";let y=is[0];for(let u of is)Math.abs(u.x-pt)<Math.abs(y.x-pt)&&(y=u);if(y!==pm){pm=y;for(let u of is)u.nav.classList.toggle("on",u===y);e||(We("nav").scrollLeft=y.nav.offsetLeft-ut/2+y.nav.offsetWidth/2)}}var fm=performance.now(),nh=0,pm=null;function Nm(n){let e=Ot((n-fm)/1e3,0,.05);if(fm=n,requestAnimationFrame(Nm),Mo.open){Mo.draw(n);return}if(Hi.on){Hi.draw(n,e);return}if(bi.on){bi.draw(n,e);return}if(ea.on){ea.draw(n,e);return}let t=Bt/2-(bm()?62:0);Math.abs(er-t)>.05&&(er+=(t-er)*(1-Math.exp(-e*4)),As.top=er,As.bottom=er-Bt,As.updateProjectionMatrix()),Zu+=e,h1(e),w1(e),ir.tick(e),Cs.tick(e),u1();let i=rd.uniforms;i.a.value=ut/Bt,i.o.value=pt/ju*1.2,i.k.value+=(xm-i.k.value)*Math.min(1,e*1.5);let s=(pt-nh)*Ge;nh=pt;for(let r=0;r<sh;r++){let a=g1[r],o=Ot(s*a.d,-ut*.35,ut*.35);a.x-=o/ut,a.x-=Math.floor(a.x);let l=Ot(Math.abs(o)*1.6,1.4,ut*.4),c=a.x*(ut+l*2)-l-on,h=(a.y-.5)*Bt,p=(.16+.5*a.d)/(1+l/170),d=l<3?p:0;vm.set([c,h,0,c+(o>=0?l:-l),h,0],r*6),_m.set([p,p,p*1.1,d,d,d],r*6)}_o.attributes.position.needsUpdate=_o.attributes.color.needsUpdate=!0;for(let r of Nn)um(r,r.x,e,Zu);yi?um(Is,yi.x-Rm(yi),e,Zu,yi.y,yi.z):Is.root.visible=Is.halo.visible=!1,E1(),kt.clear(),kt.render(sd,As),kt.clearDepth(),kt.render(ei,As)}function Dm(n,e){let t=new Rn(e,e,{samples:4}),i=new Ms(-1,1,1,-1,1,1e3),s={},r=new Uint8Array(e*e*4);i.position.z=500,kt.setClearColor(0,0);let a=ei.children.map(o=>o.visible);for(let o of n){let l=kn[o],c=l.id==="saturn"?2.6:l.kind?1.5:1.12,h=100;ei.children.forEach(y=>{y.isLight||(y.visible=!1)}),l.root.visible=!0,l.root.position.set(0,0,0),l.root.scale.setScalar(h);let p=l.root.children.map(y=>y.visible);l.id==="uranus"&&(l.root.children[0].visible=!1),Object.assign(l.u.uR,{value:h}),l.u.uPx.value=60,l.u.uReady.value=1,l.u.uAxis.value.copy(Qr).applyQuaternion(l.root.quaternion),l.mesh.rotation.y=l.spin,l.halo&&(l.halo.visible=!!l.kind,l.halo.position.set(0,0,0),l.halo.scale.setScalar(h*l.span)),Object.assign(i,{left:-h*c,right:h*c,top:h*c,bottom:-h*c}),i.updateProjectionMatrix(),kt.setRenderTarget(t),kt.clear(),kt.render(ei,i),kt.readRenderTargetPixels(t,0,0,e,e,r),l.root.children.forEach((y,u)=>{y.visible=p[u]});let d=document.createElement("canvas"),f=d.getContext("2d"),g=f.createImageData(d.width=e,d.height=e);for(let y=0;y<e;y++)g.data.set(r.subarray((e-1-y)*e*4,(e-y)*e*4),y*e*4);if(f.putImageData(g,0,0),l.halo&&l.kind){let y=e/2,u=f.createRadialGradient(y,y,y/c,y,y,y*.98);for(let m=0;m<=8;m++)u.addColorStop(m/8,`rgba(0,0,0,${(1-m/8)**1.6})`);f.globalCompositeOperation="destination-in",f.fillStyle=u,f.fillRect(0,0,e,e)}d.fit=c,s[o]=d}return ei.children.forEach((o,l)=>{o.visible=a[l]}),kt.setRenderTarget(null),kt.setClearColor(394760,1),t.dispose(),s}function ed(){We("motion").hidden=!0,We("motionopen").classList.remove("on"),ah.open(!1),oh.open(!1)}var Si={renderer:kt,tex:$r,blank:bo,LIGHT:Kr,onBall:yo,explain:od,placeTip:ld,face:xo,makeBody:(n,e)=>id(Zs.find(t=>t.id===n),e),hideTip:n=>{Ln&&(!n||Ln===n)&&jr(Ln)},weight:n=>oh.weight(n),cardAgain:()=>{ss=null},back:n=>{let e=kn[n==="enceladus"?"saturn":n];pn!==e&&rs(e)},backFromStars:()=>{Mi(),Ct=ht=zt=null,Ge=Lt=ti()*1.001,wn=0},voiceChanged:n=>ir.voiceChanged(n),endOthers:()=>{Cs.end();for(let n of Nn)n.cutOn&&vo(n,!1)},byId:kn,flyTo:rs,snaps:Dm,closePanels:ed,focus:()=>pn,flying:()=>!!zt,under:Cm,twin:Im,overview:()=>{Mi(),To(0,ti()*1.02)},endTour:()=>ir.end(),chime:()=>td.chime(),quiet:n=>td.quiet(n),mapOpen:n=>{document.body.classList.toggle("mapping",n),n&&(ed(),Ln&&jr(Ln))}},td=Xp(Si),ih=Si.voice=$p(Si),ah=Yp(Si),Mo=Wp(Si),ir=Jp(Si),oh=lm(Si),Cs=jp(Si),Hi=em(Si),ea=im(Si),bi=am(Si);for(let n of["land","stars"])We(n).addEventListener("wheel",rh,{passive:!1});We("motionopen").onclick=()=>{We("motion").hidden=!We("motion").hidden,We("motionopen").classList.toggle("on",!We("motion").hidden)};We("moonspeed").onchange=n=>{nd=+n.target.value};Pm();We("speed").value="100";pt=nh=ut>820?on-ut*.27:0;document.fonts?.ready.then(()=>{Qc=new Map});/[?&]test\b/.test(location.search)&&(window.app={voice:ih,you:oh,age:Yc,eclipse:Cs,find:Ks,spot:Bc,land:Hi,fly:ea,route:Wc,stars:bi,setCut:vo,LAYERS:Es,LANDS:Qn,MISSIONS:Fi,STARS:$s,spoken:()=>Kp().map(n=>[Ou(n),n]),lit:(n,e=200)=>Dm([n],e)[n].toDataURL(),bodies:Nn,byId:kn,flyTo:rs,fitZoom:eh,face:xo,sky:Mo,where:Mn,apart:Xr,nextClosest:Oc,sound:td,hunt:ah,tour:ir,STOPS:Sn,huntOk:()=>Ui.every(([n,e])=>kn[n]?.marks.some(t=>t.n===e))&&Sn.every(([n])=>!n||kn[n]),setMoonClock(n){nd=n},get camY(){return Tn},get follow(){return Ct?.id},sx:On,sy:n=>Jr(n),on(n,e){let t=kn[n];pt=t.x,Tn=t.y,Ct=t,Ge=Lt=e??eh(t),zt=ht=null,wn=0,xo(t)},get state(){return{cam:pt,zoom:Ge,tz:Lt,focus:pn?.id,ride:!!jn,flight:!!zt,W:ut,H:Bt,fx:on}},look(n,e){pt=n,Ge=Lt=e,zt=ht=Ct=null,Tn=0,wn=0}});requestAnimationFrame(Nm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
