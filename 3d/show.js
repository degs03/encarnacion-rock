(()=>{var Li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fc=0,pl=1,Nc=2;var ml=1,Oc=2,Zn=3,oi=0,Xe=1,Ce=2,Jn=0,Xi=1,tn=2,xl=3,gl=4,zc=5,Ai=100,Bc=101,kc=102,Vc=103,Gc=104,Hc=200,Wc=201,Xc=202,qc=203,ra=204,aa=205,Yc=206,Zc=207,Jc=208,$c=209,Kc=210,jc=211,Qc=212,th=213,eh=214,Pa=0,Ia=1,Da=2,qi=3,La=4,Ua=5,Fa=6,Na=7,vl=0,nh=1,ih=2,pi=0,sh=1,rh=2,ah=3,oh=4,lh=5,ch=6,hh=7;var _l=300,ji=301,Qi=302,Oa=303,za=304,Mr=306,An=1e3,Xn=1001,oa=1002,an=1003,uh=1004;var Sr=1005;var Ee=1006,Ba=1007;var Rn=1008,yl=1008,$n=1009,bl=1010,Ml=1011,Os=1012,ka=1013,Kn=1014,Bn=1015,ts=1016,Va=1017,Ga=1018,zs=1020,Sl=35902,wl=35899,Tl=1021,Al=1022,en=1023,Ts=1026,Bs=1027,Pn=1028,Ha=1029,Wa=1030,Xa=1031;var qa=1033,wr=33776,Tr=33777,Ar=33778,Er=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,xo=36494,go=36495,vo=36283,_o=36284,yo=36285,bo=36286;var nr=2300,la=2301,ia=2302,ol=2400,ll=2401,cl=2402;var fh=3200,dh=3201;var ph=0,mh=1,kn="",xn="srgb",Yi="srgb-linear",ir="linear",be="srgb";var Wi=7680;var hl=519,xh=512,gh=513,vh=514,El=515,_h=516,yh=517,bh=518,Mh=519,ca=35044,ks=35048;var Cl="300 es",On=2e3,sr=2001;function Rl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=As("canvas");return i.style.display="block",i}var uc={},Es=null;function rr(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function Zt(...i){let t="THREE."+i.shift();Es?Es("warn",t,...i):console.warn(t,...i)}function ae(...i){let t="THREE."+i.shift();Es?Es("error",t,...i):console.error(t,...i)}function Cs(...i){let t=i.join(" ");t in uc||(uc[t]=!0,Zt(...i))}function wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=1234567,tr=Math.PI/180,Rs=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Pl(i,t){return(i%t+t)%t}function Vu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gu(i,t,e){return i!==t?(e-i)/(t-i):0}function er(i,t,e){return(1-e)*i+e*t}function Hu(i,t,e,n){return er(i,t,1-Math.exp(-e*n))}function Wu(i,t=1){return t-Math.abs(Pl(i,t*2)-t)}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function Ju(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(i){return i*tr}function ju(i){return i*Rs}function Qu(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*h,o*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re={DEG2RAD:tr,RAD2DEG:Rs,generateUUID:ri,clamp:ie,euclideanModulo:Pl,mapLinear:Vu,inverseLerp:Gu,lerp:er,damp:Hu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:Zu,randFloatSpread:Ju,seededRandom:$u,degToRad:Ku,radToDeg:ju,isPowerOfTwo:Qu,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:ye,denormalize:Nn},Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o>=1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==x){let f=c*d+l*p+h*x+u*g;f<0&&(d=-d,p=-p,x=-x,g=-g,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,c=c*m+d*o,l=l*m+p*o,h=h*m+x*o,u=u*m+g*o}else{c=c*m+d*o,l=l*m+p*o,h=h*m+x*o,u=u*m+g*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+c*p-l*d,t[e+1]=c*x+h*d+l*u-o*p,t[e+2]=l*x+h*p+o*d-c*u,t[e+3]=h*x-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"YZX":this._x=d*h*u+l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u-d*p*x;break;case"XZY":this._x=d*h*u-l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u+d*p*x;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new k,dc=new on,ee=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],g=s[0],f=s[3],m=s[6],_=s[1],v=s[4],y=s[7],S=s[2],T=s[5],E=s[8];return r[0]=a*g+o*_+c*S,r[3]=a*f+o*v+c*T,r[6]=a*m+o*y+c*E,r[1]=l*g+h*_+u*S,r[4]=l*f+h*v+u*T,r[7]=l*m+h*y+u*E,r[2]=d*g+p*_+x*S,r[5]=d*f+p*v+x*T,r[8]=d*m+p*y+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,x=e*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zo=new ee,pc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var de=sf();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=As("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var af=0,ko=new k,Ge=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Ee,a=Rn,o=en,c=$n,l=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ri(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=_l;Ge.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(p+1)/2,S=(m+1)/2,T=(h+d)/4,E=(u+g)/4,R=(x+f)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=R/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-x)*(f-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-x)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Nr.subVectors(this.max,Zs),us.subVectors(t.a,Zs),fs.subVectors(t.b,Zs),ds.subVectors(t.c,Zs),_i.subVectors(fs,us),yi.subVectors(ds,fs),ki.subVectors(us,ds);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-ki.z,ki.y,_i.z,0,-_i.x,yi.z,0,-yi.x,ki.z,0,-ki.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-ki.y,ki.x,0];return!Vo(e,us,fs,ds,Nr)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,us,fs,ds,Nr))?!1:(Or.crossVectors(_i,yi),e=[Or.x,Or.y,Or.z],Vo(e,us,fs,ds,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ti=[new k,new k,new k,new k,new k,new k,new k,new k],Ln=new k,Fr=new Yn,us=new k,fs=new k,ds=new k,_i=new k,yi=new k,ki=new k,Zs=new k,Nr=new k,Or=new k,Vi=new k;function Vo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var of=new Yn,Js=new k,Go=new k,li=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):of.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Go)),this.expandByPoint(Js.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ei=new k,Ho=new k,zr=new k,bi=new k,Wo=new k,Br=new k,Xo=new k,Ei=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zr),o=bi.dot(this.direction),c=-bi.dot(zr),l=bi.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ho).addScaledVector(zr,d),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){Wo.subVectors(e,t),Br.subVectors(n,t),Xo.crossVectors(Wo,Br);let a=this.direction.dot(Xo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,t);let c=o*this.direction.dot(Br.crossVectors(bi,Br));if(c<0)return null;let l=o*this.direction.dot(Wo.cross(bi));if(l<0||c+l>a)return null;let h=-o*bi.dot(Xo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,f)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=x,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=x+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d+g*o,e[4]=x*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=x*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,cf)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Mi.crossVectors(n,pn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Mi.crossVectors(n,pn)),Mi.normalize(),kr.crossVectors(pn,Mi),s[0]=Mi.x,s[4]=kr.x,s[8]=pn.x,s[1]=Mi.y,s[5]=kr.y,s[9]=pn.y,s[2]=Mi.z,s[6]=kr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],g=n[6],f=n[10],m=n[14],_=n[3],v=n[7],y=n[11],S=n[15],T=s[0],E=s[4],R=s[8],b=s[12],M=s[1],P=s[5],U=s[9],N=s[13],B=s[2],X=s[6],L=s[10],O=s[14],F=s[3],Y=s[7],$=s[11],q=s[15];return r[0]=a*T+o*M+c*B+l*F,r[4]=a*E+o*P+c*X+l*Y,r[8]=a*R+o*U+c*L+l*$,r[12]=a*b+o*N+c*O+l*q,r[1]=h*T+u*M+d*B+p*F,r[5]=h*E+u*P+d*X+p*Y,r[9]=h*R+u*U+d*L+p*$,r[13]=h*b+u*N+d*O+p*q,r[2]=x*T+g*M+f*B+m*F,r[6]=x*E+g*P+f*X+m*Y,r[10]=x*R+g*U+f*L+m*$,r[14]=x*b+g*N+f*O+m*q,r[3]=_*T+v*M+y*B+S*F,r[7]=_*E+v*P+y*X+S*Y,r[11]=_*R+v*U+y*L+S*$,r[15]=_*b+v*N+y*O+S*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],f=t[11],m=t[15];return x*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+g*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+f*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+m*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],f=t[14],m=t[15],_=u*f*l-g*d*l+g*c*p-o*f*p-u*c*m+o*d*m,v=x*d*l-h*f*l-x*c*p+a*f*p+h*c*m-a*d*m,y=h*g*l-x*u*l+x*o*p-a*g*p-h*o*m+a*u*m,S=x*u*c-h*g*c-x*o*d+a*g*d+h*o*f-a*u*f,T=e*_+n*v+s*y+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=_*E,t[1]=(g*d*r-u*f*r-g*s*p+n*f*p+u*s*m-n*d*m)*E,t[2]=(o*f*r-g*c*r+g*s*l-n*f*l-o*s*m+n*c*m)*E,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*E,t[4]=v*E,t[5]=(h*f*r-x*d*r+x*s*p-e*f*p-h*s*m+e*d*m)*E,t[6]=(x*c*r-a*f*r-x*s*l+e*f*l+a*s*m-e*c*m)*E,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*E,t[8]=y*E,t[9]=(x*u*r-h*g*r-x*n*p+e*g*p+h*n*m-e*u*m)*E,t[10]=(a*g*r-x*o*r+x*n*l-e*g*l-a*n*m+e*o*m)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*E,t[12]=S*E,t[13]=(h*g*s-x*u*s+x*n*d-e*g*d-h*n*f+e*u*f)*E,t[14]=(x*o*s-a*g*s-x*n*c+e*g*c+a*n*f-e*o*f)*E,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,x=r*u,g=a*h,f=a*u,m=o*u,_=c*l,v=c*h,y=c*u,S=n.x,T=n.y,E=n.z;return s[0]=(1-(g+m))*S,s[1]=(p+y)*S,s[2]=(x-v)*S,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(d+m))*T,s[6]=(f+_)*T,s[7]=0,s[8]=(x+v)*E,s[9]=(f-_)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let l=1/r,h=1/a,u=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=On,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),x,g;if(c)x=r/(a-r),g=a*r/(a-r);else if(o===On)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===sr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),x,g;if(c)x=1/(a-r),g=a/(a-r);else if(o===On)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===sr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new k,Un=new me,lf=new k(0,0,0),cf=new k(1,1,1),Mi=new k,kr=new k,pn=new k,xc=new me,gc=new on,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,vc=new k,ms=new on,ni=new me,Vr=new k,$s=new k,uf=new k,ff=new on,_c=new k(1,0,0),yc=new k(0,1,0),bc=new k(0,0,1),Mc={type:"added"},df={type:"removed"},xs={type:"childadded",child:null},qo={type:"childremoved",child:null},gn=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Cn,n=new on,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt($s,Vr,this.up):ni.lookAt(Vr,$s,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ni),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),xs.child=t,this.dispatchEvent(xs),xs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new k(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new k,ii=new k,Yo=new k,si=new k,gs=new k,vs=new k,Sc=new k,Zo=new k,Jo=new k,$o=new k,Ko=new Se,jo=new Se,Qo=new Se,Ti=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ii.subVectors(n,e),Yo.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ii),c=Fn.dot(Yo),l=ii.dot(ii),h=ii.dot(Yo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),jo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ii.subVectors(t,e),Fn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,n),vs.subVectors(r,n),Zo.subVectors(t,n);let c=gs.dot(Zo),l=vs.dot(Zo);if(c<=0&&l<=0)return e.copy(n);Jo.subVectors(t,s);let h=gs.dot(Jo),u=vs.dot(Jo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(gs,a);$o.subVectors(t,r);let p=gs.dot($o),x=vs.dot($o);if(x>=0&&p<=x)return e.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(vs,o);let f=h*x-p*u;if(f<=0&&u-h>=0&&p-x>=0)return Sc.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Sc,o);let m=1/(f+g+d);return a=g*m,o=d*m,e.copy(n).addScaledVector(gs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Pl(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tl(a,r,t+1/3),this.g=tl(a,r,t),this.b=tl(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return de.workingToColorSpace(Ye.copy(this),t),Math.round(ie(Ye.r*255,0,255))*65536+Math.round(ie(Ye.g*255,0,255))*256+Math.round(ie(Ye.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=xn){de.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Gr);let n=er(Si.h,Gr.h,e),s=er(Si.s,Gr.s,e),r=er(Si.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new fe;fe.NAMES=Th;var pf=0,Ci=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Xi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=aa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new k,Hr=new Gt,mf=0,ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ca,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ca&&(t.usage=this.usage),t}};var lr=class extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},xf=0,wn=new me,el=new gn,_s=new k,mn=new Yn,Ks=new Yn,Ve=new k,xe=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rl(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(mn.min,Ks.min),mn.expandByPoint(Ve),Ve.addVectors(mn.max,Ks.max),mn.expandByPoint(Ve)):(mn.expandByPoint(Ks.min),mn.expandByPoint(Ks.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(_s.fromBufferAttribute(t,l),Ve.add(_s)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new k,c[R]=new k;let l=new k,h=new k,u=new k,d=new Gt,p=new Gt,x=new Gt,g=new k,f=new k;function m(R,b,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),o[R].add(g),o[b].add(g),o[M].add(g),c[R].add(f),c[b].add(f),c[M].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,b=_.length;R<b;++R){let M=_[R],P=M.start,U=M.count;for(let N=P,B=P+U;N<B;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new k,y=new k,S=new k,T=new k;function E(R){S.fromBufferAttribute(s,R),T.copy(S);let b=o[R];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(T,b);let P=y.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,b=_.length;R<b;++R){let M=_[R],P=M.start,U=M.count;for(let N=P,B=P+U;N<B;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let g=0,f=c.length;g<f;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let m=0;m<h;m++)d[x++]=l[p++]}return new ue(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new me,Gi=new Ei,Wr=new li,Tc=new k,Xr=new k,qr=new k,Yr=new k,nl=new k,Zr=new k,Ac=new k,Jr=new k,le=class extends gn{constructor(t=new xe,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(nl.fromBufferAttribute(u,t),a?Zr.addScaledVector(nl,h):Zr.addScaledVector(nl.sub(e),h))}e.add(Zr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Wr,Tc)===null||Gi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(wc.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let f=d[x],m=a[f.materialIndex],_=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=_,S=v;y<S;y+=3){let T=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);s=$r(this,m,t,n,l,h,u,T,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let f=x,m=g;f<m;f+=3){let _=o.getX(f),v=o.getX(f+1),y=o.getX(f+2);s=$r(this,a,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let f=d[x],m=a[f.materialIndex],_=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let y=_,S=v;y<S;y+=3){let T=y,E=y+1,R=y+2;s=$r(this,m,t,n,l,h,u,T,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let f=x,m=g;f<m;f+=3){let _=f,v=f+1,y=f+2;s=$r(this,a,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function gf(i,t,e,n,s,r,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===oi,o),c===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jr);return l<e.near||l>e.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Xr),i.getVertexPosition(c,qr),i.getVertexPosition(l,Yr);let h=gf(i,t,e,n,Xr,qr,Yr,Ac);if(h){let u=new k;Ti.getBarycoord(Ac,Xr,qr,Yr,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,u,new Gt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,c,l,u,new Gt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Ti.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}var Ri=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function x(g,f,m,_,v,y,S,T,E,R,b){let M=y/E,P=S/R,U=y/2,N=S/2,B=T/2,X=E+1,L=R+1,O=0,F=0,Y=new k;for(let $=0;$<L;$++){let q=$*P-N;for(let nt=0;nt<X;nt++){let ft=nt*M-U;Y[g]=ft*_,Y[f]=q*v,Y[m]=B,l.push(Y.x,Y.y,Y.z),Y[g]=0,Y[f]=0,Y[m]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(nt/E),u.push(1-$/R),O+=1}}for(let $=0;$<R;$++)for(let q=0;q<E;q++){let nt=d+q+X*$,ft=d+q+X*($+1),gt=d+(q+1)+X*($+1),pt=d+(q+1)+X*$;c.push(nt,ft,pt),c.push(ft,gt,pt),F+=6}o.addGroup(p,F,b),p+=F,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function vf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Ah={clone:es,merge:Je},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new k,Ec=new Gt,Cc=new Gt,Ze=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,Cc),e.subVectors(Cc,Ec)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,bs=1,da=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(ys,bs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(ys,bs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(ys,bs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(ys,bs,t,e);o.layers=this.layers,this.add(o);let c=new Ze(ys,bs,t,e);c.layers=this.layers,this.add(c);let l=new Ze(ys,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ur=class extends Ge{constructor(t=[],e=ji,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Jn});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===Rn&&(e.minFilter=Ee),new da(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let f=e.getJointPose(g,n),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zi=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ls=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ca,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qe=new k,ci=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var vn=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,c,l=an,h=an,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class extends ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new me,Rc=new me,Kr=[],Pc=new Yn,Mf=new me,js=new le,Qs=new li,dr=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Pc.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Pc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Qs.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Rc.multiplyMatrices(n,Ms),js.matrixWorld=Rc,js.raycast(t,Kr);for(let a=0,o=Kr.length;a<o;a++){let c=Kr[a];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(s*this.count),s,this.count,Pn,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},il=new k,Sf=new k,wf=new ee,Tn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=il.subVectors(n,e).cross(Sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wf.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new li,Tf=new Gt(.5,.5),jr=new k,ui=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],x=r[8],g=r[9],f=r[10],m=r[11],_=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-a,p-h,m-x,S-_).normalize(),s[1].setComponents(l+a,p+h,m+x,S+_).normalize(),s[2].setComponents(l+o,p+u,m+g,S+v).normalize(),s[3].setComponents(l-o,p-u,m-g,S-v).normalize(),n)s[4].setComponents(c,d,f,y).normalize(),s[5].setComponents(l-c,p-d,m-f,S-y).normalize();else if(s[4].setComponents(l-c,p-d,m-f,S-y).normalize(),e===On)s[5].setComponents(l+c,p+d,m+f,S+y).normalize();else if(e===sr)s[5].setComponents(c,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Tf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ma=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ic=new me,ul=new Ei,Qr=new li,ta=new k,_n=class extends gn{constructor(t=new xe,e=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Ic.copy(s).invert(),ul.copy(t.ray).applyMatrix4(Ic);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=d,g=p;x<g;x++){let f=l.getX(x);ta.fromBufferAttribute(u,f),Dc(ta,f,c,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p;x<g;x++)ta.fromBufferAttribute(u,x),Dc(ta,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dc(i,t,e,n,s,r,a){let o=ul.distanceSqToPoint(i);if(o<e){let c=new k;ul.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends Ge{constructor(t,e,n=Kn,s,r,a,o=an,c=an,l,h=Ts,u=1){if(h!==Ts&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var xr=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],f=n/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function _(){let y=new k,S=new k,T=0,E=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,P=M*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,B=N*c+o,X=Math.sin(B),L=Math.cos(B);S.x=P*X,S.y=-M*n+f,S.z=P*L,u.push(S.x,S.y,S.z),y.set(X,E,L).normalize(),d.push(y.x,y.y,y.z),p.push(N,1-M),b.push(x++)}g.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=g[b][R],P=g[b+1][R],U=g[b+1][R+1],N=g[b][R+1];(t>0||b!==0)&&(h.push(M,P,N),T+=3),(e>0||b!==r-1)&&(h.push(P,U,N),T+=3)}l.addGroup(m,T,0),m+=T}function v(y){let S=x,T=new Gt,E=new k,R=0,b=y===!0?t:e,M=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,f*M,0),d.push(0,M,0),p.push(.5,.5),x++;let P=x;for(let U=0;U<=s;U++){let B=U/s*c+o,X=Math.cos(B),L=Math.sin(B);E.x=b*L,E.y=f*M,E.z=b*X,u.push(E.x,E.y,E.z),d.push(0,M,0),T.x=X*.5+.5,T.y=L*.5*M+.5,p.push(T.x,T.y),x++}for(let U=0;U<s;U++){let N=S+U,B=P+U;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),R+=3}l.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xa=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new k,y=new k,S=new k;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],y),p(e[T+2],S),c(v,y,S,_)}function c(_,v,y,S){let T=S+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let b=_.clone().lerp(y,R/T),M=v.clone().lerp(y,R/T),P=T-R;for(let U=0;U<=P;U++)U===0&&R===T?E[R][U]=b:E[R][U]=b.clone().lerp(M,U/P)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){let M=Math.floor(b/2);b%2===0?(d(E[R][M+1]),d(E[R+1][M]),d(E[R][M])):(d(E[R][M+1]),d(E[R+1][M+1]),d(E[R+1][M]))}}function l(_){let v=new k;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new k;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=f(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(y,1-S)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],S=a[_+4],T=Math.max(v,y,S),E=Math.min(v,y,S);T>.9&&E<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function x(){let _=new k,v=new k,y=new k,S=new k,T=new Gt,E=new Gt,R=new Gt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),T.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),S.copy(_).add(v).add(y).divideScalar(3);let P=f(S);g(T,M+0,_,P),g(E,M+2,v,P),g(R,M+4,y,P)}}function g(_,v,y,S){S<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=S/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ga=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Gt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,c=new me;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ea=new k,sl=new Dl,rl=new Dl,al=new Dl,Us=class extends ga{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),l=ea);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),f<1e-4&&(f=g),sl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,f),rl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,f),al.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,f)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),rl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),al.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(sl.calc(c),rl.calc(c),al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var gr=class i extends xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fi=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],x=[],g=[],f=[];for(let m=0;m<h;m++){let _=m*d-a;for(let v=0;v<l;v++){let y=v*u-r;x.push(y,-_,0),g.push(0,0,1),f.push(v/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let v=_+l*m,y=_+l*(m+1),S=_+1+l*(m+1),T=_+1+l*m;p.push(v,y,T),p.push(y,S,T)}this.setIndex(p),this.setAttribute("position",new te(x,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,d=new k,p=[],x=[],g=[],f=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=0;m===0&&a===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let T=S/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(T+y,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],y=h[m][_],S=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&p.push(v,y,T),(m!==n-1||c<Math.PI)&&p.push(y,S,T)}this.setIndex(p),this.setAttribute("position",new te(x,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var va=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function na(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ll:r=t,o=2*e-n;break;case cl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ll:a=t,c=2*n-e;break;case cl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),g=x*x,f=g*x,m=-d*f+2*d*g-d*x,_=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-p)*f+(1.5+p)*g+.5*x,y=p*f-p*g;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[l+S]+v*a[c+S]+y*a[u+S];return r}},ba=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ma=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ae("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ae("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Af(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ae("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=la;var Pi=class extends yn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=nr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="color";var wa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="number";var Ta=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},_r=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends yn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=nr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ea=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eh=new Ea,Fs=class{constructor(t){this.manager=t!==void 0?t:Eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=new WeakMap,Ca=class extends Fs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=sa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ss.get(a);u===void 0&&(u=[],Ss.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=As("img");function c(){h(),e&&e(this);let u=Ss.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ss.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),sa.remove(`image:${t}`);let d=Ss.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}Ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var di=class extends Fs{constructor(t){super(t)}load(t,e,n,s){let r=new Ge,a=new Ca(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ns=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ln=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ra=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ll="\\[\\]\\.:\\/",Ef=new RegExp("["+Ll+"]","g"),Ul="[^"+Ll+"]",Cf="[^"+Ll.replace("\\.","")+"]",Rf=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Pf=/(WCOD+)?/.source.replace("WCOD",Cf),If=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Lf=new RegExp("^"+Rf+Pf+If+Df+"$"),Uf=["material","materials","bones","map"],fl=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(t){let e=Lf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=fl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var Ki=class extends Ls{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Lc=new me,yr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ei(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lc),this}intersectObject(t,e=!0,n=[]){return dl(t,this,n,e),n.sort(Uc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dl(t[s],this,n,e);return n.sort(Uc),n}};function Uc(i,t){return i.distance-t.distance}function dl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)dl(r[a],t,e,!0)}}var Di=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var br=class extends qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Zt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Fl(i,t,e,n){let s=Ff(n);switch(e){case Tl:return i*t;case Pn:return i*t/s.components*s.byteLength;case Ha:return i*t/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Xa:return i*t*2/s.components*s.byteLength;case Al:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case qa:return i*t*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case xo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vo:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(i){switch(i){case $n:case bl:return{byteLength:1,components:1};case Os:case Ml:case ts:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Kn:case ka:case Bn:return{byteLength:4,components:1};case Sl:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function $h(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Of(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,od=`#define PI 3.141592653589793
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
} // validated`,ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cd=`vec3 transformedNormal = objectNormal;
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
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rd=`uniform bool receiveShadow;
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
#endif`,Pd=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Nd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Od=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yd=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,Xp=`#define DISTANCE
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
}`,qp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,sm=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,hm=`#define TOON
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
}`,um=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:zf,alphahash_pars_fragment:Bf,alphamap_fragment:kf,alphamap_pars_fragment:Vf,alphatest_fragment:Gf,alphatest_pars_fragment:Hf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:$f,iridescence_fragment:Kf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:ed,clipping_planes_vertex:nd,color_fragment:id,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:ad,common:od,cube_uv_reflection_fragment:ld,defaultnormal_vertex:cd,displacementmap_pars_vertex:hd,displacementmap_vertex:ud,emissivemap_fragment:fd,emissivemap_pars_fragment:dd,colorspace_fragment:pd,colorspace_pars_fragment:md,envmap_fragment:xd,envmap_common_pars_fragment:gd,envmap_pars_fragment:vd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Pd,envmap_vertex:yd,fog_vertex:bd,fog_pars_vertex:Md,fog_fragment:Sd,fog_pars_fragment:wd,gradientmap_pars_fragment:Td,lightmap_pars_fragment:Ad,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Cd,lights_pars_begin:Rd,lights_toon_fragment:Id,lights_toon_pars_fragment:Dd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Ud,lights_physical_fragment:Fd,lights_physical_pars_fragment:Nd,lights_fragment_begin:Od,lights_fragment_maps:zd,lights_fragment_end:Bd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Gd,logdepthbuf_vertex:Hd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:Jd,morphinstance_vertex:$d,morphcolor_vertex:Kd,morphnormal_vertex:jd,morphtarget_pars_vertex:Qd,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:fp,premultiplied_alpha_fragment:dp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:xp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:yp,shadowmap_vertex:bp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:wp,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Ep,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Pp,transmission_fragment:Ip,transmission_pars_fragment:Dp,uv_pars_fragment:Lp,uv_pars_vertex:Up,uv_vertex:Fp,worldpos_vertex:Np,background_vert:Op,background_frag:zp,backgroundCube_vert:Bp,backgroundCube_frag:kp,cube_vert:Vp,cube_frag:Gp,depth_vert:Hp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:$p,meshbasic_vert:Kp,meshbasic_frag:jp,meshlambert_vert:Qp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:fm,shadow_vert:dm,shadow_frag:pm,sprite_vert:mm,sprite_frag:xm},Tt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},jn={basic:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Je([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Je([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Je([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Je([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Je([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Je([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Je([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Je([Tt.lights,Tt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};jn.physical={uniforms:Je([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Mo={r:0,b:0,g:0},ns=new Cn,gm=new me;function vm(i,t,e,n,s,r,a){let o=new fe(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,S=x(v);S===null?m(o,c):S&&S.isColor&&(m(S,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,y){let S=x(y);S&&(S.isCubeTexture||S.mapping===Mr)?(h===void 0&&(h=new le(new Ri(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:es(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(y.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(ns)),h.material.toneMapped=de.getTransfer(S.colorSpace)!==be,(u!==S||d!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new le(new fi(2,2),new Kt({name:"BackgroundMaterial",uniforms:es(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=de.getTransfer(S.colorSpace)!==be,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Mo,Il(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:g,addToRenderList:f,dispose:_}}function _m(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,P,U,N,B){let X=!1,L=u(N,U,P);r!==L&&(r=L,l(r.object)),X=p(M,N,U,B),X&&x(M,N,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(M,P,U,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,U){let N=U.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let X=B[P.id];X===void 0&&(X={},B[P.id]=X);let L=X[N];return L===void 0&&(L=d(c()),X[N]=L),L}function d(M){let P=[],U=[],N=[];for(let B=0;B<e;B++)P[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,P,U,N){let B=r.attributes,X=P.attributes,L=0,O=U.getAttributes();for(let F in O)if(O[F].location>=0){let $=B[F],q=X[F];if(q===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),$===void 0||$.attribute!==q||q&&$.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function x(M,P,U,N){let B={},X=P.attributes,L=0,O=U.getAttributes();for(let F in O)if(O[F].location>=0){let $=X[F];$===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let q={};q.attribute=$,$&&$.data&&(q.data=$.data),B[F]=q,L++}r.attributes=B,r.attributesNum=L,r.index=N}function g(){let M=r.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function f(M){m(M,0)}function m(M,P){let U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),B[M]!==P&&(i.vertexAttribDivisor(M,P),B[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let U=0,N=P.length;U<N;U++)P[U]!==M[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(M,P,U,N,B,X,L){L===!0?i.vertexAttribIPointer(M,P,U,B,X):i.vertexAttribPointer(M,P,U,N,B,X)}function y(M,P,U,N){g();let B=N.attributes,X=U.getAttributes(),L=P.defaultAttributeValues;for(let O in X){let F=X[O];if(F.location>=0){let Y=B[O];if(Y===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let $=Y.normalized,q=Y.itemSize,nt=t.get(Y);if(nt===void 0)continue;let ft=nt.buffer,gt=nt.type,pt=nt.bytesPerElement,z=gt===i.INT||gt===i.UNSIGNED_INT||Y.gpuType===ka;if(Y.isInterleavedBufferAttribute){let Z=Y.data,ht=Z.stride,xt=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let _t=0;_t<F.locationSize;_t++)m(F.location+_t,Z.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<F.locationSize;_t++)f(F.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let _t=0;_t<F.locationSize;_t++)v(F.location+_t,q/F.locationSize,gt,$,ht*pt,(xt+q/F.locationSize*_t)*pt,z)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z,Y.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<F.locationSize;Z++)f(F.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Z=0;Z<F.locationSize;Z++)v(F.location+Z,q/F.locationSize,gt,$,q*pt,q/F.locationSize*Z*pt,z)}}else if(L!==void 0){let $=L[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}_()}function S(){R();for(let M in n){let P=n[M];for(let U in P){let N=P[U];for(let B in N)h(N[B].object),delete N[B];delete P[U]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let U in P){let N=P[U];for(let B in N)h(N[B].object),delete N[B];delete P[U]}delete n[M.id]}function E(M){for(let P in n){let U=n[P];if(U[M.id]===void 0)continue;let N=U[M.id];for(let B in N)h(N[B].object),delete N[B];delete U[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:f,disableUnusedAttributes:_}}function ym(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==en&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==$n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function Mm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let _=r?0:n,v=_*4,y=m.clippingState||null;c.value=y,y=h(x,d,v,p);for(let S=0;S!==v;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,f=null;if(g!==0){if(f=c.value,x!==!0||f===null){let m=p+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,y=p;v!==g;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(f,y),f[y+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function Sm(i){let t=new WeakMap;function e(a,o){return o===Oa?a.mapping=ji:o===za&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oa||o===za)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new pa(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fi=4,Ch=[.125,.215,.35,.446,.526,.582],ss=20,wm=256,Cr=new Ns,Rh=new fe,Nl=null,Ol=0,zl=0,Bl=!1,Tm=new k,wo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tm}=r;Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Ol,zl),this._renderer.xr.enabled=Bl,t.scissorTest=!1,Vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:ts,format:en,colorSpace:Yi,depthBuffer:!1},s=Ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Cm(r,t,e),this._ggxMaterial=Em(r,t,e)}return s}_compileMaterial(t){let e=new le(new xe,t);this._renderer.compile(e,Cr)}_sceneToCubeUV(t,e,n,s,r){let c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Rh),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new le(new Ri,new or({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,f=g.material,m=!1,_=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,m=!0):(f.color.copy(Rh),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;Vs(s,y*S,v>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(g,c),u.render(t,c)}u.toneMapping=p,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ji||t.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Vs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Cr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,p=u*d,{_lodMax:x}=this,g=this._sizeLods[n],f=3*g*(n>x-Fi?n-x+Fi:0),m=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=x-e,Vs(r,f,m,3*g,2*g),s.setRenderTarget(r),s.render(o,Cr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,Vs(t,f,m,3*g,2*g),s.setRenderTarget(t),s.render(o,Cr)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ae("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ss-1),g=r/x,f=isFinite(r)?1+Math.floor(h*g):ss;f>ss&&Zt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ss}`);let m=[],_=0;for(let E=0;E<ss;++E){let R=E/g,b=Math.exp(-R*R/2);m.push(b),E===0?_+=b:E<f&&(_+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let y=this._sizeLods[s],S=3*y*(s>v-Fi?s-v+Fi:0),T=4*(this._cubeSize-y);Vs(e,S,T,3*y,2*y),c.setRenderTarget(e),c.render(u,Cr)}};function Am(i){let t=[],e=[],n=[],s=i,r=i-Fi+1+Ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Fi?c=Ch[a-i+Fi-1]:a===0&&(c=0),e.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,f=2,m=1,_=new Float32Array(g*x*p),v=new Float32Array(f*x*p),y=new Float32Array(m*x*p);for(let T=0;T<p;T++){let E=T%3*2/3-1,R=T>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(b,g*x*T),v.set(d,f*x*T);let M=[T,T,T,T,T,T];y.set(M,m*x*T)}let S=new xe;S.setAttribute("position",new ue(_,g)),S.setAttribute("uv",new ue(v,f)),S.setAttribute("faceIndex",new ue(y,m)),n.push(new le(S,null)),s>Fi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Ph(i,t,e){let n=new En(i,t,e);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Em(i,t,e){return new Kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ao(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Cm(i,t,e){let n=new Float32Array(ss),s=new k(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ih(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Dh(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ao(){return`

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
	`}function Rm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Oa||c===za,h=c===ji||c===Qi;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new wo(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new wo(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],T=_[v+1],E=_[v+2];d.push(S,T,T,E,E,S)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,T=v+1,E=v+2;d.push(S,T,T,E,E,S)}}else return;let f=new(Rl(d)?cr:lr)(d,1);f.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Dm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*a,x),e.update(p,n,x))}function h(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let f=0;for(let m=0;m<x;m++)f+=p[m];e.update(f,n,1)}function u(d,p,x,g){if(x===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)l(d[m]/a,p[m],g[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,x);let m=0;for(let _=0;_<x;_++)m+=p[_]*g[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let y=o.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*S*4*u),E=new ar(T,y,S,u);E.type=Bn,E.needsUpdate=!0;let R=v*4;for(let M=0;M<u;M++){let P=f[M],U=m[M],N=_[M],B=y*S*4*M;for(let X=0;X<P.count;X++){let L=X*R;p===!0&&(s.fromBufferAttribute(P,X),T[B+L+0]=s.x,T[B+L+1]=s.y,T[B+L+2]=s.z,T[B+L+3]=0),x===!0&&(s.fromBufferAttribute(U,X),T[B+L+4]=s.x,T[B+L+5]=s.y,T[B+L+6]=s.z,T[B+L+7]=0),g===!0&&(s.fromBufferAttribute(N,X),T[B+L+8]=s.x,T[B+L+9]=s.y,T[B+L+10]=s.z,T[B+L+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Gt(y,S)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Kh=new Ge,Lh=new Ji(1,1),jh=new ar,Qh=new fa,tu=new ur,Uh=[],Fh=[],Nh=new Float32Array(16),Oh=new Float32Array(9),zh=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),ze(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),ze(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),ze(e,n)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=El,r=Lh):r=Kh,e.setTexture2D(t||r,s)}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jh,s)}function e0(i){switch(i){case 5126:return Nm;case 35664:return Om;case 35665:return zm;case 35666:return Bm;case 35674:return km;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t0}}function n0(i,t){i.uniform1fv(this.addr,t)}function i0(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function s0(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function r0(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function a0(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o0(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l0(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function c0(i,t){i.uniform1iv(this.addr,t)}function h0(i,t){i.uniform2iv(this.addr,t)}function u0(i,t){i.uniform3iv(this.addr,t)}function f0(i,t){i.uniform4iv(this.addr,t)}function d0(i,t){i.uniform1uiv(this.addr,t)}function p0(i,t){i.uniform2uiv(this.addr,t)}function m0(i,t){i.uniform3uiv(this.addr,t)}function x0(i,t){i.uniform4uiv(this.addr,t)}function g0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Kh,r[a])}function v0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qh,r[a])}function _0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tu,r[a])}function y0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jh,r[a])}function b0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return y0}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e0(e.type)}},Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function M0(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bh(e,l===void 0?new Vl(o,i,t):new Gl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hl(o),Bh(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);M0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S0=37297,w0=0;function T0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vh=new ee;function A0(i){de._getMatrix(Vh,de.workingColorSpace,i);let t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T0(i.getShaderSource(t),o)}else return r}function E0(i,t){let e=A0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C0(i,t){let e;switch(t){case sh:e="Linear";break;case rh:e="Reinhard";break;case ah:e="Cineon";break;case oh:e="ACESFilmic";break;case ch:e="AgX";break;case hh:e="Neutral";break;case lh:e="Custom";break;default:Zt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new k;function R0(){de.getLuminanceCoefficients(So);let i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function I0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Hh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(L0,F0)}var U0=new Map;function F0(i,t){let e=se[t];if(e===void 0){let n=U0.get(t);if(n!==void 0)e=se[n],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(N0,O0)}function O0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function z0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function B0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function V0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:t="ENVMAP_BLENDING_MULTIPLY";break;case nh:t="ENVMAP_BLENDING_MIX";break;case ih:t="ENVMAP_BLENDING_ADD";break}return t}function G0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=z0(e),l=B0(e),h=k0(e),u=V0(e),d=G0(e),p=P0(e),x=I0(r),g=s.createProgram(),f,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rr).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(f=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?se.tonemapping_pars_fragment:"",e.toneMapping!==pi?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,E0("linearToOutputTexel",e.outputColorSpace),R0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Wl(a),a=Hh(a,e),a=Wh(a,e),o=Wl(o),o=Hh(o,e),o=Wh(o,e),a=Xh(a),o=Xh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+f+a,y=_+m+o,S=kh(s,s.VERTEX_SHADER,v),T=kh(s,s.FRAGMENT_SHADER,y);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(T)||"",X=U.trim(),L=N.trim(),O=B.trim(),F=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,T);else{let $=Gh(s,S,"vertex"),q=Gh(s,T,"fragment");ae("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+$+`
`+q)}else X!==""?Zt("WebGLProgram: Program Info Log:",X):(L===""||O==="")&&(Y=!1);Y&&(P.diagnostics={runnable:F,programLog:X,vertexShader:{log:L,prefix:f},fragmentShader:{log:O,prefix:m}})}s.deleteShader(S),s.deleteShader(T),R=new Gs(s,g),b=D0(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,S0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var W0=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=W0++,this.code=t,this.usedTimes=0}};function X0(i,t,e,n,s,r,a){let o=new Is,c=new Xl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,M,P,U,N){let B=U.fog,X=N.geometry,L=b.isMeshStandardMaterial?U.environment:null,O=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),F=O&&O.mapping===Mr?O.image.height:null,Y=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let $=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,q=$!==void 0?$.length:0,nt=0;X.morphAttributes.position!==void 0&&(nt=1),X.morphAttributes.normal!==void 0&&(nt=2),X.morphAttributes.color!==void 0&&(nt=3);let ft,gt,pt,z;if(Y){let Pt=jn[Y];ft=Pt.vertexShader,gt=Pt.fragmentShader}else ft=b.vertexShader,gt=b.fragmentShader,c.update(b),pt=c.getVertexShaderID(b),z=c.getFragmentShaderID(b);let Z=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,Rt=!!b.map,Jt=!!b.matcap,At=!!O,Ut=!!b.aoMap,D=!!b.lightMap,Vt=!!b.bumpMap,Wt=!!b.normalMap,ne=!!b.displacementMap,wt=!!b.emissiveMap,Yt=!!b.metalnessMap,St=!!b.roughnessMap,Bt=b.anisotropy>0,C=b.clearcoat>0,w=b.dispersion>0,W=b.iridescence>0,st=b.sheen>0,ot=b.transmission>0,tt=Bt&&!!b.anisotropyMap,Ot=C&&!!b.clearcoatMap,Mt=C&&!!b.clearcoatNormalMap,Ft=C&&!!b.clearcoatRoughnessMap,Dt=W&&!!b.iridescenceMap,lt=W&&!!b.iridescenceThicknessMap,dt=st&&!!b.sheenColorMap,rt=st&&!!b.sheenRoughnessMap,ct=!!b.specularMap,et=!!b.specularColorMap,yt=!!b.specularIntensityMap,I=ot&&!!b.transmissionMap,mt=ot&&!!b.thicknessMap,at=!!b.gradientMap,ut=!!b.alphaMap,Q=b.alphaTest>0,j=!!b.alphaHash,vt=!!b.extensions,Et=pi;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Et=i.toneMapping);let zt={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:gt,defines:b.defines,customVertexShaderID:pt,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Yi,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:Jt,envMap:At,envMapMode:At&&O.mapping,envMapCubeUVHeight:F,aoMap:Ut,lightMap:D,bumpMap:Vt,normalMap:Wt,displacementMap:d&&ne,emissiveMap:wt,normalMapObjectSpace:Wt&&b.normalMapType===mh,normalMapTangentSpace:Wt&&b.normalMapType===ph,metalnessMap:Yt,roughnessMap:St,anisotropy:Bt,anisotropyMap:tt,clearcoat:C,clearcoatMap:Ot,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ft,dispersion:w,iridescence:W,iridescenceMap:Dt,iridescenceThicknessMap:lt,sheen:st,sheenColorMap:dt,sheenRoughnessMap:rt,specularMap:ct,specularColorMap:et,specularIntensityMap:yt,transmission:ot,transmissionMap:I,thicknessMap:mt,gradientMap:at,opaque:b.transparent===!1&&b.blending===Xi&&b.alphaToCoverage===!1,alphaMap:ut,alphaTest:Q,alphaHash:j,combine:b.combine,mapUv:Rt&&g(b.map.channel),aoMapUv:Ut&&g(b.aoMap.channel),lightMapUv:D&&g(b.lightMap.channel),bumpMapUv:Vt&&g(b.bumpMap.channel),normalMapUv:Wt&&g(b.normalMap.channel),displacementMapUv:ne&&g(b.displacementMap.channel),emissiveMapUv:wt&&g(b.emissiveMap.channel),metalnessMapUv:Yt&&g(b.metalnessMap.channel),roughnessMapUv:St&&g(b.roughnessMap.channel),anisotropyMapUv:tt&&g(b.anisotropyMap.channel),clearcoatMapUv:Ot&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(b.sheenRoughnessMap.channel),specularMapUv:ct&&g(b.specularMap.channel),specularColorMapUv:et&&g(b.specularColorMap.channel),specularIntensityMapUv:yt&&g(b.specularIntensityMap.channel),transmissionMapUv:I&&g(b.transmissionMap.channel),thicknessMapUv:mt&&g(b.thicknessMap.channel),alphaMapUv:ut&&g(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Wt||Bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Rt||ut),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:nt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===be,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ce,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:vt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=x[b.type],P;if(M){let U=jn[M];P=Ah.clone(U.uniforms)}else P=b.uniforms;return P}function S(b,M){let P;for(let U=0,N=h.length;U<N;U++){let B=h[U];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new H0(i,M,b,r),h.push(P)),P}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function q0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,x,g,f){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:f},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=f),t++,m}function o(u,d,p,x,g,f){let m=a(u,d,p,x,g,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,d,p,x,g,f){let m=a(u,d,p,x,g,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Y0),n.length>1&&n.sort(d||Yh),s.length>1&&s.sort(d||Yh)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function J0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new fe};break;case"SpotLight":e={position:new k,direction:new k,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function $0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K0=0;function j0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q0(i){let t=new J0,e=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new me,a=new me;function o(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,x=0,g=0,f=0,m=0,_=0,v=0,y=0,S=0,T=0,E=0;l.sort(j0);for(let b=0,M=l.length;b<M;b++){let P=l[b],U=P.color,N=P.intensity,B=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],N);E++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,F=e.get(P);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=P.shadow.matrix,_++}n.directional[p]=L,p++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(U).multiplyScalar(N),L.distance=B,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[g]=L;let O=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,O.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[g]=O.matrix,P.castShadow){let F=e.get(P);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=X,y++}g++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(U).multiplyScalar(N),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=L,f++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let O=P.shadow,F=e.get(P);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[x]=F,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=P.shadow.matrix,v++}n.point[x]=L,x++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(N),L.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[m]=L,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==f||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==S||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=f,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=f,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=S,R.numLightProbes=E,n.version=K0++)}function c(l,h){let u=0,d=0,p=0,x=0,g=0,f=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),u++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),p++}else if(v.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function Jh(i){let t=new Q0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function tx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jh(i),t.set(s,[o])):r>=a.length?(o=new Jh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(i,t,e){let n=new ui,s=new Gt,r=new Gt,a=new Se,o=new va({depthPacking:dh}),c=new _a,l={},h=e.maxTextureSize,u={[oi]:Xe,[Xe]:oi,[Ce]:Ce},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:ex,fragmentShader:nx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new xe;x.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ml;let m=this.type;this.render=function(T,E,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=m!==Zn&&this.type===Zn,B=m===Zn&&this.type!==Zn;for(let X=0,L=T.length;X<L;X++){let O=T[X],F=O.shadow;if(F===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||N===!0||B===!0){let q=this.type!==Zn?{minFilter:an,magFilter:an}:{};F.map!==null&&F.map.dispose(),F.map=new En(s.x,s.y,q),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let $=F.getViewportCount();for(let q=0;q<$;q++){let nt=F.getViewport(q);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(a),F.updateMatrices(O,q),n=F.getFrustum(),y(E,R,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Zn&&_(F,R),F.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(b,M,P)};function _(T,E){let R=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,R,p,g,null)}function v(T,E,R,b){let M=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=M.uuid,N=E.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let X=B[N];X===void 0&&(X=M.clone(),B[N]=X,E.addEventListener("dispose",S)),M=X}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Zn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=R}return M}function y(T,E,R,b,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let N=t.update(T),B=T.material;if(Array.isArray(B)){let X=N.groups;for(let L=0,O=X.length;L<O;L++){let F=X[L],Y=B[F.materialIndex];if(Y&&Y.visible){let $=v(T,Y,b,M);T.onBeforeShadow(i,T,E,R,N,$,F),i.renderBufferDirect(R,null,N,$,T,F),T.onAfterShadow(i,T,E,R,N,$,F)}}}else if(B.visible){let X=v(T,B,b,M);T.onBeforeShadow(i,T,E,R,N,X,null),i.renderBufferDirect(R,null,N,X,T,null),T.onAfterShadow(i,T,E,R,N,X,null)}}let U=T.children;for(let N=0,B=U.length;N<B;N++)y(U[N],E,R,b,M)}function S(T){T.target.removeEventListener("dispose",S);for(let R in l){let b=l[R],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var sx={[Pa]:Ia,[Da]:Fa,[La]:Na,[qi]:Ua,[Ia]:Pa,[Fa]:Da,[Na]:La,[Ua]:qi};function rx(i,t){function e(){let I=!1,mt=new Se,at=null,ut=new Se(0,0,0,0);return{setMask:function(Q){at!==Q&&!I&&(i.colorMask(Q,Q,Q,Q),at=Q)},setLocked:function(Q){I=Q},setClear:function(Q,j,vt,Et,zt){zt===!0&&(Q*=Et,j*=Et,vt*=Et),mt.set(Q,j,vt,Et),ut.equals(mt)===!1&&(i.clearColor(Q,j,vt,Et),ut.copy(mt))},reset:function(){I=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,mt=!1,at=null,ut=null,Q=null;return{setReversed:function(j){if(mt!==j){let vt=t.get("EXT_clip_control");j?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),mt=j;let Et=Q;Q=null,this.setClear(Et)}},getReversed:function(){return mt},setTest:function(j){j?Z(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(j){at!==j&&!I&&(i.depthMask(j),at=j)},setFunc:function(j){if(mt&&(j=sx[j]),ut!==j){switch(j){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=j}},setLocked:function(j){I=j},setClear:function(j){Q!==j&&(mt&&(j=1-j),i.clearDepth(j),Q=j)},reset:function(){I=!1,at=null,ut=null,Q=null,mt=!1}}}function s(){let I=!1,mt=null,at=null,ut=null,Q=null,j=null,vt=null,Et=null,zt=null;return{setTest:function(Pt){I||(Pt?Z(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Pt){mt!==Pt&&!I&&(i.stencilMask(Pt),mt=Pt)},setFunc:function(Pt,jt,ve){(at!==Pt||ut!==jt||Q!==ve)&&(i.stencilFunc(Pt,jt,ve),at=Pt,ut=jt,Q=ve)},setOp:function(Pt,jt,ve){(j!==Pt||vt!==jt||Et!==ve)&&(i.stencilOp(Pt,jt,ve),j=Pt,vt=jt,Et=ve)},setLocked:function(Pt){I=Pt},setClear:function(Pt){zt!==Pt&&(i.clearStencil(Pt),zt=Pt)},reset:function(){I=!1,mt=null,at=null,ut=null,Q=null,j=null,vt=null,Et=null,zt=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,g=!1,f=null,m=null,_=null,v=null,y=null,S=null,T=null,E=new fe(0,0,0),R=0,b=!1,M=null,P=null,U=null,N=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=O>=2);let Y=null,$={},q=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),ft=new Se().fromArray(q),gt=new Se().fromArray(nt);function pt(I,mt,at,ut){let Q=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<at;vt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(mt+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return j}let z={};z[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(qi),Vt(!1),Wt(pl),Z(i.CULL_FACE),Ut(Jn);function Z(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ht(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function xt(I,mt){return u[I]!==mt?(i.bindFramebuffer(I,mt),u[I]=mt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function _t(I,mt){let at=p,ut=!1;if(I){at=d.get(mt),at===void 0&&(at=[],d.set(mt,at));let Q=I.textures;if(at.length!==Q.length||at[0]!==i.COLOR_ATTACHMENT0){for(let j=0,vt=Q.length;j<vt;j++)at[j]=i.COLOR_ATTACHMENT0+j;at.length=Q.length,ut=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ut=!0);ut&&i.drawBuffers(at)}function Rt(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let Jt={[Ai]:i.FUNC_ADD,[Bc]:i.FUNC_SUBTRACT,[kc]:i.FUNC_REVERSE_SUBTRACT};Jt[Vc]=i.MIN,Jt[Gc]=i.MAX;let At={[Hc]:i.ZERO,[Wc]:i.ONE,[Xc]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[jc]:i.CONSTANT_COLOR,[Qc]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(I,mt,at,ut,Q,j,vt,Et,zt,Pt){if(I===Jn){g===!0&&(ht(i.BLEND),g=!1);return}if(g===!1&&(Z(i.BLEND),g=!0),I!==zc){if(I!==f||Pt!==b){if((m!==Ai||y!==Ai)&&(i.blendEquation(i.FUNC_ADD),m=Ai,y=Ai),Pt)switch(I){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",I);break}else switch(I){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xl:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",I);break}_=null,v=null,S=null,T=null,E.set(0,0,0),R=0,f=I,b=Pt}return}Q=Q||mt,j=j||at,vt=vt||ut,(mt!==m||Q!==y)&&(i.blendEquationSeparate(Jt[mt],Jt[Q]),m=mt,y=Q),(at!==_||ut!==v||j!==S||vt!==T)&&(i.blendFuncSeparate(At[at],At[ut],At[j],At[vt]),_=at,v=ut,S=j,T=vt),(Et.equals(E)===!1||zt!==R)&&(i.blendColor(Et.r,Et.g,Et.b,zt),E.copy(Et),R=zt),f=I,b=!1}function D(I,mt){I.side===Ce?ht(i.CULL_FACE):Z(i.CULL_FACE);let at=I.side===Xe;mt&&(at=!at),Vt(at),I.blending===Xi&&I.transparent===!1?Ut(Jn):Ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function Wt(I){I!==Fc?(Z(i.CULL_FACE),I!==P&&(I===pl?i.cullFace(i.BACK):I===Nc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=I}function ne(I){I!==U&&(L&&i.lineWidth(I),U=I)}function wt(I,mt,at){I?(Z(i.POLYGON_OFFSET_FILL),(N!==mt||B!==at)&&(i.polygonOffset(mt,at),N=mt,B=at)):ht(i.POLYGON_OFFSET_FILL)}function Yt(I){I?Z(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function St(I){I===void 0&&(I=i.TEXTURE0+X-1),Y!==I&&(i.activeTexture(I),Y=I)}function Bt(I,mt,at){at===void 0&&(Y===null?at=i.TEXTURE0+X-1:at=Y);let ut=$[at];ut===void 0&&(ut={type:void 0,texture:void 0},$[at]=ut),(ut.type!==I||ut.texture!==mt)&&(Y!==at&&(i.activeTexture(at),Y=at),i.bindTexture(I,mt||z[I]),ut.type=I,ut.texture=mt)}function C(){let I=$[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function st(){try{i.texSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function ot(){try{i.texSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function Mt(){try{i.texStorage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Ft(){try{i.texStorage3D(...arguments)}catch(I){I("WebGLState:",I)}}function Dt(){try{i.texImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function lt(){try{i.texImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function dt(I){ft.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ft.copy(I))}function rt(I){gt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function ct(I,mt){let at=l.get(mt);at===void 0&&(at=new WeakMap,l.set(mt,at));let ut=at.get(I);ut===void 0&&(ut=i.getUniformBlockIndex(mt,I.name),at.set(I,ut))}function et(I,mt){let ut=l.get(mt).get(I);c.get(mt)!==ut&&(i.uniformBlockBinding(mt,ut,I.__bindingPointIndex),c.set(mt,ut))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,$={},u={},d=new WeakMap,p=[],x=null,g=!1,f=null,m=null,_=null,v=null,y=null,S=null,T=null,E=new fe(0,0,0),R=0,b=!1,M=null,P=null,U=null,N=null,B=null,ft.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ht,bindFramebuffer:xt,drawBuffers:_t,useProgram:Rt,setBlending:Ut,setMaterial:D,setFlipSided:Vt,setCullFace:Wt,setLineWidth:ne,setPolygonOffset:wt,setScissorTest:Yt,activeTexture:St,bindTexture:Bt,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:Dt,texImage3D:lt,updateUBOMapping:ct,uniformBlockBinding:et,texStorage2D:Mt,texStorage3D:Ft,texSubImage2D:st,texSubImage3D:ot,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ot,scissor:dt,viewport:rt,reset:yt}}function ax(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return p?new OffscreenCanvas(C,w):As("canvas")}function g(C,w,W){let st=1,ot=Bt(C);if((ot.width>W||ot.height>W)&&(st=W/Math.max(ot.width,ot.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let tt=Math.floor(st*ot.width),Ot=Math.floor(st*ot.height);u===void 0&&(u=x(tt,Ot));let Mt=w?x(tt,Ot):u;return Mt.width=tt,Mt.height=Ot,Mt.getContext("2d").drawImage(C,0,0,tt,Ot),Zt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Ot+")."),Mt}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function f(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,w,W,st,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=w;if(w===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),w===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let Ot=ot?ir:de.getTransfer(st);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=Ot===be?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(C,w){let W;return C?w===null||w===Kn||w===zs?W=i.DEPTH24_STENCIL8:w===Bn?W=i.DEPTH32F_STENCIL8:w===Os&&(W=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Kn||w===zs?W=i.DEPTH_COMPONENT24:w===Bn?W=i.DEPTH_COMPONENT32F:w===Os&&(W=i.DEPTH_COMPONENT16),W}function S(C,w){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==Ee?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){let w=C.target;w.removeEventListener("dispose",T),R(w),w.isVideoTexture&&h.delete(w)}function E(C){let w=C.target;w.removeEventListener("dispose",E),M(w)}function R(C){let w=n.get(C);if(w.__webglInit===void 0)return;let W=C.source,st=d.get(W);if(st){let ot=st[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(C),Object.keys(st).length===0&&d.delete(W)}n.remove(C)}function b(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let W=C.source,st=d.get(W);delete st[w.__cacheKey],a.memory.textures--}function M(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let ot=0;ot<w.__webglFramebuffer[st].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[st][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)i.deleteFramebuffer(w.__webglFramebuffer[st]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=C.textures;for(let st=0,ot=W.length;st<ot;st++){let tt=n.get(W[st]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(W[st])}n.remove(C)}let P=0;function U(){P=0}function N(){let C=P;return C>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function B(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function X(C,w){let W=n.get(C);if(C.isVideoTexture&&Yt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let st=C.image;if(st===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{z(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function L(C,w){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){z(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function O(C,w){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){z(W,C,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function F(C,w){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Y={[An]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},$={[an]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Ee]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},q={[xh]:i.NEVER,[Mh]:i.ALWAYS,[gh]:i.LESS,[El]:i.LEQUAL,[vh]:i.EQUAL,[bh]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function nt(C,w){if(w.type===Bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ee||w.magFilter===Ba||w.magFilter===Sr||w.magFilter===Rn||w.minFilter===Ee||w.minFilter===Ba||w.minFilter===Sr||w.minFilter===Rn)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==Sr&&w.minFilter!==Rn||w.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ft(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));let st=w.source,ot=d.get(st);ot===void 0&&(ot={},d.set(st,ot));let tt=B(w);if(tt!==C.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[tt].usedTimes++;let Ot=ot[C.__cacheKey];Ot!==void 0&&(ot[C.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(w)),C.__cacheKey=tt,C.__webglTexture=ot[tt].texture}return W}function gt(C,w,W){return Math.floor(Math.floor(C/W)/w)}function pt(C,w,W,st){let tt=C.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,st,w.data);else{tt.sort((lt,dt)=>lt.start-dt.start);let Ot=0;for(let lt=1;lt<tt.length;lt++){let dt=tt[Ot],rt=tt[lt],ct=dt.start+dt.count,et=gt(rt.start,w.width,4),yt=gt(dt.start,w.width,4);rt.start<=ct+1&&et===yt&&gt(rt.start+rt.count-1,w.width,4)===et?dt.count=Math.max(dt.count,rt.start+rt.count-dt.start):(++Ot,tt[Ot]=rt)}tt.length=Ot+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let lt=0,dt=tt.length;lt<dt;lt++){let rt=tt[lt],ct=Math.floor(rt.start/4),et=Math.ceil(rt.count/4),yt=ct%w.width,I=Math.floor(ct/w.width),mt=et,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,yt,I,mt,at,W,st,w.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function z(C,w,W){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let ot=ft(C,w),tt=w.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+W);let Ot=n.get(tt);if(tt.version!==Ot.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let Mt=de.getPrimaries(de.workingColorSpace),Ft=w.colorSpace===kn?null:de.getPrimaries(w.colorSpace),Dt=w.colorSpace===kn||Mt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let lt=g(w.image,!1,s.maxTextureSize);lt=St(w,lt);let dt=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),ct=v(w.internalFormat,dt,rt,w.colorSpace,w.isVideoTexture);nt(st,w);let et,yt=w.mipmaps,I=w.isVideoTexture!==!0,mt=Ot.__version===void 0||ot===!0,at=tt.dataReady,ut=S(w,lt);if(w.isDepthTexture)ct=y(w.format===Bs,w.type),mt&&(I?e.texStorage2D(i.TEXTURE_2D,1,ct,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,ct,lt.width,lt.height,0,dt,rt,null));else if(w.isDataTexture)if(yt.length>0){I&&mt&&e.texStorage2D(i.TEXTURE_2D,ut,ct,yt[0].width,yt[0].height);for(let Q=0,j=yt.length;Q<j;Q++)et=yt[Q],I?at&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,et.width,et.height,dt,rt,et.data):e.texImage2D(i.TEXTURE_2D,Q,ct,et.width,et.height,0,dt,rt,et.data);w.generateMipmaps=!1}else I?(mt&&e.texStorage2D(i.TEXTURE_2D,ut,ct,lt.width,lt.height),at&&pt(w,lt,dt,rt)):e.texImage2D(i.TEXTURE_2D,0,ct,lt.width,lt.height,0,dt,rt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){I&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ct,yt[0].width,yt[0].height,lt.depth);for(let Q=0,j=yt.length;Q<j;Q++)if(et=yt[Q],w.format!==en)if(dt!==null)if(I){if(at)if(w.layerUpdates.size>0){let vt=Fl(et.width,et.height,w.format,w.type);for(let Et of w.layerUpdates){let zt=et.data.subarray(Et*vt/et.data.BYTES_PER_ELEMENT,(Et+1)*vt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Et,et.width,et.height,1,dt,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,et.width,et.height,lt.depth,dt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ct,et.width,et.height,lt.depth,0,et.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,et.width,et.height,lt.depth,dt,rt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,ct,et.width,et.height,lt.depth,0,dt,rt,et.data)}else{I&&mt&&e.texStorage2D(i.TEXTURE_2D,ut,ct,yt[0].width,yt[0].height);for(let Q=0,j=yt.length;Q<j;Q++)et=yt[Q],w.format!==en?dt!==null?I?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,et.width,et.height,dt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,ct,et.width,et.height,0,et.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?at&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,et.width,et.height,dt,rt,et.data):e.texImage2D(i.TEXTURE_2D,Q,ct,et.width,et.height,0,dt,rt,et.data)}else if(w.isDataArrayTexture)if(I){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ct,lt.width,lt.height,lt.depth),at)if(w.layerUpdates.size>0){let Q=Fl(lt.width,lt.height,w.format,w.type);for(let j of w.layerUpdates){let vt=lt.data.subarray(j*Q/lt.data.BYTES_PER_ELEMENT,(j+1)*Q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,lt.width,lt.height,1,dt,rt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,dt,rt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,lt.width,lt.height,lt.depth,0,dt,rt,lt.data);else if(w.isData3DTexture)I?(mt&&e.texStorage3D(i.TEXTURE_3D,ut,ct,lt.width,lt.height,lt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,dt,rt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,ct,lt.width,lt.height,lt.depth,0,dt,rt,lt.data);else if(w.isFramebufferTexture){if(mt)if(I)e.texStorage2D(i.TEXTURE_2D,ut,ct,lt.width,lt.height);else{let Q=lt.width,j=lt.height;for(let vt=0;vt<ut;vt++)e.texImage2D(i.TEXTURE_2D,vt,ct,Q,j,0,dt,rt,null),Q>>=1,j>>=1}}else if(yt.length>0){if(I&&mt){let Q=Bt(yt[0]);e.texStorage2D(i.TEXTURE_2D,ut,ct,Q.width,Q.height)}for(let Q=0,j=yt.length;Q<j;Q++)et=yt[Q],I?at&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,dt,rt,et):e.texImage2D(i.TEXTURE_2D,Q,ct,dt,rt,et);w.generateMipmaps=!1}else if(I){if(mt){let Q=Bt(lt);e.texStorage2D(i.TEXTURE_2D,ut,ct,Q.width,Q.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,rt,lt)}else e.texImage2D(i.TEXTURE_2D,0,ct,dt,rt,lt);f(w)&&m(st),Ot.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Z(C,w,W){if(w.image.length!==6)return;let st=ft(C,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let tt=n.get(ot);if(ot.version!==tt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let Ot=de.getPrimaries(de.workingColorSpace),Mt=w.colorSpace===kn?null:de.getPrimaries(w.colorSpace),Ft=w.colorSpace===kn||Ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Dt&&!lt?dt[j]=g(w.image[j],!0,s.maxCubemapSize):dt[j]=lt?w.image[j].image:w.image[j],dt[j]=St(w,dt[j]);let rt=dt[0],ct=r.convert(w.format,w.colorSpace),et=r.convert(w.type),yt=v(w.internalFormat,ct,et,w.colorSpace),I=w.isVideoTexture!==!0,mt=tt.__version===void 0||st===!0,at=ot.dataReady,ut=S(w,rt);nt(i.TEXTURE_CUBE_MAP,w);let Q;if(Dt){I&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,yt,rt.width,rt.height);for(let j=0;j<6;j++){Q=dt[j].mipmaps;for(let vt=0;vt<Q.length;vt++){let Et=Q[vt];w.format!==en?ct!==null?I?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,Et.width,Et.height,ct,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,yt,Et.width,Et.height,0,Et.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,Et.width,Et.height,ct,et,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,yt,Et.width,Et.height,0,ct,et,Et.data)}}}else{if(Q=w.mipmaps,I&&mt){Q.length>0&&ut++;let j=Bt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,yt,j.width,j.height)}for(let j=0;j<6;j++)if(lt){I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,ct,et,dt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,yt,dt[j].width,dt[j].height,0,ct,et,dt[j].data);for(let vt=0;vt<Q.length;vt++){let zt=Q[vt].image[j].image;I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,zt.width,zt.height,ct,et,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,yt,zt.width,zt.height,0,ct,et,zt.data)}}else{I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ct,et,dt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,yt,ct,et,dt[j]);for(let vt=0;vt<Q.length;vt++){let Et=Q[vt];I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,ct,et,Et.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,yt,ct,et,Et.image[j])}}}f(w)&&m(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ht(C,w,W,st,ot,tt){let Ot=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),Ft=v(W.internalFormat,Ot,Mt,W.colorSpace),Dt=n.get(w),lt=n.get(W);if(lt.__renderTarget=w,!Dt.__hasExternalTextures){let dt=Math.max(1,w.width>>tt),rt=Math.max(1,w.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Ft,dt,rt,w.depth,0,Ot,Mt,null):e.texImage2D(ot,tt,Ft,dt,rt,0,Ot,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ot,lt.__webglTexture,0,ne(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ot,lt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let st=w.depthTexture,ot=st&&st.isDepthTexture?st.type:null,tt=y(w.stencilBuffer,ot),Ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=ne(w);wt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,tt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,C)}else{let st=w.textures;for(let ot=0;ot<st.length;ot++){let tt=st[ot],Ot=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),Ft=v(tt.internalFormat,Ot,Mt,tt.colorSpace),Dt=ne(w);W&&wt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Ft,w.width,w.height):wt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(w.depthTexture);st.__renderTarget=w,(!st.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let ot=st.__webglTexture,tt=ne(w);if(w.depthTexture.format===Ts)wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(w.depthTexture.format===Bs)wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Rt(C){let w=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",ot)};st.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=st}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let st=C.texture.mipmaps;st&&st.length>0?_t(w.__webglFramebuffer[0],C):_t(w.__webglFramebuffer,C)}else if(W){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),xt(w.__webglDepthbuffer[st],C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else{let st=C.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),xt(w.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,w,W){let st=n.get(C);w!==void 0&&ht(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Rt(C)}function At(C){let w=C.texture,W=n.get(C),st=n.get(w);C.addEventListener("dispose",E);let ot=C.textures,tt=C.isWebGLCubeRenderTarget===!0,Ot=ot.length>1;if(Ot||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,a.memory.textures++),tt){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let Ft=0;Ft<w.mipmaps.length;Ft++)W.__webglFramebuffer[Mt][Ft]=i.createFramebuffer()}else W.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Mt=0,Ft=ot.length;Mt<Ft;Mt++){let Dt=n.get(ot[Mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&wt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ot.length;Mt++){let Ft=ot[Mt];W.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);let Dt=r.convert(Ft.format,Ft.colorSpace),lt=r.convert(Ft.type),dt=v(Ft.internalFormat,Dt,lt,Ft.colorSpace,C.isXRRenderTarget===!0),rt=ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),nt(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)ht(W.__webglFramebuffer[Mt][Ft],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft);else ht(W.__webglFramebuffer[Mt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);f(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Mt=0,Ft=ot.length;Mt<Ft;Mt++){let Dt=ot[Mt],lt=n.get(Dt),dt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,lt.__webglTexture),nt(dt,Dt),ht(W.__webglFramebuffer,C,Dt,i.COLOR_ATTACHMENT0+Mt,dt,0),f(Dt)&&m(dt)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),nt(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)ht(W.__webglFramebuffer[Ft],C,w,i.COLOR_ATTACHMENT0,Mt,Ft);else ht(W.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,Mt,0);f(w)&&m(Mt),e.unbindTexture()}C.depthBuffer&&Rt(C)}function Ut(C){let w=C.textures;for(let W=0,st=w.length;W<st;W++){let ot=w[W];if(f(ot)){let tt=_(C),Ot=n.get(ot).__webglTexture;e.bindTexture(tt,Ot),m(tt),e.unbindTexture()}}}let D=[],Vt=[];function Wt(C){if(C.samples>0){if(wt(C)===!1){let w=C.textures,W=C.width,st=C.height,ot=i.COLOR_BUFFER_BIT,tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(C),Mt=w.length>1;if(Mt)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Ft=C.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);let lt=n.get(w[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,ot,i.NEAREST),c===!0&&(D.length=0,Vt.length=0,D.push(i.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(D.push(tt),Vt.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);let lt=n.get(w[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function wt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Yt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function St(C,w){let W=C.colorSpace,st=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Yi&&W!==kn&&(de.getTransfer(W)===be?(st!==en||ot!==$n)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",W)),w}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=Jt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=wt}function ox(i,t){function e(n,s=kn){let r,a=de.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===ts)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Al)return i.RGB;if(n===en)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Pn)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===Wa)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===wr||n===Tr||n===Ar||n===Er)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===ja)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===xo||n===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===_o||n===yo||n===bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kt({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",f=new Yl,m={},_=e.getContextAttributes(),v=null,y=null,S=[],T=[],E=new Gt,R=null,b=new Ze;b.viewport=new Se;let M=new Ze;M.viewport=new Se;let P=[b,M],U=new Ra,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=S[z];return Z===void 0&&(Z=new Ds,S[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=S[z];return Z===void 0&&(Z=new Ds,S[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=S[z];return Z===void 0&&(Z=new Ds,S[z]=Z),Z.getHandSpace()};function X(z){let Z=T.indexOf(z.inputSource);if(Z===-1)return;let ht=S[Z];ht!==void 0&&(ht.update(z.inputSource,z.frame,l||a),ht.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",O);for(let z=0;z<S.length;z++){let Z=T[z];Z!==null&&(T[z]=null,S[z].disconnect(Z))}N=null,B=null,f.reset();for(let z in m)delete m[z];t.setRenderTarget(v),p=null,d=null,u=null,s=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",L),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,xt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=_.stencil?Bs:Ts,xt=_.stencil?zs:Kn);let Rt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new En(d.textureWidth,d.textureHeight,{format:en,type:$n,depthTexture:new Ji(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new En(p.framebufferWidth,p.framebufferHeight,{format:en,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function O(z){for(let Z=0;Z<z.removed.length;Z++){let ht=z.removed[Z],xt=T.indexOf(ht);xt>=0&&(T[xt]=null,S[xt].disconnect(ht))}for(let Z=0;Z<z.added.length;Z++){let ht=z.added[Z],xt=T.indexOf(ht);if(xt===-1){for(let Rt=0;Rt<S.length;Rt++)if(Rt>=T.length){T.push(ht),xt=Rt;break}else if(T[Rt]===null){T[Rt]=ht,xt=Rt;break}if(xt===-1)break}let _t=S[xt];_t&&_t.connect(ht)}}let F=new k,Y=new k;function $(z,Z,ht){F.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(ht.matrixWorld);let xt=F.distanceTo(Y),_t=Z.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,Jt=_t[14]/(_t[10]-1),At=_t[14]/(_t[10]+1),Ut=(_t[9]+1)/_t[5],D=(_t[9]-1)/_t[5],Vt=(_t[8]-1)/_t[0],Wt=(Rt[8]+1)/Rt[0],ne=Jt*Vt,wt=Jt*Wt,Yt=xt/(-Vt+Wt),St=Yt*-Vt;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(St),z.translateZ(Yt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),_t[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Bt=Jt+Yt,C=At+Yt,w=ne-St,W=wt+(xt-St),st=Ut*At/C*Bt,ot=D*At/C*Bt;z.projectionMatrix.makePerspective(w,W,st,ot,Bt,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function q(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Z=z.near,ht=z.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(ht=f.depthFar)),U.near=M.near=b.near=Z,U.far=M.far=b.far=ht,(N!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=z.layers.mask|6,b.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let xt=z.parent,_t=U.cameras;q(U,xt);for(let Rt=0;Rt<_t.length;Rt++)q(_t[Rt],xt);_t.length===2?$(U,b,M):U.projectionMatrix.copy(b.projectionMatrix),nt(z,U,xt)};function nt(z,Z,ht){ht===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(ht.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Rs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(z){return m[z]};let ft=null;function gt(z,Z){if(h=Z.getViewerPose(l||a),x=Z,h!==null){let ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let xt=!1;ht.length!==U.cameras.length&&(U.cameras.length=0,xt=!0);for(let At=0;At<ht.length;At++){let Ut=ht[At],D=null;if(p!==null)D=p.getViewport(Ut);else{let Wt=u.getViewSubImage(d,Ut);D=Wt.viewport,At===0&&(t.setRenderTargetTextures(y,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(y))}let Vt=P[At];Vt===void 0&&(Vt=new Ze,Vt.layers.enable(At),Vt.viewport=new Se,P[At]=Vt),Vt.matrix.fromArray(Ut.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ut.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(D.x,D.y,D.width,D.height),At===0&&(U.matrix.copy(Vt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),xt===!0&&U.cameras.push(Vt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let At=u.getDepthInformation(ht[0]);At&&At.isValid&&At.texture&&f.init(At,s.renderState)}if(_t&&_t.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let At=0;At<ht.length;At++){let Ut=ht[At].camera;if(Ut){let D=m[Ut];D||(D=new mr,m[Ut]=D);let Vt=u.getCameraImage(Ut);D.sourceTexture=Vt}}}}for(let ht=0;ht<S.length;ht++){let xt=T[ht],_t=S[ht];xt!==null&&_t!==void 0&&_t.update(xt,Z,l||a)}ft&&ft(z,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let pt=new $h;pt.setAnimationLoop(gt),this.setAnimationLoop=function(z){ft=z},this.dispose=function(){}}},is=new Cn,hx=new me;function ux(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Il(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),g(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,_,v):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Xe&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Xe&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,y=_.envMapRotation;v&&(f.envMap.value=v,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),f.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(is)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,_,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=v*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(x(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",f));let S=v.program;n.updateUBOMapping(_,S);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),S=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=y.length;T<E;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,M=R.length;b<M;b++){let P=R[b];if(p(P,T,b,S)===!0){let U=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],B=0;for(let X=0;X<N.length;X++){let L=N[X],O=g(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,U+B,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,B),B+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,v,y,S){let T=_.value,E=v+"_"+y;if(S[E]===void 0)return typeof T=="number"||typeof T=="boolean"?S[E]=T:S[E]=T.clone(),!0;{let R=S[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return S[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function x(_){let v=_.uniforms,y=0,S=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,P=b.length;M<P;M++){let U=b[M],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,X=N.length;B<X;B++){let L=N[B],O=g(L),F=y%S,Y=F%O.boundary,$=F+Y;y+=Y,$!==0&&S-$<O.storage&&(y+=S-$),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=O.storage}}}let T=y%S;return T>0&&(y+=S-T),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Zt("WebGLRenderer: Unsupported uniform value type.",_),v}function f(_){let v=_.target;v.removeEventListener("dispose",f);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var dx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),mi=null;function px(){return mi===null&&(mi=new vn(dx,32,32,Wa,ts),mi.minFilter=Ee,mi.magFilter=Ee,mi.wrapS=Xn,mi.wrapT=Xn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var To=class{constructor(t={}){let{canvas:e=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Set([qa,Xa,Ha]),g=new Set([$n,Kn,Os,zs,Va,Ga]),f=new Uint32Array(4),m=new Int32Array(4),_=null,v=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1;this._outputColorSpace=xn;let R=0,b=0,M=null,P=-1,U=null,N=new Se,B=new Se,X=null,L=new fe(0),O=0,F=e.width,Y=e.height,$=1,q=null,nt=null,ft=new Se(0,0,F,Y),gt=new Se(0,0,F,Y),pt=!1,z=new ui,Z=!1,ht=!1,xt=new me,_t=new k,Rt=new Se,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ut(){return M===null?$:1}let D=n;function Vt(A,V){return e.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"181"}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let V="webgl2";if(D=Vt(V,A),D===null)throw Vt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let Wt,ne,wt,Yt,St,Bt,C,w,W,st,ot,tt,Ot,Mt,Ft,Dt,lt,dt,rt,ct,et,yt,I,mt;function at(){Wt=new Pm(D),Wt.init(),yt=new ox(D,Wt),ne=new bm(D,Wt,t,yt),wt=new rx(D,Wt),ne.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Yt=new Lm(D),St=new q0,Bt=new ax(D,Wt,wt,St,ne,yt,Yt),C=new Sm(T),w=new Rm(T),W=new Of(D),I=new _m(D,W),st=new Im(D,W,Yt,I),ot=new Fm(D,st,W,Yt),rt=new Um(D,ne,Bt),Dt=new Mm(St),tt=new X0(T,C,w,Wt,ne,I,Dt),Ot=new ux(T,St),Mt=new Z0,Ft=new tx(Wt),dt=new vm(T,C,w,wt,ot,p,c),lt=new ix(T,ot,ne),mt=new fx(D,Yt,ne,wt),ct=new ym(D,Wt,Yt),et=new Dm(D,Wt,Yt),Yt.programs=tt.programs,T.capabilities=ne,T.extensions=Wt,T.properties=St,T.renderLists=Mt,T.shadowMap=lt,T.state=wt,T.info=Yt}at();let ut=new Zl(T,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(F,Y,!1))},this.getSize=function(A){return A.set(F,Y)},this.setSize=function(A,V,J=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,Y=V,e.width=Math.floor(A*$),e.height=Math.floor(V*$),J===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(F*$,Y*$).floor()},this.setDrawingBufferSize=function(A,V,J){F=A,Y=V,$=J,e.width=Math.floor(A*J),e.height=Math.floor(V*J),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,V,J,K){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,V,J,K),wt.viewport(N.copy(ft).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,V,J,K){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,V,J,K),wt.scissor(B.copy(gt).multiplyScalar($).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){wt.setScissorTest(pt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,J=!0){let K=0;if(A){let H=!1;if(M!==null){let bt=M.texture.format;H=x.has(bt)}if(H){let bt=M.texture.type,Ct=g.has(bt),Nt=dt.getClearColor(),It=dt.getClearAlpha(),qt=Nt.r,$t=Nt.g,Ht=Nt.b;Ct?(f[0]=qt,f[1]=$t,f[2]=Ht,f[3]=It,D.clearBufferuiv(D.COLOR,0,f)):(m[0]=qt,m[1]=$t,m[2]=Ht,m[3]=It,D.clearBufferiv(D.COLOR,0,m))}else K|=D.COLOR_BUFFER_BIT}V&&(K|=D.DEPTH_BUFFER_BIT),J&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),dt.dispose(),Mt.dispose(),Ft.dispose(),St.dispose(),C.dispose(),w.dispose(),ot.dispose(),I.dispose(),mt.dispose(),tt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",G),ut.removeEventListener("sessionend",it),Lt.stop()};function Q(A){A.preventDefault(),rr("WebGLRenderer: Context Lost."),E=!0}function j(){rr("WebGLRenderer: Context Restored."),E=!1;let A=Yt.autoReset,V=lt.enabled,J=lt.autoUpdate,K=lt.needsUpdate,H=lt.type;at(),Yt.autoReset=A,lt.enabled=V,lt.autoUpdate=J,lt.needsUpdate=K,lt.type=H}function vt(A){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Et(A){let V=A.target;V.removeEventListener("dispose",Et),zt(V)}function zt(A){Pt(A),St.remove(A)}function Pt(A){let V=St.get(A).programs;V!==void 0&&(V.forEach(function(J){tt.releaseProgram(J)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,J,K,H,bt){V===null&&(V=Jt);let Ct=H.isMesh&&H.matrixWorld.determinant()<0,Nt=Dn(A,V,J,K,H);wt.setMaterial(K,Ct);let It=J.index,qt=1;if(K.wireframe===!0){if(It=st.getWireframeAttribute(J),It===void 0)return;qt=2}let $t=J.drawRange,Ht=J.attributes.position,ce=$t.start*qt,Me=($t.start+$t.count)*qt;bt!==null&&(ce=Math.max(ce,bt.start*qt),Me=Math.min(Me,(bt.start+bt.count)*qt)),It!==null?(ce=Math.max(ce,0),Me=Math.min(Me,It.count)):Ht!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,Ht.count));let De=Me-ce;if(De<0||De===1/0)return;I.setup(H,K,Nt,J,It);let Le,Te=ct;if(It!==null&&(Le=W.get(It),Te=et,Te.setIndex(Le)),H.isMesh)K.wireframe===!0?(wt.setLineWidth(K.wireframeLinewidth*Ut()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(H.isLine){let Xt=K.linewidth;Xt===void 0&&(Xt=1),wt.setLineWidth(Xt*Ut()),H.isLineSegments?Te.setMode(D.LINES):H.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else H.isPoints?Te.setMode(D.POINTS):H.isSprite&&Te.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Cs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xt=H._multiDrawStarts,Pe=H._multiDrawCounts,pe=H._multiDrawCount,fn=It?W.get(It).bytesPerElement:1,cs=St.get(K).currentProgram.getUniforms();for(let dn=0;dn<pe;dn++)cs.setValue(D,"_gl_DrawID",dn),Te.render(Xt[dn]/fn,Pe[dn])}else if(H.isInstancedMesh)Te.renderInstances(ce,De,H.count);else if(J.isInstancedBufferGeometry){let Xt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,Xt);Te.renderInstances(ce,De,Pe)}else Te.render(ce,De)};function jt(A,V,J){A.transparent===!0&&A.side===Ce&&A.forceSinglePass===!1?(A.side=Xe,A.needsUpdate=!0,Ue(A,V,J),A.side=oi,A.needsUpdate=!0,Ue(A,V,J),A.side=Ce):Ue(A,V,J)}this.compile=function(A,V,J=null){J===null&&(J=A),v=Ft.get(J),v.init(V),S.push(v),J.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),A!==J&&A.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights();let K=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let bt=H.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){let Nt=bt[Ct];jt(Nt,J,H),K.add(Nt)}else jt(bt,J,H),K.add(bt)}),v=S.pop(),K},this.compileAsync=function(A,V,J=null){let K=this.compile(A,V,J);return new Promise(H=>{function bt(){if(K.forEach(function(Ct){St.get(Ct).currentProgram.isReady()&&K.delete(Ct)}),K.size===0){H(A);return}setTimeout(bt,10)}Wt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ve=null;function ke(A){ve&&ve(A)}function G(){Lt.stop()}function it(){Lt.start()}let Lt=new $h;Lt.setAnimationLoop(ke),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(A){ve=A,ut.setAnimationLoop(A),A===null?Lt.stop():Lt.start()},ut.addEventListener("sessionstart",G),ut.addEventListener("sessionend",it),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,V,M),v=Ft.get(A,S.length),v.init(V),S.push(v),xt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z.setFromProjectionMatrix(xt,On,V.reversedDepth),ht=this.localClippingEnabled,Z=Dt.init(this.clippingPlanes,ht),_=Mt.get(A,y.length),_.init(),y.push(_),ut.enabled===!0&&ut.isPresenting===!0){let bt=T.xr.getDepthSensingMesh();bt!==null&&Qt(bt,V,-1/0,T.sortObjects)}Qt(A,V,0,T.sortObjects),_.finish(),T.sortObjects===!0&&_.sort(q,nt),At=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,At&&dt.addToRenderList(_,A),this.info.render.frame++,Z===!0&&Dt.beginShadows();let J=v.state.shadowsArray;lt.render(J,A,V),Z===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=_.opaque,H=_.transmissive;if(v.setupLights(),V.isArrayCamera){let bt=V.cameras;if(H.length>0)for(let Ct=0,Nt=bt.length;Ct<Nt;Ct++){let It=bt[Ct];oe(K,H,A,It)}At&&dt.render(A);for(let Ct=0,Nt=bt.length;Ct<Nt;Ct++){let It=bt[Ct];kt(_,A,It,It.viewport)}}else H.length>0&&oe(K,H,A,V),At&&dt.render(A),kt(_,A,V);M!==null&&b===0&&(Bt.updateMultisampleRenderTarget(M),Bt.updateRenderTargetMipmap(M)),A.isScene===!0&&A.onAfterRender(T,A,V),I.resetDefaultState(),P=-1,U=null,S.pop(),S.length>0?(v=S[S.length-1],Z===!0&&Dt.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function Qt(A,V,J,K){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||z.intersectsSprite(A)){K&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let Ct=ot.update(A),Nt=A.material;Nt.visible&&_.push(A,Ct,Nt,J,Rt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||z.intersectsObject(A))){let Ct=ot.update(A),Nt=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Rt.copy(Ct.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(Nt)){let It=Ct.groups;for(let qt=0,$t=It.length;qt<$t;qt++){let Ht=It[qt],ce=Nt[Ht.materialIndex];ce&&ce.visible&&_.push(A,Ct,ce,J,Rt.z,Ht)}}else Nt.visible&&_.push(A,Ct,Nt,J,Rt.z,null)}}let bt=A.children;for(let Ct=0,Nt=bt.length;Ct<Nt;Ct++)Qt(bt[Ct],V,J,K)}function kt(A,V,J,K){let{opaque:H,transmissive:bt,transparent:Ct}=A;v.setupLightsView(J),Z===!0&&Dt.setGlobalState(T.clippingPlanes,J),K&&wt.viewport(N.copy(K)),H.length>0&&re(H,V,J),bt.length>0&&re(bt,V,J),Ct.length>0&&re(Ct,V,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function oe(A,V,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[K.id]===void 0&&(v.state.transmissionRenderTarget[K.id]=new En(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?ts:$n,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let bt=v.state.transmissionRenderTarget[K.id],Ct=K.viewport||N;bt.setSize(Ct.z*T.transmissionResolutionScale,Ct.w*T.transmissionResolutionScale);let Nt=T.getRenderTarget(),It=T.getActiveCubeFace(),qt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(L),O=T.getClearAlpha(),O<1&&T.setClearColor(16777215,.5),T.clear(),At&&dt.render(J);let $t=T.toneMapping;T.toneMapping=pi;let Ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),Z===!0&&Dt.setGlobalState(T.clippingPlanes,K),re(A,J,K),Bt.updateMultisampleRenderTarget(bt),Bt.updateRenderTargetMipmap(bt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Me=0,De=V.length;Me<De;Me++){let Le=V[Me],{object:Te,geometry:Xt,material:Pe,group:pe}=Le;if(Pe.side===Ce&&Te.layers.test(K.layers)){let fn=Pe.side;Pe.side=Xe,Pe.needsUpdate=!0,_e(Te,J,K,Xt,Pe,pe),Pe.side=fn,Pe.needsUpdate=!0,ce=!0}}ce===!0&&(Bt.updateMultisampleRenderTarget(bt),Bt.updateRenderTargetMipmap(bt))}T.setRenderTarget(Nt,It,qt),T.setClearColor(L,O),Ht!==void 0&&(K.viewport=Ht),T.toneMapping=$t}function re(A,V,J){let K=V.isScene===!0?V.overrideMaterial:null;for(let H=0,bt=A.length;H<bt;H++){let Ct=A[H],{object:Nt,geometry:It,group:qt}=Ct,$t=Ct.material;$t.allowOverride===!0&&K!==null&&($t=K),Nt.layers.test(J.layers)&&_e(Nt,V,J,It,$t,qt)}}function _e(A,V,J,K,H,bt){A.onBeforeRender(T,V,J,K,H,bt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(T,V,J,K,A,bt),H.transparent===!0&&H.side===Ce&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,T.renderBufferDirect(J,V,K,H,A,bt),H.side=oi,H.needsUpdate=!0,T.renderBufferDirect(J,V,K,H,A,bt),H.side=Ce):T.renderBufferDirect(J,V,K,H,A,bt),A.onAfterRender(T,V,J,K,H,bt)}function Ue(A,V,J){V.isScene!==!0&&(V=Jt);let K=St.get(A),H=v.state.lights,bt=v.state.shadowsArray,Ct=H.state.version,Nt=tt.getParameters(A,H.state,bt,V,J),It=tt.getProgramCacheKey(Nt),qt=K.programs;K.environment=A.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(A.isMeshStandardMaterial?w:C).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",Et),qt=new Map,K.programs=qt);let $t=qt.get(It);if($t!==void 0){if(K.currentProgram===$t&&K.lightsStateVersion===Ct)return Ke(A,Nt),$t}else Nt.uniforms=tt.getUniforms(A),A.onBeforeCompile(Nt,T),$t=tt.acquireProgram(Nt,It),qt.set(It,$t),K.uniforms=Nt.uniforms;let Ht=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=Dt.uniform),Ke(A,Nt),K.needsLights=ls(A),K.lightsStateVersion=Ct,K.needsLights&&(Ht.ambientLightColor.value=H.state.ambient,Ht.lightProbe.value=H.state.probe,Ht.directionalLights.value=H.state.directional,Ht.directionalLightShadows.value=H.state.directionalShadow,Ht.spotLights.value=H.state.spot,Ht.spotLightShadows.value=H.state.spotShadow,Ht.rectAreaLights.value=H.state.rectArea,Ht.ltc_1.value=H.state.rectAreaLTC1,Ht.ltc_2.value=H.state.rectAreaLTC2,Ht.pointLights.value=H.state.point,Ht.pointLightShadows.value=H.state.pointShadow,Ht.hemisphereLights.value=H.state.hemi,Ht.directionalShadowMap.value=H.state.directionalShadowMap,Ht.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ht.spotShadowMap.value=H.state.spotShadowMap,Ht.spotLightMatrix.value=H.state.spotLightMatrix,Ht.spotLightMap.value=H.state.spotLightMap,Ht.pointShadowMap.value=H.state.pointShadowMap,Ht.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=$t,K.uniformsList=null,$t}function Ne(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Gs.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Ke(A,V){let J=St.get(A);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Dn(A,V,J,K,H){V.isScene!==!0&&(V=Jt),Bt.resetTextureUnits();let bt=V.fog,Ct=K.isMeshStandardMaterial?V.environment:null,Nt=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Yi,It=(K.isMeshStandardMaterial?w:C).get(K.envMap||Ct),qt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$t=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ht=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,Me=!!J.morphAttributes.color,De=pi;K.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(De=T.toneMapping);let Le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Te=Le!==void 0?Le.length:0,Xt=St.get(K),Pe=v.state.lights;if(Z===!0&&(ht===!0||A!==U)){let je=A===U&&K.id===P;Dt.setState(K,A,je)}let pe=!1;K.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Pe.state.version||Xt.outputColorSpace!==Nt||H.isBatchedMesh&&Xt.batching===!1||!H.isBatchedMesh&&Xt.batching===!0||H.isBatchedMesh&&Xt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Xt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Xt.instancing===!1||!H.isInstancedMesh&&Xt.instancing===!0||H.isSkinnedMesh&&Xt.skinning===!1||!H.isSkinnedMesh&&Xt.skinning===!0||H.isInstancedMesh&&Xt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Xt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Xt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Xt.instancingMorph===!1&&H.morphTexture!==null||Xt.envMap!==It||K.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Dt.numPlanes||Xt.numIntersection!==Dt.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==$t||Xt.morphTargets!==Ht||Xt.morphNormals!==ce||Xt.morphColors!==Me||Xt.toneMapping!==De||Xt.morphTargetsCount!==Te)&&(pe=!0):(pe=!0,Xt.__version=K.version);let fn=Xt.currentProgram;pe===!0&&(fn=Ue(K,V,H));let cs=!1,dn=!1,Ys=!1,Ie=fn.getUniforms(),sn=Xt.uniforms;if(wt.useProgram(fn.program)&&(cs=!0,dn=!0,Ys=!0),K.id!==P&&(P=K.id,dn=!0),cs||U!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ie.setValue(D,"projectionMatrix",A.projectionMatrix),Ie.setValue(D,"viewMatrix",A.matrixWorldInverse);let rn=Ie.map.cameraPosition;rn!==void 0&&rn.setValue(D,_t.setFromMatrixPosition(A.matrixWorld)),ne.logarithmicDepthBuffer&&Ie.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ie.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,dn=!0,Ys=!0)}if(H.isSkinnedMesh){Ie.setOptional(D,H,"bindMatrix"),Ie.setOptional(D,H,"bindMatrixInverse");let je=H.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ie.setValue(D,"boneTexture",je.boneTexture,Bt))}H.isBatchedMesh&&(Ie.setOptional(D,H,"batchingTexture"),Ie.setValue(D,"batchingTexture",H._matricesTexture,Bt),Ie.setOptional(D,H,"batchingIdTexture"),Ie.setValue(D,"batchingIdTexture",H._indirectTexture,Bt),Ie.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ie.setValue(D,"batchingColorTexture",H._colorsTexture,Bt));let Sn=J.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&rt.update(H,J,fn),(dn||Xt.receiveShadow!==H.receiveShadow)&&(Xt.receiveShadow=H.receiveShadow,Ie.setValue(D,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(sn.envMap.value=It,sn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=px()),dn&&(Ie.setValue(D,"toneMappingExposure",T.toneMappingExposure),Xt.needsLights&&hn(sn,Ys),bt&&K.fog===!0&&Ot.refreshFogUniforms(sn,bt),Ot.refreshMaterialUniforms(sn,K,$,Y,v.state.transmissionRenderTarget[A.id]),Gs.upload(D,Ne(Xt),sn,Bt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gs.upload(D,Ne(Xt),sn,Bt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ie.setValue(D,"center",H.center),Ie.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ie.setValue(D,"normalMatrix",H.normalMatrix),Ie.setValue(D,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let je=K.uniformsGroups;for(let rn=0,No=je.length;rn<No;rn++){let Bi=je[rn];mt.update(Bi,fn),mt.bind(Bi,fn)}}return fn}function hn(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function ls(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(A,V,J){let K=St.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),St.get(A.texture).__webglTexture=V,St.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let J=St.get(A);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0};let We=D.createFramebuffer();this.setRenderTarget=function(A,V=0,J=0){M=A,R=V,b=J;let K=!0,H=null,bt=!1,Ct=!1;if(A){let It=St.get(A);if(It.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(It.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(It.__hasExternalTextures)Bt.rebindTextures(A,St.get(A.texture).__webglTexture,St.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(It.__boundDepthTexture!==Ht){if(Ht!==null&&St.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);let $t=St.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[V])?H=$t[V][J]:H=$t[V],bt=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?H=St.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?H=$t[J]:H=$t,N.copy(A.viewport),B.copy(A.scissor),X=A.scissorTest}else N.copy(ft).multiplyScalar($).floor(),B.copy(gt).multiplyScalar($).floor(),X=pt;if(J!==0&&(H=We),wt.bindFramebuffer(D.FRAMEBUFFER,H)&&K&&wt.drawBuffers(A,H),wt.viewport(N),wt.scissor(B),wt.setScissorTest(X),bt){let It=St.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,It.__webglTexture,J)}else if(Ct){let It=V;for(let qt=0;qt<A.textures.length;qt++){let $t=St.get(A.textures[qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qt,$t.__webglTexture,J,It)}}else if(A!==null&&J!==0){let It=St.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,J)}P=-1},this.readRenderTargetPixels=function(A,V,J,K,H,bt,Ct,Nt=0){if(!(A&&A.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){wt.bindFramebuffer(D.FRAMEBUFFER,It);try{let qt=A.textures[Nt],$t=qt.format,Ht=qt.type;if(!ne.textureFormatReadable($t)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ht)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-K&&J>=0&&J<=A.height-H&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Nt),D.readPixels(V,J,K,H,yt.convert($t),yt.convert(Ht),bt))}finally{let qt=M!==null?St.get(M).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,V,J,K,H,bt,Ct,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It)if(V>=0&&V<=A.width-K&&J>=0&&J<=A.height-H){wt.bindFramebuffer(D.FRAMEBUFFER,It);let qt=A.textures[Nt],$t=qt.format,Ht=qt.type;if(!ne.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ce),D.bufferData(D.PIXEL_PACK_BUFFER,bt.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Nt),D.readPixels(V,J,K,H,yt.convert($t),yt.convert(Ht),0);let Me=M!==null?St.get(M).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Me);let De=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wh(D,De,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,bt),D.deleteBuffer(ce),D.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,J=0){let K=Math.pow(2,-J),H=Math.floor(A.image.width*K),bt=Math.floor(A.image.height*K),Ct=V!==null?V.x:0,Nt=V!==null?V.y:0;Bt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Ct,Nt,H,bt),wt.unbindTexture()};let un=D.createFramebuffer(),nn=D.createFramebuffer();this.copyTextureToTexture=function(A,V,J=null,K=null,H=0,bt=null){bt===null&&(H!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=H,H=0):bt=0);let Ct,Nt,It,qt,$t,Ht,ce,Me,De,Le=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(J!==null)Ct=J.max.x-J.min.x,Nt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,$t=J.min.y,Ht=J.isBox3?J.min.z:0;else{let Sn=Math.pow(2,-H);Ct=Math.floor(Le.width*Sn),Nt=Math.floor(Le.height*Sn),A.isDataArrayTexture?It=Le.depth:A.isData3DTexture?It=Math.floor(Le.depth*Sn):It=1,qt=0,$t=0,Ht=0}K!==null?(ce=K.x,Me=K.y,De=K.z):(ce=0,Me=0,De=0);let Te=yt.convert(V.format),Xt=yt.convert(V.type),Pe;V.isData3DTexture?(Bt.setTexture3D(V,0),Pe=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Bt.setTexture2DArray(V,0),Pe=D.TEXTURE_2D_ARRAY):(Bt.setTexture2D(V,0),Pe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let pe=D.getParameter(D.UNPACK_ROW_LENGTH),fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),cs=D.getParameter(D.UNPACK_SKIP_PIXELS),dn=D.getParameter(D.UNPACK_SKIP_ROWS),Ys=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);let Ie=A.isDataArrayTexture||A.isData3DTexture,sn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Sn=St.get(A),je=St.get(V),rn=St.get(Sn.__renderTarget),No=St.get(je.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,No.__webglFramebuffer);for(let Bi=0;Bi<It;Bi++)Ie&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(A).__webglTexture,H,Ht+Bi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(V).__webglTexture,bt,De+Bi)),D.blitFramebuffer(qt,$t,Ct,Nt,ce,Me,Ct,Nt,D.DEPTH_BUFFER_BIT,D.NEAREST);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||St.has(A)){let Sn=St.get(A),je=St.get(V);wt.bindFramebuffer(D.READ_FRAMEBUFFER,un),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,nn);for(let rn=0;rn<It;rn++)Ie?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,H,Ht+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,H),sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,bt,De+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,bt),H!==0?D.blitFramebuffer(qt,$t,Ct,Nt,ce,Me,Ct,Nt,D.COLOR_BUFFER_BIT,D.NEAREST):sn?D.copyTexSubImage3D(Pe,bt,ce,Me,De+rn,qt,$t,Ct,Nt):D.copyTexSubImage2D(Pe,bt,ce,Me,qt,$t,Ct,Nt);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else sn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Pe,bt,ce,Me,De,Ct,Nt,It,Te,Xt,Le.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,bt,ce,Me,De,Ct,Nt,It,Te,Le.data):D.texSubImage3D(Pe,bt,ce,Me,De,Ct,Nt,It,Te,Xt,Le):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,bt,ce,Me,Ct,Nt,Te,Xt,Le.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,bt,ce,Me,Le.width,Le.height,Te,Le.data):D.texSubImage2D(D.TEXTURE_2D,bt,ce,Me,Ct,Nt,Te,Xt,Le);D.pixelStorei(D.UNPACK_ROW_LENGTH,pe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,cs),D.pixelStorei(D.UNPACK_SKIP_ROWS,dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ys),bt===0&&V.generateMipmaps&&D.generateMipmap(Pe),wt.unbindTexture()},this.initRenderTarget=function(A){St.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){R=0,b=0,M=null,wt.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Ni=i=>new k(...i),Pr=i=>document.getElementById(i),Jl=[[6,"Escenario principal",[0,10,1],[6.7,10.4,52.6],[0,7.6,2],.4],[5,"Escenario B",[-134.9,8,120.2],[-101.2,8.5,133.7],[-134.9,5.9,120.2],.56],[4,"Feria y artesanos",[-54,3,410],[-23,24,455],[-57,2,396],.22],[3,"Acceso",[48.7,4,277.3],[82,8,291],[48,3.8,277],.37],[1,"Silos",[169.3,13,290],[222,29,317],[168,8,288],.53],[8,"Molino",[224.65,10,376.48],[262,23,346],[224.6,7,376.5],.44],[7,"Desde el Paran\xE1",[191,0,116],[406,111,269],[69,4,222],.13],[2,"Vista general",[-9,0,205],[56,472,233],[10,1,240],.2],[9,"Campo VIP",[8,2,18],[-13.5,8.7,33],[1.4,4.8,9],.26]];function $l(i,t){if(i===0){let a=Re.clamp((t-.65)/.62,0,1),o=Ni([46,1,258]).lerp(Ni([47,1,249]),a),c=.1+a*1.32,l=1.19-.53*a,h=(656+Math.max(0,.46-t)*1260-85*a)*(1+.17*Math.sin(Math.PI*a));return[Ni([Math.sin(c)*Math.cos(l),Math.sin(l),Math.cos(c)*Math.cos(l)]).multiplyScalar(h).add(o),o]}if(i===2){let a=Re.clamp((t-.8)/.54,0,1),o=a*1.57,c=72,l=Ni([33,1,256]);return[l.clone().add(Ni([Math.sin(o)*c,490+(1-a)*104+Math.max(0,.45-t)*980,Math.cos(o)*c])),l]}let e=Jl.find(a=>a[0]===i),n=Ni(e[4]),s=Ni(e[3]),r=Re.clamp((1.23-t)/.77,0,1);return s.lerp(n,-r*e[5]),i===3&&(s.lerp(n,-.3*r),s.x-=8.3*r,s.z+=16.4*r,n.x+=2.3*r,n.z-=4.7*r),i===6&&(s.y+=3.75*r,n.y-=1.1*r),[s,n]}function eu(i){let t=Pr("pins"),e=Jl.map(([_,v,y])=>{let S=document.createElement("button");S.className="poi",S.id="pin"+_,S.title=v,S.setAttribute("aria-label","Volar a "+v),S.innerHTML=`<i></i><svg viewBox="0 0 64 68" aria-hidden="true"><use href="#pick" stroke="none"/><use href="#i${_}" transform="translate(15.7 10.7) scale(1.36)" stroke="currentColor" stroke-width="2" fill="none"/></svg><span>${v}</span>`,S.onclick=E=>{E.detail===0&&i(_)};let T=document.createElement("b");return T.className="locator",T.setAttribute("aria-hidden","true"),t.append(S,T),{id:_,label:v,button:S,dot:T,point:Ni(y),dir:S.querySelector("i")}}),n=!1,s=0,r=!1,a=!1,o=!0,c=0,l=0,h=0,u={2:[3,16],1:[6,32],3:[-6,-20],4:[2,6],5:[-8,-20],6:[-3,-20],7:[18,-1],8:[-8,33],9:[0,39]},d={2:[-32,-80],1:[28,40],3:[10,24],4:[0,-32],5:[2,-41],6:[7,-48],7:[2,31],8:[-35,-36],9:[-32,39]};function p(_){a=_}function x(_){r!==_&&(r=_,t.classList.toggle("moving",r),r||(o=!0))}let g=new k;document.fonts.ready.then(()=>{o=!0});function f(_){s=_,Pr("zone").textContent=_>0?Jl.find(v=>v[0]===_)[1]:_===-1?"Vuelo del festival":"Costanera San Jos\xE9",Pr("region").textContent=_===0?"Encarnaci\xF3n, Paraguay":"Costanera San Jos\xE9",Pr("home").classList.toggle("back",_!==0)}function m(_,v){let y=t.clientWidth,S=t.clientHeight,T=l!==y||h!==S,E=v!==n;if(E&&(n=v,t.classList.toggle("present",v),t.inert=!v,o=!0,x(!1),c=0),!v)return;T&&(l=y,h=S,o=!0,x(!1),c=0);let R=0;for(let L of e){g.copy(L.point).project(_);let O=(.5+.5*g.x)*y,F=(.5-.5*g.y)*S,Y=g.z<=1&&g.z>=-1&&O>=0&&O<=y&&F>=0&&F<=S;Y&&L.inside&&(R=Math.max(R,Math.abs(O-L.x),Math.abs(F-L.y))),Y!==L.inside&&(o=!0),L.inside=Y,L.x=O,L.y=F}if(a||!T&&!E&&R>.42?(x(!0),c=0):r&&(c||(c=performance.now()),performance.now()-c>100&&x(!1)),r){for(let{dot:L,inside:O,x:F,y:Y}of e)L.hidden=!O,O&&(L.style.transform=`translate3d(${F.toFixed(2)}px,${Y.toFixed(2)}px,0)`);return}if(!o)return;o=!1;let b=y/S<.89,M=S<500||y<640?8:20,P=Math.max(5,document.querySelector("header").getBoundingClientRect().bottom+5),U=Math.min(Pr("info").getBoundingClientRect().top||S,document.querySelector(".transport").getBoundingClientRect().top)-8,N=[],B=e.filter(L=>L.inside);for(let L of e)L.button.hidden=!L.inside;let X=B.map(({button:L})=>[L.offsetWidth,L.offsetHeight]);for(let L=0;L<B.length;L++){let{button:O,id:F,x:Y,y:$,dir:q}=B[L],[nt,ft]=X[L],gt=ft*.5,pt=b?[6,3,4,2].includes(F)?-1:1:[4,2].includes(F)?-1:1,z=1/0,Z,[ht,xt]=(b?u:d)[F];for(let Vt of[pt,-pt]){let Wt=Vt>0?gt:nt-gt,ne=Y+ht-Wt,wt=$+xt-gt;for(let Yt=-6;Yt<=6;Yt++)for(let St=-5;St<=5;St++){let Bt=Math.round(Re.clamp(ne+St*22,M,y-nt-M)),C=Math.round(Re.clamp(wt+Yt*(ft+5),P,U-ft)),w=Math.hypot(Bt-ne,C-wt)+Math.hypot(Bt+Wt-Y,C+gt-$)*.22+(pt===Vt?0:38);w>=z||N.some(W=>Bt<W[2]+4&&Bt+nt>W[0]-4&&C<W[3]+4&&C+ft>W[1]-4)||(z=w,Z=[Bt,C,Vt,Wt])}}if(!Z){O.hidden=!0;continue}let[_t,Rt,Jt,At]=Z;N.push([_t,Rt,_t+nt,Rt+ft]),O.classList.toggle("flip",Jt<0),O.style.transform=`translate3d(${_t}px,${Rt}px,0)`;let Ut=Y-_t-At,D=$-Rt-gt;q.style.width=Math.hypot(Ut,D)+"px",q.style.transform=`translate(${At}px,${gt}px) rotate(${Math.atan2(D,Ut)}rad)`,q.style.display=Math.hypot(Ut,D)<gt?"none":"block"}}return{draw:m,set:f,gesture:p,get selected(){return s}}}var{clamp:Ws,lerp:nu}=Re,jl=Math.PI,rs=160,Kl=(i,t)=>new Di().setFromVector3(i.clone().sub(t));function mx(i){let e=Math.min(i,1-i),n=e/.32,s=(e<.32?.32*n*n*n*(1-n*.5):e-.32*.5)/(1-.32);return i>.5?1-s:s}function iu(i,t,e,n,s,r=!1,a=0){let o=Kl(i,t),c=Kl(e,n),l=Math.atan2(Math.sin(c.theta-o.theta),Math.cos(c.theta-o.theta)),h=Math.log(c.radius/o.radius),u=i.distanceTo(e),d=Ws((1.07-s)/.59,0,1),p=n.distanceTo(t),x=new k(n.z-t.z,0,t.x-n.x).normalize(),g=Math.min(43,u*.072,p*.155)*(l<0?-1:1),f=Ws(u*.24-Math.max(i.y,e.y)*.22,0,74),m=Ws(u*.3-Math.sqrt(o.radius*c.radius),0,138),_=new k,v=new k,y=new Float64Array(rs+1);function S(N,B,X){if(N<=0){B.copy(i),X.copy(t);return}if(N>=1){B.copy(e),X.copy(n);return}let L=1-N,O=Math.sin(jl*N),F=h<0?N:L,Y=Math.exp(-Math.abs(h)*F)*(1-F*F)**2,$=nu(N,h<0?1-Y:Y,Ws(Math.abs(h)*1.7,0,1));X.lerpVectors(t,n,$).addScaledVector(x,4*g*$*(1-$));let q=nu(o.phi,c.phi,N+.08*N*L*(2*N-1)),nt=o.theta+l*(N+.16*N*L*(2*N-1)),ft=o.radius*Math.exp(h*N)+m*O*O;B.setFromSphericalCoords(ft,q,nt).add(X),B.y+=f*O*O,B.y=Math.max(1.82,B.y)}let T=o.radius,E=o.phi,R=o.theta,b=t.clone();for(let N=1;N<=rs;N++){S(N/rs,_,v);let{radius:B,phi:X,theta:L}=Kl(_,v),O=Math.atan2(Math.sin(L-R),Math.cos(L-R)),F=Math.hypot(Math.log(B/T),O*(.99+.14*d),X-E,v.distanceTo(b)*(1.08+d*.3)/Math.sqrt(B*T),.05/rs);y[N]=y[N-1]+F,T=B,E=X,R=L,b.copy(v)}let M=y[rs],P=r?.001:a||Ws(1.04+M*(1.12+.11*d)+Math.min(.55,u*.001),1.18,6.6);function U(N,B,X){if(N<=0||N>=1){S(Ws(N,0,1),B,X);return}let L=M*mx(N),O=0,F=rs;for(;O+1<F;){let Y=O+F>>1;y[Y]<L?O=Y:F=Y}S((O+(L-y[O])/(y[F]-y[O]))/rs,B,X)}return{sample:U,duration:P}}function su(i,t=1){let e=t>=1?0:Math.min(.46,(1-t)*i.duration*2.8,t*i.duration),n=Math.max(.001,e+t*i.duration);function s(r,a,o){let c=n*r,l=c<e?e/jl*Math.sin(jl*c/e):e-c;i.sample(r>=1?0:t+l/i.duration,a,o)}return{sample:s,duration:n}}var Ql=[["PA1",-9.2612,249.0061,343.565,12.04,"PRINCIPAL"],["PA2",-29.8403,60.3769,276.143,8.498,"PRINCIPAL"],["PA3",80.2189,74.644,97.564,8.556,"VIP E INVITADOS"],["PA4",-56.9576,207.3894,252.676,11,"PRINCIPAL"],["BA1",-76.0787,203.5819,72.939,9.818,"CAMPO B"],["BA2",-49.1223,103.8601,83.641,8.077,"CAMPO B"],["FA1",-15.653,270.1035,163.65,12,"FERIA"],["FA2",-110.3526,393.7447,253.23,9,"FERIA"],["FA3",-92.5036,532.0634,343.65,12,"FERIA"]],xx=[[-33.1807,126.9339,258.415,9.599],[81.9493,168.7747,83.006,9.999],[-35.6929,28.4786,284.9,8.796],[74.7509,40.8802,100.573,9.594],[-28.5437,78.024,272.529,9.6],[83.0352,103.9977,93.743,10],[-43.1018,162.9682,252.676,10],[70.8496,230.9644,76.687,10],[28.0007,259.9977,343.565,10],[-41.8233,239.4009,343.565,10],[-127.4812,214.7818,343.313,8.825],[-48.8565,68.991,94.592,9.999],[-64.6112,166.2144,72.939,10],[-53.2704,127.2801,76.966,8.998],[-180.7902,168.5478,338,9],[-127.4671,52.7494,221.501,9],[-71.3029,188.0196,72.939,9],[-49.2376,260.2508,163.65,12],[-87.9059,319.2554,253.23,9],[-129.5968,457.6064,253.23,10],[-126.0882,522.2107,343.65,12],[-8.2795,493.1984,72.356,9.997],[31.5421,360.0256,73.65,8],[-41.1672,547.1238,343.65,11],[-106.8039,381.9681,253.23,8],[38.0824,285.8677,163.65,8],[-105.4577,528.2631,343.65,9],[2.8111,407.8726,343.65,7.2]],tc=[["PT1",30.4515,-64.2599,123.515,4.357,"PERSONAL"],["PT2",-42.108,-24,222.13,5.963,"ARTISTAS"],["PT3",60.6469,-8,112.32,6.486,"CARGA"],["BT1",-169.2971,89.9692,222.004,8.048,"ARTISTAS"],["FT1",23.689,281.6452,163.65,10,"V\xD3LEY"]],gx=[[-16,68,90],[68,175,270],[-112.4558,208.0305,152],[-99.2547,398.7726,73.65],[22.6755,366.8037,253.65]],vx=[[71,122,270,12],[-40,190,90,12],[62,210,270,12],[-139.7711,191.2415,152,8],[-78.7398,76.4583,332,8],[-21.0407,313.3351,253.65,12],[-90.9761,374.1056,73.65,12],[-27.163,518.9258,253.65,12],[58,29,270,4],[-20,94,90,4],[-70.9528,140.625,242,4],[-68.1742,296.3812,73.65,4],[-124.7566,489.2528,73.65,4]],_x=[[42,23,0,9.6],[-21,110,90,9.6],[74,144,86,9.6],[-27,146,287,9.6],[-29,180,288,9.6],[70,190,80,9.6],[-40,219,288,9.6],[19,239,344,9.6],[55,246,74,9.6],[-124.761,199.2225,163,9.6],[-69.2644,126.7993,76,9.6],[-67.6405,61.9737,92,9.6],[-154.6563,142.5544,62,9.6],[40.3589,313.6313,253.65,5.6],[33.0398,338.5799,253.65,5.6],[-70.3166,274.9098,73.65,5.6],[-79.3247,305.6157,73.65,5.6],[-90.3034,343.0386,73.65,5.6],[-111.4353,411.8735,73.65,5.6],[-119.0359,437.7817,73.65,5.6],[-129.7331,474.2449,73.65,5.6],[-138.1782,503.0317,73.65,5.6],[-6.1022,472.9971,253.65,5.05]],yx=[[48.7381,277.293,73.771,7.355,4.138,0,1,6],[-143.8727,219.7863,253.384,6.485,3.363,2,3,7],[-88.561,279.2191,343.357,6.955,4.045,2,3,8],[-42.2121,43.8738,190.362,6.591,3.55,4,5,9]],bx=[["FERIA","ENTRADA  /  FA1"],["PRINCIPAL","ENTRADA  /  PA1"],["CAMPO B","ENLACE  /  BR1"],["FERIA","ENLACE  /  FR2"],["PRINCIPAL","ENTRADA  /  PA2"],["CAMPO B","ENTRADA  /  BA2"],["COSTANERA","GENERAL CABA\xD1AS"],["GRAL. CABA\xD1AS","RETORNO  /  J2"],["ANTEQUERA","RETORNO  /  J3"],["ANTEQUERA","RETORNO  /  J4"]],Gn="#101014",xi="#f9f1e4",Qn="#ed2b1e",Co="#ffc050",ru="#00855d",Mx=i=>{let t=document.createElement("canvas"),e=i?.75:1;t.width=2048*e,t.height=1024*e;let n=t.getContext("2d",{alpha:!1}),s=new Map,r=new pr(t);r.anisotropy=i?2:4;let a=document.querySelector("img.brand");n.scale(e,e);function o(x,g,f,m,_){n.fillStyle=_,n.fillRect(x,g,f,m)}function c(x,g,f,m,_,v,y){n.save(),n.translate(g,f),o(-5,-5,m+10,_+10,v),n.beginPath(),n.rect(0,0,m,_),n.clip(),y();let S=n.createLinearGradient(0,0,0,_);S.addColorStop(0,"rgba(255,240,215,.09)"),S.addColorStop(.35,"rgba(255,255,255,0)"),S.addColorStop(1,"rgba(0,5,22,.16)"),n.fillStyle=S,n.fillRect(0,0,m,_),n.restore(),s.set(x,[g/2048,1-(f+_)/1024,(g+m)/2048,1-f/1024])}function l(x,g,f,m,_,v=xi,y=0){n.save(),n.translate(g,f),n.transform(1,0,y,1,0,0),n.fillStyle=v,n.font="700 "+m+"px Archivo,Arial,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(x,0,1,_),n.restore()}function h(x,g,f,m){n.save(),n.translate(x,g),n.transform(m,0,.2*m,1,0,0);for(let[_,v,y]of[[0,4,Qn],[10,10,Qn],[26,10,"#861914"]])o(_,0,v,f,y);n.restore()}function u(x,g,f,m){n.save(),n.translate(x,g),n.rotate(f),n.scale(m,m),n.beginPath(),n.moveTo(-.53,-.11);for(let[_,v]of[[0,-.11],[0,-.4],[.54,0],[0,.4],[0,.11],[-.53,.11]])n.lineTo(_,v);n.closePath(),n.fillStyle=xi,n.fill(),n.restore()}function d(x,g,f){let m=f*712/1540;a?.naturalWidth?n.drawImage(a,x-f/2,g-m/2,f,m):(l("ENCARNACI\xD3N",x,g-m*.25,m*.54,f),l("ROCK",x,g+m*.25,m*.55,f))}function p(){o(0,0,2048,1024,Gn),c("city",8,8,500,260,Gn,()=>{d(250,103,372),o(0,209,500,51,Qn),l("ACCESO  /  COSTANERA",250,234,30,445),o(0,0,9,209,Qn),o(491,0,9,209,Qn)}),c("road",524,8,696,244,Gn,()=>{d(348,122,436),h(9,8,228,1),h(687,8,228,-1)}),c("wordmark",1236,8,796,160,Gn,()=>{a?.naturalWidth?(n.drawImage(a,0,0,1540,390,85,19,354,90),n.drawImage(a,0,406,1540,306,451,55,260,54)):l("ENCARNACI\xD3N ROCK",398,80,80,652),h(8,5,150,1),h(788,5,150,-1)}),c("priority",1236,184,590,60,Gn,()=>{l("SOLO EMERGENCIAS",295,28,37,480);for(let x of[28,562])o(x-14,25,28,8,Co),o(x-4,15,8,28,Co);o(0,56,590,4,Co)}),bx.forEach(([x,g],f)=>c("route"+f,8+f%5*314,282+Math.floor(f/5)*118,300,104,Gn,()=>{o(0,0,300,3,xi),o(0,70,300,34,Qn),l(x,150,38,48,270),l(g,136,87,22,231),u(276,87,-Math.PI/2,21)})),c("aid",1580,282,448,74,ru,()=>{for(let x of[37,411])o(x-21,30,42,14,xi),o(x-7,16,14,42,xi);l("PRIMEROS AUXILIOS",224,37,33,310)}),c("wc",1580,374,244,64,"#0a4573",()=>{l("BA\xD1OS",122,33,47,210),o(0,0,244,3,"#7acefe")});for(let x=0;x<Ql.length;x++){let[g,,,,,f]=Ql[x],m=["PA1","PA4","BA1","FA1"].includes(g)?"CONTROL":"INGRESO";c(g,8+x%3*584,518+Math.floor(x/3)*96,568,82,Gn,()=>{n.save(),n.transform(1,0,-.22,1,0,0),o(0,0,109,77,Qn),o(115,0,5,77,Qn),n.restore(),o(0,77,568,5,Qn),h(561,4,70,-1),l(g,50,39,39,76),l(m,309,25,42,355),l(f,309,61,22,332)})}["out","left","right",...tc.map(x=>x[0])].forEach((x,g)=>{c(x,8+g*136,814,120,130,g<3?ru:Co,()=>{if(!g)n.fillStyle=Qn,n.beginPath(),n.arc(60,32,23,0,Math.PI*2),n.fill(),o(44,28,32,8,xi),l("SOLO SALIDA",60,77,25,110),l("NO INGRESAR",60,108,18,108);else if(g<3)u(60,30,g===1?Math.PI:0,58),l("SALIDA",60,77,30,108),l("DE EMERGENCIA",60,108,17,110);else{let[f,,,,,m]=tc[g-3];l(f,60,20,22,106,Gn),l(m,60,52,27,108,Gn),l("ACCESO T\xC9CNICO",60,81,16,106,Gn),o(0,98,120,32,Gn),l("SOLO PERSONAL",60,114,15,104)}})}),["AGUA PEPSI","PEPSI","BRAHMA"].forEach((x,g)=>{c(x,1100+310*g,814,292,66,["#017bad","#073986","#c31828"][g],()=>{l(x,146,34,48,263,xi,g===2?-.17:0),o(0,0,292,2,xi),o(0,63,292,3,xi)})}),r.needsUpdate=!0}return p(),a&&!a.complete&&a.addEventListener("load",p,{once:!0}),document.fonts?.status==="loading"&&document.fonts.ready.then(p),{map:r,uv:s}};function au(i,t){let{map:e,uv:n}=Mx(t),s=[],r=[],a=[];function o(p,x,g){let f=g*Math.PI/180,m=Math.cos(f),_=Math.sin(f);return(v,y,S,T,E,R,b=1)=>{let[M,P,U,N]=n.get(v),B=s.length/3;for(let[X,L]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let O=y+X*b*E*.5;s.push(p+m*O+_*T,S+L*R*.5,x-_*O+m*T),r.push(X<0?M:U,L<0?P:N)}a.push(B,B+1,B+2,B,B+2,B+3)}}let c=[1,-1],l=o(55.5403,262.953,54.822);for(let p of c)l("city",0,7.7,p*.26,10.35,5.45,p);for(let[p,x,g,f,m,_,v,y]of yx){let S=o(p,x,g),T=y===6;for(let E of c){S("road",0,T?7.36:7.598,E*.517,T?9.015:8.43,T?2.804:3.32,E),S("priority",0,5.673,E*.565,6.76,.445,E);for(let R of c)S("route"+(E<0?y:R<0?_:v),R*f,4.63,E*.519,m-.01,1.404,E)}}for(let[p,x,g,f,m]of Ql){let _=o(x,g,f),v=1.79+(m-8)*.118;for(let y of c)_("wordmark",0,5.095+v*.5,-.807+.399*y,m+.41,v-.04,y),_(p,0,4.05,-.807+.369*y,m+1.35,1.416,y)}for(let[p,x,g,f]of xx){let m=o(p,x,g);for(let _ of c){let v=_*(f*.5+.79);m("out",v,3.003,-.637,1.46,1.602),m(_<0?"left":"right",v,3.003,-.983,1.46,1.602,-1)}}for(let[p,x,g,f,m]of tc){let _=o(x,g,f);for(let v of c)for(let y of c)_(p,v*(m*.5+.79),3.003,-.81+y*.175,1.46,1.602,y)}for(let[p,x,g]of gx)for(let f=0;f<4;f++)o(p,x,g+f*90)("aid",0,2.77,2.516,4.91,.733);for(let[p,x,g,f]of vx){let m=o(p,x,g);(f===12?["AGUA PEPSI","PEPSI","BRAHMA"]:f===8?["PEPSI","BRAHMA"]:["AGUA PEPSI"]).forEach((v,y)=>m(v,-f*.5+4*y+2,3.21,.03,3.986,.818))}for(let[p,x,g,f]of _x){let m=o(p,x,g);for(let _ of f===9.6?c:[1])for(let v of c)m("wc",0,3.1,-_*(f*.5-2.25)+v*.016,2.28,.527,v)}let h=new xe;h.setAttribute("position",new te(s,3)),h.setAttribute("uv",new te(r,2)),h.setIndex(a);let u=new Kt({uniforms:{art:{value:e}},vertexShader:`varying vec2 st;varying float d;
    void main(){
      st=uv;d=length(cameraPosition-position);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 st;varying float d;uniform sampler2D art;
    void main(){
      vec3 ink=texture2D(art,st).rgb;
      float fog=1.-exp(-pow(.00335*d,2.));
      gl_FragColor=vec4(mix(.94*ink,vec3(.063,.075,.165),fog),1.);
    }`}),d=new le(h,u);return d.name="Se\xF1al\xE9tica de Costanera, accesos y servicios",i.add(d),(p,x)=>{d.visible=x.position.y<400}}var Mn=Uint8Array,Xs=Uint16Array,Sx=Int32Array,ou=new Mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),lu=new Mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wx=new Mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cu=function(i,t){for(var e=new Xs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Sx(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},hu=cu(ou,2),uu=hu.b,Tx=hu.r;uu[28]=258,Tx[258]=28;var fu=cu(lu,0),Ax=fu.b,O_=fu.r,ic=new Xs(32768);for(ge=0;ge<32768;++ge)gi=(ge&43690)>>1|(ge&21845)<<1,gi=(gi&52428)>>2|(gi&13107)<<2,gi=(gi&61680)>>4|(gi&3855)<<4,ic[ge]=((gi&65280)>>8|(gi&255)<<8)>>1;var gi,ge,Ir=(function(i,t,e){for(var n=i.length,s=0,r=new Xs(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Xs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Xs(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[ic[u]>>c]=l}else for(o=new Xs(n),s=0;s<n;++s)i[s]&&(o[s]=ic[a[i[s]-1]++]>>15-i[s]);return o}),Dr=new Mn(288);for(ge=0;ge<144;++ge)Dr[ge]=8;var ge;for(ge=144;ge<256;++ge)Dr[ge]=9;var ge;for(ge=256;ge<280;++ge)Dr[ge]=7;var ge;for(ge=280;ge<288;++ge)Dr[ge]=8;var ge,du=new Mn(32);for(ge=0;ge<32;++ge)du[ge]=5;var ge;var Ex=Ir(Dr,9,1);var Cx=Ir(du,5,1),ec=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Hn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},nc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Rx=function(i){return(i+7)/8|0},Px=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Mn(i.subarray(t,e))};var Ix=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],bn=function(i,t,e){var n=new Error(t||Ix[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,bn),!e)throw n;return n},pu=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Mn(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new Mn(s*3));var l=function(Rt){var Jt=e.length;if(Rt>Jt){var At=new Mn(Math.max(Jt*2,Rt));At.set(e),e=At}},h=t.f||0,u=t.p||0,d=t.b||0,p=t.l,x=t.d,g=t.m,f=t.n,m=s*8;do{if(!p){h=Hn(i,u,1);var _=Hn(i,u+1,3);if(u+=3,_)if(_==1)p=Ex,x=Cx,g=9,f=5;else if(_==2){var T=Hn(i,u,31)+257,E=Hn(i,u+10,15)+4,R=T+Hn(i,u+5,31)+1;u+=14;for(var b=new Mn(R),M=new Mn(19),P=0;P<E;++P)M[wx[P]]=Hn(i,u+P*3,7);u+=E*3;for(var U=ec(M),N=(1<<U)-1,B=Ir(M,U,1),P=0;P<R;){var X=B[Hn(i,u,N)];u+=X&15;var v=X>>4;if(v<16)b[P++]=v;else{var L=0,O=0;for(v==16?(O=3+Hn(i,u,3),u+=2,L=b[P-1]):v==17?(O=3+Hn(i,u,7),u+=3):v==18&&(O=11+Hn(i,u,127),u+=7);O--;)b[P++]=L}}var F=b.subarray(0,T),Y=b.subarray(T);g=ec(F),f=ec(Y),p=Ir(F,g,1),x=Ir(Y,f,1)}else bn(1);else{var v=Rx(u)+4,y=i[v-4]|i[v-3]<<8,S=v+y;if(S>s){c&&bn(0);break}o&&l(d+y),e.set(i.subarray(v,S),d),t.b=d+=y,t.p=u=S*8,t.f=h;continue}if(u>m){c&&bn(0);break}}o&&l(d+131072);for(var $=(1<<g)-1,q=(1<<f)-1,nt=u;;nt=u){var L=p[nc(i,u)&$],ft=L>>4;if(u+=L&15,u>m){c&&bn(0);break}if(L||bn(2),ft<256)e[d++]=ft;else if(ft==256){nt=u,p=null;break}else{var gt=ft-254;if(ft>264){var P=ft-257,pt=ou[P];gt=Hn(i,u,(1<<pt)-1)+uu[P],u+=pt}var z=x[nc(i,u)&q],Z=z>>4;z||bn(3),u+=z&15;var Y=Ax[Z];if(Z>3){var pt=lu[Z];Y+=nc(i,u)&(1<<pt)-1,u+=pt}if(u>m){c&&bn(0);break}o&&l(d+131072);var ht=d+gt;if(d<Y){var xt=r-Y,_t=Math.min(Y,ht);for(xt+d<0&&bn(3);d<_t;++d)e[d]=n[xt+d]}for(;d<ht;++d)e[d]=e[d-Y]}}t.l=p,t.p=nt,t.b=d,t.f=h,p&&(h=1,t.m=g,t.d=x,t.n=f)}while(!h);return d!=e.length&&a?Px(e,0,d):e.subarray(0,d)};var Dx=new Mn(0);var Lx=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&bn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Ux=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};var Fx=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&bn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&bn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Oi(i,t){var e=Lx(i);return e+8>i.length&&bn(6,"invalid gzip data"),pu(i.subarray(e,-8),{i:2},t&&t.out||new Mn(Ux(i)),t&&t.dictionary)}function mu(i,t){return pu(i.subarray(Fx(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Nx=typeof TextDecoder<"u"&&new TextDecoder,Ox=0;try{Nx.decode(Dx,{stream:!0}),Ox=1}catch{}var rc=`
 attribute vec4 path,finish,motion;
 varying vec4 paint;
 varying vec3 world;
 vec3 place(vec3 p){
  return vec3(path.x+p.x*path.z-p.z*path.w,p.y,path.y+p.x*path.w+p.z*path.z);
 }
`,xu=new Kt({side:Ce,vertexShader:rc+`
attribute vec4 materialTint;
attribute vec2 pivot;
attribute vec4 street;
attribute float stopBounce;
varying vec4 keyLamp;
varying vec4 body;
attribute vec4 drive;
varying vec3 N;
varying float highlight,brake,enabled;
void main(){
 vec3 p=position;
 vec3 normalCar=normal;
 if(pivot.y>.1){
   mat2 roll=mat2(drive.x,drive.y,-drive.y,drive.x);
   p.xy=roll*(p.xy-pivot)+pivot;
   normalCar.xy=roll*normalCar.xy;
   if(pivot.x>0.){
    float angle=-motion.y;
    float axle=sign(p.z)*.81;
    p.xz+=vec2(-(p.z-axle),p.x-pivot.x)*angle;
    normalCar.xz+=vec2(-normalCar.z,normalCar.x)*angle;
   }
 }else p.y+=motion.x*p.x;
 keyLamp=street;
 body=vec4(p.x/2.3,motion.z,motion.w,stopBounce);

 world=place(p);
 N=vec3(path.z*normalCar.x-path.w*normalCar.z,normalCar.y,path.w*normalCar.x+path.z*normalCar.z);
 paint=materialTint;
 if(paint.a<1.5)paint.rgb=finish.rgb;
 highlight=finish.a;
 brake=drive.z;
 enabled=step(.1,drive.w);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
 varying vec4 paint,keyLamp,body;varying vec3 world,N;
 varying float highlight,brake,enabled;
 void main(){
  vec3 n=normalize(N),V=cameraPosition-world;
  float dist=length(V);V/=max(.1,dist);
  vec3 R=reflect(-V,n);
  float hit=keyLamp.w;
  vec3 L=normalize(keyLamp.xyz);
  if(body.y<1.&&body.y<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;
  vec3 warm=vec3(1.,.687,.395);
  vec3 key=warm*hit*(.14+.61*max(dot(n,L),0.));
  // Nearby headlamps illuminate the bumper and glass of the car ahead.
  key+=enabled*vec3(.24,.21,.18)*smoothstep(.1,.92,-body.x)*(1.-smoothstep(.5,1.64,world.y))*(1.-body.z);
  float edge=pow(1.-clamp(abs(dot(n,V)),0.,1.),3.);
  float sky=.5+.5*n.y;
  float hi=max(dot(L,R),0.);
  vec3 reflectance=vec3(.087,.15,.27)*(.14+sky*.72)+vec3(.22,.16,.1)*exp(-abs(R.y-.035)*10.);
  reflectance+=vec3(.45,.53,.63)*exp(-abs(R.y-.17-.05*cos(R.x*14.))*36.)*(.23+.32*edge);
  reflectance+=warm*hit*(.4*pow(hi,8.)+1.42*pow(hi,60.));
  vec3 c=paint.rgb*(vec3(.076,.11,.23)*(.4+.65*sky)+key);
  if(paint.a<1.5)c+=reflectance*(.31+.58*edge);
  else if(paint.a<2.5)c=.037+reflectance*vec3(.45,.55,.73)*(.63+edge);
  else if(paint.a>4.5)c+=enabled*(paint.g>.55?mix(vec3(1.,.82,.58),vec3(.73,.91,1.),highlight):paint.rgb*(.85+brake*2.5*step(.01,-body.x)));
  else if(paint.a>3.5)c+=paint.rgb*reflectance;
  // Diffuse red spill on the next hood and a narrow streak in its glass.
  float hood=smoothstep(.04,.75,body.x)*(1.-smoothstep(.77,1.48,world.y));
  float glass=(paint.a>1.5&&paint.a<2.5)?smoothstep(.06,.51,body.x)*max(0.,1.-abs(R.y+.09)*3.6):0.;
  c+=vec3(1.,.048,.015)*body.w*(.19*hood+.28*glass);
  c*=.32+.68*smoothstep(.05,.8,world.y);
  gl_FragColor=vec4(mix(c,vec3(.071,.082,.139),smoothstep(105.,760.,dist)*.62),1.);
 }`}),zx=new Kt({transparent:!0,depthWrite:!1,side:Ce,forceSinglePass:!0,vertexShader:rc+`varying vec2 pos,reach;attribute vec4 drive;
void main(){
 world=place(position);
 pos=position.xz;
 reach=motion.zw;
 paint=vec4(step(.1,drive.w),drive.z,finish.w,drive.w);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`varying vec2 pos,reach;varying vec4 paint;
void main(){
 float nose=mix(2.24,paint.a,paint.r);
 vec2 q=pos*vec2(.84/nose,.87);
 float shade=.84*(1.-smoothstep(.47,1.42,dot(q,q)));
 float fwd=pos.x-nose;
 float along=smoothstep(-.3,.64,fwd)*(1.-smoothstep(.35,1.45+reach.y*7.05,fwd));
 float beam=abs(abs(pos.y)-.625)/(.23+max(0.,fwd)*.168);
 float light=along*exp(-beam*beam);
 vec2 back=vec2((pos.x+nose+.23)*1.29,(abs(pos.y)-.625)*2.34);
 float tail=exp(-dot(back,back));
 vec3 head=mix(vec3(1.,.79,.53),vec3(.7,.87,1.),paint.b);
 float beamWeight=paint.r*(.43*light+(.12+paint.g*.59)*tail);
 vec3 tint=mix(vec3(1.,.032,.012),head,step(0.,pos.x));
 float a=clamp(shade+beamWeight,0.,.94);
 gl_FragColor=vec4(tint*(beamWeight/max(.001,a)),a*reach.x);
}`}),sc=new Kt({transparent:!0,blending:tn,depthWrite:!1,vertexShader:rc+`attribute vec4 drive;varying vec3 light;uniform float sprite;
void main(){
 vec3 p=position;
 p.x*=drive.w;
 p.y+=motion.x*p.x;
 world=place(p);
 vec3 dir=normalize(cameraPosition-world);
 float facing=smoothstep(-.1,.82,dot(dir.xz,path.zw)*sign(p.x));
 float head=step(0.,p.x);
 light=mix(vec3(1.,.042,.015)*(.58+drive.z*1.31),mix(vec3(1.,.73,.45),vec3(.8,.89,1.),finish.w),head)*(.16+facing)*motion.z;
 vec4 v=viewMatrix*vec4(world,1.);
 v.z+=.19;
 gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(sprite*(1.+facing*.42)/max(1.,-v.z),3.45,104.);
}`,fragmentShader:`varying vec3 light;void main(){
 vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
 gl_FragColor=vec4(light*(.18*exp(-r*3.93)+.49*exp(-r*19.)+1.69*exp(-r*122.)),1.);
}`,uniforms:{sprite:{value:2080}}});function Bx(i,t,e){let s=e<2?1:-1,r=[],a=[],o=[0],c=[],l=[];for(let x=0;x<=607;x++){let g=s>0?-244+1.5*x:666.5-1.5*x,f=(g+252)/1.5,m=f-Math.floor(f),_=(f|0)+t*e,v=0;for(let y=-3;y<=3;y++)v+=(4-Math.abs(y))*(i[_+y]*(1-m)+i[_+y+1]*m)/16;r.push(v),a.push(g),x&&o.push(o[x-1]+Math.hypot(v-r[x-1],1.5))}let h=o[607],u=o[Math.round(s>0?516/1.5:(666.5-284)/1.5)];for(let x=0;x<=607;x++){let g=Math.min(607,x+1),f=Math.max(0,x-1);c.push((r[g]-r[f])/(a[g]-a[f]))}for(let x=0;x<=607;x++){let g=Math.min(607,x+2),f=Math.max(0,x-2);l.push(2.62*(Math.atan(c[g])-Math.atan(c[f]))/(o[g]-o[f]))}let d=new Uint16Array(Math.ceil(h)+1);for(let x=0,g=0;x<d.length;x++){for(;g<606&&x>=o[g+1];)g++;d[x]=g}function p(x,g){let f=x.state,m=x.d+x.ds*g-x.dv*g*(1-g),_=m-Math.floor(m/h)*h,v=d[_|0];_>=o[v+1]&&v<606&&v++;let y=v+1,S=(_-o[v])/(o[y]-o[v]),T=1-S,E=s*1.5,R=E*c[v],b=E*c[y],M=r[y]-r[v],P=r[v]+S*(R+S*(3*M-2*R-b+S*(R+b-2*M))),U=(R+S*(2*(3*M-2*R-b)+3*S*(R+b-2*M)))/E,N=s/Math.sqrt(1+U*U),B=x.offset+.076*Math.sin(x.drift*m+x.phase);f[0]=P+B*N,f[1]=a[v]+E*S-B*N*U,f[2]=U*N,f[3]=N;let X=x.phase-m/x.radius;f[8]=Math.cos(X),f[9]=Math.sin(X),f[10]=x.brake+x.lampDelta*g,f[16]=x.pitch+x.pitchDelta*g,f[17]=Math.max(-.095,Math.min(.095,T*l[v]+S*l[y])),f[18]=Math.min(1,Math.min(_,h-_)/15)}return{sample:p,span:h,stop:u,drivers:[]}}function kx(i,t,e,n,s,r){let a=[0,1,2,3].map(h=>Bx(i,t,h));for(let h=0;h<e.length;h++){let{live:u,lane:d,type:p,state:x}=e[h];if(!u)continue;let g=r(),f=2.45+r()*1.3,m={live:u,lane:d,type:p,state:x,half:n[p],radius:s[p],phase:r()*6.28,offset:(r()-.5)*.225,gap:1.12+.66*g,headway:.65+.42*g+[.17,0,0,.14][d],accel:1.05+r()*.78,cruise:6.28+r()*2.31,drift:.063+.034*g,pause:.22+.38*g,d:0,ds:0,dv:0,v:f,brake:0,lampDelta:0,pitch:0,pitchDelta:0,acc:0,skip:!1,wait:0,foot:!1,reach:1,reachDelta:0,weight:0,next:null,newSpeed:f,nextAcc:0,beam:1,detailed:!1};a[d].drivers.push(m),e[h]=m}for(let{drivers:h,span:u}of a){let d=u;for(let g of h)d-=2*g.half+1.75;let p=0;for(let g of h)p+=g.weight=.17+r()**2*2.6;let x=r()*13;for(let g=0;g<h.length;g++){let f=h[g],m=h[(g+1)%h.length];f.d=x,f.next=m,x+=f.half+m.half+1.75+f.weight*d/p}}let o=.1;function c({drivers:h,span:u,stop:d},p){let x=(p+103)%47,g=x<7.2;for(let f of h)f.d+=f.ds,f.brake+=f.lampDelta,f.pitch+=f.pitchDelta,f.reach+=f.reachDelta;for(let f of h){let m=f.next,_=f.v,v=m.d-f.d,y=v-Math.floor(v/u)*u-f.half-m.half,S=d-f.d,T=S-Math.floor(S/u)*u-f.half;g||(f.skip=!1),g&&x<.07&&(f.skip=T<.59*_+_*_*.29+f.gap);let E=g&&!f.skip&&T>0&&T<y,R=E?T:y,b=_-(E?0:m.v),M=f.gap+Math.max(0,_*f.headway+_*b*.404),P=1+.068*Math.sin(p*.292+f.phase),U=f.cruise*P,N=_/U,B=E?0:Math.min(0,m.acc)*Math.max(0,1-y/12)*.32,X=f.accel*(1-N**4-(M/Math.max(.42,R))**2)+B,L=b>0?b*b/Math.max(.6,2*(R-.83)):0,O=f.acc-o*(L>1.3?8.7:3.15),F=Math.max(-3.85,Math.max(O,Math.min(f.acc+.32,X)));_<.065&&(R<f.gap+.12?f.wait=f.pause:f.wait=Math.max(0,f.wait-o),f.wait>0&&(F=-_/o));let Y=Math.max(0,(R-.65)/o);f.newSpeed=Math.min(Y,Math.max(0,_+o*F)),f.ds=Math.min(o*Y,.5*(_+f.newSpeed)*o),f.dv=Math.max(-f.ds,Math.min(f.ds,.5*(f.newSpeed-_)*o)),f.nextAcc=(f.newSpeed-_)/o,f.foot=_<.16||F<-.44||f.foot&&(F<-.16||_<.47&&F<.16),f.lampDelta=((f.foot?1:0)-f.brake)*(f.foot?.78:.48),f.pitchDelta=(Math.max(-.012,f.nextAcc*.0043)-f.pitch)*.31,f.reachDelta=Math.max(0,Math.min(1,(y-1)*.122))-f.reach}for(let f of h)f.v=f.newSpeed,f.acc=f.nextAcc}let l=-271;return function(u){let d=Math.floor(u*10);for(;l<d;){l++;for(let x of a)c(x,l*o)}let p=u*10-d;for(let x of a)for(let g of x.drivers)x.sample(g,p),g.beam=g.reach+g.reachDelta*p,g.next.state[19]=g.beam}}function Vx(i){let t=new Map,e=i.children.find(n=>n.geometry?.attributes.lamp)?.geometry;if(e){let{position:n,lamp:s}=e.attributes,r=new Set;for(let a=0;a<n.count;a++){let o=n.getX(a),c=n.getY(a),l=n.getZ(a);if(c<3||c>18||s.getW(a)<46)continue;let h=Math.round(o)+Math.round(l)*1e4;if(r.has(h))continue;r.add(h);let u={x:o,y:c,z:l},d=Math.floor(o/25)+Math.floor(l/25)*512;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++){let g=d+p+512*x;t.has(g)||t.set(g,[]),t.get(g).push(u)}}}return function(s){let r=t.get(Math.floor(s[0]/25)+Math.floor(s[1]/25)*512),a=0,o=.001,c=0,l=0;if(r)for(let u of r){let d=u.x-s[0],p=u.z-s[1],x=d*d+p*p;if(x>625)continue;let g=(1-x/625)**2/(1+.005*x);a+=d*g,o+=u.y*g,c+=p*g,l+=g}let h=1/(l+.001);s[12]=a*h,s[13]=o*h,s[14]=c*h,s[15]=l/(l+1.1)}}async function gu(i,t){let e=await fetch("./assets/costa.bin");if(!e.ok)throw new Error("No se carg\xF3 el tr\xE1nsito");let n=new Uint8Array(await e.arrayBuffer()),s=n[0]===31?Oi(n):n,r=new DataView(s.buffer,s.byteOffset),a=0,o=()=>(a+=4,r.getUint32(a-4,!0)),c=(O,F=Uint8Array)=>{let Y=new F(s.buffer,s.byteOffset+a,O);return a+=O*F.BYTES_PER_ELEMENT,Y},l=o(),h=o(),u=o();o();let d=c(u*4,Float32Array),p=c(h*7,Float32Array),x=c(l+h);a=a+3&-4;let g=c(o(),Uint32Array),f=[];function m(O,F,Y,$=0){let q=new Ki(new Float32Array(Y*21),21).setUsage(ks);for(let[gt,pt]of[["path",0],["finish",4],["drive",8],["street",12],["motion",16]])O.setAttribute(gt,new ci(q,4,pt));F===xu&&O.setAttribute("stopBounce",new ci(q,1,20));let nt={g:O,inst:q,k:0},ft=new le(O,F);return ft.renderOrder=$,ft.frustumCulled=!1,i.add(ft),nt.obj=ft,f.push(nt),nt}for(let O=0;O<16;O++){let F=o(),Y=o(),$=new ln,q=new Float32Array(F*3),nt=new Float32Array(F*3),ft=new Float32Array(F*4),gt=new Float32Array(F*2);for(let pt=0;pt<F;pt++,a+=18){for(let z=0;z<3;z++)q[3*pt+z]=r.getInt16(a+z*2,!0)/8e3,nt[3*pt+z]=r.getInt8(a+10+z)/125,ft[4*pt+z]=r.getUint8(a+13+z)/255;ft[4*pt+3]=r.getUint8(a+16),gt[pt*2]=r.getInt16(a+6,!0)/8e3,gt[pt*2+1]=r.getInt16(a+8,!0)/8e3}for(let[pt,z,Z]of[["position",q,3],["normal",nt,3],["materialTint",ft,4],["pivot",gt,2]])$.setAttribute(pt,new ue(z,Z));$.setIndex(new ue(c(Y,Uint16Array),1)),m($,xu,144)}let _=new ln;_.setAttribute("position",new te([-4,.08,-2.5,11,.08,-2.5,11,.08,2.5,-4,.08,2.5],3)),_.setIndex([0,1,2,0,2,3]);let v=m(_,zx,l+h,-1),y=new ln;y.setAttribute("position",new te([-1,.69,-.59,1,.65,-.59,-1,.69,.59,1,.65,.59],3));let S=m(y,sc,l,2);i.remove(S.obj),S.obj=new _n(y,sc),S.obj.renderOrder=2,S.obj.frustumCulled=!1,i.add(S.obj);let T=[2.281,2.324,2.096,2.445,2.248,2.353,1.877,2.203],E=[.331,.37,.319,.381,.344,.352,.299,.356],R=[],b=128,M=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,P;for(let O=0;O<l+h;O++){let F=O<l,Y=O%4,$=g[Math.floor(M()*g.length)],q=(O-l)*7,nt=new Float32Array(21);F?nt.set([($>>16&255)/255,($>>8&255)/255,($&255)/255],4):nt.set([p[q],-p[q+1],p[q+2],-p[q+3],Math.sqrt(p[q+4]),Math.sqrt(p[q+5]),Math.sqrt(p[q+6])]),nt[7]=M(),nt[8]=1,nt[11]=F?T[x[O]]:0,nt[18]=1,R.push({live:F,lane:Y,state:nt,type:x[O]})}let U=kx(d,u,R,T,E,M);function N(O,F){O.inst.array.set(F,O.k++*O.inst.stride)}let B=new ui,X=new me,L=new k;return function(O,F,Y,$){B.setFromProjectionMatrix(X.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),sc.uniforms.sprite.value=1.68*$;for(let q of f)q.k=0;P||(P=Vx(i)),U(O);for(let q of R){let{state:nt,live:ft,type:gt}=q;L.set(nt[0],.75,nt[1]);let pt=L.distanceToSquared(F.position);if(pt>81e4||B.planes.some(Z=>Z.distanceToPoint(L)<-11))continue;(ft||!nt[13])&&P(nt);let z=(t?31:49)*Y*(q.detailed?1.11:1);if(q.detailed=pt<z*z,ft&&(nt[20]=(.16+.84*q.next.state[10])*(1-q.beam)**2),N(f[gt+(q.detailed?8:0)],nt),pt<11e4){let Z=nt[19];ft&&(nt[19]=q.beam),N(v,nt),nt[19]=Z}ft&&N(S,nt)}for(let q of f)q.g.instanceCount=q.k,q.obj.visible=q.k>0,q.k&&(q.inst.clearUpdateRanges(),q.inst.addUpdateRange(0,q.inst.stride*q.k),q.inst.needsUpdate=!0)}}function vu(i,t){let e=["noche","ruta"].map(u=>{let d=new Audio;return d.loop=!0,d.preload="none",d.src="./assets/"+u+".m4a",d}),n=!1,s=null,r=null,a=0,o=-1,c=()=>{i.setAttribute("aria-pressed",String(n)),i.title=n?"Silenciar":"Activar sonido",i.setAttribute("aria-label",i.title)};function l(){for(let u of e)u.pause()}async function h(){try{r||(r=new(window.AudioContext||window.webkitAudioContext),s=e.map(u=>{let d=r.createMediaElementSource(u),p=r.createBiquadFilter(),x=r.createGain();return p.type="lowpass",p.Q.value=-1,x.gain.value=0,d.connect(p),p.connect(x),x.connect(r.destination),{f:p,g:x}})),await Promise.all([r.resume(),...e.map(u=>u.play())]),(!n||document.hidden)&&l()}catch{l(),n=!1,c(),t("No se pudo activar la m\xFAsica")}}return i.onclick=()=>{n=!n,c(),n?h():l()},{get state(){return n&&s?s.map(u=>+u.g.gain.value.toFixed(3)):null},visibility(u){u?l():n&&h()},update(u){if(!n||!s||r.state!=="running"||r.currentTime-o<.047)return;o=r.currentTime;let d=Math.hypot(u.x,u.z,u.y),p=Math.hypot(u.x+134.9,u.z-120.2,u.y),x=a===1?p<108&&p<d*.96?1:0:p<88&&p<d*.79?1:0,g=a===1?p:d,f=x!==a?0:Math.min(.86,1.1/(1+g*.016)),m=r.currentTime;Math.abs(s[a].g.gain.value-f)>.001&&s[a].g.gain.setTargetAtTime(f,m,.13),s[a].f.frequency.setTargetAtTime(1250+16100/(1+Math.pow(g/118,1.85)),m,.14),x!==a&&s[a].g.gain.value<.009&&(s[a].g.gain.cancelScheduledValues(m),s[a].g.gain.value=0,a=x)}}}var _u={type:"change"},oc={type:"start"},bu={type:"end"},Ro=new Ei,yu=new Tn,Gx=Math.cos(70*Re.DEG2RAD),Be=new k,cn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ac=1e-6,Po=class extends br{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new on,this._lastTargetPosition=new k,this._quat=new on().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Di,this._sphericalDelta=new Di,this._scale=1,this._panOffset=new k,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new k,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wx.bind(this),this._onPointerDown=Hx.bind(this),this._onPointerUp=Xx.bind(this),this._onContextMenu=jx.bind(this),this._onMouseWheel=Zx.bind(this),this._onKeyDown=Jx.bind(this),this._onTouchStart=$x.bind(this),this._onTouchMove=Kx.bind(this),this._onMouseDown=qx.bind(this),this._onMouseMove=Yx.bind(this),this._interceptControlDown=Qx.bind(this),this._interceptControlUp=tg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_u),this.update(),this.state=we.NONE}update(t=null){let e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Be.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ro.origin.copy(this.object.position),Ro.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ro.direction))<Gx?this.object.lookAt(this.target):(yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ro.intersectPlane(yu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ac||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ac||this._lastTargetPosition.distanceToSquared(this.target)>ac?(this.dispatchEvent(_u),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cn/60*this.autoRotateSpeed*t:cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Wx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Xx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bu),this.state=we.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function qx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case Li.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case Li.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(oc)}function Yx(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Zx(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(oc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bu))}function Jx(i){this.enabled!==!1&&this._handleKeyDown(i)}function $x(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(oc)}function Kx(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function jx(i){this.enabled!==!1&&i.preventDefault()}function Qx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var eg=`
varying vec3 wp;
varying vec2 tc;
varying vec4 paint;
attribute vec4 pigment;
#ifdef BAND
 attribute vec3 shift0,shift1,shift2,shift3,shift4,shift5,shift6;
 uniform float blend[7];
 varying vec3 normalWS;
#endif
void main(){
 vec3 p=position;
 #ifdef BAND
 p+=shift0*blend[0]+shift1*blend[1]+shift2*blend[2]+shift3*blend[3]+shift4*blend[4]+shift5*blend[5]+shift6*blend[6];
 normalWS=normal;
 #endif
 wp=p;
 paint=pigment;
 tc=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,ng=`
uniform float clock;
uniform vec4 flare;
uniform vec3 eye;
uniform sampler2D graphic;
uniform float panel;
varying vec3 wp;
varying vec2 tc;
varying vec4 paint;
#ifdef BAND
 varying vec3 normalWS;
#endif
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float wash(vec2 a){return 1./(1.+dot(a,a));}
vec3 show(vec3 point){
 #ifdef ESC_B
 float m=.5+.5*sin(clock*1.52+point.x*.47);
 return mix(vec3(.024,.45,1.),vec3(1.,.175,.034),smoothstep(.1,.9,m))*(.82+.22*sin(clock*2.45-point.x*.98));
 #else
 float s=smoothstep(-7.5,7.5,point.x);
 float k=.5+.5*sin(clock*.72+point.x*.118);
 vec3 left=mix(vec3(1.,.025,.075),vec3(.75,.038,.4),k*.49);
 vec3 right=mix(vec3(.065,.19,1.),vec3(.19,.08,1.),k);
 return mix(left,right,s)*(.8+.22*sin(2.4*clock+point.x*.85));
 #endif
}
void main(){
 vec3 p=wp,V=eye-p;
 #ifdef ESC_B
 p*=vec3(1.32,1.29,1.26);
 #endif
 float d=length(V);
 V/=max(d,.01);
 vec3 cue=show(p);
 #ifdef POSTER
  vec4 art=texture2D(graphic,tc);
  if(art.a<.36)discard;
  vec3 tex=art.rgb;
  float glow=.5+.5*sin(clock*1.8);
  if(panel==5.||panel==9.){
    tex=tex*(.91+.08*glow)+.095*cue;
    tex+=.07*vec3(.73,.89,1.)*pow(sat(sin(tc.x*6.-clock*.89)),20.);
  }else if(panel==6.||panel==7.){
    tex=tex*(.71+.045*glow)+cue*.056;
  }else if(panel==10.)tex=tex*.94+cue*.045;
  else tex*=.68;
  gl_FragColor=vec4(tex,1.);return;
 #endif
 vec3 N=normalize(cross(dFdx(p),dFdy(p))+1e-12);
 #ifdef BAND
 N=normalize(normalWS+1.e-6);
 #endif
 if(dot(V,N)<0.)N*=-1.;
 vec3 albedo=paint.rgb;
 #ifdef SKIN
 vec3 skin=texture2D(graphic,tc).rgb;
 albedo*=skin*skin;
 #endif
 float fresnel=pow(sat(1.-abs(dot(N,V))),3.);
 vec3 key=normalize(vec3(0.,10.8,9.)-p);
 vec3 side=normalize(vec3(-sign(p.x)*9.,5.,1.));
 float weight=sat(.29+N.y*.71);
 float inside=(1.-smoothstep(10.25,15.3,abs(p.x)))*(1.-smoothstep(7.,12.,abs(p.z)))*(1.-smoothstep(10.8,13.,p.y));
 float atShow=1.-smoothstep(7.,26.,length(p.xz*vec2(.79,1.)));
 vec3 light=vec3(.075,.095,.18)*(.33+.72*weight);
 float gloss=pow(sat(dot(N,normalize(key+V))),24.);
 float diff=sat(dot(N,key));
 float pulse=.5+.5*cos(clock*2.8+p.x*1.7);
 vec3 bounce=vec3(.14,.11,.17)+cue*1.24;
 vec3 glare=vec3(0.);
 float follow=wash(vec2((p.x-.34*sin(clock*.94))*.84,(p.z-4.3)*.72));
 #ifdef ESC_B
 float pair=wash(vec2((abs(p.x)-3.8)*1.12,(p.z-3.46)*1.07));
 #else
 float pair=wash(vec2((abs(p.x)-5.35)*1.09,(p.z-3.9)*.91));
 #endif
 vec3 focus=vec3(1.,.815,.62)*follow+vec3(.51,.77,1.)*pair*.77;
 vec3 spill=normalize(vec3(-p.x*.11, .65, .9));
 float rim=sat(dot(N,normalize(vec3(-.31,.55,-.84))));
 #ifndef ESC_B
 light+=vec3(1.,.64,.40)*flare.w*.33*sat(dot(N,normalize(flare.xyz-p)));
 #endif
 #ifdef BAND
 light+=vec3(1.22,.98,.83)*(.31+diff*.89)+focus*(.51+sat(dot(N,spill))*1.06);
 light+=vec3(.29,.33,.47)*weight+cue*(.22+sat(dot(side,N))*.8);
 light+=rim*(cue+.28)*1.31;
 glare+=.055*gloss+(.17+cue)*fresnel*.245+.083*rim*rim*cue;
 #else
  light+=atShow*(vec3(.64,.54,.59)*(.07+.59*diff)+bounce*(.076+.22*weight));
  light+=inside*(bounce*(.18+pulse*.24)+.45*vec3(.48,.42,.5)*diff);
  glare+=atShow*(.085*gloss+.016*fresnel+.027*cue*weight*(.3+.7*pulse));
  glare+=inside*bounce*(.014+.031*fresnel+.012*pulse);
  // Reflection from moving fixtures on the stage deck.
  if(inside>.1&&p.y>1.72&&p.y<1.88&&N.y>.8){
   float a=abs(p.x)-4.3-2.8*sin(clock*.92+p.z*.245);
   float g=wash(vec2(a*.98,(p.z-1.)*.19));
   float strip=wash(vec2(abs(p.x)-9.7,p.z*.17));
   glare+=cue*(.105*g+.044*strip)+vec3(.035,.022,.034)*wash(vec2(p.x*.36,p.z*.176));
   #ifdef ESC_B
   float shadow=1.-.86*wash((p.xz-vec2(.06,3.45))*vec2(2.3,1.52));
   shadow*=1.-.86*wash((vec2(abs(p.x),p.z)-vec2(3.79,3.22))*vec2(2.,1.5));
   shadow*=1.-.85*wash((p.xz-vec2(-7.,.2))*vec2(2.,1.5));
   #else
   float shadow=1.-.88*wash((p.xz-vec2(0.,4.35))*vec2(2.1,1.3));
   shadow*=1.-.86*wash((vec2(abs(p.x),p.z)-vec2(5.35,3.8))*vec2(2.,1.5));
   #endif
   light+=focus*.95;
   glare+=focus*.09;
   glare*=shadow;
   light*=shadow;
  }
  if(atShow<.75){
   float tungsten=smoothstep(.04,1.8,p.y)*(.5+.45*sin(p.x*.27+p.z*.91));
   light+=vec3(.25,.16,.084)*tungsten;
   light+=vec3(.08,.09,.2)*(.25+.57*weight);
  }
 #endif
 float em=paint.a;
 #ifdef ESC_B
 if(em>5.&&wp.y>7.3&&wp.y<8.3){
   albedo=mix(vec3(.09,.62,1.),vec3(1.,.2,.04),.5+.5*cos(2.29*(wp.x+.0128)+wp.z*.56-clock*1.44));
   em*=.42+.18*sin(clock*3.5+wp.x*2.8);
 }
 #endif
 vec3 color=albedo*light+glare+albedo*em*(.68+.2*pulse);
 // Compress the shoulder of bright LEDs without dimming the printed graphics.
 vec3 peak=max(color-vec3(.55),vec3(0.));
 color=min(color,vec3(.55))+.45*peak/(peak+.45);
 color*=.60+.40*smoothstep(.015,.6,p.y);
 color=sqrt(max(color,vec3(0.)));
 color=mix(color,vec3(.09,.107,.165),.49*smoothstep(53.,216.,d));
 gl_FragColor=vec4(color,1.);
}`,as=(i,t,e,n,s=!1)=>i.setAttribute(t,new ue(e,n,s));function ig(i,t,e){let n=new xe,s=t.nv,r=t.ni,a=0;function o(u,d){let p=u.BYTES_PER_ELEMENT*d,x=new u(e.buffer.slice(e.byteOffset+a,e.byteOffset+a+p));return a+=p,x}let c=new Float32Array(s*3),l=new Float32Array(s*4),h=null;if(t.artist!==void 0){let u=o(Int16Array,s*3),d=o(Uint16Array,s*2),p=o(Uint8Array,s*3),x=o(Int8Array,s*3),g=o(Int8Array,21*s),f=new Int8Array(s*3),m=new Uint16Array(s*2);for(let _=0;_<s;_++)for(let v=0;v<3;v++)c[3*_+v]=u[_+v*s]/4096,l[4*_+v]=(p[_+v*s]/255)**2,f[3*_+v]=x[_+v*s],v<2&&(m[2*_+v]=d[_+v*s]);as(n,"normal",f,3,!0),as(n,"uv",m,2,!0);for(let _=0;_<7;_++){let v=new Int8Array(3*s);for(let y=0;y<s;y++)v[y*3]=g[_*3*s+y],v[y*3+1]=g[(_*3+1)*s+y],v[y*3+2]=g[(_*3+2)*s+y];as(n,"shift"+_,v,3,!0)}n.setIndex(new ue(o(Uint16Array,r),1)),h=o(Float32Array,968)}else{let u=o(Int16Array,s*4),d=o(Int8Array,r),p=o(Int32Array,(e.length-a)/4),x=s>65535?new Uint32Array(r):new Uint16Array(r),g=0,f=0;for(let S=0;S<r;S++)f+=d[S]===-128?p[g++]:d[S],x[S]=f;n.setIndex(new ue(x,1));let m=0,_=0,v=0,y=0;for(let S=0;S<s;S++)m=m+u[S]<<16>>16,_=_+u[S+s]<<16>>16,v=v+u[S+s*2]<<16>>16,y+=u[S+s*3],c[S*3]=m/t.step+t.base[0],c[S*3+1]=_/t.step+t.base[1],c[S*3+2]=v/t.step+t.base[2],l.set(i.palette[y],S*4)}return as(n,"position",c,3),as(n,"pigment",l,4),n.computeBoundingSphere(),h&&(n.boundingSphere.radius+=1),{g:n,coeff:h}}function Mu(i,t,e,n,s,r,a){let o=new Uint8Array(s);o[0]===31&&o[1]===139&&(o=Oi(o));let c=new DataView(o.buffer,o.byteOffset).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(o.subarray(4,4+c))),h={value:new k},u=[],d=new zn;d.name=r?"Escenario B":"Escenario principal",r&&(d.position.set(-134.9,0,120.2),d.rotation.y=Re.degToRad(62)),d.updateMatrixWorld();let p=d.matrixWorld.clone().invert(),x=null,g=null;i.add(d);let f=(_={},v=null,y=0)=>new Kt({side:Ce,defines:r?{..._,ESC_B:1}:_,uniforms:{clock:e,flare:a,eye:h,graphic:{value:v},panel:{value:y},blend:{value:new Float32Array(7)}},vertexShader:eg,fragmentShader:ng,polygonOffset:!!y,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),m=f();for(let _ of l.mesh){if(_.panel!==void 0){let R=new xe,b=_.verts.flatMap(U=>[U[0],U[1],U[2]+.009]),M=_.verts.flatMap(U=>[U[3],U[4]]);as(R,"position",new Float32Array(b),3),as(R,"uv",new Float32Array(M),2),R.setIndex(_.faces);let P=new le(R,f({POSTER:1},n.get(_.tex),_.panel));P.name="Gr\xE1fica "+_.panel,d.add(P);continue}let v=4+c+_.start,{g:y,coeff:S}=ig(l,_,o.subarray(v,v+_.size)),T=m;S&&(T=f(_.tex?{BAND:1,SKIN:1}:{BAND:1},_.tex?n.get(_.tex):null),u.push({coeff:S,scale:_.scale,values:T.uniforms.blend.value}));let E=new le(y,T);E.name=_.name||(_.section?"Per\xEDmetro "+_.cell:"Escenario"),_.ranges?.length&&(x=y,g=[..._.ranges,_.ni]),S&&(u.at(-1).mesh=E),d.add(E)}return(_,v,y)=>{h.value.copy(v.position).applyMatrix4(p);let S=h.value.length(),T=S*(r?1.31:1)/(t?.82:1)/Math.max(.72,y);x&&x.setDrawRange(0,g[T<95?2:T<180?1:0]);let E=_%5*24,R=Math.floor(E),b=E-R;for(let M of u)if(M.mesh.visible=S<(t?119:159),!!M.mesh.visible)for(let P=0;P<7;P++){let U=R*8+P;M.values[P]=M.scale[P]*(M.coeff[U]+(M.coeff[U+8]-M.coeff[U])*b)}}}async function Su(i,t,e){let n=new di,s={value:0},r=[...Array.from({length:9},(p,x)=>"stage_0"+x+".webp"),"stage_canta.webp",...Array.from({length:5},(p,x)=>"bandaB_"+x+".webp")],a=new Map,o=r.map(async p=>{let x=await n.loadAsync("./assets/"+p+"?v=50");x.anisotropy=t?2:4,a.set(p,x)}),c=async p=>{let x=await fetch("./assets/"+p+".bin?v=50");if(!x.ok)throw Error("No se pudo cargar el escenario "+p);return x.arrayBuffer()},[l,h]=await Promise.all([c("stage"),c("stageB"),...o]),u=Mu(i,t,s,a,l,!1,e),d=Mu(i,t,s,a,h,!0,e);return(p,x,g=1)=>{s.value=p,u(p,x,g),d(p,x,g)}}function wu(i){let t=i.attributes.position,e=0;for(let s=0;s<t.count;s++)t.getX(s)>.16&&(e=Math.max(e,t.getY(s)));if(e<1.86)return;let n={};for(let s of["position","sway","beat","arms"]){let r=i.attributes[s],a=new k,o=0;for(let c=0;c<t.count;c++)t.getY(c)>e-.125&&t.getX(c)>.16&&(a.x+=r.getX(c),a.y+=r.getY(c),a.z+=r.getZ(c),o++);n[s]=a.divideScalar(o).toArray()}return n}var sg=[[-15,19],[11,24],[-8,31],[18,36],[-13,44],[6,49],[28,59],[-6,71],[-20,79],[39,93],[13,106],[-16,111],[31,136],[-25,158],[45,162],[6,174],[-11,207],[25,218],[-126,137],[-120,119],[-107,143],[-91,122],[-102,161],[-84,173],[-99,99],[-114,185]];function Tu(i,t,e,n,s,r,a,o){let c=[],l=[],h={position:[],sway:[],beat:[],arms:[],anchor:[],spin:[],seed:[],kind:[]},u=(v,y,S)=>c.push(v,y,S),d=o?10:16,p=o?4:6;for(let v=0;v<=p;v++)for(let y=0;y<=d;y++){let S=c.length/3;u(y/d,v/p,0),y<d&&v<p&&l.push(S,S+1,S+d+1,S+d+1,S+1,S+d+2)}for(let v=0;v<=4;v++){let y=c.length/3;u(Math.cos(v*Math.PI/2),-.21,Math.sin(v*Math.PI/2)+2),u(Math.cos(v*Math.PI/2),1,Math.sin(v*Math.PI/2)+2),v<4&&l.push(y,y+1,y+2,y+2,y+1,y+3)}let x=new ln;x.setIndex(l),x.setAttribute("cloth",new te(c,3));let g=new Set;for(let[v,[y,S]]of sg.entries()){let T=36,E=-1;for(let b=0;b<a;b++)if(n[r[b]]&&!g.has(b)){let M=b*12;if(s[M+11]>=20)continue;let P=(s[M]-y)**2+(s[M+2]-S)**2;P<T&&(T=P,E=b)}if(E<0)continue;g.add(E);let R=n[r[E]];for(let b in R)h[b].push(...R[b]);for(let[b,M]of["anchor","spin","seed"].entries()){let P=E*12+b*4;h[M].push(...s.subarray(P,P+4))}h.kind.push(v%3)}x.instanceCount=g.size;for(let[v,y]of Object.entries(h))x.setAttribute(v,new hi(new Float32Array(y),y.length/g.size));let f=document.querySelector(".brand"),m=new Ge(f);f.complete&&f.naturalWidth?m.needsUpdate=!0:f.addEventListener("load",()=>m.needsUpdate=!0,{once:!0});let _=new le(x,new Kt({uniforms:{...t,logo:{value:m}},side:Ce,defines:{BANNER:1},vertexShader:e,fragmentShader:`
   uniform sampler2D logo;
   varying vec4 flagUV;
   varying vec3 lighting;
   void main(){
    vec2 coord=flagUV.xy;
    vec3 material=vec3(.23,.24,.30);
    if(flagUV.z<.5){
     if(!gl_FrontFacing)coord.x=1.-coord.x;
     vec2 uv=(coord-.5)*vec2(1.30,1.59)+.5;
     vec4 name=texture2D(logo,clamp(uv,.0,1.));
     float ink=step(max(abs(uv.x-.5),abs(uv.y-.5)),.498)*name.a;
     vec3 red=vec3(.95,.055,.035),dark=vec3(.028,.024,.043);
     float stripe=step(.413,abs(coord.y-.5));
     material=mix(dark,red,flagUV.w>.5?1.-stripe:stripe);
     if(flagUV.w>1.5)material=coord.y>.667?red:coord.y>.333?vec3(.9,.9,.82):vec3(.065,.18,.69);
     else material=mix(material,name.rgb,ink);
    }
    gl_FragColor=vec4(material*lighting,1.);
   }`}));_.name="Banderas del p\xFAblico",_.frustumCulled=!1,i.add(_)}var Au=`
attribute vec3 cloth;
attribute float kind;
varying vec4 flagUV;
varying vec3 lighting;`,Eu=`
 float mast=step(.5,cloth.z);
 float width=1.18+.56*seed.y,height=1.34+.51*seed.z;
 float u=cloth.x;
 float phase=1.8*t+seed.y*12.;
 float gust=sin(phase+.29*sin(phase*.67));
 vec3 axis=normalize(vec3(.21*gust+.30*reach.y,1.,-.09+.09*sin(phase*1.4)));
 vec3 wind=normalize(vec3(1.,0.,-.47+.30*sin(.95*t+q)));
 vec3 crossWind=normalize(cross(wind,axis));
 float fold=8.5*u-4.35*t+q+.55*cloth.y;
 if(mast>.5){
  w+=axis*cloth.y*height+.017*vec3(cloth.x,0.,cloth.z-2.);
 }else{
  w+=axis*(height-.042-(1.-cloth.y)*width*.61-.097*u*u+.06*u*sin(fold));
  w+=wind*u*width*(.92+.05*gust)+crossWind*(.175*u*sin(fold)+.031*u*sin(fold*2.1));
 }
 flagUV=vec4(cloth.xy,mast,kind);
 vec3 wash=mix(vec3(1.,.37,.45),vec3(.36,.5,1.),.5+.5*sin(t*1.04+anchor.x*.17));
 lighting=(vec3(.38,.34,.45)+wash*(.16+.74/(1.+.00044*dot(field,field)))+vec3(.65)*burst(w))*(.81+.16*cos(fold));
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
`;var Io=`
uniform float t;
attribute vec4 anchor;
attribute vec4 spin;
attribute vec4 seed;
uniform sampler2D uStreet;
uniform vec4 uFlash;
vec3 localLight(vec3 loc){
 vec3 c=texture2D(uStreet,vec2(.5,.75)+vec2(loc.x,-loc.z)/1024.).rgb;
 // Diffuse spill from the same street and marquee lamps that light the ground.
 return c*c/(.50+c*c);
}
float burst(vec3 loc){
 vec3 v=uFlash.xyz-loc;
 return uFlash.w/(1.+.000053*dot(v,v));
}
float concertPulse(float dist,bool second){
 float rhythm=second?1.834:2.0333;
 float drift=sin(t*(.67+.39*seed.z)+6.283*seed.y);
 return rhythm*(t-.0029*dist)+.19*seed.x+.077*sin(anchor.x*.45)+.055*drift;
}
// Local groups jump for a few beats, take a break and rejoin. Time is seconds
// from the apex; the height and the flight time always match one another.
vec2 bounce(float pulse,bool second){
 float wave=sin(t*(second?.807:.9)+anchor.x*.31+anchor.z*.23);
 float strength=smoothstep(-.33,.65,.64*wave+.57*sin(t*(.48+.7*seed.z)+6.283*seed.x));
 float v=(1.26+.6*seed.y)*strength;
 float u=abs(fract(pulse+.5)-.5)*(second?.5453:.4918);
 float air=max(0.,.05097*v*v-4.905*u*u);
 float contact=smoothstep(-.039,.042,u-.10194*v);
 return vec2(air,strength*contact);
}
vec3 place(vec3 p){
 p*=vec3(spin.z,anchor.w,spin.w);
 p.xz=mat2(spin.x,-spin.y,spin.y,spin.x)*p.xz;
 return p+anchor.xyz;
}
`,lc=`
attribute vec3 sway;
attribute vec3 beat;
attribute vec3 arms;
#if defined(BANNER)
${Au}
#elif defined(PHONE)
uniform float size;
varying float level;
#else
attribute vec4 paint;
varying vec3 lightOut;
varying vec3 glintOut;
varying vec4 dye;
varying vec4 sampleInfo;
#endif

void main(){
 float q=seed.x*6.2831853;
 float sector=floor(seed.w*.25);
 float role=mod(seed.w,4.);
 bool second=sector>=3.&&sector<5.;
 bool market=(sector>=5.&&sector<7.)||sector==9.;
 vec2 offset=anchor.xz-(second?vec2(-134.861,120.235):vec2(0.));
 vec2 field=second?vec2(dot(offset,vec2(.46947,-.88295)),dot(offset,vec2(.88295,.46947))):offset;

 float up=smoothstep(.43,1.45,position.y);
 float twist=0.,nod=0.;
 vec2 reach=vec2(0.);
 vec3 p;
 if(role>2.5){
   // Walk cycles are locked to route distance. Each correction pair has a
   // fore/aft and vertical component for one shoe, packed in one float.
   float a=sin(q),b=cos(q);
   p=position+sway*a+beat*b+arms*(2.*b*b-1.);
   vec2 lift=floor(seed.yz/4096.);
   vec2 travel=seed.yz-lift*4096.;
   float sole=1.-smoothstep(.13,.56,position.y);
   float left=smoothstep(-.024,.024,position.x);
   p.z-=(mix(travel.y,travel.x,left)-2048.)*.0001*sole;
   p.y=max(.002,p.y+(mix(lift.y,lift.x,left)-1024.)*.0001*sole);
   // The drifting look is independent of stride and continuous even on a loop.
   float glance=sin(t*.85+spin.z*79.)+.34*sin(t*2.21+spin.w*41.);
   float head=smoothstep(1.32,1.56,position.y);
   twist=(.034*up+.14*head)*glance;
   nod=.029*head*sin(t*1.77+spin.z*133.);
 }else{
   bool stage=sector<5.;
   float pulse=concertPulse(length(field),second);
   float breath=sin(t*(1.04+.77*seed.z)+q);
   float swayNow=sin(t*(1.6+seed.y)+q+.7*breath);
   float beatNow=sin(6.283185*pulse+q*.69);
   float halfBeat=sin(3.141593*pulse+q);
   float activity=smoothstep(-.75,.85,sin(t*(.45+.48*seed.z)+q*2.02));
   float amount=stage?.26+.74*activity:.085+.16*activity;
   float rhythm=amount*mix(halfBeat,beatNow,seed.z*.8);
   vec2 jump=vec2(0.);
   if(role>.5&&role<1.5)jump=bounce(pulse,second);
   float rock=swayNow*.45+.41*breath+halfBeat*.39*amount;
   float bend=.16+.19*rhythm+.92*jump.y;
   // Left and right arms have separate timing and a delayed follow-through.
   float arm=.52*swayNow+.3*halfBeat+sign(position.x)*.25*beatNow;
   float phone=role>1.5?1.:0.;
   p=position+sway*rock+beat*bend+arms*arm*amount*(1.-.55*phone);
   float head=smoothstep(1.28,1.57,position.y)*(1.-smoothstep(.126,.21,abs(position.x)));
   float glance=sin(t*(.59+.32*seed.z)+2.*q);
   twist=(.065*breath+.073*rhythm)*up+head*(stage?.104:.36)*glance;
   nod=head*(stage?.076*rhythm+.03*swayNow:.053*sin(t*2.5+q)+.038*breath);
   // Keep the soles planted in compression and fold the knees, rather
   // than scaling the character along its entire height.
   float knee=smoothstep(.12,.45,position.y)*(1.-smoothstep(.46,.89,position.y));
   p.z+=jump.y*(.016*up-.042*knee)+up*.014*breath;
   p.x+=up*(.026*rock+.012*rhythm);
   p.y+=jump.x+(.017*rhythm-.028*jump.y)*smoothstep(.09,.88,position.y);
   // Shoulder pivots vary by fan and side. The handset and its glow take
   // the same transform, including when the wrist swings toward the stage.
   if(role>.5&&position.y>1.38){
    float side=sign(position.x);
    float upper=smoothstep(1.38,1.66,position.y)*smoothstep(.098,.179,abs(position.x));
    float phase=q*3.2+side*(.85+seed.y*2.5);
    float wave=sin(t*(1.34+1.03*seed.z)+phase+.35*swayNow);
    float pump=cos(6.283185*pulse+side*.45+seed.x);
    float high=.5+.5*sin(t*(.59+.39*seed.y)+phase);
    float relax=smoothstep(.14,.81,high-.22*jump.x);
    float pitch=phone>.5&&side>0.?-.11-.32*relax+.067*wave:
        -.17-(.35+.40*seed.z)*relax+.125*pump*amount+.086*wave;
    float waveSide=.075*side+.142*wave+.075*halfBeat;
    reach=upper*vec2(pitch,waveSide);
    vec3 pivot=vec3(.18*side,1.41,0.)+sway*rock+beat*bend;
    pivot.y+=jump.x+.017*rhythm-.028*jump.y;
    pivot.x+=.026*rock+.012*rhythm;
    p-=pivot;
    p.yz=mat2(cos(reach.x),sin(reach.x),-sin(reach.x),cos(reach.x))*p.yz;
    p.xy=mat2(cos(reach.y),-sin(reach.y),sin(reach.y),cos(reach.y))*p.xy;
    p+=pivot;
   }
 }
 // Keep facial and shoulder widths constant through a turn.
 mat2 yaw=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
 p.xz=yaw*p.xz;
 p.yz+=vec2(-p.z,p.y-1.435)*nod;
 vec3 w=place(p);
 #if defined(BANNER)
 ${Eu}
 #elif defined(PHONE)
 vec4 v=viewMatrix*vec4(w,1.);
 float flicker=.53+.47*sin(1.57*t+q*8.1+sin(.84*t+q));
 level=smoothstep(.2,.94,flicker)*1.33+.16+1.28*smoothstep(.946,1.,flicker);
 level*=mix(1.,.31,smoothstep(115.,430.,-v.z));
 v.z+=.044;
 gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(size/max(1.,-v.z),mix(4.8,3.2,smoothstep(118.,415.,-v.z)),48.);
 #else
 vec3 n=normal;
 if(position.y>1.38&&role>.5&&role<2.5){
   n.yz=mat2(cos(reach.x),sin(reach.x),-sin(reach.x),cos(reach.x))*n.yz;
   n.xy=mat2(cos(reach.y),-sin(reach.y),sin(reach.y),cos(reach.y))*n.xy;
 }
 n.xz=yaw*n.xz;
 n.yz+=vec2(-n.z,n.y)*nod;
 n.xz=mat2(spin.x,-spin.y,spin.y,spin.x)*n.xz;
 vec3 eye=normalize(cameraPosition-w);
 vec3 ray=normalize(vec3(-offset.x,10.,-offset.y));
 float back=max(0.,dot(n,ray));
 float top=max(0.,n.y);
 float d=length(field);
 float front=1./(1.+.00049*d*d);
 float ao=.24+.76*smoothstep(.02,1.54,position.y);
 vec3 pool=localLight(anchor.xyz);
 float flashSky=burst(anchor.xyz);
 float wash=.53+.47*sin(.13*anchor.z+.29*anchor.x+t*1.7);
 float strip=field.x-.48*field.y*sin(t*.92+sin(t*.74));
 float beam=4./(4.+strip*strip);
 float side=smoothstep(-15.,15.,field.x+9.*sin(t*1.19));
 vec3 neon=mix(vec3(1.,.088,.25),vec3(.195,.32,1.),side);
 if(second)neon=mix(vec3(.05,.68,1.),vec3(1.,.345,.06),side);
 vec3 show=neon*(.55+.45*wash)+vec3(1.,.89,.8)*beam*.91;
 float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
 float edge=clamp(.25+top*.63+back*.74,0.,1.);
 float flash=max(.0,sin(12.77*t))*.068;
 vec3 key=show*(front*(.36+1.03*back+.41*top)+.066);
 vec3 sky=vec3(.23,.227,.315)*(.69+.5*top);
 if(sector>=5.){
   vec3 ambient=market?vec3(.24,.158,.087):vec3(.033,.035,.061);
   key=(ambient+.98*pool)*(.56+.76*top+.16*abs(n.x));
   show=key;
   front=.42;
 }
 else key+=pool*(.23+.4*top);
 key+=vec3(1.,.79,.66)*flashSky*(.22+.66*top+.56*back);
 float palette=role>2.5?fract(spin.w*51.35):seed.y;
 lightOut=(key+sky)*ao*(.88+.24*palette);
 glintOut=(show*(front*(.034+edge*(.10+.36*fresnel+flash))+.033*edge)+vec3(.024,.031,.052)*(.39+top))*ao;
 vec3 tint=palette<.28?vec3(.31,.33,.41):palette<.48?vec3(.23,.50,.82):palette<.59?vec3(.23,.68,.59):palette<.78?vec3(.89,.18,.135):palette<.85?vec3(.9,.55,.22):vec3(1.,.93,.87);
 #ifdef PORTRAIT
   sampleInfo=paint;
   dye=vec4(tint,1.);
 #else
   vec3 albedo=mix(paint.rgb,tint*dot(paint.rgb,vec3(.26,.62,.12)),.86*paint.a);
   dye=vec4(albedo,1.);
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 #endif
}`,rg=`
uniform sampler2D portraits;
varying vec3 lightOut;
varying vec3 glintOut;
varying vec4 dye;
varying vec4 sampleInfo;
void main(){
 #ifdef PORTRAIT
  vec3 base=texture2D(portraits,sampleInfo.xy).rgb;
  vec3 albedo=mix(base,dye.rgb*dot(base,vec3(.26,.62,.12)),.86*sampleInfo.z);
  if(sampleInfo.w>.8){gl_FragColor=vec4(.85,.934,1.,1.);return;}
  if(sampleInfo.w>.3)albedo=vec3(.05,.055,.06);
 #else
  vec3 albedo=dye.rgb;
 #endif
 vec3 c=albedo*lightOut+glintOut;
 vec3 hot=max(vec3(0.),c-.565);
 c=min(vec3(.565),c)+.41*hot/(hot+.41);
 gl_FragColor=vec4(c,1.);
}`,ag=`
varying float level;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float g=dot(uv,uv);
 float v=exp(-g*38.)+.28*exp(-g*5.);
 gl_FragColor=vec4(.67,.82,1.,level*v);
}`;function og(i){let t=new ln;t.setAttribute("position",new te([-.31,0,0,.31,0,0,.31,1,0,-.31,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=new Kt({uniforms:i,vertexShader:Io+`
   varying vec2 uvBody;
   varying vec3 shirt;
   void main(){
    float h=position.y;
    uvBody=position.xy;
    float zone=floor(seed.w*.25);
    float kind=mod(seed.w,4.);
    float r=kind>2.5?fract(51.35*spin.w):seed.y;
    vec3 cloth=mix(vec3(.23,.245,.29),vec3(.68,.615,.57),r);
    if(r>.47&&r<.68)cloth*=vec3(.55,.77,1.13);
    if(r>.71&&r<.83)cloth*=vec3(1.,.37,.32);
    vec3 sky=vec3(.245,.25,.34);
    if(zone>=5.){
     sky+=zone==7.||zone==8.?vec3(.034,.036,.068):vec3(.23,.17,.098);
    }else{
     bool second=zone>=3.;
     vec2 rel=anchor.xz-(second?vec2(-134.861,120.235):vec2(0.));
     float left=second?dot(rel,vec2(.46947,-.88295)):rel.x;
     float side=smoothstep(-15.,15.,left+9.*sin(t*1.19));
     vec3 glow=second?mix(vec3(.05,.68,1.),vec3(1.,.345,.06),side):mix(vec3(1.,.088,.25),vec3(.195,.32,1.),side);
     sky+=glow*(.066+(.96+.4*sin(.13*anchor.z+.29*anchor.x+t*1.7))/(1.+.00049*dot(rel,rel)));
    }
    sky+=localLight(anchor.xyz)*(zone>=5.?.9:.35)+vec3(.83,.63,.48)*burst(anchor.xyz);
    shirt=cloth*sky*mix(.27,1.28,h);
    vec4 p=viewMatrix*vec4(anchor.xyz,1.);
    float lift=0.;
    if(kind==1.){
     bool stageB=zone>=3.;
     vec2 delta=anchor.xz-(stageB?vec2(-134.861,120.235):vec2(0.));
     lift=bounce(concertPulse(length(delta),stageB),stageB).x;
    }
    p.x+=(position.x*spin.z+h*.028*sin(t*2.35+seed.x*6.28));
    p.y+=h*1.75*anchor.w*abs(viewMatrix[1][1])+(h-.5)*.48*abs(viewMatrix[1][2])+lift;
    p.z+=viewMatrix[1][2]*(h*1.75*anchor.w+lift);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec2 uvBody;
   varying vec3 shirt;
   void main(){
    float h=uvBody.y;
    float w=h>.86?.12:.176+.139*h;
    if(abs(uvBody.x)>w)discard;
    gl_FragColor=vec4(shirt*mix(1.02,.65,smoothstep(.854,.965,h)),1.);
   }`});return[t,e]}function lg(i){let t=i?3:4,e=[],n=[],s=[];for(let[a,o,c,l]of[[.202,.139,.064,0],[.298,.193,1.372,0],[.117,.118,1.478,1],[.11,.122,1.695,1]])for(let h=0;h<t;h++){let u=2*Math.PI*h/t+.785;e.push(a*Math.sin(u),c,o*Math.cos(u)),n.push(...l?[.52,.36,.3,0]:[.58,.55,.55,1])}i||(e.push(0,1.734,0),n.push(.15,.12,.105,0));for(let a=0;a<t;a++){for(let o=0;o<3;o++){let c=o*t+a,l=o*t+(a+1)%t;s.push(c,l,l+t,l+t,c+t,c)}i||s.push(t*3+a,t*3+(a+1)%t,t*4)}i&&s.push(9,10,11);let r=new ln;r.setIndex(s),r.setAttribute("position",new te(e,3)),r.setAttribute("paint",new te(n,4));for(let a of["sway","beat","arms"])r.setAttribute(a,new te(new Float32Array(e.length),3));return r.computeVertexNormals(),r}async function Cu(i,t,e={value:new Se}){let[n,s]=await Promise.all([fetch("./assets/crowd.bin?v=50"),new di().loadAsync("./assets/crowd.webp?v=50")]);if(!n.ok)throw new Error("Falta el p\xFAblico de la pista");s.flipY=!1,s.colorSpace=kn;let r=new Uint8Array(await n.arrayBuffer()),a=r[0]===31&&r[1]===139?Oi(r):r,o=new DataView(a.buffer,a.byteOffset,a.byteLength),c=0,l=()=>o.getUint8(c++),h=()=>o.getInt8(c++),u=()=>(c+=2,o.getUint16(c-2,!0)),d=()=>(c+=2,o.getInt16(c-2,!0)),p=()=>(c+=4,o.getFloat32(c-4,!0)),x=new zn;x.name="Personas \xB7 ambos escenarios, feria, accesos y Costanera";let g=u(),f=u(),m=u(),_=u(),v=g-_,y=[],S=[],T=[];for(let rt=0;rt<m;rt++){let ct=u(),et=p(),yt=new Float32Array(ct*3);for(let I=0;I<ct;I++)yt[I*3]=d()/100,yt[I*3+1]=l()/1e3,yt[I*3+2]=u()/80;y.push({points:yt,n:ct,len:et})}let E=[162,163,166,167,172,178],R=rt=>[1.0625,1.03,1.18][(E[rt]-162)%3],b=new Float32Array(g*12),M=new Uint8Array(g),P=new Uint32Array(f),U=[],N={sway:[],beat:[],arms:[]},B=[],X=rt=>rt<12?0:rt<20?1:rt<24?2:3;for(let rt=0;rt<g;++rt){let ct=rt*12,et=M[rt]=l(),yt=d()/100,I=l()/1e3,mt=u()/80,at=d()*1e-4,ut=l()/220,Q=l()/220,j=l()/220,vt=u(),Et=l();if(P[et]++,et>=24){let zt=y[p()];S.push({route:zt,cycles:zt.len/(j*R(et-24)),start:p(),speed:p(),amp:p(),phase:p(),freq:p()})}b.set([yt,I,mt,Q,Math.cos(at),Math.sin(at),ut,j,vt%256/256,(vt>>8)/256,vt*79%367/367,Et*4+X(et)],ct)}if(S.length!==_)throw Error("Conteo de peatones incorrecto");let L={value:0},O={t:L,portraits:{value:s},uFlash:e,uStreet:{value:null}},F=rt=>new Kt({uniforms:O,defines:rt?{PORTRAIT:1}:{},vertexShader:Io+lc,fragmentShader:rg}),Y=F(!0),$=F(!1),q=[],nt=[],ft=[];function gt(rt,ct){let et=ct.attributes.position.array,yt=ct.attributes.sway.array,I=ct.attributes.beat.array,mt=ct.attributes.arms.array,at=new Float32Array(257*4),ut=R(rt-24),Q=.103+(E[rt-24]-162)*.618033989;for(let j=0;j<2;j++){let vt=0,Et=0,zt=0,Pt=[];for(let jt=0;jt<et.length;jt+=3)et[jt+1]<.145&&et[jt]*(j===0?1:-1)>.012&&(vt-=yt[jt+2],Et-=I[jt+2],zt-=mt[jt+2],Pt.push(jt+1));for(let jt=0;jt<256;jt++){let ve=2*Math.PI*jt/256,ke=Math.sin(ve),G=Math.cos(ve),it=2*G*G-1,Lt=(jt/256+Q+.5*j)%1,Qt=ut*(.276-Lt+Re.smoothstep(Lt,.552,1)),kt=(vt*ke+Et*G+zt*it)/Math.max(1,Pt.length),oe=1;for(let _e of Pt)oe=Math.min(oe,et[_e]+yt[_e]*ke+I[_e]*G+mt[_e]*it);let re=Math.sin(Math.PI*Math.max(0,Lt-.552)/.448);at[jt*4+j]=Re.clamp(Qt-kt,-.13,.13),at[jt*4+j+2]=Re.clamp(.003+.063*re*re-oe,-.055,.055)}}at.set(at.subarray(0,4),256*4),T[rt]=at}function pt(rt,ct,et){let yt=rt[ct]+et*(rt[ct+4]-rt[ct]),I=rt[ct+2]+et*(rt[ct+6]-rt[ct+2]);return(1024+Math.round(I*1e4))*4096+2048+Math.round(yt*1e4)}function z(rt,ct,et){let yt=new Ki(new Float32Array(ct*12),12);yt.setUsage(ks),["anchor","spin","seed"].forEach((mt,at)=>rt.setAttribute(mt,new ci(yt,4,at*4)));let I=new le(rt,et);I.frustumCulled=!1,I.visible=!1,x.add(I),q.push({g:rt,mesh:I,buf:yt,n:0})}for(let rt=0;rt<f;rt++)for(let ct=0;ct<4;++ct){let et=u(),yt=u(),I=new ln,mt=(Q,j,vt)=>{let Et=new Float32Array(et*j);for(let zt=0;zt<Et.length;++zt)Et[zt]=vt(zt);return I.setAttribute(Q,new ue(Et,j)),Et},at=mt("position",3,()=>d()/12e3);for(let Q of["normal","sway","beat","arms"])mt(Q,3,()=>h()/(Q==="normal"?125:370));if(ct===0&&rt>=24&&gt(rt,I),ct===0&&X(rt)===1&&(ft[rt]=wu(I)),ct===0){let Q=new Float32Array(et*4);for(let Pt=0;Pt<et;Pt++)Q[4*Pt]=u()/65535,Q[4*Pt+1]=u()/65535;let j=0,vt=0,Et=0,zt=0;for(let Pt=0;Pt<et;Pt++)Q[4*Pt+2]=l()/255,Q[4*Pt+3]=l()/200,Q[4*Pt+3]>.8&&(vt+=at[Pt*3],Et+=at[Pt*3+1],zt+=at[Pt*3+2],j++);if(j){let Pt={};for(let jt of["sway","beat","arms"]){let ve=I.getAttribute(jt).array,ke=[0,0,0];for(let G=0;G<et;G++)if(Q[4*G+3]>.8)for(let it=0;it<3;it++)ke[it]+=ve[G*3+it]/j;Pt[jt]=ke}nt[rt]={center:[vt/j,Et/j+.048,zt/j-.014],motion:Pt}}I.setAttribute("paint",new ue(Q,4))}else mt("paint",4,()=>l()/255);let ut=new Uint16Array(yt);for(let Q=0;Q<yt;Q++)ut[Q]=u();I.setIndex(new ue(ut,1)),z(I,P[rt],ct===0?Y:$)}if(c!==a.byteLength)throw new Error("Longitud inesperada en el p\xFAblico");Tu(x,O,Io+lc,ft,b,M,v,t),z(lg(t),g,$);let[Z,ht]=og(O);z(Z,g,ht);for(let rt=0;rt<g;++rt){let ct=M[rt];if(X(ct)!==2)continue;let et=nt[ct];if(et){U.push(...et.center);for(let yt of["sway","beat","arms"])N[yt].push(...et.motion[yt]);for(let yt=0;yt<12;yt++)B.push(b[rt*12+yt])}}let xt=new xe;xt.setAttribute("position",new te(U,3));for(let rt of["sway","beat","arms"])xt.setAttribute(rt,new te(N[rt],3));let _t=new Ls(new Float32Array(B),12);["anchor","spin","seed"].forEach((rt,ct)=>xt.setAttribute(rt,new ci(_t,4,ct*4)));let Rt=new Kt({uniforms:{t:L,size:{value:t?547:535}},transparent:!0,depthWrite:!1,blending:tn,defines:{PHONE:1},vertexShader:Io+lc,fragmentShader:ag}),Jt=new _n(xt,Rt);Jt.frustumCulled=!1,Jt.renderOrder=3,x.add(Jt);let At=new ln;At.setAttribute("position",new te([-.59,0,-.46,-.59,0,.75,.59,0,.75,.59,0,-.46],3));let Ut=new hi(new Float32Array(g*4),4);Ut.setUsage(ks),At.setAttribute("base",Ut),At.setIndex([0,1,2,0,2,3]),At.instanceCount=0;let D=new le(At,new Kt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`attribute vec4 base;
   varying vec2 st;
   void main(){
    bool stage=base.w<5.;
    vec2 source=base.w>=3.?vec2(-134.861,120.235):vec2(0.);
    vec2 away=stage?normalize(base.xz-source+vec2(0.,.001)):vec2(.6,.8);
    st=position.xz;
    st.y*=stage?1.54:1.13;
    vec2 p=base.xz+mat2(away.y,-away.x,away.x,away.y)*st;
    gl_Position=projectionMatrix*viewMatrix*vec4(p.x,base.y,p.y,1.);
   }`,fragmentShader:`varying vec2 st;
   void main(){
    float foot=max(0.,1.-dot(st,st)*5.86);
    vec2 soft=(st-vec2(0.,.23))*vec2(1.92,1.55);
    float penumbra=max(0.,1.-dot(soft,soft));
    gl_FragColor=vec4(.009,.011,.024,.51*foot*foot+.43*penumbra*penumbra);
   }`}));D.frustumCulled=!1,D.renderOrder=-2,x.add(D),i.add(x);let Vt=new k(1e6,1e6,1e6),Wt=new on,ne=new Uint16Array(g),wt=new Float32Array(g),Yt=new Int32Array(128),St=q.map(rt=>rt.g.index.count/3),Bt=St[f*4],C=St[f*4+1],w=new Array(_),W=new Uint32Array(_),st=new Int32Array(_),ot=-1e5,tt=0;function Ot(rt,ct){for(let et=0,yt=v,I=yt*12;et<_;et++,yt++,I+=12){let mt=w[et];if(!ct&&!mt)continue;let at=S[et],ut=at.route,Q=ut.points,j=at.start+rt*at.speed+at.amp*Math.sin(at.phase+rt*at.freq),vt=(j-Math.floor(j))*ut.n,Et=vt|0,zt=vt-Et,Pt=Et*3,jt=(Et+1)%ut.n*3,ve=(Et+ut.n-1)%ut.n*3,ke=(Et+2)%ut.n*3,G=(1-zt)**3/6,it=zt**3/6,Lt=(4+zt*zt*(3*zt-6))/6,Qt=1-Lt-G-it,kt=Q[ve]*G+Q[Pt]*Lt+Q[jt]*Qt+Q[ke]*it,oe=Q[ve+2]*G+Q[Pt+2]*Lt+Q[jt+2]*Qt+Q[ke+2]*it,re=Q[Pt+1]+zt*(Q[jt+1]-Q[Pt+1]),_e=(1-zt)**2,Ue=1+2*zt*(1-zt),Ne=zt*zt,Ke=(Q[Pt]-Q[ve])*_e+(Q[jt]-Q[Pt])*Ue+(Q[ke]-Q[jt])*Ne,Dn=(Q[Pt+2]-Q[ve+2])*_e+(Q[jt+2]-Q[Pt+2])*Ue+(Q[ke+2]-Q[jt+2])*Ne,hn=1/Math.sqrt(Ke*Ke+Dn*Dn+1e-8),ls=j*at.cycles+at.phase,We=ls-Math.floor(ls),un=We*256|0,nn=We*256-un,A=T[M[yt]];if(b[I]=kt,b[I+1]=re,b[I+2]=oe,b[I+4]=-Dn*hn,b[I+5]=-Ke*hn,b[I+8]=We,b[I+9]=pt(A,4*un,nn),b[I+10]=pt(A,4*un+1,nn),!ct){let V=W[et],J=st[et];for(let K=0;K<12;K++)mt[V+K]=b[I+K];J>=0&&(Ut.array[J]=kt,Ut.array[J+1]=re+.036,Ut.array[J+2]=oe)}}if(!ct){for(let et of q)et.first<et.n&&(et.buf.clearUpdateRanges(),et.buf.addUpdateRange(et.first*12,(et.n-et.first)*12),et.buf.needsUpdate=!0);At.instanceCount>tt&&(Ut.clearUpdateRanges(),Ut.addUpdateRange(tt*4,(At.instanceCount-tt)*4),Ut.needsUpdate=!0)}}let Mt=0,Ft=0,Dt=0,lt=new ui,dt=new me;return function(ct,et,yt=1){if(!O.uStreet.value){let kt=i.children.find(oe=>oe.material?.uniforms?.sodio?.value);kt&&(O.uStreet.value=kt.material.uniforms.sodio.value)}L.value=ct;let I=et.position;if(Vt.distanceToSquared(I)<.25&&Math.abs(Wt.dot(et.quaternion))>.99993&&Math.abs(yt-Mt)<.12&&et.fov===Ft&&et.aspect===Dt&&Math.abs(ct-ot)<.82){Ot(ct,!1);return}ot=ct,Ot(ct,!0),w.fill(null),st.fill(-1),Vt.copy(I),Wt.copy(et.quaternion),Mt=yt,Dt=et.aspect,Ft=et.fov,et.updateMatrixWorld(),lt.setFromProjectionMatrix(dt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse));let mt=Re.clamp((1.4-et.aspect)/.88,0,1),at=Re.smoothstep(-dt.elements[11],.38,.86),ut=Re.smoothstep(I.y,3,9),Q=mt*(.55+.45*at)+(.22+.22*at)*ut,j=Re.clamp(yt*.54+.46,.61,1)*Re.clamp(48/et.fov,.83,1.07),vt=t?Q:Q*.45,Et=((t?4.3:7.8)*j*(1+vt*.6))**2,zt=((t?10:18)*j*(1+vt*1.41))**2,Pt=((t?23:39)*j*(1+vt*1.29))**2,jt=((t?40:76)*j*(1+vt*.91))**2,ve=Math.max(jt*1.1,((t?115:165)*j)**2),ke=lt.planes;for(let kt of q)kt.n=0,kt.first=1e9;let G=0,it=0;tt=0,Yt.fill(0);t:for(let kt=0,oe=0;kt<g;++kt,oe+=12){let re=b[oe],_e=b[oe+1]+1.1,Ue=b[oe+2],Ne=re-I.x,Ke=_e-I.y,Dn=Ue-I.z,hn=Ne*Ne+Ke*Ke+Dn*Dn,ls=-(3+65e-6*Math.min(hn,2e5));for(let nn=0;nn<6;++nn){let A=ke[nn],V=A.normal;if(re*V.x+_e*V.y+Ue*V.z+A.constant<ls)continue t}let We=hn*(.72+.56*(kt<v?b[oe+9]:kt*.318309886%1));if(hn<(t?11300:22e3)){let nn=it*4;it++,Ut.array[nn]=re,Ut.array[nn+1]=b[oe+1]+.036,Ut.array[nn+2]=Ue,Ut.array[nn+3]=b[oe+11]>>2,kt>=v&&(st[kt-v]=nn)}kt<v&&(tt=it),ne[G]=kt,wt[G++]=We;let un=M[kt]*4;We<ve&&(Yt[128*We/ve|0]+=Bt-C),We<jt&&(Yt[128*We/jt|0]+=St[un+3]-Bt),We<Pt&&(Yt[128*We/Pt|0]+=St[un+2]-St[un+3]),We<zt&&(Yt[128*We/zt|0]+=St[un+1]-St[un+2]),We<Et&&(Yt[128*We/Et|0]+=St[un]-St[un+1])}At.instanceCount=it,D.visible=!!it,Ut.clearUpdateRanges(),it&&(Ut.addUpdateRange(0,it*4),Ut.needsUpdate=!0);let Lt=(t?48e4:97e4)*(.68+.32*yt)-2*it-G*C,Qt=1;for(let kt=0;kt<128;kt++){if(Yt[kt]>Lt){Qt=Math.max(.043,(kt+Math.max(0,Lt/Yt[kt]))/128);break}Lt-=Yt[kt]}for(let kt=0;kt<G;kt++){let oe=ne[kt],re=oe*12,_e=wt[kt]/Qt,Ue=_e<Et?0:_e<zt?1:_e<Pt?2:_e<jt?3:_e<ve?4:5,Ne=q[Ue>=4?f*4+Ue-4:M[oe]*4+Ue],Ke=Ne.buf.array,Dn=Ne.n++*12;oe>=v&&(w[oe-v]=Ke,W[oe-v]=Dn,Ne.first=Math.min(Ne.first,Ne.n-1));for(let hn=0;hn<12;hn++)Ke[Dn+hn]=b[re+hn]}for(let kt of q)kt.mesh.visible=!!kt.n,kt.n&&(kt.g.instanceCount=kt.n,kt.buf.clearUpdateRanges(),kt.buf.addUpdateRange(0,kt.n*12),kt.buf.needsUpdate=!0)}}function cg(){let i=1552041,t=new Uint8Array(256*256);for(let n=0;n<t.length;n++)t[n]=(i=Math.imul(i,1664525)+1013904223>>>0)>>>24;let e=new vn(t,256,256,Pn);return e.magFilter=Ee,e.minFilter=Rn,e.generateMipmaps=!0,e.wrapT=e.wrapS=An,e.needsUpdate=!0,e}var Ru=`
uniform sampler2D rough;
uniform float reloj;
float ripple(vec2 p){
 vec2 st=vec2(dot(p,vec2(.94,.342)),dot(p,vec2(-.342,.94)));
 float a=texture2D(rough,st*vec2(.0031,.013)+reloj*vec2(.00036,-.0038)).r;
 float b=texture2D(rough,st*vec2(.00083,.0052)+reloj*vec2(-.00045,-.0016)).r;
 float c=texture2D(rough,p*vec2(.00078,.00192)+reloj*vec2(.00023,.00019)).r;
 return (a-.5)*.87+(b-.5)*.74+(c-.5)*.4;
}
`;function Pu(i,{reloj:t,flare:e}){let n={reloj:t,flare:e,rough:{value:cg()}},s=new Kt({uniforms:n,vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Ru+`varying vec3 p;
   void main(){
    vec3 delta=cameraPosition-p;
    float dist=length(delta);
    vec3 V=delta/dist;
    float s=ripple(p.xz);
    float rim=pow(clamp(1.-V.y+.093*s,0.,1.),3.);
    vec3 deep=vec3(.016,.041,.076)+vec3(.012,.025,.038)*(s+.6);
    vec3 c=deep+vec3(.064,.077,.131)*rim;
    c+=vec3(.038,.066,.099)*smoothstep(.16,.79,s)*(.53+.41*rim);
    vec3 haze=vec3(.071,.083,.146)+vec3(.055,.029,.011)*(.58+.42*smoothstep(-.6,.4,V.x));
    // Let the unmodelled far shore fade into the sky independent of the view angle.
    c=mix(c,vec3(.057,.071,.127),smoothstep(330.,1300.,dist)*.8);
    c=mix(c,haze,smoothstep(1500.,6000.,dist));
    gl_FragColor=vec4(c,1.);
   }`}),r=new le(new fi(15e3,15e3),s);r.name="R\xEDo Paran\xE1",r.rotation.x=-Math.PI/2,r.position.y=-2.08,r.renderOrder=8,i.add(r);let a=i.getObjectByName("Alumbrado de la Costanera");if(!a)return;let{position:o,lamp:c}=a.geometry.attributes,l=[],h=[],u=[];function d(g,f,m,_,v,y,S){for(let T of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])l.push(g,f,m),h.push(_,v,y,S),u.push(...T)}for(let g=0;g<o.count;g++){let f=o.getX(g),m=o.getY(g),_=o.getZ(g);f>60&&m>3&&m<7&&c.getW(g)>=40&&d(f,m,_,c.getX(g),c.getY(g),c.getZ(g),0)}d(224,11,375,1,.36,.12,1),d(169,13,290,.21,.86,1,1),d(0,0,0,1,.54,.22,2);let p=new xe;for(let[g,f,m]of[["position",l,3],["uv",u,2],["lamp",h,4]])p.setAttribute(g,new te(f,m));let x=new le(p,new Kt({uniforms:n,side:Ce,transparent:!0,forceSinglePass:!0,blending:tn,depthWrite:!1,vertexShader:`attribute vec4 lamp;uniform vec4 flare;varying vec2 st,world;varying vec3 tint;
 void main(){
  float kind=lamp.w;
  vec3 source=kind>1.5?flare.xyz:position;
  float h=source.y+2.08;
  float eye=cameraPosition.y+2.08;
  vec2 look=cameraPosition.xz-source.xz;
  float d=max(.001,length(look));
  vec2 fwd=look/d;
  float r=h*d/(h+eye);
  float spread=(kind>.5?6.2:1.35)+.057*r;
  float l=min(.85*d,max(r*.87,10.+d*.065));
  world=source.xz+fwd*(r+l*uv.y)+vec2(-fwd.y,fwd.x)*uv.x*spread;
  gl_Position=projectionMatrix*viewMatrix*vec4(world.x,-2.045,world.y,1.);
  float k=(kind>1.5?flare.w*.83:kind>.5?.24:.84);
  tint=sqrt(lamp.rgb)*k*(1.-smoothstep(255.,650.,d))*(1.-smoothstep(130.,605.,eye));
  st=uv;
 }`,fragmentShader:Ru+`varying vec2 st,world;varying vec3 tint;
 void main(){
  float q=ripple(world);
  float dx=st.x+q*.42;
  float t=max(0.,1.-st.y*st.y);
  float a=exp(-13.*dx*dx)*t*t;
  gl_FragColor=vec4(tint*a*(.072+.96*smoothstep(.08,.68,q)),1.);
 }`}));x.frustumCulled=!1,x.name="Reflejos de la Costanera",i.add(x)}var hg=`
attribute vec4 pigment;
varying vec3 world,n;
varying vec4 tint;
void main() {
 world=position; n=normal; tint=pigment;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,ug=`
varying vec3 world,n;
varying vec4 tint;
uniform sampler2D sodio,contacto,grama,asfalto;
uniform float reloj;
uniform vec4 flare;
#if TYPE==5
 uniform sampler2D cancha;
#endif
float noise2(vec2 p) {
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z);
}
void main(){
 vec3 p=world; float dist=length(cameraPosition-p);
 vec2 xz=vec2(p.x,-p.z);
 float fromAbove=smoothstep(42.,184.,cameraPosition.y);
 vec3 pool=texture2D(sodio,vec2(.5,.75)+xz/1024.).rgb;
 pool*=pool*(2.22+fromAbove*1.36)*(1.-smoothstep(442.,512.,max(abs(p.x),abs(p.z-256.))));
 vec3 base=tint.rgb*tint.rgb; float top=max(0.,n.y);
 vec3 lighting=vec3(.056,.081,.169)*(.58+.42*top)+pool*.68;
 lighting+=fromAbove*vec3(.034,.048,.067);
 // Night skylight and a shared transient source at the actual burst position.
 vec3 toBurst=flare.xyz-p;
 float d2=dot(toBurst,toBurst);
 float flash=flare.w*8700./(d2+4200.)*(.22+.78*max(0.,dot(n,toBurst)*inversesqrt(d2+1.)));
 lighting+=vec3(1.,.56,.35)*flash*.42;
 vec3 c;
 #if TYPE==0 || TYPE==1
  // The blue fill and the warm, sweeping key fall off before the road.
  float angle=atan(p.x,abs(p.z)+.1);
  float arc=pow(max(0.,cos((angle-.28*sin(reloj*.83))*9.)),10.);
  float near=exp(-length(p.xz*vec2(.043,.032)))*smoothstep(-14.,6.,p.z);
  vec3 wash=mix(vec3(.18,.19,1.),vec3(1.,.06,.18),smoothstep(-20.,20.,p.x+10.*sin(reloj*1.3)));
  
  vec2 b=p.xz-vec2(-134.86,120.235);
  float fondo=dot(b,vec2(.88295,.46947));
  float later=dot(b,vec2(-.46947,.88295));
  vec3 bCue=mix(vec3(.05,.48,1.),vec3(1.,.178,.049),.5+.43*sin(reloj*1.86+p.x*.38));
  lighting+=bCue*(1.-smoothstep(6.,68.,length(b*vec2(1.,1.26))))*smoothstep(-19.,9.,fondo)*(.46+.20*pow(max(0.,cos(later*.48-reloj)),6.));
  lighting+=near*(wash*(.41+.095*sin(reloj*3.9))+.32*arc);
  float vip=1.-smoothstep(3.3,13.,abs(p.z+18.));
  lighting+=vip*(1.-smoothstep(18.,26.,abs(p.x)))*vec3(.43,.219,.085);
 #endif
 #if TYPE==0
   vec3 ao=texture2D(contacto,(xz+vec2(256.,640.))/vec2(512.,768.)).rrr;
   vec2 edge=abs((xz+vec2(0.,256.))/vec2(256.,384.));
   ao=mix(ao,vec3(1.),smoothstep(.96,1.,max(edge.x,edge.y)));
   float turf=1.-smoothstep(.005,.018,abs(base.g-.17)+abs(base.r-.12));
   // Classify material from its uniform albedo, before applying filtered grain.
   // Otherwise the asphalt mask disappears and reappears as the mip level changes.
   float asphalt=1.-smoothstep(.004,.02,abs(base.r-.095)+abs(base.g-.085));
   vec3 a=texture2D(grama,xz/4.62).rgb;
   float grain=(a.g-.42)*.96 + (texture2D(grama,mat2(.8,.6,-.6,.8)*xz/19.).g-.45)*.62;
   base*=max(.38,1.+grain*(.33+.92*turf-.30*asphalt));
   base=mix(base,base*vec3(.56,.72,1.),turf);

   vec3 tar=texture2D(asfalto,xz*.18).rgb;
   base*=1.+asphalt*(tar.g-.47)*.91;
   lighting+=smoothstep(261.,283.,p.z)*(1.-smoothstep(515.,555.,p.z))*(1.-smoothstep(59.,104.,abs(p.x+51.)))*vec3(.108,.071,.038);
   float grazing=max(0.,1.-abs(p.y-cameraPosition.y)/max(.1,dist));
   vec3 sheen=pool*asphalt*(.12+.29*tar.g)*grazing*grazing;
   c=(base*(lighting+.22*pool)+sheen*.25)*mix(vec3(1.),ao,1.-smoothstep(.08,.76,abs(p.y)));
 #elif TYPE==5
   vec3 alb=texture2D(cancha,tint.xy).rgb;
   float grit=texture2D(asfalto,xz*.31).g;
   float ao=texture2D(contacto,(xz+vec2(256.,640.))/vec2(512.,768.)).r;
   float sunken=1.-tint.z*.45;
   vec3 key=lighting+.23*pool+vec3(.132,.118,.104);
   c=alb*alb*key*(.94+.17*grit)*sunken*mix(.38,1.,ao);
 #elif TYPE==1
   float low=smoothstep(.01,.8,p.y);
   lighting*=.55+.45*low;
   lighting+=pool*.34+.055*top;
   float tent=smoothstep(.37,.74,min(base.r,base.g))*smoothstep(1.65,2.6,p.y);
   lighting+=tent*vec3(.095,.066,.037);

   float feria=smoothstep(266.,297.,p.z);
   float tejido=smoothstep(.25,.54,min(base.r,base.g));
   float h=smoothstep(2.12,2.77,p.y);
   float fiber=.9+.16*dot(n,vec3(-.76,.32,.24))+.04*sin(31.*dot(p.xz,vec2(n.z,-n.x))+.42*p.y)*(1.-smoothstep(8.,27.,dist));
   // Warm light filters out at the base, cool skylight grazes the tent ridges.
   float pod=.5+.5*sin(p.x*.34+p.z*.116)*cos(.29*p.z-.056*p.x);
   vec3 canvas=mix(vec3(.186,.122,.064),vec3(.256,.224,.205),pod);
   lighting=mix(lighting,lighting*(.61-.19*h)+canvas*(1.21-h)+vec3(.049,.062,.104),feria);
   lighting*=mix(1.,fiber,tejido*feria);
   lighting+=vec3(.09,.062,.023)*feria*tejido;
   c=base*(lighting+pow(tint.a*2.68421,2.)*.68)+pool*.009;
 #elif TYPE==2
   float wall=1.-smoothstep(.1,.45,abs(n.y));
   vec2 t=vec2(dot(p.xz,vec2(n.z,-n.x)),p.y)/vec2(2.9,3.18);
   float seed=floor(dot(p.xz,n.xz)*.7);
   vec2 cell=floor(t);
   // Filter small windows by pixel coverage to avoid hard glints on pans.
   vec2 fw=min(vec2(.42),max(vec2(.028),fwidth(t)*.54));
   vec2 glass=vec2(.198,.184);
   vec2 rect=1.-smoothstep(glass-fw,glass+fw,abs(fract(t)-.5));
   float r=noise2(cell+seed);
   float lit=smoothstep(.61,.86,r);
   float pane=rect.x*rect.y*wall*step(2.7,p.y);
   float side=.85+.19*dot(n,vec3(.61,.57,.55));
   float skyAO=.74+.26*smoothstep(0.,9.,p.y);
   vec3 warmth=mix(vec3(1.,.44,.132),vec3(.32,.62,1.),smoothstep(.8,.95,noise2(cell-seed)));
   c=base*(lighting*.82+.068*top)*side*skyAO+warmth*(lit*pane*(.64+.41*r) + tint.a*tint.a*4.);
 #elif TYPE==4
   vec3 facade=normalize(cross(dFdx(p),dFdy(p)));
   float wall=1.-smoothstep(.12,.48,abs(facade.y));
   vec2 coords=vec2(dot(p.xz,vec2(facade.z,-facade.x)),p.y)*vec2(3.8,13.3);
   coords.x+=.5*mod(floor(coords.y),2.);
   float joint=max(abs(fract(coords.x)-.5),abs(fract(coords.y)-.5));
   float nearBrick=wall*smoothstep(332.,351.,p.z)*(1.-smoothstep(18.,44.,dist));
   float bevel=.89+.21*max(0.,dot(facade,vec3(-.15,.66,.37)));
   vec3 heritage=tint.rgb*(tint.a*1.06383)*bevel*(.91+.09*smoothstep(.064,.65,p.y));
   heritage+=nearBrick*(smoothstep(.41,.5,joint)*.053+.034*(noise2(floor(coords))-.5));
   heritage*=.96+.10*texture2D(grama,p.xz*.14+p.y*.06).g;
   c=heritage*heritage/max(vec3(.17),1.-.77*heritage*heritage);
 #elif TYPE==3
   float rim=max(0.,dot(n,vec3(-.65,.33,.67)));
   c=base*(lighting*(.64+.45*top)+vec3(.106,.158,.204)*top+pool*rim*.43);
 #else
   c=base*(lighting+.17*top);
 #endif
 float overview=smoothstep(32.,175.,cameraPosition.y);
 float fog=1.-exp(-pow(dist*mix(.00335,.00079,overview),2.));
 c*=1.+.56*overview;
 vec3 graded=sqrt(max(vec3(0.),c/(1.+.77*c)));
 float mist=fog;
 #if TYPE==2 || TYPE==4
   mist*=.78;
 #endif
 gl_FragColor=vec4(mix(graded,vec3(.063,.075,.165),mist),1.);
}`;function fg(i,t){let e=t.length/7,n=new Float32Array(e*3),s=new Float32Array(e*4);for(let h=0;h<e;h++)n.set(t.subarray(7*h,7*h+3),3*h),s.set(t.subarray(7*h+3,7*h+7),4*h);let r=new xe;r.setAttribute("position",new ue(n,3)),r.setAttribute("lamp",new ue(s,4));let a={size:{value:1050}},o=new Kt({uniforms:a,transparent:!0,depthWrite:!1,blending:tn,vertexShader:`attribute vec4 lamp;
  varying vec3 tone;
  uniform float size;
  void main(){
   vec4 mv=viewMatrix*vec4(position,1.);
   float dist=max(.1,-mv.z);
   float strength=lamp.w>46.?1.:lamp.w<0.?.76:.56;
   float diameter=lamp.w<0.?.58:lamp.w>46.?3.6:1.8;
   gl_PointSize=clamp(size*diameter/dist,4.6,130.);
   tone=sqrt(max(lamp.rgb,vec3(0.)))*strength*(1.-smoothstep(220.,970.,dist));
   tone*=1.+smoothstep(69.,239.,cameraPosition.y)*(lamp.w<0.?.34:1.15);
   gl_Position=projectionMatrix*mv;
   gl_Position.z-=.000005*gl_Position.w;
  }`,fragmentShader:`varying vec3 tone;
  void main(){
   vec2 d=gl_PointCoord-.5;
   float r=dot(d,d);
   vec3 glow=exp(-23.*r)*.21*tone+exp(-245.*r)*1.29*tone;
   gl_FragColor=vec4(glow+exp(-1150.*r)*tone*1.35,1.);
  }`}),c=new _n(r,o);c.name="Alumbrado de la Costanera",i.add(c);let l=new Gt;c.onBeforeRender=h=>{a.size.value=h.getDrawingBufferSize(l).y}}function dg(i,t,e){let n=new gr(1,0),s=new xr(.59,1,1,5,1,!0),r=[],a=[],o=[];function c(h,u,d,p,x,g,f,m){let _=h.attributes.position.array,v=h.attributes.normal.array;for(let y=0;y<_.length;y+=3)r.push(u+_[y]*x,d+_[y+1]*g,p+_[y+2]*f),a.push(v[y],v[y+1],v[y+2]),o.push(...m,0)}let l=s.toNonIndexed();for(let h=0;h<t.length;h+=8){let[u,d,p,x,g,f,m,_]=t.subarray(h,h+8),v=_>1.5,y=(Math.sin(u+p)+1)*.5;c(l,u,d+f*.335,p,.027*f,.67*f,.027*f,[.38,.27,.2]);let S=[.16+.09*y,.34+.085*y,.22],T=v?6:3;for(let E=0;E<T;E++){let R=u+E*6.28318/T;c(n,u+x*(v?.28:.18)*Math.cos(R),d+f*(.67+.065*Math.sin(R*3)),p+g*(v?.28:.19)*Math.sin(R),x*(v?.235:.353),f*(v?.055:.234),g*(v?.235:.35),S)}}s.dispose(),l.dispose(),n.dispose(),qs(i,"Arbolado",3,new Float32Array(r),new Float32Array(a),new Float32Array(o),e)}function qs(i,t,e,n,s,r,a){let o=new xe;o.setAttribute("position",new ue(n,3)),o.setAttribute("normal",new ue(s,3,s instanceof Int8Array)),o.setAttribute("pigment",new ue(r,4,r instanceof Uint8Array));let c=new Kt({uniforms:a,defines:{TYPE:e},vertexShader:hg,fragmentShader:ug,side:Ce}),l=new le(o,c);return l.name=t,i.add(l),l}function cc(i,t,e,n=t){let s=new vn(i,t,n,e);return s.magFilter=Ee,s.minFilter=Rn,s.generateMipmaps=!0,s.needsUpdate=!0,s}function pg(i,t,e,n,s,r,a,o,c){let l=cc(n,s,en,r);l.anisotropy=c?2:4;let h=[],u=[],d=[],p=(x,g,f=0)=>{h.push(o[x*2],g,o[x*2+1]),u.push(0,1,0),d.push(x>1?1:0,x===1||x===2?1:0,f,0)};for(let x of[0,1,2,2,3,0])p(x,a);for(let x=0;x<4;x++){let g=(x+1)%4;p(x,a,1),p(g,a,1),p(x,-.09,1),p(x,-.09,1),p(g,a,1),p(g,-.09,1)}qs(i,t,5,new Float32Array(h),new Float32Array(u),new Float32Array(d),{...e,cancha:{value:l}})}async function mg(){let i=await fetch("./assets/park53.dat");if(!i.ok)throw new Error("Predio "+i.status);let t=new Uint8Array(await i.arrayBuffer());return t[0]===31&&t[1]===139?Oi(t):t}async function Iu(i,t,e={value:new Se}){let n=new di,[s,r,a,o]=await Promise.all([mg(),...["grass","road","feria"].map(_=>n.loadAsync("./assets/park-"+_+".webp?v=50"))]);for(let _ of[r,a])_.wrapS=_.wrapT=An,_.anisotropy=t?1:2;let c={flare:e,grama:{value:r},asfalto:{value:a},reloj:{value:0},sodio:{value:null},contacto:{value:null}},l=0,h=(_,v)=>{let y=new _(s.buffer,s.byteOffset+l,v);return l+=y.byteLength,y},u=()=>h(Uint32Array,1)[0],d=[],p=h(Int32Array,u()*10);for(let _=0;_<p.length;_+=10){let[v,y,S,T,E,R,b,M,P,U]=p.subarray(_,_+10),N=h(Uint8Array,18*U),B=h(Uint8Array,7*U);l=l+3&-4;let X=new Float32Array(9*U),L=new Int8Array(9*U),O=new Uint8Array(12*U),F=0,Y=0,$=0,q=3*U;for(let ft=0;ft<U;ft++)for(let gt=0;gt<3;gt++){let pt=ft*3+gt,z=pt*3,Z=pt*4;F=F+N[pt]+(N[pt+q]<<8)<<16>>16,Y=Y+N[pt+2*q]+(N[pt+3*q]<<8)<<16>>16,$=$+N[pt+4*q]+(N[pt+5*q]<<8)<<16>>16,X[z]=F/y+T,X[z+1]=Y/S+E,X[z+2]=$/y+R,L[z]=B[ft]*2-127,L[z+1]=B[ft+U]*2-127,L[z+2]=B[ft+2*U]*2-127,O[Z]=B[ft+3*U],O[Z+1]=B[ft+4*U],O[Z+2]=B[ft+5*U],O[Z+3]=v===4?B[ft+gt*U]*2:B[ft+6*U]}let nt=qs(i,["San Jos\xE9","Predio","Ciudad","Arbolado","Patrimonio"][v],v,X,L,O,c);(v===1||v===4)&&d.push({mesh:nt,type:v,x:T,z:R,l0:b,l1:M,l2:P,n:U})}let x=h(Uint8Array,1024*1024*3),g=new Uint8Array(1024*1024*4);for(let _=0;_<1024*1024;_++)g[4*_]=x[3*_],g[4*_+1]=x[3*_+1],g[4*_+2]=x[3*_+2],g[4*_+3]=255;c.sodio.value=cc(g,1024,en),c.contacto.value=cc(h(Uint8Array,1536*1024).slice(),1024,Pn,1536),fg(i,h(Float32Array,u()*7)),dg(i,h(Float32Array,u()*8),c);let f=[8,9,4,4,15].map(_=>h(Float32Array,u()*_)),m=xg(i,c,o,...f);for(let _ of["Cancha de b\xE1squet","Cancha de v\xF3ley \xB7 piso de feria"]){let v=u(),y=u(),S=h(Float32Array,9);pg(i,_,c,h(Uint8Array,v*y*4).slice(),v,y,S[0],S.subarray(1),t)}if(l!==s.byteLength)throw new Error("Datos del predio desalineados");return Pu(i,c),(_,v,y=1)=>{c.reloj.value=_;let S=v.position,T=(t?.82:1)*(.78+.22*y);for(let E of d){let{mesh:R,x:b,z:M,type:P,l0:U,l1:N,l2:B,n:X}=E,L=Math.hypot(S.x-b,S.y*.63,S.z-M)/T;R.visible=L<1170;let O=P===4?75:117;R.geometry.setDrawRange(0,3*(L<O?X:L<165?B:L<225||P===4?N:U))}for(let E of m)E.visible=Math.hypot(S.x+53,S.y,S.z-402)<332}}function xg(i,t,e,n,s,r,a,o){let c=[],l=[],h=[],u=[],d=[],p=[],x,g,f,m,_;function v(L,O,F,Y,$){x=L,g=O,f=-F,m=Y,_=-$}function y(L,O,F){return[x+m*L+_*F,g+O,f+_*L-m*F]}function S(L,O,F,Y,$,q=0){for(let nt of[L,O,F,F,Y,L])c.push(...nt),l.push(0,q,0),h.push(...$)}function T(L,O,F,Y,$,q,nt){let ft=y(L-Y/2,O-$/2,F-q/2),gt=y(L+Y/2,O-$/2,F-q/2),pt=y(L+Y/2,O-$/2,F+q/2),z=y(L-Y/2,O-$/2,F+q/2),Z=Jt=>[Jt[0],Jt[1]+$,Jt[2]],ht=Z(ft),xt=Z(gt),_t=Z(pt),Rt=Z(z);S(ft,gt,xt,ht,nt),S(gt,pt,_t,xt,nt),S(pt,z,Rt,_t,nt),S(z,ft,ht,Rt,nt),S(ht,xt,_t,Rt,nt,1)}let E=[.146,.149,.154,0],R=[.42,.43,.46,0],b=[1,.82,.61,.76],M=[2.24,3.57,3.18,1.74,3.52,2.45,2.14,2.99,2.62,2.36],P=[-.63,0,0,.682,0,.438,-.55,0,-.28,.36],U=[[.9,.27,.11,.21],[.97,.74,.43,.27],[.23,.6,.75,.3],[.87,.1,.22,.26]];for(let L=0;L<n.length;L+=8){let[O,F,Y,$,q,nt,ft,gt]=n.subarray(L,L+8);v(O,F,Y,$,q);let pt=M[nt]*.5,z=P[nt],Z=(9-nt)*.1,ht=u.length/3;if(u.push(...y(z-pt,2.4,-.095),...y(z+pt,2.4,-.095),...y(z+pt,2.76,-.095),...y(z-pt,2.76,-.095)),d.push(.009,Z+.004,.991,Z+.004,.991,Z+.096,.009,Z+.096),p.push(ht,ht+1,ht+2,ht,ht+2,ht+3),gt%4!==1)for(let xt=0;xt<9;xt++){let _t=3.71*(xt/9-.5),Rt=_t+3.71/9,Jt=Vt=>3.34-.18*(1-Vt*Vt/3.44),At=y(_t,Jt(_t),-.07),Ut=y(Rt,Jt(Rt),-.07);S(At,Ut,y(Rt,Jt(Rt)-.021,-.07),y(_t,Jt(_t)-.021,-.07),E);let D=(_t+Rt)*.5;if(xt%3===1)S(y(D-.045,Jt(D),-.07),y(D+.045,Jt(D),-.07),y(D+.042,Jt(D)-.12,-.07),y(D-.042,Jt(D)-.12,-.07),b);else for(let Vt of[At,Ut,y(D,Jt(D)-.29,-.067)])c.push(...Vt),l.push(_,0,-m),h.push(...U[(nt+xt+gt)%4])}}let N=new xe;N.setAttribute("position",new te(u,3)),N.setAttribute("uv",new te(d,2)),N.setIndex(p);let B=new le(N,new Kt({side:Ce,uniforms:{marquesina:{value:e}},vertexShader:`varying vec2 st;varying float d;
  void main(){st=uv;d=length(cameraPosition-position);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying float d;uniform sampler2D marquesina;
  void main(){vec3 t=texture2D(marquesina,st).rgb;gl_FragColor=vec4(mix(t*.92,vec3(.063,.075,.165),1.-exp(-pow(.00335*d,2.))),1.);}`}));B.name="Marquesinas de la feria",i.add(B);let X=qs(i,"Guirnaldas y banderines",1,new Float32Array(c),new Float32Array(l),new Float32Array(h),t);c.length=l.length=h.length=0;for(let L=0;L<s.length;L+=9){let[O,F,Y,$,q,nt,ft,gt,pt]=s.subarray(L,L+9);v(O,0,F,Y,$);let z=pt?1.18:.78;pt||(T(0,q*.5,.32,.056,q,.056,R),T(0,q+.074,.13,.072,.067,.55,E)),T(0,q+.065,0,z+.068,.115,.23,E),T(0,q,0,z,.073,.235,[Math.sqrt(nt),Math.sqrt(ft),Math.sqrt(gt),.91])}for(let L=0;L<r.length;L+=4){let[O,F,Y,$]=r.subarray(L,L+4);v(O,0,F,Y,$);for(let q of[-1,1]){let nt=.353*q;T(nt,.515,0,.572,.892,.595,q<0?[.15,.47,.37,0]:[.18,.25,.31,0]),T(nt,1.02,0,.62,.125,.67,q<0?[.2,.73,.52,.08]:[.98,.66,.21,.08]),T(nt,1.085,-.03,.39,.012,.186,E)}}for(let L=0;L<a.length;L+=4){let[O,F,Y,$]=a.subarray(L,L+4);v(O,0,F,Y,$),T(0,.47,0,.136,.94,.136,E),T(0,.99,0,.171,.163,.171,b),T(0,1.09,0,.24,.05,.24,E)}for(let L=0;L<o.length;L+=15){let[O,F,Y,$,q,nt]=o.subarray(L,L+6),ft=Math.hypot($,nt);v(O,F,-Y,nt/ft,$/ft),T(0,-.15,0,.08,.26,.08,E),T(0,0,0,.4,.27,.16,R)}qs(i,"Servicios y balizas",1,new Float32Array(c),new Float32Array(l),new Float32Array(h),t),c.length=l.length=h.length=0;for(let L=0;L<n.length;L+=8){let[O,F,Y,$,q,nt]=n.subarray(L,L+6);v(O,F,Y,$,q);let gt=nt===2||nt===5||nt===6||nt===9?[.84,.862,.89,.178]:[.9,.835,.746,.19],pt=y(0,3.87,2),z=[y(-1.95,2.72,.055),y(1.95,2.72,.055),y(1.95,2.72,3.945),y(-1.95,2.72,3.945)];for(let Z=0;Z<4;Z++){let ht=z[(Z+1)%4],xt=z[Z];for(let _t of[ht,xt,pt])c.push(..._t),l.push((ht[0]+xt[0]-2*pt[0])*.14,.85,(ht[2]+xt[2]-2*pt[2])*.14),h.push(...gt)}}return qs(i,"Cubiertas interiores de feria",1,new Float32Array(c),new Float32Array(l),new Float32Array(h),t),[B,X]}function gg(i=43){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var Lr={transparent:!0,blending:tn,depthWrite:!1};function Ur(i,t,e,n=!1,s=2){let r=new xe;for(let[o,[c,l]]of Object.entries(t))r.setAttribute(o,new te(l,c));let a=n?new _n(r,e):new le(r,e);return a.frustumCulled=!1,a.renderOrder=s,i.add(a),a}var Du=[-1,0,1,0,1,1,-1,0,1,1,-1,1];function $e(i,t,e,n){for(let s=0;s<12;s+=2)i.position[1].push(...t),i.uv[1].push(Du[s],Du[s+1]),i.data[1].push(...e),i.pigment[1].push(...n)}var Do=()=>({position:[3,[]],uv:[2,[]],data:[4,[]],pigment:[3,[]]}),hc=`
uniform sampler2D vNoise;
float n(vec2 p){return texture2D(vNoise,p/128.).r;}
float fbm(vec2 p){return n(p)*.52+.27*n(p*2.15)+.145*n(p*4.4)+.065*n(p*9.5);}
`;function Lu(i,t,e,n,s){let r=gg(),a=new Uint8Array(16384);for(let v=0;v<a.length;v++)a[v]=r()*255;let o=new vn(a,128,128,Pn);o.wrapS=o.wrapT=An,o.magFilter=o.minFilter=Ee,o.needsUpdate=!0;let c={time:e,vNoise:{value:o},height:n},l=Do(),h=Do(),u=Do(),d=[1,.055,.18],p=[.105,.22,1],x=[.61,.81,1],g=[1,.76,.46],f=[1,.105,.48];for(let v of[-1,1]){let y=v<0?d:p;for(let S=0;S<6;S++){let T=[1.1,3.4,5.6,7.8,10.85,11.75][S]*v,E=[T,10.08,7.75],R=S===0?x:S===4?f:y;if($e(l,E,[.94,v,S,1],R),$e(h,E,[S,v,S===4?1:0,.052+.018*r()],R),$e(l,[(1.6+1.49*S)*v,9.44,7.69],[.67,v,S+7,1],S<3?g:x),S<4){let b=[v*(7+S*1.32),1.97,6.65];$e(h,b,[S,v,2,.043],S===0?x:y),$e(l,b,[.84,v,S,1],y)}}for(let S=0;S<10;S++)$e(l,[10.02*v,2.95+S*.746,7.78],[.6,v,S,2],y);for(let S=0;S<11;S++)$e(u,[v*(r()*5.5+5),1.78,r()*7+1.4],[r()*89,2+4*r(),.39+r()*.25,0],S%3===0?x:y);for(let S=0;S<8;S++)$e(u,[v*r()*15,4+r()*3,r()*13+6],[r()*89,4.8+r()*8,.074,1],S%4===1?x:y)}let m=(v,y,S)=>[-134.9+.46947*v+.88294*S,y,120.2-.88294*v+.46947*S];for(let v=-5;v<=5;v++){let y=v%2===0?[.12,.63,1]:[1,.34,.074],S=Math.abs(v),T=m(v*1.37,7.54,5.36);$e(l,T,[.9,v<0?-1:1,S,3],y),$e(h,T,[S,v<0?-1:1,3,.067],y);for(let E=0;E<2;E++)$e(u,m(v*1.31,1.55,r()*4+1.8),[r()*74,1.8+r()*3,.31+r()*.22,0],y);if(S===5)for(let E=0;E<6;E++)$e(l,m(v*1.35,E*.85+2.15,5.5),[.57,v<0?-1:1,E,3],y)}for(let v of[-1,0,1])$e(h,[v*5.96,9.44,7.69],[Math.abs(v),v,4,v===0?.192:.155],v===0?[1,.9,.73]:x),$e(h,m(v*4.1,7.54,5.36),[Math.abs(v),v,5,v===0?.178:.139],v===0?x:g);let _="attribute vec4 data;attribute vec3 pigment;varying vec3 tint;varying vec2 st;uniform float time;";return Ur(i,l,new Kt({...Lr,uniforms:c,vertexShader:_+`
 void main(){
  st=vec2(uv.x,uv.y*2.-1.);
  vec4 mv=modelViewMatrix*vec4(position,1.);
  float cycle=.5+.5*cos(time*3.42+data.z*.89+data.y*1.5);
  vec3 light=mix(pigment,vec3(.96,.82,.96),pow(cycle,12.)*.48);
  tint=light*(.54+.47*cycle)*smoothstep(-.23,.35,dot(normalize(cameraPosition-position),data.w>2.5?vec3(.883,0.,.469):vec3(0.,0.,1.)));
  float size=data.x*(1.+.2*cycle)+.004*abs(mv.z);
  mv.xy+=st*size;mv.z+=.11;gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`varying vec2 st;varying vec3 tint;
 void main(){float d=dot(st,st);
 float hot=exp(-d*205.);
 float streak=exp(-abs(st.y)*62.-st.x*st.x*6.);
 vec3 c=tint*(.38*exp(-d*4.8)+.87*exp(-d*39.)+.39*streak)+hot*(.81+tint)*length(tint);
 gl_FragColor=vec4(c,1.);
 }`}),!1,5),Ur(i,h,new Kt({...Lr,side:Ce,forceSinglePass:!0,uniforms:c,vertexShader:_+`varying float radius;varying vec3 air;
 void main(){
  float i=data.x,s=data.y,t=time*1.11;
  float sweep=sin(t*.64+i*.24);
  vec3 dir=normalize(vec3(s*(.33+.28*sweep-.144*i),.14+.113*i+.15*cos(t*.86+i*.28),1.));
  float len=39.+5.*sin(t*.5+i);
  if(data.z==1.){dir=normalize(vec3(s*(.33+.28*sin(.41*t)),.67+.25*sweep,-.75));len=64.;}
  if(data.z==2.){dir=normalize(vec3(s*(.1-.21*i+.31*sin(.8*t)),.64+.09*i,.16+.47*cos(.82*t+i*.25)));len=21.;}
  if(data.z==3.){
   dir=normalize(vec3(s*(.11*i+.38*sin(.65*t-.11*i)),.07+.10*i+.2*sin(t*.94+i*.23),1.));
   dir.xz=mat2(.46947,-.88294,.88294,.46947)*dir.xz;len=32.;
  }
  if(data.z>=4.){
    bool b=data.z>4.5;
    vec3 dest=b?vec3(s*2.9,1.44,2.67):vec3(s*5.35,1.82,4.32-.45*abs(s));
    dest.x+=.36*sin(time*.94+s*2.51);
    if(b)dest.xz=mat2(.46947,-.88294,.88294,.46947)*dest.xz+vec2(-134.9,120.2);
    len=length(dest-position);dir=(dest-position)/len;
  }
  vec3 toward=normalize(cameraPosition-position);
  vec3 side=normalize(cross(dir,toward)+.00001);
  float f=uv.y*len;
  radius=(data.w*f+.084)*(data.z>=4.?1.:1.25);
  vec3 world=position+f*dir+radius*uv.x*side;
  air=world;
  float cycle=.5+.5*cos(time*3.42+i*.89+s*1.5);
  float k=(.57+cycle*.48)*(data.z==2.?.65:1.);
  k*=.61+.34*pow(max(0.,dot(dir,toward)),4.);
  if(data.z>=4.)k=.23+.045*cycle;
  tint=mix(pigment,vec3(.96,.82,.96),pow(cycle,12.)*.42)*k;
  st=vec2(uv.x*radius,uv.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,fragmentShader:hc+`varying vec3 tint;varying vec2 st;uniform float time;varying float radius;varying vec3 air;
 void main(){
  float x=st.x/max(.01,radius);
  vec2 uv=air.xy*.34+air.zy*vec2(.125,.27)-vec2(time*.28,time*.12);
  float density=.34+1.1*fbm(uv);
  float fall=1.-smoothstep(.015,.985,st.y);
  float col=pow(max(0.,1.-x*x),3.5);
  float power=(.32+.21*exp(-x*x*38.))*fall*col*density;
  gl_FragColor=vec4(tint*power,1.);
 }`}),!1,4),Ur(i,u,new Kt({...Lr,uniforms:c,vertexShader:_+`varying vec2 drift;
 void main(){
  st=vec2(uv.x,uv.y*2.-1.);
  float h=fract(data.x+time*(.056+.041*fract(data.x*3.7)));
  float y=mix(h*4.7,0.,data.w);
  vec3 center=position+vec3(.53*y+.85*sin(data.x+time*.39),y,.48*cos(time*.49+data.x));
  drift=vec2(data.x-time*.42,time*.33);
  tint=pigment*data.z*mix(sin(3.1415926*h),1.,data.w)*(.82+.18*cos(time*3.+data.x));
  vec4 p=modelViewMatrix*vec4(center,1.);
  p.xy+=st*vec2(1.,.68)*data.y*mix(.59+h*.54,.97+.12*sin(time*.4+data.x),data.w);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:hc+`varying vec3 tint;varying vec2 st,drift;
 void main(){
  float d=max(0.,1.-dot(st,st));
  float m=fbm(st*3.4+drift);
  gl_FragColor=vec4(tint*d*d*smoothstep(.24,.91,m)*.88,1.);
 }`}),!1,3),_g(i,t,c,s,r)}function vg(i,t){let e=[],n=[],s=[.18,.21,.25],r=[.064,.068,.079],a=[.98,.47,.1],o=(h,u,d,p,x,g,f)=>n.push([h,u,d,p,x,g,f]);for(let[h,u,d]of[[-22,-105,4],[22,-108,2]]){let p=d*8;for(let x of[-1,1]){let g=h+x*p*.5;for(let f of[.48,.99])o(h,f,u+3*x,p,.06,.04,s),o(g,f,u,.04,.06,6,s);for(let f=0;f<=d*2;f++){let m=h-p*.5+f*4;o(m,.55,u+3*x,.084,1.1,.084,s),f%2||o(m,1.14,u+3*x,.16,.12,.16,a)}}for(let x=0;x<d;x++){let g=h-p*.5+4+x*8;e.push([g,.84,u]),o(g,.4,u,1.96,.78,1.36,r),o(g,.79,u,2,.07,1.4,s);for(let f of[-1,1])o(g+f*.81,.4,u,.097,.82,1.39,s)}}let c=new Kt({uniforms:{flare:t},vertexShader:`
  varying vec3 rgb;uniform vec4 flare;
  void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   vec3 direct=normalize(flare.xyz-p.xyz);
   rgb=instanceColor*(.64+.24*normal.y+.68*flare.w*max(0.,dot(normal,direct)));
   if(instanceColor.r>.8)rgb=instanceColor;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:"varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.);}"}),l=new dr(new Ri,c,n.length);return l.name="Fuegos \xB7 cercos y balizas",n.forEach(([h,u,d,p,x,g,f],m)=>{l.setMatrixAt(m,new me().makeScale(p,x,g).setPosition(h,u,d)),l.setColorAt(m,new fe(...f))}),i.add(l),e}function _g(i,t,e,n,s){let r=vg(i,n),a=[1,.13,.22],o=[1,.49,.18],c=[1,.73,.32],l=[.66,.82,1],h=[.27,.93,.71],u=[1,.23,.57],d=[[0,-38,39,-95,0,0,17,a],[.43,-13,49,-104,2,3,20,c],[1.41,28,38,-100,5,1,16,l],[2.95,9,42,-109,4,2,16,u],[5.2,-51,34,-102,0,1,14,o],[7.15,31,48,-113,5,0,21,u],[7.65,-21,44,-113,1,0,19,l],[10.25,-43,38,-105,0,3,17,o],[12.58,4,46,-112,3,2,16,c],[12.92,23,40,-112,4,1,15,h],[13.53,-30,48,-102,1,0,20,a],[13.71,0,37,-110,3,3,16,l]],p=[[1.04,-26,39,-105,1,1,15,c],[1.43,24,41,-106,5,1,16,c],[2.62,-29,45,-103,0,0,18,a],[2.86,25,44,-112,4,0,17,l],[3.43,0,50,-108,3,3,21,c]],x=d.concat(p),g=new Float32Array(x.length).fill(-100),f={...e,ages:{value:g},flare:n},m=[],_=[],v=[],y=[],S=Do(),T=(O,F,Y,$)=>{m.push(...O),_.push(...F),v.push(...Y),y.push(...$)},E=t?92:130,R=t?12:18;for(let[O,[,F,Y,$,q,nt,ft,gt]]of x.entries()){let pt=[F,Y,$],z=r[q],Z=s()*1.4-.7,ht=s()*6.283;for(let xt=0;xt<E;xt++){let _t=xt%5===1,Rt=1-2*(xt+.13+.74*s())/E,Jt=ht+xt*2.399963+.17*s(),At=ft*(_t?.38+.26*s():.78+.24*s()),Ut=_t?nt===3?o:l:xt%11===0?[1,.93,.75]:gt;nt===1?(Jt=ht+xt%11*2.4+.09*(s()-.5),Rt=.43+.44*Math.sin(xt%11*2.1)+.09*s(),At=ft*(.62+.41*s())):nt===2?(Rt=(s()-.5)*.062,At=ft*((_t?.49:.94)+s()*.052)):nt===3&&(Rt=Rt*.73+.23);let D=Math.sqrt(Math.max(0,1-Rt*Rt)),Vt=D*Math.cos(Jt)*At,Wt=Rt*At,ne=D*Math.sin(Jt)*At,wt=nt===2?[Vt,Wt*Math.cos(Z)-ne*Math.sin(Z),Wt*Math.sin(Z)+ne*Math.cos(Z)]:[Vt,Wt,ne],Yt=s(),St=nt===3,Bt=(St?2.25:nt===1?1.7:1.16)+s()*1.13,C=(St?.86:nt===2?.33:.56)*(.79+.32*s());for(let w=0;w<R;w++)T(pt,wt,[O,Math.pow(w/R,1.27)*C,Bt,Yt],Ut)}for(let xt=0;xt<60;xt++)T(pt,z,[O,.47*xt/60,-1,xt/60],[1,.55,.27]);for(let xt=0;xt<5;xt++)$e(S,pt,[O,s(),xt,s()],gt);$e(S,z,[O,s(),5,s()],o)}let b=`uniform float ages[${x.length}];`,M=new Kt({...Lr,uniforms:f,vertexShader:b+`
 attribute vec3 velocity,paint;attribute vec4 data;
 varying vec3 ink;uniform float height;
 void main(){
   float delay=data.y,age=ages[int(data.x)],z=age-delay,life=data.z,q=data.w;
   if((life>0.&&(z<0.||z>life))||(life<0.&&(z< -1.02||z>0.))){gl_Position=vec4(4.,4.,4.,1.);gl_PointSize=1.;return;}
   vec3 world=position;float mag;
   if(life<0.){
     float k=1.+z/1.02;
     world=mix(velocity,position,k);
     world.y+=23.*k*(1.-k);
     world.x+=.18*sin(q*73.)*q+.12*sin(19.*k);
     ink=paint*exp(-delay*6.5)*(.62+.38*cos(q*83.));
     mag=q==0.?4.1:2.29;
   }else{
     float air=1.-exp(-z*(1.49+.32*q));
     world+=velocity*air+vec3(.72*z*z,-2.92*z*z,.27*z);
     float head=exp(-delay*5.8);
     float ash=pow(max(0.,.5+.5*sin(z*(36.+13.*q)+q*71.)),5.);
     float burn=(1.-smoothstep(life*.49,life,z))*(.55+.47*head);
     float flicker=mix(.72+.24*ash,.24+ash,smoothstep(.7,1.,q));
     vec3 coal=mix(paint,vec3(1.,.52,.12),smoothstep(.01,1.,delay+.32*z/life));
     ink=coal*(.31+.65*head)*burn*flicker;
     if(delay<.001)ink+=mix(paint,vec3(1.,.91,.71),.57)*burn*.85;
     mag=(delay<.001?4.6:2.85)*(.83+.43*q);
   }
   vec4 mv=modelViewMatrix*vec4(world,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(mag*height/880.*155./max(1.,-mv.z),1.34,10.);
 }`,fragmentShader:`varying vec3 ink;
 void main(){vec2 uv=2.*gl_PointCoord-1.;float d=dot(uv,uv);gl_FragColor=vec4(ink*exp(-3.2*d),1.);}`}),P=Ur(i,{position:[3,m],velocity:[3,_],data:[4,v],paint:[3,y]},M,!0,7);P.name="Fuegos \xB7 cometas y estelas";let U=Ur(i,S,new Kt({...Lr,uniforms:f,vertexShader:b+`
 uniform vec4 flare;
 attribute vec3 pigment;attribute vec4 data;varying vec2 st,drift;varying vec3 tone;
 void main(){
  bool low=data.z==5.;
  float z=ages[int(data.x)]+(low?1.02:0.);
  if(z<0.||z>6.7){gl_Position=vec4(5.,5.,5.,1.);return;}
  st=vec2(uv.x,uv.y*2.-1.);
  float glow=exp(-z*7.);
  float fade=1.-smoothstep(2.,6.7,z);
  float spreading=1.-exp(-2.*z);
  vec3 center=position+vec3(1.67*z,.26*z,.31*z);
  if(data.z>0.&&!low)
   center+=spreading*vec3(sin(data.w*42.)*12.,data.y*16.-6.,cos(data.w*42.)*5.);
  if(low)center.y+=z*.73;
  drift=vec2(-z*.24+data.y*10.,-z*.11+data.w*5.);
  vec4 mv=modelViewMatrix*vec4(center,1.);
  float light=flare.w*exp(-.046*distance(flare.xyz,center));
  if(low){
   mv.xy+=st*vec2(1.,.64)*(2.4+z*.88);
   tone=(pigment*glow*.92+vec3(.093,.097,.115)*(.59+light))*fade;
  }else{
   mv.xy+=st*(7.+data.w*10.*spreading+z*2.2);
   tone=mix(pigment,vec3(.55,.60,.69),smoothstep(.1,2.,z))*(.12*exp(-z*.87)+.035+.21*light)*fade;
   if(data.z==0.)tone+=mix(pigment,vec3(1.),.59)*glow*1.69;
  }
  gl_Position=projectionMatrix*mv;
 }`,fragmentShader:hc+`varying vec2 st,drift;varying vec3 tone;
 void main(){float d=max(0.,1.-dot(st,st));gl_FragColor=vec4(tone*d*d*fbm(st*4.+drift),1.);}`}),!1,6);U.name="Fuegos \xB7 rescoldo y humo";let N=d.map(O=>O[0]-.73),B=new Uint8Array(d.length),X=-100;function L(O){let F=0,Y=0,$=x.length,q=-1;for(let gt=0;gt<x.length;gt++){let pt=x[gt],z;gt<d.length?(O>N[gt]+6.7&&(N[gt]+=17.4+s()*.52-.26,B[gt]=0),z=N[gt],z>=X+1.02&&z<X+5.6&&(B[gt]=1),B[gt]&&(z=1/0)):z=X+pt[0];let Z=g[gt]=z===1/0?-100:O-z;if(Z<-1.02||Z>6.7||($=Math.min(gt,$),q=gt,Z<0))continue;let ht=.68*Math.exp(-Z*6)+.27*Math.exp(-Z*1.45);ht>F&&(Y=gt,F=ht)}n.value.set(x[Y][1],x[Y][2],x[Y][3],F);let nt=Math.max(0,q-$+1),ft=E*R+60;P.geometry.setDrawRange($*ft,nt*ft),U.geometry.setDrawRange($*36,nt*36)}return{update:L,fire(){X=e.time.value}}}async function Uu(i,t,e){let[n,s]=await Promise.all(["cielo","ciudad"].map(async c=>{let l=await fetch("./assets/"+c+".bin");if(!l.ok)throw Error("Falta el recurso "+c);return l.arrayBuffer()})),r=mu(new Uint8Array(n));yg(i,s);let a=new vn(r,2048,320,Pn);a.magFilter=Ee,a.minFilter=yl,a.generateMipmaps=!0,a.wrapS=An,a.needsUpdate=!0;let o=new le(new vr(1400,32,16),new Kt({side:Xe,depthWrite:!1,uniforms:{sky:{value:a},t,flare:e},vertexShader:`varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:`varying vec3 ray;uniform sampler2D sky;uniform float t;uniform vec4 flare;
  float rnd(vec2 v){vec3 a=fract(vec3(v.xyx)*vec3(.1391,.1937,.0973));a+=dot(a,a.zyx+19.1);return fract((a.x+a.z)*a.y);}
  void main(){
   vec3 dir=normalize(ray);
   vec2 d=normalize(dir.xz+vec2(.0001,0.));
   float u=atan(d.x,-d.y)*.159154943+.5,a=max(dir.y,0.);
   float cloud=texture2D(sky,vec2(u+.22+t*.00003,.937-.837*a)).r;
   vec3 night=mix(vec3(.024,.036,.085),vec3(.129,.173,.257),cloud);
   night*=1.-.53*smoothstep(.04,.78,a);
   float hot=exp(-a*11.);
   float urban=.56+.44*smoothstep(-.6,.48,-d.x)+.14*sin(5.*d.y+1.4);
   night+=hot*vec3(.176,.096,.058)*urban*(.65+.6*cloud);
   night+=vec3(.18,.16,.135)*exp(-a*5.6)*cloud*cloud*urban;
   float flash=max(0.,dot(dir,normalize(flare.xyz-cameraPosition)));
   night+=(.05+.46*cloud)*vec3(.97,.53,.36)*pow(flash,14.)*flare.w;
   vec2 st=vec2(u*1200.,a*170.);
   float star=step(.9983,rnd(floor(st)))*(1.-smoothstep(.03,.18,length(fract(st)-.5)));
   night+=vec3(.385,.42,.52)*star*smoothstep(.11,.23,a);
   float horizon=dir.y+(cameraPosition.y+2.08)/6200.;
   vec3 haze=vec3(.078,.092,.147)+urban*vec3(.067,.036,.018);
   vec3 color=mix(haze,night,smoothstep(-.008,.06,horizon));
   gl_FragColor=vec4(color,1.);
  }`}));o.frustumCulled=!1,o.renderOrder=100,i.add(o)}function yg(i,t){let e=new DataView(t),n=t.byteLength/10,s=new Float32Array(n*3),r=new Uint8Array(n*4);for(let l=0;l<n;l++){let h=l*10;s.set([e.getInt16(h,!0)/6,e.getInt16(h+2,!0)/100,e.getInt16(h+4,!0)/6],3*l),r.set(new Uint8Array(t,h+6,4),4*l)}let a=new xe;a.setAttribute("position",new ue(s,3)),a.setAttribute("bulb",new ue(r,4,!0));let o=new Kt({transparent:!0,blending:tn,depthWrite:!1,vertexShader:`attribute vec4 bulb;varying vec3 hue;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    float dist=max(1.,-p.z);
    float power=smoothstep(.02,.66,bulb.a);
    float haze=.19+.32*exp(-dist*.00078);
    hue=sqrt(bulb.rgb)*haze*(.44+power*.67);
    gl_PointSize=clamp(2.1+power*1.44+1000./dist,2.,5.);
   }`,fragmentShader:`varying vec3 hue;
  void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p);
    gl_FragColor=vec4(hue*(exp(-r*30.)+.125*exp(-r*10.)),1.);}`}),c=new _n(a,o);c.name="Luces en el horizonte",i.add(c)}function Fu(i,t){let e=(E=!1)=>new En(1,1,{minFilter:Ee,magFilter:Ee,depthBuffer:E}),n=e(!0),s=e(),r=e(),a=e(),o=e(),c=e(),l=i.getContext(),h=l.getInternalformatParameter(l.RENDERBUFFER,l.RGBA8,l.SAMPLES)||[],d=!t&&[...h].some(E=>E>=2)?Math.min(...[...h].filter(E=>E>=2)):0;n.samples=d<=4?d:0,n.depthTexture=new Ji(1,1,Kn);let p=new Zi,x=new Ns(-1,1,1,-1,0,1),g={depthBuffer:{value:n.depthTexture},occlusion:{value:c.texture},clip:{value:new k},tex:{value:null},stepUv:{value:new Gt},pixel:{value:new Gt},sharp:{value:n.texture},glare:{value:r.texture},aura:{value:o.texture}},f=E=>new Kt({uniforms:g,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,sharp,glare,aura,depthBuffer,occlusion;uniform vec3 clip;uniform vec2 stepUv,pixel;varying vec2 v;
 float lum(vec3 c){return dot(c,vec3(.28,.58,.14));}
 float viewDepth(vec2 q){
  float value=texture2D(depthBuffer,q).r;
  return clip.x/(1.-value*(1.-clip.y));
 }
 float sideLight(vec2 q,float z,float d){
  float dz=z-viewDepth(q);
  float spread=dz*inversesqrt(dz*dz+d*d);
  return spread*(1.-smoothstep(.32,1.28,abs(dz)));
 }
 float pairDepth(vec2 offset,float z,float pixelWorld){
  vec2 d=offset*pixel;
  float r=pixelWorld*length(offset);
  return max(0.,sideLight(v+d,z,r)+sideLight(v-d,z,r)-.115);
 }
 void main(){`+E+"}"}),m=f(`
  float z=viewDepth(v);
  if(z>158.){gl_FragColor=vec4(0.);return;}
  float dx=z*clip.z;
  float radius=clamp(.46/dx,1.4,15.);
  float ao=pairDepth(vec2(.39,.13)*radius,z,dx)+pairDepth(vec2(-.28,.52)*radius,z,dx)
    +pairDepth(vec2(-.78,.32)*radius,z,dx)+pairDepth(vec2(.56,.82)*radius,z,dx);
  ao*=1.-smoothstep(62.,158.,z);
  gl_FragColor=vec4(min(.41,ao*.119),0.,0.,1.);`),_=f(`vec3 light=vec3(0.);
 for(int i=0;i<4;i++){
  vec2 p=vec2(i%2,i/2)*2.-1.;
  vec3 q=texture2D(tex,v+pixel*p*.86).rgb;
  light+=q*smoothstep(.41,.955,max(max(q.r,q.g),q.b))*.25;
 }
 gl_FragColor=vec4(light,1.);`),v=f(`vec3 c=texture2D(tex,v).rgb*.227027;
 c+=(texture2D(tex,v+stepUv*1.384615).rgb+texture2D(tex,v-stepUv*1.384615).rgb)*.316216;
 c+=(texture2D(tex,v+stepUv*3.230769).rgb+texture2D(tex,v-stepUv*3.230769).rgb)*.070270;
 gl_FragColor=vec4(c,1.);`),y=f(`
 vec3 c=texture2D(sharp,v).rgb;
 vec3 n=texture2D(sharp,v+vec2(0.,pixel.y)).rgb;
 vec3 s=texture2D(sharp,v-vec2(0.,pixel.y)).rgb;
 vec3 e=texture2D(sharp,v+vec2(pixel.x,0.)).rgb;
 vec3 w=texture2D(sharp,v-vec2(pixel.x,0.)).rgb;
 float lx=abs(lum(e)-lum(w)),ly=abs(lum(n)-lum(s));
 float edge=smoothstep(.047,.41,max(lx,ly));
 c=mix(c,mix((n+s)*.5,(e+w)*.5,smoothstep(-.1,.1,ly-lx)),edge*.30);
 vec3 bloom=texture2D(glare,v).rgb*.37+texture2D(aura,v).rgb*.79;
 c*=1.-texture2D(occlusion,v).r*(1.-smoothstep(.28,.78,lum(c)));
 c=c*(1.155-.155*c)+bloom*(1.-.978*c);
 c=mix(vec3(lum(c)),c,1.018);
 c+=vec3(.023,.012,-.005)*c*(1.-c);
 float vig=dot(v-.5,v-.5);c*=1.025-.40*vig;
 c+=.0055*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 gl_FragColor=vec4(clamp(c,0.,1.),1.);`),S=new le(new fi(2,2),y);S.frustumCulled=!1,p.add(S);function T(E,R,b,M=0,P=0){S.material=E,g.tex.value=R.texture,g.stepUv.value.set(M/R.width,P/R.height),i.setRenderTarget(b),i.render(p,x)}return{resize(E,R){c.setSize(Math.ceil(E/(t?3:2)),Math.ceil(R/(t?3:2))),n.setSize(E,R),g.pixel.value.set(1/E,1/R);for(let b of[s,r])b.setSize(Math.ceil(E/3),Math.ceil(R/3));for(let b of[a,o])b.setSize(Math.ceil(E/11),Math.ceil(R/11))},render(E,R){g.clip.value.set(R.near,R.near/R.far,2/(n.height*R.projectionMatrix.elements[5])),i.setRenderTarget(n),i.render(E,R),T(m,n,c),T(_,n,r),T(v,r,s,1.2,0),T(v,s,r,0,1.2),T(v,r,a,4.8,0),T(v,a,o,0,1.22),T(y,n,null)}}}var he=i=>document.getElementById(i),vi=matchMedia("(pointer:coarse)").matches||/Android|iPad|iPhone|iPod/.test(navigator.userAgent),zi=he("view"),Wn=he("scene"),Fo=he("loading"),os=he("help"),In=(...i)=>new k(...i),He=Re.clamp,Nu=4,Ou=!1,zu=0,Bu=!1,Lo=i=>{Nu+=i,he("bar").style.width=Nu+"%"};function Uo(i,t=2600){clearTimeout(zu),he("hint").textContent=i,he("hint").classList.add("on"),zu=setTimeout(()=>he("hint").classList.remove("on"),t)}function ku(i){Bu=!0,console.error(i),Fo.hidden=!1,Fo.classList.remove("done"),he("message").textContent="No se pudo iniciar la escena 3D. Revis\xE1 tu conexi\xF3n y que WebGL est\xE9 habilitado.",he("retry").hidden=!1}async function bg(){let i=new To({canvas:zi,alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1});i.info.autoReset=!1;let t=new Zi;t.fog=new fr(1053482,.00335);let e=new Ze(46,1,.14,6700),n=he("surface"),s=new Po(e,n);s.enableDamping=!0,s.dampingFactor=.115,s.zoomSpeed=1.05,s.panSpeed=.85,s.rotateSpeed=.61,s.minDistance=1.9,s.maxDistance=1040,s.minPolarAngle=.033,s.maxPolarAngle=Math.PI*.66,s.screenSpacePanning=!0,s.zoomToCursor=!1;let r=Fu(i,vi),a={value:0},o={value:0},c={value:new Se(0,35,-100,0)},l=1,h=0,u=0,d=!0,p=!0,x=!1,g=eu(_t),f=matchMedia("(prefers-reduced-motion: reduce)"),m=null,_=!1,v=0;function y(G,it){if(!it)return $l(G,e.aspect);let Lt=69+He((.52-e.aspect)*230,0,45);return[In(-3,12.8,Lt),In(-1,15,0)]}function S(){return $l(0,e.aspect)}function T(){let G=Wn.clientWidth||1,it=Wn.clientHeight||1,Lt=e.aspect,Qt=d;e.aspect=G/it,e.fov=He(2*Math.atan(Math.tan(.398)*1.56/e.aspect)*180/Math.PI,42.5,69),e.updateProjectionMatrix();let oe=Math.min(vi?2.65:2,devicePixelRatio,Math.sqrt((vi?167e4:252e4)/(G*it)))*l;if(h=Math.max(2,Math.round(G*oe)),u=Math.max(2,Math.round(it*oe)),i.setSize(h,u,!1),r.resize(h,u),o.value=u,d||p&&Math.abs(Lt-e.aspect)>1e-4){let[re,_e]=S();e.position.copy(re),s.target.copy(_e),s.update(),d=!1}if(!Qt&&Math.abs(Lt-e.aspect)>1e-4&&!p){if(m=null,q?.place!==void 0){let re=q;if(Math.abs(Math.log(Lt/e.aspect))>.29)_t(re.place,_,!0);else{let[_e,Ue]=y(re.place,_),Ne=_e.sub(re.endEye),Ke=Ue.sub(re.endCenter);re.shiftEye.add(Ne),re.shiftTarget.add(Ke),re.endEye.add(Ne),re.endCenter.add(Ke)}}else if(x&&g.selected>0){let[re,_e]=y(g.selected,_);e.position.copy(re),s.target.copy(_e),s.update()}}}T();let E=Lu(t,vi,a,o,c);Lo(8);let R=async(G,it)=>{let Lt=await G(t,vi,c);return Lo(it),Lt},[b,M,P,U]=await Promise.all([R(Su,24),R(Cu,23),R(Iu,20),R(gu,5),Uu(t,a,c).then(()=>Lo(9))]),N=au(t,vi);he("message").textContent="Encendiendo las luces";let B=new Set,X=In(),L=In(),O=In(),F=[[270,81,335,179,8,327],[237,53,318,190,7,311],[186,32,259,165,5,286],[133,23,267,71,3,265],[82,13,287,48,4,277],[38,21,258,8,4,193],[38,40,158,14,5,75],[32,26,83,1,6,12],[6.7,10.4,52.6,0,7.6,2],[-17,8,37,0,7,0],[-24,15,22,-2,5,3],[-5,25,26,0,3,19],[26,19,49,2,6,7],[16,32,97,-15,5,27],[-43,29,148,-107,6,120],[-96,12,151,-135,6,120],[-102,10,121,-135,5,120],[-74,29,151,-134,4,134],[-32,55,208,-74,5,310],[-15,29,282,-34,3,341],[-41,16,349,-55,2,412],[-74,32,444,-75,1,486],[-35,66,521,-44,4,443],[31,82,489,11,3,384],[120,55,441,206,8,376],[215,32,421,224,8,371],[275,40,383,205,6,356]],Y=new Us(F.map(G=>In(...G.slice(0,3))),!0,"catmullrom",.43),$=new Us(F.map(G=>In(...G.slice(3))),!0,"catmullrom",.32),q=null,nt=!1,ft=0,gt=!1,pt=-1,z=s.target;function Z(){let G=e.position.clone(),it=z.clone();s.enableDamping=!1,s.update(),s.enableDamping=!0,e.position.copy(G),z.copy(it),e.lookAt(z)}function ht(){q=null,nt=!1,p=!1,x=!1,gt=!1,m=null,_=!1,pt>=0&&(pt=-1,at(!1)),g.selected===-1&&g.set(0),he("tour").setAttribute("aria-pressed","false"),he("tour").lastElementChild.textContent="Vuelo",he("hint").classList.remove("on")}function xt(G,it,Lt=0){st(!1),Z(),q={...iu(e.position.clone(),z.clone(),G,it,e.aspect,f.matches,Lt),at:a.value}}function _t(G,it=!1,Lt=!1){if(!Lt&&G===0&&(q?.home||p))return;let Qt=G===0&&m,kt=q,oe=Lt&&pt>=0;if(ht(),st(!1),B.clear(),g.set(G),_=it,it&&(he("zone").textContent="Fuegos artificiales"),Qt){let re=kt?He((a.value-kt.at)/kt.duration,0,1):1;q={...su(Qt,re),at:a.value}}else{let[re,_e]=y(G,it),[Ue,Ne]=S();xt(re,_e),G>0&&Ue.distanceTo(e.position)<.05&&Ne.distanceTo(z)<.05&&(m=q)}q.home=G===0,q.place=G,[q.endEye,q.endCenter]=y(G,it),q.shiftEye=In(),q.shiftTarget=In(),oe&&ut()}function Rt(){_t(0)}function Jt(){if(nt){let G=!q;ht(),gt=G;return}gt||(ht(),ft=0,xt(Y.getPoint(0).lerp($.getPoint(0),-He((1.12-e.aspect)*.59,0,.45)),$.getPoint(0))),g.set(-1),gt=!1,nt=!0,he("tour").setAttribute("aria-pressed","true"),he("tour").lastElementChild.textContent="Pausa"}let At=!1,Ut=null,D=null,Vt=0,Wt=0,ne=0,wt=0,Yt=he("stick"),St=new Gt,Bt=In(),C=new Cn,w=he("pilot");function W(){St.set(0,0),Yt.firstElementChild.style.transform="",Ut=D=null,Vt=wt=0,Bt.set(0,0,0)}function st(G){At!==G&&(ht(),B.clear(),W(),G&&(Z(),C.setFromQuaternion(e.quaternion,"YXZ"),Wt=C.y,ne=C.x,Uo(vi?"Arrastr\xE1 para mirar \xB7 Us\xE1 la palanca":"Movete con W A S D \xB7 Arrastr\xE1 para mirar",2800)),s.enabled=!G,At=G,w.setAttribute("aria-pressed",String(G)),w.title=G?"Volver a girar en \xF3rbita":"Pilotar en primera persona",w.setAttribute("aria-label",w.title),he("flightpad").hidden=!G,G||s.update())}w.onclick=()=>st(!At),zi.addEventListener("pointerdown",G=>{!At||Ut||(Ut=[G.pointerId,G.clientX,G.clientY],zi.setPointerCapture(G.pointerId),he("hint").classList.remove("on"))}),zi.addEventListener("pointermove",G=>{if(!At||!Ut||G.pointerId!==Ut[0])return;let it=1.92/Math.min(Wn.clientWidth,Wn.clientHeight);Wt-=(G.clientX-Ut[1])*it,ne=He(ne-(G.clientY-Ut[2])*it,-1.475,1.362),Ut[1]=G.clientX,Ut[2]=G.clientY}),zi.addEventListener("lostpointercapture",G=>{G.pointerId===Ut?.[0]&&(Ut=null)}),zi.addEventListener("wheel",G=>{At&&(G.preventDefault(),wt=He(wt-G.deltaY*(G.deltaMode===1?.92:.04),-14,14))},{passive:!1});let ot=G=>{let it=Yt.getBoundingClientRect(),Lt=it.width*.306;St.set((G.clientX-it.left-it.width*.5)/Lt,(G.clientY-it.top-it.height*.5)/Lt).clampLength(0,1),Yt.firstElementChild.style.transform="translate("+St.x*Lt+"px,"+St.y*Lt+"px)"};Yt.onpointerdown=G=>{D=G.pointerId,Yt.setPointerCapture(G.pointerId),ot(G)},Yt.onpointermove=G=>{D===G.pointerId&&ot(G)},Yt.onlostpointercapture=()=>{St.set(0,0),Yt.firstElementChild.style.transform="",D=null};for(let G of["up","down"]){let it=he(G);it.onpointerdown=Lt=>{it.setPointerCapture(Lt.pointerId),Vt=G==="up"?1:-1},it.onlostpointercapture=()=>{Vt=0}}function tt(G){e.rotation.set(ne,Wt,0,"YXZ");let it=Qt=>Number(B.has(Qt));e.getWorldDirection(X),L.crossVectors(X,e.up).normalize(),O.copy(L).multiplyScalar(St.x+it("d")+it("arrowright")-it("a")-it("arrowleft")),O.addScaledVector(X,-St.y+it("w")+it("arrowup")-it("s")-it("arrowdown")),O.y+=Vt+it("e")-it("q"),Bt.lerp(O.clampLength(0,1).multiplyScalar((B.has("shift")?31:12)*(1+Math.min(6,Math.max(0,e.position.y-25)*.024))),1-Math.exp(-10*G));let Lt=wt*(1-Math.exp(-8*G));wt-=Lt,e.position.addScaledVector(Bt,G).addScaledVector(X,Lt),Mt(),z.copy(e.position).addScaledVector(X,10),e.updateMatrixWorld()}function Ot(G){if(At){tt(G);return}if(q){let it=q,Lt=He((a.value-it.at)/it.duration,0,1);if(it.sample(Lt,e.position,z),it.place!==void 0){let Qt=Lt*Lt*(3-2*Lt);e.position.addScaledVector(it.shiftEye,Qt),z.addScaledVector(it.shiftTarget,Qt)}Lt===1&&(it.home&&(p=!0),x=it.place>0,q=null)}else if(nt)ft=(ft+G/139)%1,Y.getPoint(ft,e.position),$.getPoint(ft,z),e.position.y+=.11*Math.sin(a.value*1.48),e.position.lerp(z,-He((1.12-e.aspect)*.59,0,.45));else if(B.size){let it=Lt=>Number(B.has(Lt));e.getWorldDirection(X),L.crossVectors(X,e.up).normalize(),O.copy(L).multiplyScalar(it("d")+it("arrowright")-it("a")-it("arrowleft")),O.addScaledVector(X,it("w")+it("arrowup")-it("s")-it("arrowdown")),O.y+=it("e")-it("q"),O.normalize().multiplyScalar(G*((B.has("shift")?34:11)*(1+Math.min(6,Math.max(0,e.position.y-25)*.024)))),e.position.add(O),z.add(O)}!q&&!nt&&s.update(G),z.x=He(z.x,-253,454),z.z=He(z.z,-165,659),z.y=He(z.y,.7,210),Mt(),e.lookAt(z),e.updateMatrixWorld()}function Mt(){e.position.x=He(e.position.x,-685,895),e.position.z=He(e.position.z,-637,1125),e.position.y=He(e.position.y,1.82,955),Math.abs(e.position.x)<13.4&&Math.abs(e.position.z)<8.1&&(e.position.y=Math.max(3.65,e.position.y))}s.addEventListener("start",ht);let Ft=new yr,Dt=new Gt,lt=new Set,dt=null,rt=null,ct=null,et=()=>{dt?.pin.classList.remove("held"),dt=null},yt=()=>{lt.clear(),et(),rt=null,ct=null,g.gesture(!1)};n.addEventListener("pointerdown",G=>{if(lt.add(G.pointerId),lt.size>1||!G.isPrimary){et(),ct=null,rt=null,g.gesture(!0);return}let it=G.target.closest(".poi");it&&G.button===0&&(dt={id:G.pointerId,pin:it,x:G.clientX,y:G.clientY},it.classList.add("held"),rt=null,ct=null)},!0),n.addEventListener("pointermove",G=>{lt.has(G.pointerId)&&(dt&&Math.hypot(G.clientX-dt.x,G.clientY-dt.y)>8&&et(),dt||g.gesture(!0))},!0);function I(G){if(!lt.delete(G.pointerId))return;let it=dt?.id===G.pointerId&&G.type==="pointerup"&&Math.hypot(G.clientX-dt.x,G.clientY-dt.y)<=8?dt.pin:null;et(),lt.size||g.gesture(!1),G.type!=="pointerup"&&(ct=null,rt=null),it&&_t(+it.id.substring(3))}for(let G of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(G,I,!0);window.addEventListener("blur",yt),document.addEventListener("visibilitychange",yt),zi.addEventListener("pointerdown",G=>{if(At||!G.isPrimary){ct=null;return}ct=[G.clientX,G.clientY,performance.now()]}),n.addEventListener("pointerup",G=>{if(!(!ct||Math.hypot(G.clientX-ct[0],G.clientY-ct[1])>7||performance.now()-ct[2]>350)){if(rt&&performance.now()-rt[2]<340&&Math.hypot(rt[0]-G.clientX,rt[1]-G.clientY)<28){rt=null,ht(),Dt.set(2*G.clientX/Wn.clientWidth-1,1-2*G.clientY/Wn.clientHeight),Ft.setFromCamera(Dt,e);let it=Math.min(980,e.position.distanceTo(z)),Lt=Ft.ray.direction.z;if(Math.abs(Lt)>.01){let oe=(3-e.position.z)/Lt,re=Ft.ray.at(oe,In());oe>0&&re.y>=1&&re.y<15&&Math.abs(re.x)<19.8?it=oe:Ft.ray.direction.y<-.06&&(it=He((1.6-e.position.y)/Ft.ray.direction.y,4,970))}let Qt=Ft.ray.at(it,In()),kt=e.position.clone().lerp(Qt,.46);Qt.y=He(Qt.y,1.3,49),kt.y=Math.max(kt.y,2.4),xt(kt,Qt,.85)}else rt=ct;ct=null}});function mt(G){if(At){wt=He(wt+(G<1?5:-5),-14,14);return}ht();let it=e.position.clone().sub(z);it.setLength(He(it.length()*G,2,1020)),xt(z.clone().add(it),z.clone(),.36)}he("home").onclick=Rt,he("tour").onclick=Jt,he("plus").onclick=()=>mt(.72),he("minus").onclick=()=>mt(1.38);function at(G){he("fire").classList.toggle("active",G),he("fire").disabled=G}function ut(){at(!0),pt=a.value+Math.max(0,(q?.duration||0)-.7)}function Q(){(!_||!x)&&_t(6,!0),ut()}he("fire").onclick=Q;for(let G of Wn.querySelectorAll("button")){if(G.closest("#flightpad,#pins"))continue;let it;G.addEventListener("touchstart",Lt=>{it=Lt.changedTouches[0]},{passive:!0}),G.addEventListener("touchend",Lt=>{let Qt=Lt.changedTouches[0];!it||Qt.identifier!==it.identifier||(Lt.cancelable&&(Lt.preventDefault(),Math.hypot(Qt.clientX-it.clientX,Qt.clientY-it.clientY)<17&&G.click()),it=null)},{passive:!1})}let j=vu(he("music"),Uo);he("guide").onclick=()=>{B.clear(),W(),os.showModal()},os.addEventListener("click",G=>{let it=os.getBoundingClientRect();G.target===os&&(G.clientX<it.left||G.clientX>it.right||G.clientY<it.top||G.clientY>it.bottom)&&os.close()}),document.fullscreenEnabled||(he("full").hidden=!0),he("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await Wn.requestFullscreen()}catch{Uo("Pantalla completa no disponible")}},document.addEventListener("fullscreenchange",()=>{let G=he("full");G.title=document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa",G.setAttribute("aria-label",G.title),T()}),window.addEventListener("keydown",G=>{if(os.open||G.ctrlKey||G.metaKey||G.altKey)return;let it=G.key.toLowerCase();(it==="r"||it==="escape")&&Rt(),it==="p"&&!G.repeat&&st(!At),it==="f"&&he("full").click(),it==="m"&&!G.repeat&&music.click(),it===" "&&G.target.tagName!=="BUTTON"&&!G.repeat&&(G.preventDefault(),Jt()),["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(it)&&(ht(),G.preventDefault(),B.add(it))}),window.addEventListener("keyup",G=>B.delete(G.key.toLowerCase())),window.addEventListener("blur",()=>{B.clear(),W()}),window.addEventListener("resize",T),"ResizeObserver"in window&&new ResizeObserver(()=>{Math.abs(Wn.clientWidth/Wn.clientHeight-e.aspect)>1e-4&&T()}).observe(Wn),T();let vt=performance.now(),Et=0,zt=0,Pt=0;document.addEventListener("visibilitychange",()=>{vt=performance.now(),j.visibility(document.hidden)});let jt=new URLSearchParams(location.search).has("stats"),ve=0;function ke(G){if(Bu)return;if(document.hidden||os.open){vt=G,requestAnimationFrame(ke);return}let it=Math.max(1e-4,(G-vt)*.001),Lt=Math.min(.083,it);if(vt=G,a.value>1.2&&(Et+=it,++zt,Et>2.2)){ve=zt/Et;let re=vi?29:39,_e=vi?48:57,Ue=l;ve<re?l=Math.max(.59,l-.12):!q&&ve>_e&&G-Pt>6200&&(l=Math.min(1,l+.07)),l!==Ue&&(T(),Pt=G),zt=Et=0}a.value+=Lt,Ot(Lt);let Qt=a.value;j.update(e.position),pt>=0&&Qt>=pt&&(pt=-1,E.fire(),v=Qt+5.4),v&&Qt>v&&(v=0,at(!1));let kt=Math.min(8,.14+Math.max(0,e.position.y-25)*.014);Math.abs(e.near-kt)>5e-4&&(e.near=kt,e.updateProjectionMatrix());let oe=!q&&!nt&&!At&&e.position.y>83&&e.position.distanceTo(z)>204;oe&&!x&&g.selected>0&&g.set(0),g.draw(e,oe&&g.selected===0),E.update(Qt),b(Qt,e,l),M(Qt,e,l),P(Qt,e,l),U(Qt,e,l,u),N(Qt,e,l),i.info.reset(),r.render(t,e),jt&&(window.playback={audio:j.state,t:Qt,w:h,h:u,quality:l,piloting:At,touring:nt,place:g.selected,transit:!!q,leg:q?.duration,fireView:_,fireCooldown:v,fps:ve,position:e.position.toArray(),target:z.toArray(),...i.info.render}),Ou||(Ou=!0,Lo(7),requestAnimationFrame(()=>{Fo.classList.add("done"),setTimeout(()=>{Fo.hidden=!0,p&&Uo("Toc\xE1 una p\xFAa para volar al sector",3900)},770)})),requestAnimationFrame(ke)}zi.addEventListener("webglcontextlost",G=>{G.preventDefault(),ku(new Error("Contexto WebGL suspendido"))}),i.compile(t,e),ke(performance.now())}bg().catch(ku);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
