(()=>{var ll="170";var nu=0,Zl=1,iu=2;var Jc=1,cl=2,Vn=3,ci=0,Ge=1,Se=2,oi=0,es=1,$l=2,Kl=3,Jl=4,su=5,bi=100,ru=101,au=102,ou=103,lu=104,cu=200,hu=201,uu=202,du=203,Ya=204,qa=205,fu=206,pu=207,mu=208,gu=209,xu=210,vu=211,_u=212,yu=213,Mu=214,Za=0,$a=1,Ka=2,rs=3,Ja=4,ja=5,Qa=6,to=7,jc=0,bu=1,Su=2,li=0,Eu=1,Tu=2,wu=3,hl=4,Au=5,Ru=6,Cu=7;var Qc=300,as=301,os=302,eo=303,no=304,qr=306,Ai=1e3,Ti=1001,io=1002,Mn=1003,Pu=1004;var tr=1005;var Pn=1006,pa=1007;var wi=1008;var qn=1009,th=1010,eh=1011,Us=1012,ul=1013,Ri=1014,Wn=1015,zs=1016,dl=1017,fl=1018,ls=1020,nh=35902,ih=1021,sh=1022,yn=1023,rh=1024,ah=1025,ns=1026,cs=1027,oh=1028,pl=1029,lh=1030,ml=1031;var gl=1033,br=33776,Sr=33777,Er=33778,Tr=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,vo=37814,_o=37815,yo=37816,Mo=37817,bo=37818,So=37819,Eo=37820,To=37821,wr=36492,wo=36494,Ao=36495,ch=36283,Ro=36284,Co=36285,Po=36286;var Ar=2300,Io=2301,ma=2302,jl=2400,Ql=2401,tc=2402;var Iu=3200,Lu=3201;var hh=0,Du=1,ai="",Te="srgb",ps="srgb-linear",Zr="linear",ge="srgb";var zi=7680;var ec=519,Uu=512,Nu=513,Fu=514,uh=515,Bu=516,Ou=517,ku=518,zu=519,nc=35044;var ic="300 es",Xn=2e3,Rr=2001,hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ga=Math.PI/180,Lo=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Hu(i,t){return(i%t+t)%t}function xa(i,t,e){return(1-e)*i+e*t}function Ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],b=s[1],_=s[4],v=s[7],U=s[2],T=s[5],R=s[8];return r[0]=o*x+a*b+l*U,r[3]=o*m+a*_+l*T,r[6]=o*d+a*v+l*R,r[1]=c*x+h*b+u*U,r[4]=c*m+h*_+u*T,r[7]=c*d+h*v+u*R,r[2]=f*x+p*b+g*U,r[5]=f*m+p*_+g*T,r[8]=f*d+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},va=new jt;function dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){let i=Cr("canvas");return i.style.display="block",i}var sc={};function Is(i){i in sc||(sc[i]=!0,console.warn(i))}function Gu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Zr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rc=[.64,.33,.3,.6,.15,.06],ac=[.2126,.7152,.0722],oc=[.3127,.329],lc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[ps]:{primaries:rc,whitePoint:oc,transfer:Zr,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:ac,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:rc,whitePoint:oc,transfer:ge,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:ac,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});var Hi,Do=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=Cr("canvas")),Hi.width=t.width,Hi.height=t.height;let n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yu=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_a(s[o].image)):r.push(_a(s[o]))}else r=_a(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qu=0,nn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=Pn,o=wi,a=yn,l=qn,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Hs(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Qc;nn.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,U=(d+1)/2,T=(h+f)/4,R=(u+x)/4,I=(g+m)/4;return _>v&&_>U?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=R/n):v>U?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=R/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,b=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let U=Math.sqrt(_),T=Math.atan2(U,d*b);m=Math.sin(m*T)/U,a=Math.sin(a*T)/U}let v=a*b;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ya=new N,hc=new cn,Ci=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),nr.subVectors(this.max,ws),Vi.subVectors(t.a,ws),Gi.subVectors(t.b,ws),Wi.subVectors(t.c,ws),ti.subVectors(Gi,Vi),ei.subVectors(Wi,Gi),mi.subVectors(Vi,Wi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-mi.z,mi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,mi.z,0,-mi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-mi.y,mi.x,0];return!Ma(e,Vi,Gi,Wi,nr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Vi,Gi,Wi,nr))?!1:(ir.crossVectors(ti,ei),e=[ir.x,ir.y,ir.z],Ma(e,Vi,Gi,Wi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new N,new N,new N,new N,new N,new N,new N,new N],xn=new N,er=new Ci,Vi=new N,Gi=new N,Wi=new N,ti=new N,ei=new N,mi=new N,ws=new N,nr=new N,ir=new N,gi=new N;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);let a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zu=new Ci,As=new N,ba=new N,Ns=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(ba)),this.expandByPoint(As.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new N,Sa=new N,sr=new N,ni=new N,Ea=new N,rr=new N,Ta=new N,Fo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sr),a=ni.dot(this.direction),l=-ni.dot(sr),c=ni.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(sr,f),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){Ea.subVectors(e,t),rr.subVectors(n,t),Ta.crossVectors(Ea,rr);let o=this.direction.dot(Ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);let l=a*this.direction.dot(rr.crossVectors(ni,rr));if(l<0)return null;let c=a*this.direction.dot(Ea.cross(ni));if(c<0||l+c>o)return null;let h=-a*ni.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,Ku)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ii.crossVectors(n,tn),ii.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ii.crossVectors(n,tn)),ii.normalize(),ar.crossVectors(tn,ii),s[0]=ii.x,s[4]=ar.x,s[8]=tn.x,s[1]=ii.y,s[5]=ar.y,s[9]=tn.y,s[2]=ii.z,s[6]=ar.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],b=n[3],_=n[7],v=n[11],U=n[15],T=s[0],R=s[4],I=s[8],S=s[12],M=s[1],A=s[5],k=s[9],B=s[13],G=s[2],j=s[6],q=s[10],nt=s[14],Y=s[3],ht=s[7],gt=s[11],vt=s[15];return r[0]=o*T+a*M+l*G+c*Y,r[4]=o*R+a*A+l*j+c*ht,r[8]=o*I+a*k+l*q+c*gt,r[12]=o*S+a*B+l*nt+c*vt,r[1]=h*T+u*M+f*G+p*Y,r[5]=h*R+u*A+f*j+p*ht,r[9]=h*I+u*k+f*q+p*gt,r[13]=h*S+u*B+f*nt+p*vt,r[2]=g*T+x*M+m*G+d*Y,r[6]=g*R+x*A+m*j+d*ht,r[10]=g*I+x*k+m*q+d*gt,r[14]=g*S+x*B+m*nt+d*vt,r[3]=b*T+_*M+v*G+U*Y,r[7]=b*R+_*A+v*j+U*ht,r[11]=b*I+_*k+v*q+U*gt,r[15]=b*S+_*B+v*nt+U*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],b=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,_=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,U=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=e*b+n*_+s*v+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=b*R,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*R,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*R,t[4]=_*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*R,t[8]=v*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*d-e*u*d)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*R,t[12]=U*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,b=l*c,_=l*h,v=l*u,U=n.x,T=n.y,R=n.z;return s[0]=(1-(x+d))*U,s[1]=(p+v)*U,s[2]=(g-_)*U,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+d))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+_)*R,s[9]=(m-b)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),o=Xi.set(s[4],s[5],s[6]).length(),a=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);let c=1/r,h=1/o,u=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===Xn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Rr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,p=(n+s)*h,g,x;if(a===Xn)g=(o+r)*u,x=-2*u;else if(a===Rr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xi=new N,vn=new Re,$u=new N(0,0,0),Ku=new N(1,1,1),ii=new N,ar=new N,tn=new N,uc=new Re,dc=new cn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ju=0,fc=new N,Yi=new cn,kn=new Re,or=new N,Rs=new N,ju=new N,Qu=new cn,pc=new N(1,0,0),mc=new N(0,1,0),gc=new N(0,0,1),xc={type:"added"},td={type:"removed"},qi={type:"childadded",child:null},wa={type:"childremoved",child:null},qe=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new hn,n=new cn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new jt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(mc,t)}rotateZ(t){return this.rotateOnAxis(gc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(mc,t)}translateZ(t){return this.translateOnAxis(gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Rs,or,this.up):kn.lookAt(or,Rs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(kn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xc),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(td),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new N,zn=new N,Aa=new N,Hn=new N,Zi=new N,$i=new N,vc=new N,Ra=new N,Ca=new N,Pa=new N,Ia=new xe,La=new xe,Da=new xe,Si=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),zn.subVectors(n,e),Aa.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(zn),l=_n.dot(Aa),c=zn.dot(zn),h=zn.dot(Aa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ia.setScalar(0),La.setScalar(0),Da.setScalar(0),Ia.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(La,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),zn.subVectors(t,e),_n.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),_n.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zi.subVectors(s,n),$i.subVectors(r,n),Ra.subVectors(t,n);let l=Zi.dot(Ra),c=$i.dot(Ra);if(l<=0&&c<=0)return e.copy(n);Ca.subVectors(t,s);let h=Zi.dot(Ca),u=$i.dot(Ca);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Zi,o);Pa.subVectors(t,r);let p=Zi.dot(Pa),g=$i.dot(Pa);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector($i,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return vc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(vc,a);let d=1/(m+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(Zi,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Hu(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ae.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ye(Ve.r*255,0,255))*65536+Math.round(Ye(Ve.g*255,0,255))*256+Math.round(Ye(Ve.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Te){ae.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(lr);let n=xa(si.h,lr.h,e),s=xa(si.s,lr.s,e),r=xa(si.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new ee;ee.NAMES=fh;var ed=0,Pi=class extends hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Hs(),this.name="",this.blending=es,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=qa,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new N,cr=new zt,ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Dr=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},nd=0,on=new Re,Na=new qe,Ki=new N,en=new Ci,Cs=new Ci,Ne=new N,Je=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(en.min,Cs.min),en.expandByPoint(Ne),Ne.addVectors(en.max,Cs.max),en.expandByPoint(Ne)):(en.expandByPoint(Cs.min),en.expandByPoint(Cs.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(t,c),Ne.add(Ki)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new N,l[I]=new N;let c=new N,h=new N,u=new N,f=new zt,p=new zt,g=new zt,x=new N,m=new N;function d(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,S=b.length;I<S;++I){let M=b[I],A=M.start,k=M.count;for(let B=A,G=A+k;B<G;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new N,v=new N,U=new N,T=new N;function R(I){U.fromBufferAttribute(s,I),T.copy(U);let S=a[I];_.copy(S),_.sub(U.multiplyScalar(U.dot(S))).normalize(),v.crossVectors(T,S);let A=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,A)}for(let I=0,S=b.length;I<S;++I){let M=b[I],A=M.start,k=M.count;for(let B=A,G=A+k;B<G;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=new Re,xi=new Fo,hr=new Ns,yc=new N,ur=new N,dr=new N,fr=new N,Fa=new N,pr=new N,Mc=new N,mr=new N,tt=class extends qe{constructor(t=new Je,e=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fa.fromBufferAttribute(u,t),o?pr.addScaledVector(Fa,h):pr.addScaledVector(Fa.sub(e),h))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(hr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(hr,yc)===null||xi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(_c.copy(r).invert(),xi.copy(t.ray).applyMatrix4(_c),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,U=_;v<U;v+=3){let T=a.getX(v),R=a.getX(v+1),I=a.getX(v+2);s=gr(this,d,t,n,c,h,u,T,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=gr(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,U=_;v<U;v+=3){let T=v,R=v+1,I=v+2;s=gr(this,d,t,n,c,h,u,T,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=m,_=m+1,v=m+2;s=gr(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function id(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ci,a),l===null)return null;mr.copy(a),mr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ur),i.getVertexPosition(l,dr),i.getVertexPosition(c,fr);let h=id(i,t,e,n,ur,dr,fr,Mc);if(h){let u=new N;Si.getBarycoord(Mc,ur,dr,fr,u),s&&(h.uv=Si.getInterpolatedAttribute(s,a,l,c,u,new zt)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,l,c,u,new zt)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Si.getNormal(ur,dr,fr,f.normal),h.face=f,h.barycoord=u}return h}var Ft=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(x,m,d,b,_,v,U,T,R,I,S){let M=v/R,A=U/I,k=v/2,B=U/2,G=T/2,j=R+1,q=I+1,nt=0,Y=0,ht=new N;for(let gt=0;gt<q;gt++){let vt=gt*A-B;for(let Vt=0;Vt<j;Vt++){let $t=Vt*M-k;ht[x]=$t*b,ht[m]=vt*_,ht[d]=G,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[d]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Vt/R),u.push(1-gt/I),nt+=1}}for(let gt=0;gt<I;gt++)for(let vt=0;vt<R;vt++){let Vt=f+vt+j*gt,$t=f+vt+j*(gt+1),et=f+(vt+1)+j*(gt+1),ct=f+(vt+1)+j*gt;l.push(Vt,$t,ct),l.push($t,et,ct),Y+=6}a.addGroup(p,Y,S),p+=Y,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var rd={clone:hs,merge:Xe},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Nr=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new N,bc=new zt,Sc=new zt,Fe=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Sc),e.subVectors(Sc,bc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ji=-90,ji=1,Bo=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Ji,ji,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Ji,ji,t,e);r.layers=this.layers,this.add(r);let o=new Fe(Ji,ji,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Ji,ji,t,e);a.layers=this.layers,this.add(a);let l=new Fe(Ji,ji,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Ji,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends nn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:oi});r.uniforms.tEquirect.value=e;let o=new tt(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=Pn),new Bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ba=new N,ld=new N,cd=new jt,Gn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ba.subVectors(n,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cd.getNormalMatrix(t),s=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new Ns,xr=new N,Fs=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-p,v-d).normalize(),n[1].setComponents(l+r,f+c,m+p,v+d).normalize(),n[2].setComponents(l+o,f+h,m+g,v+b).normalize(),n[3].setComponents(l-o,f-h,m-g,v-b).normalize(),n[4].setComponents(l-a,f-u,m-x,v-_).normalize(),e===Xn)n[5].setComponents(l+a,f+u,m+x,v+_).normalize();else if(e===Rr)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ce=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let _=b+c*d,v=b+c*(d+1),U=b+1+c*(d+1),T=b+1+c*d;p.push(_,v,T),p.push(v,U,T)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ud=`#define PI 3.141592653589793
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
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`struct PhysicalMaterial {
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
}`,uf=`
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,Bp=`#define TOON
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
}`,Op=`#define TOON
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
}`,kp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:xd,aomap_pars_fragment:vd,batching_pars_vertex:_d,batching_vertex:yd,begin_vertex:Md,beginnormal_vertex:bd,bsdfs:Sd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Pd,color_pars_fragment:Id,color_pars_vertex:Ld,color_vertex:Dd,common:Ud,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Bd,displacementmap_vertex:Od,emissivemap_fragment:kd,emissivemap_pars_fragment:zd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Gd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:sf,envmap_vertex:qd,fog_vertex:Zd,fog_pars_vertex:$d,fog_fragment:Kd,fog_pars_fragment:Jd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:xf,map_fragment:vf,map_pars_fragment:_f,map_particle_fragment:yf,map_particle_pars_fragment:Mf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Sf,morphinstance_vertex:Ef,morphcolor_vertex:Tf,morphnormal_vertex:wf,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:Pf,normal_pars_fragment:If,normal_pars_vertex:Lf,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:Of,opaque_fragment:kf,packing:zf,premultiplied_alpha_fragment:Hf,project_vertex:Vf,dithering_fragment:Gf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:qf,shadowmap_pars_vertex:Zf,shadowmap_vertex:$f,shadowmask_pars_fragment:Kf,skinbase_vertex:Jf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:vp,distanceRGBA_vert:_p,distanceRGBA_frag:yp,equirect_vert:Mp,equirect_frag:bp,linedashed_vert:Sp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Bp,meshtoon_frag:Op,points_vert:kp,points_frag:zp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Gp,sprite_frag:Wp},xt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Cn={basic:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([xt.points,xt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([xt.common,xt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([xt.sprite,xt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([xt.lights,xt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Cn.physical={uniforms:Xe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var vr={r:0,b:0,g:0},_i=new hn,Xp=new Re;function Yp(i,t,e,n,s,r,o){let a=new ee(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,v=g(b);v===null?d(a,l):v&&v.isColor&&(d(v,1),_=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===qr)?(h===void 0&&(h=new tt(new Ft(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:hs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(_.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(_i)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==ge,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new tt(new Ce(2,2),new un({name:"BackgroundMaterial",uniforms:hs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,_){b.getRGB(vr,ph(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:x,addToRenderList:m}}function qp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,A,k,B,G){let j=!1,q=u(B,k,A);r!==q&&(r=q,c(r.object)),j=p(M,B,k,G),j&&g(M,B,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(M,A,k,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,A,k){let B=k.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let j=G[A.id];j===void 0&&(j={},G[A.id]=j);let q=j[B];return q===void 0&&(q=f(l()),j[B]=q),q}function f(M){let A=[],k=[],B=[];for(let G=0;G<e;G++)A[G]=0,k[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,A,k,B){let G=r.attributes,j=A.attributes,q=0,nt=k.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let gt=G[Y],vt=j[Y];if(vt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),gt===void 0||gt.attribute!==vt||vt&&gt.data!==vt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(M,A,k,B){let G={},j=A.attributes,q=0,nt=k.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let gt=j[Y];gt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));let vt={};vt.attribute=gt,gt&&gt.data&&(vt.data=gt.data),G[Y]=vt,q++}r.attributes=G,r.attributesNum=q,r.index=B}function x(){let M=r.newAttributes;for(let A=0,k=M.length;A<k;A++)M[A]=0}function m(M){d(M,0)}function d(M,A){let k=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;k[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),G[M]!==A&&(i.vertexAttribDivisor(M,A),G[M]=A)}function b(){let M=r.newAttributes,A=r.enabledAttributes;for(let k=0,B=A.length;k<B;k++)A[k]!==M[k]&&(i.disableVertexAttribArray(k),A[k]=0)}function _(M,A,k,B,G,j,q){q===!0?i.vertexAttribIPointer(M,A,k,G,j):i.vertexAttribPointer(M,A,k,B,G,j)}function v(M,A,k,B){x();let G=B.attributes,j=k.getAttributes(),q=A.defaultAttributeValues;for(let nt in j){let Y=j[nt];if(Y.location>=0){let ht=G[nt];if(ht===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let gt=ht.normalized,vt=ht.itemSize,Vt=t.get(ht);if(Vt===void 0)continue;let $t=Vt.buffer,et=Vt.type,ct=Vt.bytesPerElement,St=et===i.INT||et===i.UNSIGNED_INT||ht.gpuType===ul;if(ht.isInterleavedBufferAttribute){let pt=ht.data,Nt=pt.stride,Et=ht.offset;if(pt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<Y.locationSize;Tt++)d(Y.location+Tt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<Y.locationSize;Tt++)m(Y.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Tt=0;Tt<Y.locationSize;Tt++)_(Y.location+Tt,vt/Y.locationSize,et,gt,Nt*ct,(Et+vt/Y.locationSize*Tt)*ct,St)}else{if(ht.isInstancedBufferAttribute){for(let pt=0;pt<Y.locationSize;pt++)d(Y.location+pt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let pt=0;pt<Y.locationSize;pt++)m(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let pt=0;pt<Y.locationSize;pt++)_(Y.location+pt,vt/Y.locationSize,et,gt,vt*ct,vt/Y.locationSize*pt*ct,St)}}else if(q!==void 0){let gt=q[nt];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(Y.location,gt);break;case 3:i.vertexAttrib3fv(Y.location,gt);break;case 4:i.vertexAttrib4fv(Y.location,gt);break;default:i.vertexAttrib1fv(Y.location,gt)}}}}b()}function U(){I();for(let M in n){let A=n[M];for(let k in A){let B=A[k];for(let G in B)h(B[G].object),delete B[G];delete A[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let k in A){let B=A[k];for(let G in B)h(B[G].object),delete B[G];delete A[k]}delete n[M.id]}function R(M){for(let A in n){let k=n[A];if(k[M.id]===void 0)continue;let B=k[M.id];for(let G in B)h(B[G].object),delete B[G];delete k[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Zp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==qn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Wn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:U,maxSamples:T}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,_=b*4,v=d.clippingState||null;l.value=v,v=h(g,f,_,p);for(let U=0;U!==_;++U)v[U]=e[U];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Jp(i){let t=new WeakMap;function e(o,a){return a===eo?o.mapping=as:a===no&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===eo||a===no)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Oo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Br=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ts=4,Ec=[.125,.215,.35,.446,.526,.582],Ei=20,Oa=new Br,Tc=new ee,ka=null,za=0,Ha=0,Va=!1,Mi=(1+Math.sqrt(5))/2,Qi=1/Mi,wc=[new N(-Mi,Qi,0),new N(Mi,Qi,0),new N(-Qi,0,Mi),new N(Qi,0,Mi),new N(0,Mi,-Qi),new N(0,Mi,Qi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ka,za,Ha),this._renderer.xr.enabled=Va,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:zs,format:yn,colorSpace:ps,depthBuffer:!1},s=Ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=Qp(r,t,e)}return s}_compileMaterial(t){let e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s){let a=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Tc),h.toneMapping=li,h.autoClear=!1;let p=new Ct({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new tt(new Ft,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Tc),x=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):b===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let _=this._cubeSize;_r(s,b*_,d>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===as||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wc[(s-r-1)%wc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let d=[],b=0;for(let R=0;R<Ei;++R){let I=R/x,S=Math.exp(-I*I/2);d.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],U=3*v*(s>_-ts?s-_+ts:0),T=4*(this._cubeSize-v);_r(e,U,T,3*v,2*v),l.setRenderTarget(e),l.render(u,Oa)}};function jp(i){let t=[],e=[],n=[],s=i,r=i-ts+1+Ec.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ts?l=Ec[o-i+ts-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,I=T>2?0:-1,S=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(S,x*g*T),_.set(f,m*g*T);let M=[T,T,T,T,T,T];v.set(M,d*g*T)}let U=new Je;U.setAttribute("position",new ln(b,x)),U.setAttribute("uv",new ln(_,m)),U.setAttribute("faceIndex",new ln(v,d)),t.push(U),s>ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ac(i,t,e){let n=new Zn(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qp(i,t,e){let n=new Float32Array(Ei),s=new N(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Rc(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Cc(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function t0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===eo||l===no,h=l===as||l===os;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Or(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Or(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function e0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let _=0,v=b.length;_<v;_+=3){let U=b[_+0],T=b[_+1],R=b[_+2];f.push(U,T,T,R,R,U)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let U=_+0,T=_+1,R=_+2;f.push(U,T,T,R,R,U)}}else return;let m=new(dh(f)?Ur:Dr)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function i0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*x[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r0(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,U=1;v>t.maxTextureSize&&(U=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*U*4*u),R=new Ir(T,v,U,u);R.type=Wn,R.needsUpdate=!0;let I=_*4;for(let M=0;M<u;M++){let A=m[M],k=d[M],B=b[M],G=v*U*4*M;for(let j=0;j<A.count;j++){let q=j*I;p===!0&&(s.fromBufferAttribute(A,j),T[G+q+0]=s.x,T[G+q+1]=s.y,T[G+q+2]=s.z,T[G+q+3]=0),g===!0&&(s.fromBufferAttribute(k,j),T[G+q+4]=s.x,T[G+q+5]=s.y,T[G+q+6]=s.z,T[G+q+7]=0),x===!0&&(s.fromBufferAttribute(B,j),T[G+q+8]=s.x,T[G+q+9]=s.y,T[G+q+10]=s.z,T[G+q+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new zt(v,U)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function a0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var kr=class extends nn{constructor(t,e,n,s,r,o,a,l,c,h=ns){if(h!==ns&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Ri),n===void 0&&h===cs&&(n=ls),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gh=new nn,Pc=new kr(1,1),xh=new Ir,vh=new No,_h=new Fr,Ic=[],Lc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Nc=new Float32Array(4);function ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function u0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Nc.set(n),i.uniformMatrix2fv(this.addr,!1,Nc),De(e,n)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Uc.set(n),i.uniformMatrix3fv(this.addr,!1,Uc),De(e,n)}}function f0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Dc.set(n),i.uniformMatrix4fv(this.addr,!1,Dc),De(e,n)}}function p0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function v0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pc.compareFunction=uh,r=Pc):r=gh,e.setTexture2D(t||r,s)}function S0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_h,s)}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function w0(i){switch(i){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return h0;case 35674:return u0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return v0;case 36294:return _0;case 36295:return y0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return T0}}function A0(i,t){i.uniform1fv(this.addr,t)}function R0(i,t){let e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function C0(i,t){let e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function P0(i,t){let e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function I0(i,t){let e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L0(i,t){let e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D0(i,t){let e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U0(i,t){i.uniform1iv(this.addr,t)}function N0(i,t){i.uniform2iv(this.addr,t)}function F0(i,t){i.uniform3iv(this.addr,t)}function B0(i,t){i.uniform4iv(this.addr,t)}function O0(i,t){i.uniform1uiv(this.addr,t)}function k0(i,t){i.uniform2uiv(this.addr,t)}function z0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function V0(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gh,r[o])}function G0(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vh,r[o])}function W0(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_h,r[o])}function X0(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xh,r[o])}function Y0(i){switch(i){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return I0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return B0;case 5125:return O0;case 36294:return k0;case 36295:return z0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}var ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}},zo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}},Ho=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ga=/(\w+)(\])?(\[|\.)?/g;function Fc(i,t){i.seq.push(t),i.map[t.id]=t}function q0(i,t,e){let n=i.name,s=n.length;for(Ga.lastIndex=0;;){let r=Ga.exec(n),o=Ga.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fc(e,c===void 0?new ko(a,i,t):new zo(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ho(a),Fc(e,u)),e=u}}}var ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z0=37297,$0=0;function K0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Oc=new jt;function J0(i){ae._getMatrix(Oc,ae.workingColorSpace,i);let t=`mat3( ${Oc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+K0(i.getShaderSource(t),o)}else return s}function j0(i,t){let e=J0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q0(i,t){let e;switch(t){case Eu:e="Linear";break;case Tu:e="Reinhard";break;case wu:e="Cineon";break;case hl:e="ACESFilmic";break;case Ru:e="AgX";break;case Cu:e="Neutral";break;case Au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yr=new N;function tm(){ae.getLuminanceCoefficients(yr);let i=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function em(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function nm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function im(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ls(i){return i!==""}function zc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(i){return i.replace(sm,am)}var rm=new Map;function am(i,t){let e=Qt[t];if(e===void 0){let n=rm.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vo(e)}var om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(i){return i.replace(om,lm)}function lm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function cm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function hm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case os:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function um(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function dm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:t="ENVMAP_BLENDING_MULTIPLY";break;case bu:t="ENVMAP_BLENDING_MIX";break;case Su:t="ENVMAP_BLENDING_ADD";break}return t}function fm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function pm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=cm(e),c=hm(e),h=um(e),u=dm(e),f=fm(e),p=em(e),g=nm(r),x=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),d.length>0&&(d+=`
`)):(m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),d=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Qt.tonemapping_pars_fragment:"",e.toneMapping!==li?Q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,j0("linearToOutputTexel",e.outputColorSpace),tm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),o=Vo(o),o=zc(o,e),o=Hc(o,e),a=Vo(a),a=zc(a,e),a=Hc(a,e),o=Vc(o),a=Vc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=b+m+o,v=b+d+a,U=Bc(s,s.VERTEX_SHADER,_),T=Bc(s,s.FRAGMENT_SHADER,v);s.attachShader(x,U),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(U).trim(),G=s.getShaderInfoLog(T).trim(),j=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,T);else{let nt=kc(s,U,"vertex"),Y=kc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+nt+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||G==="")&&(q=!1);q&&(A.diagnostics={runnable:j,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:d}})}s.deleteShader(U),s.deleteShader(T),I=new ss(s,x),S=im(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Z0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=T,this}var mm=0,Go=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wo(t),e.set(t,n)),n}},Wo=class{constructor(t){this.id=mm++,this.code=t,this.usedTimes=0}};function gm(i,t,e,n,s,r,o){let a=new Lr,l=new Go,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,A,k,B){let G=k.fog,j=B.geometry,q=S.isMeshStandardMaterial?k.environment:null,nt=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),Y=nt&&nt.mapping===qr?nt.image.height:null,ht=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=gt!==void 0?gt.length:0,Vt=0;j.morphAttributes.position!==void 0&&(Vt=1),j.morphAttributes.normal!==void 0&&(Vt=2),j.morphAttributes.color!==void 0&&(Vt=3);let $t,et,ct,St;if(ht){let me=Cn[ht];$t=me.vertexShader,et=me.fragmentShader}else $t=S.vertexShader,et=S.fragmentShader,l.update(S),ct=l.getVertexShaderID(S),St=l.getFragmentShaderID(S);let pt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Et=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,Xt=!!S.map,Zt=!!S.matcap,ie=!!nt,F=!!S.aoMap,we=!!S.lightMap,Gt=!!S.bumpMap,Yt=!!S.normalMap,Ut=!!S.displacementMap,ne=!!S.emissiveMap,Bt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,y=S.clearcoat>0,C=S.dispersion>0,L=S.iridescence>0,D=S.sheen>0,W=S.transmission>0,H=E&&!!S.anisotropyMap,Z=y&&!!S.clearcoatMap,at=y&&!!S.clearcoatNormalMap,X=y&&!!S.clearcoatRoughnessMap,it=L&&!!S.iridescenceMap,ot=L&&!!S.iridescenceThicknessMap,mt=D&&!!S.sheenColorMap,ft=D&&!!S.sheenRoughnessMap,It=!!S.specularMap,Ot=!!S.specularColorMap,oe=!!S.specularIntensityMap,O=W&&!!S.transmissionMap,_t=W&&!!S.thicknessMap,Q=!!S.gradientMap,st=!!S.alphaMap,bt=S.alphaTest>0,yt=!!S.alphaHash,Kt=!!S.extensions,Ae=li;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let ze={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:et,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:Et,instancingColor:Et&&B.instanceColor!==null,instancingMorph:Et&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:Zt,envMap:ie,envMapMode:ie&&nt.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:we,bumpMap:Gt,normalMap:Yt,displacementMap:f&&Ut,emissiveMap:ne,normalMapObjectSpace:Yt&&S.normalMapType===Du,normalMapTangentSpace:Yt&&S.normalMapType===hh,metalnessMap:Bt,roughnessMap:P,anisotropy:E,anisotropyMap:H,clearcoat:y,clearcoatMap:Z,clearcoatNormalMap:at,clearcoatRoughnessMap:X,dispersion:C,iridescence:L,iridescenceMap:it,iridescenceThicknessMap:ot,sheen:D,sheenColorMap:mt,sheenRoughnessMap:ft,specularMap:It,specularColorMap:Ot,specularIntensityMap:oe,transmission:W,transmissionMap:O,thicknessMap:_t,gradientMap:Q,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:yt,combine:S.combine,mapUv:Xt&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:we&&x(S.lightMap.channel),bumpMapUv:Gt&&x(S.bumpMap.channel),normalMapUv:Yt&&x(S.normalMap.channel),displacementMapUv:Ut&&x(S.displacementMap.channel),emissiveMapUv:ne&&x(S.emissiveMap.channel),metalnessMapUv:Bt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:H&&x(S.anisotropyMap.channel),clearcoatMapUv:Z&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(S.sheenRoughnessMap.channel),specularMapUv:It&&x(S.specularMap.channel),specularColorMapUv:Ot&&x(S.specularColorMap.channel),specularIntensityMapUv:oe&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:st&&x(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Yt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Xt||st),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Se,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)M.push(A),M.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(b(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],A;if(M){let k=Cn[M];A=rd.clone(k.uniforms)}else A=S.uniforms;return A}function U(S,M){let A;for(let k=0,B=h.length;k<B;k++){let G=h[k];if(G.cacheKey===M){A=G,++A.usedTimes;break}}return A===void 0&&(A=new pm(i,M,S,r),h.push(A)),A}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:U,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:I}}function xm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||vm),n.length>1&&n.sort(f||Wc),s.length>1&&s.sort(f||Wc)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _m(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xc,i.set(n,[o])):s>=r.length?(o=new Xc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ym(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ee};break;case"SpotLight":e={position:new N,direction:new N,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Mm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bm=0;function Sm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Em(i){let t=new ym,e=Mm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Re,o=new Re;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,b=0,_=0,v=0,U=0,T=0,R=0;c.sort(Sm);for(let S=0,M=c.length;S<M;S++){let A=c[S],k=A.color,B=A.intensity,G=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=k.r*B,u+=k.g*B,f+=k.b*B;else if(A.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(A.sh.coefficients[q],B);R++}else if(A.isDirectionalLight){let q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let nt=A.shadow,Y=e.get(A);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=A.shadow.matrix,b++}n.directional[p]=q,p++}else if(A.isSpotLight){let q=t.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(k).multiplyScalar(B),q.distance=G,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,n.spot[x]=q;let nt=A.shadow;if(A.map&&(n.spotLightMap[U]=A.map,U++,nt.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=nt.matrix,A.castShadow){let Y=e.get(A);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=j,v++}x++}else if(A.isRectAreaLight){let q=t.get(A);q.color.copy(k).multiplyScalar(B),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=q,m++}else if(A.isPointLight){let q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){let nt=A.shadow,Y=e.get(A);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,Y.shadowCameraNear=nt.camera.near,Y.shadowCameraFar=nt.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=q,g++}else if(A.isHemisphereLight){let q=t.get(A);q.skyColor.copy(A.color).multiplyScalar(B),q.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[d]=q,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==U||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=U,I.numLightProbes=R,n.version=bm++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let _=c[d];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Yc(i){let t=new Em(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Tm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yc(i),t.set(s,[a])):r>=o.length?(a=new Yc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xo=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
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
}`;function Rm(i,t,e){let n=new Fs,s=new zt,r=new zt,o=new xe,a=new Xo({depthPacking:Lu}),l=new Yo,c={},h=e.maxTextureSize,u={[ci]:Ge,[Ge]:ci,[Se]:Se},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:wm,fragmentShader:Am}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let d=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),k=i.state;k.setBlending(oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=d!==Vn&&this.type===Vn,G=d===Vn&&this.type!==Vn;for(let j=0,q=T.length;j<q;j++){let nt=T[j],Y=nt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ht=Y.getFrameExtents();if(s.multiply(ht),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,Y.mapSize.y=r.y)),Y.map===null||B===!0||G===!0){let vt=this.type!==Vn?{minFilter:Mn,magFilter:Mn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Zn(s.x,s.y,vt),Y.map.texture.name=nt.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let gt=Y.getViewportCount();for(let vt=0;vt<gt;vt++){let Vt=Y.getViewport(vt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),k.viewport(o),Y.updateMatrices(nt,vt),n=Y.getFrustum(),v(R,I,Y.camera,nt,this.type)}Y.isPointLightShadow!==!0&&this.type===Vn&&b(Y,I),Y.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,A)};function b(T,R){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,p,x,null)}function _(T,R,I,S){let M=null,A=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=M.uuid,B=R.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let j=G[B];j===void 0&&(j=M.clone(),G[B]=j,R.addEventListener("dispose",U)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Vn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=I}return M}function v(T,R,I,S,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let B=t.update(T),G=T.material;if(Array.isArray(G)){let j=B.groups;for(let q=0,nt=j.length;q<nt;q++){let Y=j[q],ht=G[Y.materialIndex];if(ht&&ht.visible){let gt=_(T,ht,S,M);T.onBeforeShadow(i,T,R,I,B,gt,Y),i.renderBufferDirect(I,null,B,gt,T,Y),T.onAfterShadow(i,T,R,I,B,gt,Y)}}}else if(G.visible){let j=_(T,G,S,M);T.onBeforeShadow(i,T,R,I,B,j,null),i.renderBufferDirect(I,null,B,j,T,null),T.onAfterShadow(i,T,R,I,B,j,null)}}let k=T.children;for(let B=0,G=k.length;B<G;B++)v(k[B],R,I,S,M)}function U(T){T.target.removeEventListener("dispose",U);for(let I in c){let S=c[I],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Cm={[Za]:$a,[Ka]:Qa,[Ja]:to,[rs]:ja,[$a]:Za,[Qa]:Ka,[to]:Ja,[ja]:rs};function Pm(i,t){function e(){let O=!1,_t=new xe,Q=null,st=new xe(0,0,0,0);return{setMask:function(bt){Q!==bt&&!O&&(i.colorMask(bt,bt,bt,bt),Q=bt)},setLocked:function(bt){O=bt},setClear:function(bt,yt,Kt,Ae,ze){ze===!0&&(bt*=Ae,yt*=Ae,Kt*=Ae),_t.set(bt,yt,Kt,Ae),st.equals(_t)===!1&&(i.clearColor(bt,yt,Kt,Ae),st.copy(_t))},reset:function(){O=!1,Q=null,st.set(-1,0,0,0)}}}function n(){let O=!1,_t=!1,Q=null,st=null,bt=null;return{setReversed:function(yt){if(_t!==yt){let Kt=t.get("EXT_clip_control");_t?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=bt;bt=null,this.setClear(Ae)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!O&&(i.depthMask(yt),Q=yt)},setFunc:function(yt){if(_t&&(yt=Cm[yt]),st!==yt){switch(yt){case Za:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=yt}},setLocked:function(yt){O=yt},setClear:function(yt){bt!==yt&&(_t&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){O=!1,Q=null,st=null,bt=null,_t=!1}}}function s(){let O=!1,_t=null,Q=null,st=null,bt=null,yt=null,Kt=null,Ae=null,ze=null;return{setTest:function(me){O||(me?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(me){_t!==me&&!O&&(i.stencilMask(me),_t=me)},setFunc:function(me,mn,Nn){(Q!==me||st!==mn||bt!==Nn)&&(i.stencilFunc(me,mn,Nn),Q=me,st=mn,bt=Nn)},setOp:function(me,mn,Nn){(yt!==me||Kt!==mn||Ae!==Nn)&&(i.stencilOp(me,mn,Nn),yt=me,Kt=mn,Ae=Nn)},setLocked:function(me){O=me},setClear:function(me){ze!==me&&(i.clearStencil(me),ze=me)},reset:function(){O=!1,_t=null,Q=null,st=null,bt=null,yt=null,Kt=null,Ae=null,ze=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,_=null,v=null,U=null,T=null,R=new ee(0,0,0),I=0,S=!1,M=null,A=null,k=null,B=null,G=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=nt>=2);let ht=null,gt={},vt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),$t=new xe().fromArray(vt),et=new xe().fromArray(Vt);function ct(O,_t,Q,st){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<Q;Kt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(_t+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let St={};St[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(rs),Gt(!1),Yt(Zl),pt(i.CULL_FACE),F(oi);function pt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Nt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Et(O,_t){return u[O]!==_t?(i.bindFramebuffer(O,_t),u[O]=_t,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Tt(O,_t){let Q=p,st=!1;if(O){Q=f.get(_t),Q===void 0&&(Q=[],f.set(_t,Q));let bt=O.textures;if(Q.length!==bt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Kt=bt.length;yt<Kt;yt++)Q[yt]=i.COLOR_ATTACHMENT0+yt;Q.length=bt.length,st=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,st=!0);st&&i.drawBuffers(Q)}function Xt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Zt={[bi]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};Zt[ou]=i.MIN,Zt[lu]=i.MAX;let ie={[cu]:i.ZERO,[hu]:i.ONE,[uu]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[gu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function F(O,_t,Q,st,bt,yt,Kt,Ae,ze,me){if(O===oi){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),O!==su){if(O!==m||me!==S){if((d!==bi||v!==bi)&&(i.blendEquation(i.FUNC_ADD),d=bi,v=bi),me)switch(O){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,_=null,U=null,T=null,R.set(0,0,0),I=0,m=O,S=me}return}bt=bt||_t,yt=yt||Q,Kt=Kt||st,(_t!==d||bt!==v)&&(i.blendEquationSeparate(Zt[_t],Zt[bt]),d=_t,v=bt),(Q!==b||st!==_||yt!==U||Kt!==T)&&(i.blendFuncSeparate(ie[Q],ie[st],ie[yt],ie[Kt]),b=Q,_=st,U=yt,T=Kt),(Ae.equals(R)===!1||ze!==I)&&(i.blendColor(Ae.r,Ae.g,Ae.b,ze),R.copy(Ae),I=ze),m=O,S=!1}function we(O,_t){O.side===Se?Nt(i.CULL_FACE):pt(i.CULL_FACE);let Q=O.side===Ge;_t&&(Q=!Q),Gt(Q),O.blending===es&&O.transparent===!1?F(oi):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let st=O.stencilWrite;a.setTest(st),st&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function Yt(O){O!==nu?(pt(i.CULL_FACE),O!==A&&(O===Zl?i.cullFace(i.BACK):O===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),A=O}function Ut(O){O!==k&&(q&&i.lineWidth(O),k=O)}function ne(O,_t,Q){O?(pt(i.POLYGON_OFFSET_FILL),(B!==_t||G!==Q)&&(i.polygonOffset(_t,Q),B=_t,G=Q)):Nt(i.POLYGON_OFFSET_FILL)}function Bt(O){O?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+j-1),ht!==O&&(i.activeTexture(O),ht=O)}function E(O,_t,Q){Q===void 0&&(ht===null?Q=i.TEXTURE0+j-1:Q=ht);let st=gt[Q];st===void 0&&(st={type:void 0,texture:void 0},gt[Q]=st),(st.type!==O||st.texture!==_t)&&(ht!==Q&&(i.activeTexture(Q),ht=Q),i.bindTexture(O,_t||St[O]),st.type=O,st.texture=_t)}function y(){let O=gt[ht];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function C(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(O){$t.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$t.copy(O))}function ft(O){et.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function It(O,_t){let Q=c.get(_t);Q===void 0&&(Q=new WeakMap,c.set(_t,Q));let st=Q.get(O);st===void 0&&(st=i.getUniformBlockIndex(_t,O.name),Q.set(O,st))}function Ot(O,_t){let st=c.get(_t).get(O);l.get(_t)!==st&&(i.uniformBlockBinding(_t,st,O.__bindingPointIndex),l.set(_t,st))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,gt={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,_=null,v=null,U=null,T=null,R=new ee(0,0,0),I=0,S=!1,M=null,A=null,k=null,B=null,G=null,$t.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Nt,bindFramebuffer:Et,drawBuffers:Tt,useProgram:Xt,setBlending:F,setMaterial:we,setFlipSided:Gt,setCullFace:Yt,setLineWidth:Ut,setPolygonOffset:ne,setScissorTest:Bt,activeTexture:P,bindTexture:E,unbindTexture:y,compressedTexImage2D:C,compressedTexImage3D:L,texImage2D:it,texImage3D:ot,updateUBOMapping:It,uniformBlockBinding:Ot,texStorage2D:at,texStorage3D:X,texSubImage2D:D,texSubImage3D:W,compressedTexSubImage2D:H,compressedTexSubImage3D:Z,scissor:mt,viewport:ft,reset:oe}}function qc(i,t,e,n){let s=Im(n);switch(e){case ih:return i*t;case rh:return i*t;case ah:return i*t*2;case oh:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case lh:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wr:case wo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ch:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(i){switch(i){case qn:case th:return{byteLength:1,components:1};case Us:case eh:case zs:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Ri:case ul:case Wn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Lm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return p?new OffscreenCanvas(P,E):Cr("canvas")}function x(P,E,y){let C=1,L=Bt(P);if((L.width>y||L.height>y)&&(C=y/Math.max(L.width,L.height)),C<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let D=Math.floor(C*L.width),W=Math.floor(C*L.height);u===void 0&&(u=g(D,W));let H=E?g(D,W):u;return H.width=D,H.height=W,H.getContext("2d").drawImage(P,0,0,D,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+D+"x"+W+")."),H}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,y,C,L=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let D=E;if(E===i.RED&&(y===i.FLOAT&&(D=i.R32F),y===i.HALF_FLOAT&&(D=i.R16F),y===i.UNSIGNED_BYTE&&(D=i.R8)),E===i.RED_INTEGER&&(y===i.UNSIGNED_BYTE&&(D=i.R8UI),y===i.UNSIGNED_SHORT&&(D=i.R16UI),y===i.UNSIGNED_INT&&(D=i.R32UI),y===i.BYTE&&(D=i.R8I),y===i.SHORT&&(D=i.R16I),y===i.INT&&(D=i.R32I)),E===i.RG&&(y===i.FLOAT&&(D=i.RG32F),y===i.HALF_FLOAT&&(D=i.RG16F),y===i.UNSIGNED_BYTE&&(D=i.RG8)),E===i.RG_INTEGER&&(y===i.UNSIGNED_BYTE&&(D=i.RG8UI),y===i.UNSIGNED_SHORT&&(D=i.RG16UI),y===i.UNSIGNED_INT&&(D=i.RG32UI),y===i.BYTE&&(D=i.RG8I),y===i.SHORT&&(D=i.RG16I),y===i.INT&&(D=i.RG32I)),E===i.RGB_INTEGER&&(y===i.UNSIGNED_BYTE&&(D=i.RGB8UI),y===i.UNSIGNED_SHORT&&(D=i.RGB16UI),y===i.UNSIGNED_INT&&(D=i.RGB32UI),y===i.BYTE&&(D=i.RGB8I),y===i.SHORT&&(D=i.RGB16I),y===i.INT&&(D=i.RGB32I)),E===i.RGBA_INTEGER&&(y===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),y===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),y===i.UNSIGNED_INT&&(D=i.RGBA32UI),y===i.BYTE&&(D=i.RGBA8I),y===i.SHORT&&(D=i.RGBA16I),y===i.INT&&(D=i.RGBA32I)),E===i.RGB&&y===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),E===i.RGBA){let W=L?Zr:ae.getTransfer(C);y===i.FLOAT&&(D=i.RGBA32F),y===i.HALF_FLOAT&&(D=i.RGBA16F),y===i.UNSIGNED_BYTE&&(D=W===ge?i.SRGB8_ALPHA8:i.RGBA8),y===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),y===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function v(P,E){let y;return P?E===null||E===Ri||E===ls?y=i.DEPTH24_STENCIL8:E===Wn?y=i.DEPTH32F_STENCIL8:E===Us&&(y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===ls?y=i.DEPTH_COMPONENT24:E===Wn?y=i.DEPTH_COMPONENT32F:E===Us&&(y=i.DEPTH_COMPONENT16),y}function U(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Mn&&P.minFilter!==Pn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){let E=P.target;E.removeEventListener("dispose",T),I(E),E.isVideoTexture&&h.delete(E)}function R(P){let E=P.target;E.removeEventListener("dispose",R),M(E)}function I(P){let E=n.get(P);if(E.__webglInit===void 0)return;let y=P.source,C=f.get(y);if(C){let L=C[E.__cacheKey];L.usedTimes--,L.usedTimes===0&&S(P),Object.keys(C).length===0&&f.delete(y)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let y=P.source,C=f.get(y);delete C[E.__cacheKey],o.memory.textures--}function M(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(E.__webglFramebuffer[C]))for(let L=0;L<E.__webglFramebuffer[C].length;L++)i.deleteFramebuffer(E.__webglFramebuffer[C][L]);else i.deleteFramebuffer(E.__webglFramebuffer[C]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[C])}else{if(Array.isArray(E.__webglFramebuffer))for(let C=0;C<E.__webglFramebuffer.length;C++)i.deleteFramebuffer(E.__webglFramebuffer[C]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let C=0;C<E.__webglColorRenderbuffer.length;C++)E.__webglColorRenderbuffer[C]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[C]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let y=P.textures;for(let C=0,L=y.length;C<L;C++){let D=n.get(y[C]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(y[C])}n.remove(P)}let A=0;function k(){A=0}function B(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function G(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function j(P,E){let y=n.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.version>0&&y.__version!==P.version){let C=P.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(y,P,E);return}}e.bindTexture(i.TEXTURE_2D,y.__webglTexture,i.TEXTURE0+E)}function q(P,E){let y=n.get(P);if(P.version>0&&y.__version!==P.version){et(y,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,y.__webglTexture,i.TEXTURE0+E)}function nt(P,E){let y=n.get(P);if(P.version>0&&y.__version!==P.version){et(y,P,E);return}e.bindTexture(i.TEXTURE_3D,y.__webglTexture,i.TEXTURE0+E)}function Y(P,E){let y=n.get(P);if(P.version>0&&y.__version!==P.version){ct(y,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+E)}let ht={[Ai]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},gt={[Mn]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},vt={[Uu]:i.NEVER,[zu]:i.ALWAYS,[Nu]:i.LESS,[uh]:i.LEQUAL,[Fu]:i.EQUAL,[ku]:i.GEQUAL,[Bu]:i.GREATER,[Ou]:i.NOTEQUAL};function Vt(P,E){if(E.type===Wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pn||E.magFilter===pa||E.magFilter===tr||E.magFilter===wi||E.minFilter===Pn||E.minFilter===pa||E.minFilter===tr||E.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ht[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ht[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ht[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,gt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,gt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==tr&&E.minFilter!==wi||E.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(P,E){let y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));let C=E.source,L=f.get(C);L===void 0&&(L={},f.set(C,L));let D=G(E);if(D!==P.__cacheKey){L[D]===void 0&&(L[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,y=!0),L[D].usedTimes++;let W=L[P.__cacheKey];W!==void 0&&(L[P.__cacheKey].usedTimes--,W.usedTimes===0&&S(E)),P.__cacheKey=D,P.__webglTexture=L[D].texture}return y}function et(P,E,y){let C=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(C=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(C=i.TEXTURE_3D);let L=$t(P,E),D=E.source;e.bindTexture(C,P.__webglTexture,i.TEXTURE0+y);let W=n.get(D);if(D.version!==W.__version||L===!0){e.activeTexture(i.TEXTURE0+y);let H=ae.getPrimaries(ae.workingColorSpace),Z=E.colorSpace===ai?null:ae.getPrimaries(E.colorSpace),at=E.colorSpace===ai||H===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let X=x(E.image,!1,s.maxTextureSize);X=ne(E,X);let it=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),mt=_(E.internalFormat,it,ot,E.colorSpace,E.isVideoTexture);Vt(C,E);let ft,It=E.mipmaps,Ot=E.isVideoTexture!==!0,oe=W.__version===void 0||L===!0,O=D.dataReady,_t=U(E,X);if(E.isDepthTexture)mt=v(E.format===cs,E.type),oe&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,mt,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,mt,X.width,X.height,0,it,ot,null));else if(E.isDataTexture)if(It.length>0){Ot&&oe&&e.texStorage2D(i.TEXTURE_2D,_t,mt,It[0].width,It[0].height);for(let Q=0,st=It.length;Q<st;Q++)ft=It[Q],Ot?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ft.width,ft.height,it,ot,ft.data):e.texImage2D(i.TEXTURE_2D,Q,mt,ft.width,ft.height,0,it,ot,ft.data);E.generateMipmaps=!1}else Ot?(oe&&e.texStorage2D(i.TEXTURE_2D,_t,mt,X.width,X.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,X.width,X.height,it,ot,X.data)):e.texImage2D(i.TEXTURE_2D,0,mt,X.width,X.height,0,it,ot,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ot&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,mt,It[0].width,It[0].height,X.depth);for(let Q=0,st=It.length;Q<st;Q++)if(ft=It[Q],E.format!==yn)if(it!==null)if(Ot){if(O)if(E.layerUpdates.size>0){let bt=qc(ft.width,ft.height,E.format,E.type);for(let yt of E.layerUpdates){let Kt=ft.data.subarray(yt*bt/ft.data.BYTES_PER_ELEMENT,(yt+1)*bt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,yt,ft.width,ft.height,1,it,Kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ft.width,ft.height,X.depth,it,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,mt,ft.width,ft.height,X.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ft.width,ft.height,X.depth,it,ot,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,mt,ft.width,ft.height,X.depth,0,it,ot,ft.data)}else{Ot&&oe&&e.texStorage2D(i.TEXTURE_2D,_t,mt,It[0].width,It[0].height);for(let Q=0,st=It.length;Q<st;Q++)ft=It[Q],E.format!==yn?it!==null?Ot?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ft.width,ft.height,it,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,mt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ft.width,ft.height,it,ot,ft.data):e.texImage2D(i.TEXTURE_2D,Q,mt,ft.width,ft.height,0,it,ot,ft.data)}else if(E.isDataArrayTexture)if(Ot){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,mt,X.width,X.height,X.depth),O)if(E.layerUpdates.size>0){let Q=qc(X.width,X.height,E.format,E.type);for(let st of E.layerUpdates){let bt=X.data.subarray(st*Q/X.data.BYTES_PER_ELEMENT,(st+1)*Q/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,X.width,X.height,1,it,ot,bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,it,ot,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,X.width,X.height,X.depth,0,it,ot,X.data);else if(E.isData3DTexture)Ot?(oe&&e.texStorage3D(i.TEXTURE_3D,_t,mt,X.width,X.height,X.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,it,ot,X.data)):e.texImage3D(i.TEXTURE_3D,0,mt,X.width,X.height,X.depth,0,it,ot,X.data);else if(E.isFramebufferTexture){if(oe)if(Ot)e.texStorage2D(i.TEXTURE_2D,_t,mt,X.width,X.height);else{let Q=X.width,st=X.height;for(let bt=0;bt<_t;bt++)e.texImage2D(i.TEXTURE_2D,bt,mt,Q,st,0,it,ot,null),Q>>=1,st>>=1}}else if(It.length>0){if(Ot&&oe){let Q=Bt(It[0]);e.texStorage2D(i.TEXTURE_2D,_t,mt,Q.width,Q.height)}for(let Q=0,st=It.length;Q<st;Q++)ft=It[Q],Ot?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,it,ot,ft):e.texImage2D(i.TEXTURE_2D,Q,mt,it,ot,ft);E.generateMipmaps=!1}else if(Ot){if(oe){let Q=Bt(X);e.texStorage2D(i.TEXTURE_2D,_t,mt,Q.width,Q.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,ot,X)}else e.texImage2D(i.TEXTURE_2D,0,mt,it,ot,X);m(E)&&d(C),W.__version=D.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ct(P,E,y){if(E.image.length!==6)return;let C=$t(P,E),L=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+y);let D=n.get(L);if(L.version!==D.__version||C===!0){e.activeTexture(i.TEXTURE0+y);let W=ae.getPrimaries(ae.workingColorSpace),H=E.colorSpace===ai?null:ae.getPrimaries(E.colorSpace),Z=E.colorSpace===ai||W===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=E.isCompressedTexture||E.image[0].isCompressedTexture,X=E.image[0]&&E.image[0].isDataTexture,it=[];for(let st=0;st<6;st++)!at&&!X?it[st]=x(E.image[st],!0,s.maxCubemapSize):it[st]=X?E.image[st].image:E.image[st],it[st]=ne(E,it[st]);let ot=it[0],mt=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),It=_(E.internalFormat,mt,ft,E.colorSpace),Ot=E.isVideoTexture!==!0,oe=D.__version===void 0||C===!0,O=L.dataReady,_t=U(E,ot);Vt(i.TEXTURE_CUBE_MAP,E);let Q;if(at){Ot&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,It,ot.width,ot.height);for(let st=0;st<6;st++){Q=it[st].mipmaps;for(let bt=0;bt<Q.length;bt++){let yt=Q[bt];E.format!==yn?mt!==null?Ot?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,mt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,It,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,mt,ft,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,It,yt.width,yt.height,0,mt,ft,yt.data)}}}else{if(Q=E.mipmaps,Ot&&oe){Q.length>0&&_t++;let st=Bt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,It,st.width,st.height)}for(let st=0;st<6;st++)if(X){Ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,it[st].width,it[st].height,mt,ft,it[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,It,it[st].width,it[st].height,0,mt,ft,it[st].data);for(let bt=0;bt<Q.length;bt++){let Kt=Q[bt].image[st].image;Ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,Kt.width,Kt.height,mt,ft,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,It,Kt.width,Kt.height,0,mt,ft,Kt.data)}}else{Ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,mt,ft,it[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,It,mt,ft,it[st]);for(let bt=0;bt<Q.length;bt++){let yt=Q[bt];Ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,mt,ft,yt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,It,mt,ft,yt.image[st])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),D.__version=L.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function St(P,E,y,C,L,D){let W=r.convert(y.format,y.colorSpace),H=r.convert(y.type),Z=_(y.internalFormat,W,H,y.colorSpace),at=n.get(E),X=n.get(y);if(X.__renderTarget=E,!at.__hasExternalTextures){let it=Math.max(1,E.width>>D),ot=Math.max(1,E.height>>D);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?e.texImage3D(L,D,Z,it,ot,E.depth,0,W,H,null):e.texImage2D(L,D,Z,it,ot,0,W,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,C,L,X.__webglTexture,0,Gt(E)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,C,L,X.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,E,y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let C=E.depthTexture,L=C&&C.isDepthTexture?C.type:null,D=v(E.stencilBuffer,L),W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=Gt(E);Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,D,E.width,E.height):y?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,D,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,D,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,P)}else{let C=E.textures;for(let L=0;L<C.length;L++){let D=C[L],W=r.convert(D.format,D.colorSpace),H=r.convert(D.type),Z=_(D.internalFormat,W,H,D.colorSpace),at=Gt(E);y&&Yt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Z,E.width,E.height):Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=n.get(E.depthTexture);C.__renderTarget=E,(!C.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);let L=C.__webglTexture,D=Gt(E);if(E.depthTexture.format===ns)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,L,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,L,0);else if(E.depthTexture.format===cs)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,L,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function Et(P){let E=n.get(P),y=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let C=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),C){let L=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,C.removeEventListener("dispose",L)};C.addEventListener("dispose",L),E.__depthDisposeCallback=L}E.__boundDepthTexture=C}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(y)throw new Error("target.depthTexture not supported in Cube render targets");Nt(E.__webglFramebuffer,P)}else if(y){E.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[C]),E.__webglDepthbuffer[C]===void 0)E.__webglDepthbuffer[C]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[C],P,!1);else{let L=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=E.__webglDepthbuffer[C];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,D)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,P,!1);else{let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,L)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(P,E,y){let C=n.get(P);E!==void 0&&St(C.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),y!==void 0&&Et(P)}function Xt(P){let E=P.texture,y=n.get(P),C=n.get(E);P.addEventListener("dispose",R);let L=P.textures,D=P.isWebGLCubeRenderTarget===!0,W=L.length>1;if(W||(C.__webglTexture===void 0&&(C.__webglTexture=i.createTexture()),C.__version=E.version,o.memory.textures++),D){y.__webglFramebuffer=[];for(let H=0;H<6;H++)if(E.mipmaps&&E.mipmaps.length>0){y.__webglFramebuffer[H]=[];for(let Z=0;Z<E.mipmaps.length;Z++)y.__webglFramebuffer[H][Z]=i.createFramebuffer()}else y.__webglFramebuffer[H]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){y.__webglFramebuffer=[];for(let H=0;H<E.mipmaps.length;H++)y.__webglFramebuffer[H]=i.createFramebuffer()}else y.__webglFramebuffer=i.createFramebuffer();if(W)for(let H=0,Z=L.length;H<Z;H++){let at=n.get(L[H]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Yt(P)===!1){y.__webglMultisampledFramebuffer=i.createFramebuffer(),y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let H=0;H<L.length;H++){let Z=L[H];y.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,y.__webglColorRenderbuffer[H]);let at=r.convert(Z.format,Z.colorSpace),X=r.convert(Z.type),it=_(Z.internalFormat,at,X,Z.colorSpace,P.isXRRenderTarget===!0),ot=Gt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,it,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,y.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(y.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,E);for(let H=0;H<6;H++)if(E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)St(y.__webglFramebuffer[H][Z],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z);else St(y.__webglFramebuffer[H],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);m(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let H=0,Z=L.length;H<Z;H++){let at=L[H],X=n.get(at);e.bindTexture(i.TEXTURE_2D,X.__webglTexture),Vt(i.TEXTURE_2D,at),St(y.__webglFramebuffer,P,at,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,0),m(at)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,C.__webglTexture),Vt(H,E),E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)St(y.__webglFramebuffer[Z],P,E,i.COLOR_ATTACHMENT0,H,Z);else St(y.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,H,0);m(E)&&d(H),e.unbindTexture()}P.depthBuffer&&Et(P)}function Zt(P){let E=P.textures;for(let y=0,C=E.length;y<C;y++){let L=E[y];if(m(L)){let D=b(P),W=n.get(L).__webglTexture;e.bindTexture(D,W),d(D),e.unbindTexture()}}}let ie=[],F=[];function we(P){if(P.samples>0){if(Yt(P)===!1){let E=P.textures,y=P.width,C=P.height,L=i.COLOR_BUFFER_BIT,D=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(P),H=E.length>1;if(H)for(let Z=0;Z<E.length;Z++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let Z=0;Z<E.length;Z++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let at=n.get(E[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,y,C,0,0,y,C,L,i.NEAREST),l===!0&&(ie.length=0,F.length=0,ie.push(i.COLOR_ATTACHMENT0+Z),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ie.push(D),F.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let Z=0;Z<E.length;Z++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let at=n.get(E[Z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Gt(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ne(P,E){let y=P.colorSpace,C=P.format,L=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||y!==ps&&y!==ai&&(ae.getTransfer(y)===ge?(C!==yn||L!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",y)),E}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=Y,this.rebindTextures=Tt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Yt}function Dm(i,t){function e(n,s=ai){let r,o=ae.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===zs)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===yn)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===lh)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===br||n===Sr||n===Er||n===Tr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===bo||n===So||n===Eo||n===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===wo||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wr)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===Ro||n===Co||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qo=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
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

}`,Zo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:Nm,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$o=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new Zo,m=e.getContextAttributes(),d=null,b=null,_=[],v=[],U=new zt,T=null,R=new Fe;R.viewport=new xe;let I=new Fe;I.viewport=new xe;let S=[R,I],M=new qo,A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ct=_[et];return ct===void 0&&(ct=new Ds,_[et]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(et){let ct=_[et];return ct===void 0&&(ct=new Ds,_[et]=ct),ct.getGripSpace()},this.getHand=function(et){let ct=_[et];return ct===void 0&&(ct=new Ds,_[et]=ct),ct.getHandSpace()};function B(et){let ct=v.indexOf(et.inputSource);if(ct===-1)return;let St=_[ct];St!==void 0&&(St.update(et.inputSource,et.frame,c||o),St.dispatchEvent({type:et.type,data:et.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let et=0;et<_.length;et++){let ct=v[et];ct!==null&&(v[et]=null,_[et].disconnect(ct))}A=null,k=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,b=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Zn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,St=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?cs:ns,St=m.stencil?ls:Ri);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Zn(f.textureWidth,f.textureHeight,{format:yn,type:qn,depthTexture:new kr(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(et){for(let ct=0;ct<et.removed.length;ct++){let St=et.removed[ct],pt=v.indexOf(St);pt>=0&&(v[pt]=null,_[pt].disconnect(St))}for(let ct=0;ct<et.added.length;ct++){let St=et.added[ct],pt=v.indexOf(St);if(pt===-1){for(let Et=0;Et<_.length;Et++)if(Et>=v.length){v.push(St),pt=Et;break}else if(v[Et]===null){v[Et]=St,pt=Et;break}if(pt===-1)break}let Nt=_[pt];Nt&&Nt.connect(St)}}let q=new N,nt=new N;function Y(et,ct,St){q.setFromMatrixPosition(ct.matrixWorld),nt.setFromMatrixPosition(St.matrixWorld);let pt=q.distanceTo(nt),Nt=ct.projectionMatrix.elements,Et=St.projectionMatrix.elements,Tt=Nt[14]/(Nt[10]-1),Xt=Nt[14]/(Nt[10]+1),Zt=(Nt[9]+1)/Nt[5],ie=(Nt[9]-1)/Nt[5],F=(Nt[8]-1)/Nt[0],we=(Et[8]+1)/Et[0],Gt=Tt*F,Yt=Tt*we,Ut=pt/(-F+we),ne=Ut*-F;if(ct.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(ne),et.translateZ(Ut),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Nt[10]===-1)et.projectionMatrix.copy(ct.projectionMatrix),et.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Bt=Tt+Ut,P=Xt+Ut,E=Gt-ne,y=Yt+(pt-ne),C=Zt*Xt/P*Bt,L=ie*Xt/P*Bt;et.projectionMatrix.makePerspective(E,y,C,L,Bt,P),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ht(et,ct){ct===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ct.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ct=et.near,St=et.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(St=x.depthFar)),M.near=I.near=R.near=ct,M.far=I.far=R.far=St,(A!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,k=M.far),R.layers.mask=et.layers.mask|2,I.layers.mask=et.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;let pt=et.parent,Nt=M.cameras;ht(M,pt);for(let Et=0;Et<Nt.length;Et++)ht(Nt[Et],pt);Nt.length===2?Y(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),gt(et,M,pt)};function gt(et,ct,St){St===null?et.matrix.copy(ct.matrixWorld):(et.matrix.copy(St.matrixWorld),et.matrix.invert(),et.matrix.multiply(ct.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ct.projectionMatrix),et.projectionMatrixInverse.copy(ct.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Lo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let vt=null;function Vt(et,ct){if(h=ct.getViewerPose(c||o),g=ct,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let pt=!1;St.length!==M.cameras.length&&(M.cameras.length=0,pt=!0);for(let Et=0;Et<St.length;Et++){let Tt=St[Et],Xt=null;if(p!==null)Xt=p.getViewport(Tt);else{let ie=u.getViewSubImage(f,Tt);Xt=ie.viewport,Et===0&&(t.setRenderTargetTextures(b,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(b))}let Zt=S[Et];Zt===void 0&&(Zt=new Fe,Zt.layers.enable(Et),Zt.viewport=new xe,S[Et]=Zt),Zt.matrix.fromArray(Tt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Tt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Et===0&&(M.matrix.copy(Zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pt===!0&&M.cameras.push(Zt)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Et=u.getDepthInformation(St[0]);Et&&Et.isValid&&Et.texture&&x.init(t,Et,s.renderState)}}for(let St=0;St<_.length;St++){let pt=v[St],Nt=_[St];pt!==null&&Nt!==void 0&&Nt.update(pt,ct,c||o)}vt&&vt(et,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}let $t=new mh;$t.setAnimationLoop(Vt),this.setAnimationLoop=function(et){vt=et},this.dispose=function(){}}},yi=new hn,Bm=new Re;function Om(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ph(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ge&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ge&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function km(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let U=_.program;n.updateUBOMapping(b,U);let T=t.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function h(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),U=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],v=b.uniforms,U=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,R=v.length;T<R;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=I.length;S<M;S++){let A=I[S];if(p(A,T,S,U)===!0){let k=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],G=0;for(let j=0;j<B.length;j++){let q=B[j],nt=x(q);typeof q=="number"||typeof q=="boolean"?(A.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+G,A.__data)):q.isMatrix3?(A.__data[0]=q.elements[0],A.__data[1]=q.elements[1],A.__data[2]=q.elements[2],A.__data[3]=0,A.__data[4]=q.elements[3],A.__data[5]=q.elements[4],A.__data[6]=q.elements[5],A.__data[7]=0,A.__data[8]=q.elements[6],A.__data[9]=q.elements[7],A.__data[10]=q.elements[8],A.__data[11]=0):(q.toArray(A.__data,G),G+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,_,v,U){let T=b.value,R=_+"_"+v;if(U[R]===void 0)return typeof T=="number"||typeof T=="boolean"?U[R]=T:U[R]=T.clone(),!0;{let I=U[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return U[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){let _=b.uniforms,v=0,U=16;for(let R=0,I=_.length;R<I;R++){let S=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,A=S.length;M<A;M++){let k=S[M],B=Array.isArray(k.value)?k.value:[k.value];for(let G=0,j=B.length;G<j;G++){let q=B[G],nt=x(q),Y=v%U,ht=Y%nt.boundary,gt=Y+ht;v+=ht,gt!==0&&U-gt<nt.storage&&(v+=U-gt),k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=nt.storage}}}let T=v%U;return T>0&&(v+=U-T),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var zr=class{constructor(t={}){let{canvas:e=Vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=li,this.toneMappingExposure=1;let v=this,U=!1,T=0,R=0,I=null,S=-1,M=null,A=new xe,k=new xe,B=null,G=new ee(0),j=0,q=e.width,nt=e.height,Y=1,ht=null,gt=null,vt=new xe(0,0,q,nt),Vt=new xe(0,0,q,nt),$t=!1,et=new Fs,ct=!1,St=!1,pt=new Re,Nt=new Re,Et=new N,Tt=new xe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function ie(){return I===null?Y:1}let F=n;function we(w,z){return e.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ll}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),F===null){let z="webgl2";if(F=we(z,w),F===null)throw we(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Yt,Ut,ne,Bt,P,E,y,C,L,D,W,H,Z,at,X,it,ot,mt,ft,It,Ot,oe,O;function _t(){Gt=new e0(F),Gt.init(),Ot=new Dm(F,Gt),Yt=new $p(F,Gt,t,Ot),Ut=new Pm(F,Gt),Yt.reverseDepthBuffer&&f&&Ut.buffers.depth.setReversed(!0),ne=new s0(F),Bt=new xm,P=new Lm(F,Gt,Ut,Bt,Yt,Ot,ne),E=new Jp(v),y=new t0(v),C=new hd(F),oe=new qp(F,C),L=new n0(F,C,ne,oe),D=new a0(F,L,C,ne),mt=new r0(F,Yt,P),X=new Kp(Bt),W=new gm(v,E,y,Gt,Yt,oe,X),H=new Om(v,Bt),Z=new _m,at=new Tm(Gt),ot=new Yp(v,E,y,Ut,D,p,l),it=new Rm(v,D,Yt),O=new km(F,ne,Yt,Ut),ft=new Zp(F,Gt,ne),It=new i0(F,Gt,ne),ne.programs=W.programs,v.capabilities=Yt,v.extensions=Gt,v.properties=Bt,v.renderLists=Z,v.shadowMap=it,v.state=Ut,v.info=ne}_t();let Q=new $o(v,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,z,$=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=z,e.width=Math.floor(w*Y),e.height=Math.floor(z*Y),$===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(q*Y,nt*Y).floor()},this.setDrawingBufferSize=function(w,z,$){q=w,nt=z,Y=$,e.width=Math.floor(w*$),e.height=Math.floor(z*$),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,z,$,K){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,z,$,K),Ut.viewport(A.copy(vt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,z,$,K){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,z,$,K),Ut.scissor(k.copy(Vt).multiplyScalar(Y).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){Ut.setScissorTest($t=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(w=!0,z=!0,$=!0){let K=0;if(w){let V=!1;if(I!==null){let dt=I.texture.format;V=dt===gl||dt===ml||dt===pl}if(V){let dt=I.texture.type,Mt=dt===qn||dt===Ri||dt===Us||dt===ls||dt===dl||dt===fl,wt=ot.getClearColor(),At=ot.getClearAlpha(),qt=wt.r,Jt=wt.g,Rt=wt.b;Mt?(g[0]=qt,g[1]=Jt,g[2]=Rt,g[3]=At,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=qt,x[1]=Jt,x[2]=Rt,x[3]=At,F.clearBufferiv(F.COLOR,0,x))}else K|=F.COLOR_BUFFER_BIT}z&&(K|=F.DEPTH_BUFFER_BIT),$&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Z.dispose(),at.dispose(),Bt.dispose(),E.dispose(),y.dispose(),D.dispose(),oe.dispose(),O.dispose(),W.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",zl),Q.removeEventListener("sessionend",Hl),pi.stop()};function st(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let w=ne.autoReset,z=it.enabled,$=it.autoUpdate,K=it.needsUpdate,V=it.type;_t(),ne.autoReset=w,it.enabled=z,it.autoUpdate=$,it.needsUpdate=K,it.type=V}function yt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Kt(w){let z=w.target;z.removeEventListener("dispose",Kt),Ae(z)}function Ae(w){ze(w),Bt.remove(w)}function ze(w){let z=Bt.get(w).programs;z!==void 0&&(z.forEach(function($){W.releaseProgram($)}),w.isShaderMaterial&&W.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,$,K,V,dt){z===null&&(z=Xt);let Mt=V.isMesh&&V.matrixWorld.determinant()<0,wt=Qh(w,z,$,K,V);Ut.setMaterial(K,Mt);let At=$.index,qt=1;if(K.wireframe===!0){if(At=L.getWireframeAttribute($),At===void 0)return;qt=2}let Jt=$.drawRange,Rt=$.attributes.position,le=Jt.start*qt,ve=(Jt.start+Jt.count)*qt;dt!==null&&(le=Math.max(le,dt.start*qt),ve=Math.min(ve,(dt.start+dt.count)*qt)),At!==null?(le=Math.max(le,0),ve=Math.min(ve,At.count)):Rt!=null&&(le=Math.max(le,0),ve=Math.min(ve,Rt.count));let _e=ve-le;if(_e<0||_e===1/0)return;oe.setup(V,K,wt,$,At);let $e,he=ft;if(At!==null&&($e=C.get(At),he=It,he.setIndex($e)),V.isMesh)K.wireframe===!0?(Ut.setLineWidth(K.wireframeLinewidth*ie()),he.setMode(F.LINES)):he.setMode(F.TRIANGLES);else if(V.isLine){let Lt=K.linewidth;Lt===void 0&&(Lt=1),Ut.setLineWidth(Lt*ie()),V.isLineSegments?he.setMode(F.LINES):V.isLineLoop?he.setMode(F.LINE_LOOP):he.setMode(F.LINE_STRIP)}else V.isPoints?he.setMode(F.POINTS):V.isSprite&&he.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)he.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))he.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Lt=V._multiDrawStarts,Fn=V._multiDrawCounts,ue=V._multiDrawCount,gn=At?C.get(At).bytesPerElement:1,ki=Bt.get(K).currentProgram.getUniforms();for(let Qe=0;Qe<ue;Qe++)ki.setValue(F,"_gl_DrawID",Qe),he.render(Lt[Qe]/gn,Fn[Qe])}else if(V.isInstancedMesh)he.renderInstances(le,_e,V.count);else if($.isInstancedBufferGeometry){let Lt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fn=Math.min($.instanceCount,Lt);he.renderInstances(le,_e,Fn)}else he.render(le,_e)};function me(w,z,$){w.transparent===!0&&w.side===Se&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,Qs(w,z,$),w.side=ci,w.needsUpdate=!0,Qs(w,z,$),w.side=Se):Qs(w,z,$)}this.compile=function(w,z,$=null){$===null&&($=w),d=at.get($),d.init(z),_.push(d),$.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),w!==$&&w.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let K=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let wt=dt[Mt];me(wt,$,V),K.add(wt)}else me(dt,$,V),K.add(dt)}),_.pop(),d=null,K},this.compileAsync=function(w,z,$=null){let K=this.compile(w,z,$);return new Promise(V=>{function dt(){if(K.forEach(function(Mt){Bt.get(Mt).currentProgram.isReady()&&K.delete(Mt)}),K.size===0){V(w);return}setTimeout(dt,10)}Gt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let mn=null;function Nn(w){mn&&mn(w)}function zl(){pi.stop()}function Hl(){pi.start()}let pi=new mh;pi.setAnimationLoop(Nn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){mn=w,Q.setAnimationLoop(w),w===null?pi.stop():pi.start()},Q.addEventListener("sessionstart",zl),Q.addEventListener("sessionend",Hl),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,z,I),d=at.get(w,_.length),d.init(z),_.push(d),Nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),et.setFromProjectionMatrix(Nt),St=this.localClippingEnabled,ct=X.init(this.clippingPlanes,St),m=Z.get(w,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let dt=v.xr.getDepthSensingMesh();dt!==null&&fa(dt,z,-1/0,v.sortObjects)}fa(w,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,gt),Zt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Zt&&ot.addToRenderList(m,w),this.info.render.frame++,ct===!0&&X.beginShadows();let $=d.state.shadowsArray;it.render($,w,z),ct===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,V=m.transmissive;if(d.setupLights(),z.isArrayCamera){let dt=z.cameras;if(V.length>0)for(let Mt=0,wt=dt.length;Mt<wt;Mt++){let At=dt[Mt];Gl(K,V,w,At)}Zt&&ot.render(w);for(let Mt=0,wt=dt.length;Mt<wt;Mt++){let At=dt[Mt];Vl(m,w,At,At.viewport)}}else V.length>0&&Gl(K,V,w,z),Zt&&ot.render(w),Vl(m,w,z);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,z),oe.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],ct===!0&&X.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function fa(w,z,$,K){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){K&&Tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);let Mt=D.update(w),wt=w.material;wt.visible&&m.push(w,Mt,wt,$,Tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){let Mt=D.update(w),wt=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Tt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Tt.copy(Mt.boundingSphere.center)),Tt.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(wt)){let At=Mt.groups;for(let qt=0,Jt=At.length;qt<Jt;qt++){let Rt=At[qt],le=wt[Rt.materialIndex];le&&le.visible&&m.push(w,Mt,le,$,Tt.z,Rt)}}else wt.visible&&m.push(w,Mt,wt,$,Tt.z,null)}}let dt=w.children;for(let Mt=0,wt=dt.length;Mt<wt;Mt++)fa(dt[Mt],z,$,K)}function Vl(w,z,$,K){let V=w.opaque,dt=w.transmissive,Mt=w.transparent;d.setupLightsView($),ct===!0&&X.setGlobalState(v.clippingPlanes,$),K&&Ut.viewport(A.copy(K)),V.length>0&&js(V,z,$),dt.length>0&&js(dt,z,$),Mt.length>0&&js(Mt,z,$),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Gl(w,z,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Zn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?zs:qn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let dt=d.state.transmissionRenderTarget[K.id],Mt=K.viewport||A;dt.setSize(Mt.z,Mt.w);let wt=v.getRenderTarget();v.setRenderTarget(dt),v.getClearColor(G),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&ot.render($);let At=v.toneMapping;v.toneMapping=li;let qt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),ct===!0&&X.setGlobalState(v.clippingPlanes,K),js(w,$,K),P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Rt=0,le=z.length;Rt<le;Rt++){let ve=z[Rt],_e=ve.object,$e=ve.geometry,he=ve.material,Lt=ve.group;if(he.side===Se&&_e.layers.test(K.layers)){let Fn=he.side;he.side=Ge,he.needsUpdate=!0,Wl(_e,$,K,$e,he,Lt),he.side=Fn,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt))}v.setRenderTarget(wt),v.setClearColor(G,j),qt!==void 0&&(K.viewport=qt),v.toneMapping=At}function js(w,z,$){let K=z.isScene===!0?z.overrideMaterial:null;for(let V=0,dt=w.length;V<dt;V++){let Mt=w[V],wt=Mt.object,At=Mt.geometry,qt=K===null?Mt.material:K,Jt=Mt.group;wt.layers.test($.layers)&&Wl(wt,z,$,At,qt,Jt)}}function Wl(w,z,$,K,V,dt){w.onBeforeRender(v,z,$,K,V,dt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(v,z,$,K,w,dt),V.transparent===!0&&V.side===Se&&V.forceSinglePass===!1?(V.side=Ge,V.needsUpdate=!0,v.renderBufferDirect($,z,K,V,w,dt),V.side=ci,V.needsUpdate=!0,v.renderBufferDirect($,z,K,V,w,dt),V.side=Se):v.renderBufferDirect($,z,K,V,w,dt),w.onAfterRender(v,z,$,K,V,dt)}function Qs(w,z,$){z.isScene!==!0&&(z=Xt);let K=Bt.get(w),V=d.state.lights,dt=d.state.shadowsArray,Mt=V.state.version,wt=W.getParameters(w,V.state,dt,z,$),At=W.getProgramCacheKey(wt),qt=K.programs;K.environment=w.isMeshStandardMaterial?z.environment:null,K.fog=z.fog,K.envMap=(w.isMeshStandardMaterial?y:E).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Kt),qt=new Map,K.programs=qt);let Jt=qt.get(At);if(Jt!==void 0){if(K.currentProgram===Jt&&K.lightsStateVersion===Mt)return Yl(w,wt),Jt}else wt.uniforms=W.getUniforms(w),w.onBeforeCompile(wt,v),Jt=W.acquireProgram(wt,At),qt.set(At,Jt),K.uniforms=wt.uniforms;let Rt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=X.uniform),Yl(w,wt),K.needsLights=eu(w),K.lightsStateVersion=Mt,K.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Jt,K.uniformsList=null,Jt}function Xl(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=ss.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Yl(w,z){let $=Bt.get(w);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Qh(w,z,$,K,V){z.isScene!==!0&&(z=Xt),P.resetTextureUnits();let dt=z.fog,Mt=K.isMeshStandardMaterial?z.environment:null,wt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ps,At=(K.isMeshStandardMaterial?y:E).get(K.envMap||Mt),qt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Jt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Rt=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,ve=!!$.morphAttributes.color,_e=li;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_e=v.toneMapping);let $e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=$e!==void 0?$e.length:0,Lt=Bt.get(K),Fn=d.state.lights;if(ct===!0&&(St===!0||w!==M)){let an=w===M&&K.id===S;X.setState(K,w,an)}let ue=!1;K.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Fn.state.version||Lt.outputColorSpace!==wt||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==At||K.fog===!0&&Lt.fog!==dt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==X.numPlanes||Lt.numIntersection!==X.numIntersection)||Lt.vertexAlphas!==qt||Lt.vertexTangents!==Jt||Lt.morphTargets!==Rt||Lt.morphNormals!==le||Lt.morphColors!==ve||Lt.toneMapping!==_e||Lt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Lt.__version=K.version);let gn=Lt.currentProgram;ue===!0&&(gn=Qs(K,z,V));let ki=!1,Qe=!1,Ss=!1,ye=gn.getUniforms(),Rn=Lt.uniforms;if(Ut.useProgram(gn.program)&&(ki=!0,Qe=!0,Ss=!0),K.id!==S&&(S=K.id,Qe=!0),ki||M!==w){Ut.buffers.depth.getReversed()?(pt.copy(w.projectionMatrix),Wu(pt),Xu(pt),ye.setValue(F,"projectionMatrix",pt)):ye.setValue(F,"projectionMatrix",w.projectionMatrix),ye.setValue(F,"viewMatrix",w.matrixWorldInverse);let jn=ye.map.cameraPosition;jn!==void 0&&jn.setValue(F,Et.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&ye.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ye.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Qe=!0,Ss=!0)}if(V.isSkinnedMesh){ye.setOptional(F,V,"bindMatrix"),ye.setOptional(F,V,"bindMatrixInverse");let an=V.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ye.setValue(F,"boneTexture",an.boneTexture,P))}V.isBatchedMesh&&(ye.setOptional(F,V,"batchingTexture"),ye.setValue(F,"batchingTexture",V._matricesTexture,P),ye.setOptional(F,V,"batchingIdTexture"),ye.setValue(F,"batchingIdTexture",V._indirectTexture,P),ye.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ye.setValue(F,"batchingColorTexture",V._colorsTexture,P));let Es=$.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&mt.update(V,$,gn),(Qe||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,ye.setValue(F,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Rn.envMap.value=At,Rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&z.environment!==null&&(Rn.envMapIntensity.value=z.environmentIntensity),Qe&&(ye.setValue(F,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&tu(Rn,Ss),dt&&K.fog===!0&&H.refreshFogUniforms(Rn,dt),H.refreshMaterialUniforms(Rn,K,Y,nt,d.state.transmissionRenderTarget[w.id]),ss.upload(F,Xl(Lt),Rn,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ss.upload(F,Xl(Lt),Rn,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ye.setValue(F,"center",V.center),ye.setValue(F,"modelViewMatrix",V.modelViewMatrix),ye.setValue(F,"normalMatrix",V.normalMatrix),ye.setValue(F,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let an=K.uniformsGroups;for(let jn=0,Qn=an.length;jn<Qn;jn++){let ql=an[jn];O.update(ql,gn),O.bind(ql,gn)}}return gn}function tu(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function eu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,z,$){Bt.get(w.texture).__webglTexture=z,Bt.get(w.depthTexture).__webglTexture=$;let K=Bt.get(w);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let $=Bt.get(w);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,$=0){I=w,T=z,R=$;let K=!0,V=null,dt=!1,Mt=!1;if(w){let At=Bt.get(w);if(At.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(At.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(At.__hasExternalTextures)P.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Rt=w.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&Bt.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Mt=!0);let Jt=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?V=Jt[z][$]:V=Jt[z],dt=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?V=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?V=Jt[$]:V=Jt,A.copy(w.viewport),k.copy(w.scissor),B=w.scissorTest}else A.copy(vt).multiplyScalar(Y).floor(),k.copy(Vt).multiplyScalar(Y).floor(),B=$t;if(Ut.bindFramebuffer(F.FRAMEBUFFER,V)&&K&&Ut.drawBuffers(w,V),Ut.viewport(A),Ut.scissor(k),Ut.setScissorTest(B),dt){let At=Bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,$)}else if(Mt){let At=Bt.get(w.texture),qt=z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.__webglTexture,$||0,qt)}S=-1},this.readRenderTargetPixels=function(w,z,$,K,V,dt,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt){Ut.bindFramebuffer(F.FRAMEBUFFER,wt);try{let At=w.texture,qt=At.format,Jt=At.type;if(!Yt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-K&&$>=0&&$<=w.height-V&&F.readPixels(z,$,K,V,Ot.convert(qt),Ot.convert(Jt),dt)}finally{let At=I!==null?Bt.get(I).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,z,$,K,V,dt,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt){let At=w.texture,qt=At.format,Jt=At.type;if(!Yt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-K&&$>=0&&$<=w.height-V){Ut.bindFramebuffer(F.FRAMEBUFFER,wt);let Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(z,$,K,V,Ot.convert(qt),Ot.convert(Jt),0);let le=I!==null?Bt.get(I).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,le);let ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gu(F,ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.deleteBuffer(Rt),F.deleteSync(ve),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,$=0){w.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);let K=Math.pow(2,-$),V=Math.floor(w.image.width*K),dt=Math.floor(w.image.height*K),Mt=z!==null?z.x:0,wt=z!==null?z.y:0;P.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Mt,wt,V,dt),Ut.unbindTexture()},this.copyTextureToTexture=function(w,z,$=null,K=null,V=0){w.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1],z=arguments[2],V=arguments[3]||0,$=null);let dt,Mt,wt,At,qt,Jt,Rt,le,ve,_e=w.isCompressedTexture?w.mipmaps[V]:w.image;$!==null?(dt=$.max.x-$.min.x,Mt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,At=$.min.x,qt=$.min.y,Jt=$.isBox3?$.min.z:0):(dt=_e.width,Mt=_e.height,wt=_e.depth||1,At=0,qt=0,Jt=0),K!==null?(Rt=K.x,le=K.y,ve=K.z):(Rt=0,le=0,ve=0);let $e=Ot.convert(z.format),he=Ot.convert(z.type),Lt;z.isData3DTexture?(P.setTexture3D(z,0),Lt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Lt=F.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Lt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Fn=F.getParameter(F.UNPACK_ROW_LENGTH),ue=F.getParameter(F.UNPACK_IMAGE_HEIGHT),gn=F.getParameter(F.UNPACK_SKIP_PIXELS),ki=F.getParameter(F.UNPACK_SKIP_ROWS),Qe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,_e.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,At),F.pixelStorei(F.UNPACK_SKIP_ROWS,qt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Jt);let Ss=w.isDataArrayTexture||w.isData3DTexture,ye=z.isDataArrayTexture||z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Rn=Bt.get(w),Es=Bt.get(z),an=Bt.get(Rn.__renderTarget),jn=Bt.get(Es.__renderTarget);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Qn=0;Qn<wt;Qn++)Ss&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,V,Jt+Qn),w.isDepthTexture?(ye&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,V,ve+Qn),F.blitFramebuffer(At,qt,dt,Mt,Rt,le,dt,Mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):ye?F.copyTexSubImage3D(Lt,V,Rt,le,ve+Qn,At,qt,dt,Mt):F.copyTexSubImage2D(Lt,V,Rt,le,ve+Qn,At,qt,dt,Mt);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ye?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Lt,V,Rt,le,ve,dt,Mt,wt,$e,he,_e.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,V,Rt,le,ve,dt,Mt,wt,$e,_e.data):F.texSubImage3D(Lt,V,Rt,le,ve,dt,Mt,wt,$e,he,_e):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,Rt,le,dt,Mt,$e,he,_e.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,Rt,le,_e.width,_e.height,$e,_e.data):F.texSubImage2D(F.TEXTURE_2D,V,Rt,le,dt,Mt,$e,he,_e);F.pixelStorei(F.UNPACK_ROW_LENGTH,Fn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue),F.pixelStorei(F.UNPACK_SKIP_PIXELS,gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ki),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe),V===0&&z.generateMipmaps&&F.generateMipmap(Lt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(w,z,$=null,K=null,V=0){return w.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,w=arguments[2],z=arguments[3],V=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,z,$,K,V)},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Ut.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,Ut.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Hr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var je=class extends nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class i extends Je{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new zt,p=new N,g=new N,x=new N,m=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let b=0;b<=e;b++){let _=n+b*h*s,v=Math.sin(_),U=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*U,o.push(u.x,u.y,u.z),f.x=b/e,f.y=T/(t.length-1),a.push(f.x,f.y);let R=l[3*T+0]*v,I=l[3*T+1],S=l[3*T+0]*U;c.push(R,I,S)}}for(let b=0;b<e;b++)for(let _=0;_<t.length-1;_++){let v=_+b*t.length,U=v,T=v+t.length,R=v+t.length+1,I=v+1;r.push(U,T,I),r.push(R,I,T)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ii=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function b(){let v=new N,U=new N,T=0,R=(e-t)/n;for(let I=0;I<=r;I++){let S=[],M=I/r,A=M*(e-t)+t;for(let k=0;k<=s;k++){let B=k/s,G=B*l+a,j=Math.sin(G),q=Math.cos(G);U.x=A*j,U.y=-M*n+m,U.z=A*q,u.push(U.x,U.y,U.z),v.set(j,R,q).normalize(),f.push(v.x,v.y,v.z),p.push(B,1-M),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],A=x[S+1][I],k=x[S+1][I+1],B=x[S][I+1];(t>0||S!==0)&&(h.push(M,A,B),T+=3),(e>0||S!==r-1)&&(h.push(A,k,B),T+=3)}c.addGroup(d,T,0),d+=T}function _(v){let U=g,T=new zt,R=new N,I=0,S=v===!0?t:e,M=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let A=g;for(let k=0;k<=s;k++){let G=k/s*l+a,j=Math.cos(G),q=Math.sin(G);R.x=S*q,R.y=m*M,R.z=S*j,u.push(R.x,R.y,R.z),f.push(0,M,0),T.x=j*.5+.5,T.y=q*.5*M+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){let B=U+k,G=A+k;v===!0?h.push(G,G+1,B):h.push(G+1,G,B),I+=3}c.addGroup(d,I,v===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class i extends fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vr=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new N,v=new N,U=new N;for(let T=0;T<e.length;T+=3)p(e[T+0],_),p(e[T+1],v),p(e[T+2],U),l(_,v,U,b)}function l(b,_,v,U){let T=U+1,R=[];for(let I=0;I<=T;I++){R[I]=[];let S=b.clone().lerp(v,I/T),M=_.clone().lerp(v,I/T),A=T-I;for(let k=0;k<=A;k++)k===0&&I===T?R[I][k]=S:R[I][k]=S.clone().lerp(M,k/A)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){let M=Math.floor(S/2);S%2===0?(f(R[I][M+1]),f(R[I+1][M]),f(R[I][M])):(f(R[I][M+1]),f(R[I+1][M+1]),f(R[I+1][M]))}}function c(b){let _=new N;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let b=new N;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=m(b)/2/Math.PI+.5,U=d(b)/Math.PI+.5;o.push(v,1-U)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],v=o[b+2],U=o[b+4],T=Math.max(_,v,U),R=Math.min(_,v,U);T>.9&&R<.1&&(_<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,_){let v=b*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let b=new N,_=new N,v=new N,U=new N,T=new zt,R=new zt,I=new zt;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),U.copy(b).add(_).add(v).divideScalar(3);let A=m(U);x(T,M+0,b,A),x(R,M+2,_,A),x(I,M+4,v,A)}}function x(b,_,v,U){U<0&&b.x===1&&(o[_]=b.x-1),v.x===0&&v.z===0&&(o[_]=U/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Gr=class i extends Vr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Os=class i extends Vr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},In=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new N,g=new zt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let b=d+m,_=b,v=b+n+1,U=b+n+2,T=b+1;a.push(_,v,T),a.push(v,U,T)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pe=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let b=[],_=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let U=0;U<=e;U++){let T=U/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-_),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let _=h[d][b+1],v=h[d][b],U=h[d+1][b],T=h[d+1][b+1];(d!==0||o>0)&&p.push(_,v,T),(d!==n-1||l<Math.PI)&&p.push(v,U,T)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bn=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(x,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ce=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,a=2*e-n;break;case tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:o=t,l=2*n-e;break;case tc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let U=0;U!==a;++U)r[U]=d*o[h+U]+b*o[c+U]+_*o[l+U]+v*o[u+U];return r}},Jo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},jo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Io;var Di=class extends Sn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ar;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Sn{};Qo.prototype.ValueTypeName="color";var tl=class extends Sn{};tl.prototype.ValueTypeName="number";var el=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wr=class extends Sn{InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ar;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Sn{};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Hm=new il,sl=class{constructor(t){this.manager=t!==void 0?t:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fs=class extends ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wa=new Re,Zc=new N,$c=new N,Xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),$c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($c),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kc=new Re,Ps=new N,Xa=new N,rl=class extends Xr{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),Xa.copy(n.position),Xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xa),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc)}},Yr=class extends ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},al=class extends Xr{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ui=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vl="\\[\\]\\.:\\/",Vm=new RegExp("["+vl+"]","g"),_l="[^"+vl+"]",Gm="[^"+vl.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",_l),Xm=/(WCOD+)?/.source.replace("WCOD",Gm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),Zm=new RegExp("^"+Wm+Xm+Ym+qm+"$"),$m=["material","materials","bones","map"],ol=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=ol;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ll);var yh="mojhon.pad.settings.v2",Km="mojhon.pad.settings.v1",Mh="mojhon.pad.best.v1",Kr={1:[50,50,60,0,.3,.05],2:[80,50,150,120,.3,0],3:[160,120,220,0,.33,0],4:[240,200,220,0,.3,0],5:[380,240,0,0,0,0],6:[450,300,0,0,0,0],7:[500,360,0,0,0,0],8:[560,420,0,0,0,0]},Jr={1:[35,35,20,0,.5,.05],2:[60,50,35,35,.5,0],3:[110,75,30,30,1,.25],4:[150,80,0,0,0,0],5:[200,90,0,0,0,0],6:[250,120,0,0,0,0],7:[310,160,0,0,0,0],8:[380,210,0,0,0,0]},jr={classic:{label:"\u7ECF\u5178",alcCurve:10},linear:{label:"\u7EBF\u6027",alcCurve:0},steady:{label:"\u7A33\u5B9A",alcCurve:15},fine:{label:"\u7CBE\u51C6\u7784\u51C6",alcCurve:12},highVel:{label:"\u9AD8\u901F\u54CD\u5E94",alcCurve:5}},Ln={none:{label:"\u65E0 (0%)",val:0},small:{label:"\u5C0F (5%)",val:.05},large:{label:"\u5927 (12%)",val:.12}},vs={"43_classic":{t:"4-3 \u7ECF\u5178\uFF08\u63A8\u8350\uFF09",lookSens:4,adsSens:3,curve:"classic",lookDzPreset:"small",alcEnabled:!1},"43_linear_none":{t:"4-3 \u7EBF\u6027\uFF08\u65E0\u6B7B\u533A\uFF09",lookSens:4,adsSens:3,curve:"linear",lookDzPreset:"none",alcEnabled:!1},"43_linear_small":{t:"4-3 \u7EBF\u6027\uFF08\u5C0F\u6B7B\u533A\uFF09",lookSens:4,adsSens:3,curve:"linear",lookDzPreset:"small",alcEnabled:!1},"44_classic":{t:"4-4 \u7ECF\u5178",lookSens:4,adsSens:4,curve:"classic",lookDzPreset:"small",alcEnabled:!1},"33_classic":{t:"3-3 \u7ECF\u5178\uFF08\u7A33\u5065\uFF09",lookSens:3,adsSens:3,curve:"classic",lookDzPreset:"small",alcEnabled:!1},"54_linear":{t:"5-4 \u7EBF\u6027\uFF08\u9AD8\u901F\uFF09",lookSens:5,adsSens:4,curve:"linear",lookDzPreset:"small",alcEnabled:!1},"43_steady":{t:"4-3 \u7A33\u5B9A",lookSens:4,adsSens:3,curve:"steady",lookDzPreset:"small",alcEnabled:!1},"43_fine":{t:"4-3 \u7CBE\u51C6\u7784\u51C6",lookSens:4,adsSens:3,curve:"fine",lookDzPreset:"small",alcEnabled:!1},"43_highvel":{t:"4-3 \u9AD8\u901F\u54CD\u5E94",lookSens:4,adsSens:3,curve:"highVel",lookDzPreset:"small",alcEnabled:!1}},Jm={feelPreset:"43_classic",lookSens:4,adsSens:3,curve:"classic",lookDzPreset:"small",moveDzPreset:"small",alcEnabled:!1,dzLook:.05,dzMove:.08,outerThreshold:.02,alcCurve:10,yawSpeed:240,pitchSpeed:200,extraYaw:220,extraPitch:0,rampTime:.3,rampDelay:0,adsYaw:110,adsPitch:75,adsExtraYaw:30,adsExtraPitch:30,adsRampTime:1,adsRampDelay:.25,sensHip:240,sensAds:110,assist:"console",autoSprint:!0,fov:100,invertY:!1,rumble:.8,telemetry:!0,stackDamage:!0,crouchMode:"toggle",meleeStyle:"blade",combatLevel:"normal",volume:.6},xs={normal:{label:"\u6807\u51C6",menuLabel:"\u6807\u51C6\uFF08\u5E38\u89C4\uFF09",duelBase:2,duelCap:5,waveBase:2,waveCap:7,armorBonus:0,speedMul:1,coverTimeMul:1,burstCount:3,burstInterval:.24,waveFireMul:1,projSpeed:38,spreadMul:1,dmgBonus:0},hard:{label:"\u9AD8\u5F3A\u5EA6",menuLabel:"\u9AD8\u5F3A\u5EA6\uFF08\u591A\u654C\uFF09",duelBase:4,duelCap:8,waveBase:4,waveCap:10,armorBonus:1,speedMul:1.15,coverTimeMul:.78,burstCount:4,burstInterval:.2,waveFireMul:.8,projSpeed:42,spreadMul:.85,dmgBonus:2},insane:{label:"\u72C2\u66B4",menuLabel:"\u72C2\u66B4\uFF08\u6EE1\u7F16\uFF09",duelBase:6,duelCap:10,waveBase:6,waveCap:14,armorBonus:1,speedMul:1.28,coverTimeMul:.6,burstCount:5,burstInterval:.17,waveFireMul:.65,projSpeed:46,spreadMul:.72,dmgBonus:3}},yl=[{min:18e3,grade:"S",title:"\u58A8\u5C06\u67AA\u738B",color:"#f59e0b"},{min:12e3,grade:"A",title:"\u795E\u67AA\u5927\u5E08",color:"#a855f7"},{min:6e3,grade:"B",title:"\u9776\u573A\u597D\u624B",color:"#3b82f6"},{min:0,grade:"C",title:"\u65B0\u5175\u62A5\u5230",color:"#64748b"}];function bh(i){return yl.find(t=>i>=t.min)||yl[yl.length-1]}function $n(){return xs[rt.combatLevel]||xs.normal}var rt={...Jm};function Qr(){let i=Kr[rt.lookSens]||Kr[4],t=Jr[rt.adsSens]||Jr[3],e=jr[rt.curve]||jr.classic,n=Ln[rt.lookDzPreset]||Ln.small,s=Ln[rt.moveDzPreset]||Ln.small;rt.dzLook=n.val,rt.dzMove=Math.max(.05,s.val||.05),rt.outerThreshold=.02,rt.alcCurve=e.alcCurve,[rt.yawSpeed,rt.pitchSpeed,rt.extraYaw,rt.extraPitch,rt.rampTime,rt.rampDelay]=i,[rt.adsYaw,rt.adsPitch,rt.adsExtraYaw,rt.adsExtraPitch,rt.adsRampTime,rt.adsRampDelay]=t,rt.sensHip=i[0],rt.sensAds=t[0]}function Ml(i){if(i==="custom"){rt.feelPreset="custom",rt.alcEnabled=!0,dn();return}let t=vs[i];t&&(rt.feelPreset=i,rt.lookSens=t.lookSens,rt.adsSens=t.adsSens,rt.curve=t.curve,rt.lookDzPreset=t.lookDzPreset,rt.alcEnabled=!1,Qr(),dn())}function _s(){if(rt.alcEnabled)return{dzLook:rt.dzLook,dzMove:rt.dzMove,outerThreshold:rt.outerThreshold,curveType:null,alcCurve:rt.alcCurve,yaw:rt.yawSpeed,pitch:rt.pitchSpeed,extraYaw:rt.extraYaw,extraPitch:rt.extraPitch,rampTime:rt.rampTime,rampDelay:rt.rampDelay,adsYaw:rt.adsYaw,adsPitch:rt.adsPitch,adsExtraYaw:rt.adsExtraYaw,adsExtraPitch:rt.adsExtraPitch,adsRampTime:rt.adsRampTime,adsRampDelay:rt.adsRampDelay};let i=Kr[rt.lookSens]||Kr[4],t=Jr[rt.adsSens]||Jr[3],e=Ln[rt.lookDzPreset]||Ln.small,n=Ln[rt.moveDzPreset]||Ln.small;return{dzLook:e.val,dzMove:n.val,outerThreshold:.02,curveType:rt.curve,alcCurve:null,yaw:i[0],pitch:i[1],extraYaw:i[2],extraPitch:i[3],rampTime:i[4],rampDelay:i[5],adsYaw:t[0],adsPitch:t[1],adsExtraYaw:t[2],adsExtraPitch:t[3],adsRampTime:t[4],adsRampDelay:t[5]}}function Sh(){try{let i=localStorage.getItem(yh);if(i){Object.assign(rt,JSON.parse(i));return}let t=localStorage.getItem(Km);if(t){let e=JSON.parse(t);for(let n of["assist","autoSprint","fov","invertY","rumble","telemetry","stackDamage","crouchMode","meleeStyle","combatLevel","volume"])e[n]!==void 0&&(rt[n]=e[n]);dn()}}catch{}}function dn(){try{localStorage.setItem(yh,JSON.stringify(rt))}catch{}}function bl(){try{return JSON.parse(localStorage.getItem(Mh))||{}}catch{return{}}}function Eh(i,t){let e=bl();if(!e[i]||t>e[i]){e[i]=t;try{localStorage.setItem(Mh,JSON.stringify(e))}catch{}return!0}return!1}var te={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15};function Th(i,t,e,n=.98){let s=Math.hypot(i,t);if(s<=e)return[0,0,0,!1,0];let r=Math.max(.05,n-e),o=Math.min(1,(s-e)/r),a=Math.max(e+.05,n-.06),l=s<=a?0:Math.min(1,(s-a)/Math.max(.01,n-a)),c=l>.02;return[i/s*o,t/s*o,o,c,l]}function wh(i,t,e=null){if(i<=0)return 0;if(e!=null){if(e<=0)return i;let n=1+e/10*1.15;return Math.pow(i,n)}return t==="linear"?i:t==="steady"?Math.pow(i,2.65):t==="fine"?.65*Math.pow(i,2.35)+.35*Math.pow(i,1.45):t==="highVel"?Math.min(1,Math.pow(i,1.15)*(1+.06*Math.max(0,(i-.85)/.15))):Math.pow(i,2.05)}var Sl=class{constructor(){this.connected=!1,this.id="",this.index=-1,this.standard=!1,this.lx=0,this.ly=0,this.rx=0,this.ry=0,this.rawLx=0,this.rawLy=0,this.rawRx=0,this.rawRy=0,this.lmag=0,this.rmag=0,this.rAtOuter=!1,this.rOuterFactor=0,this.lt=0,this.rt=0,this._rtPeak=0,this._rtValley=0,this._ltPeak=0,this._ltValley=0,this.down=new Array(17).fill(!1),this.prev=new Array(17).fill(!1),this.pressed=new Array(17).fill(!1),this.released=new Array(17).fill(!1),this.lastActive=0,this.anyPressed=!1,this.rumbleUntil=0,this.rumblePriority=0,this._gp=null,this.fake=null}_pick(){if(this.fake)return this.fake;let t=navigator.getGamepads&&navigator.getGamepads()||[],e=null,n=-1;for(let s of t){if(!s||!s.connected)continue;let r=s.mapping==="standard"?1e3:0;s.index===this.index&&(r+=500),r+=s.timestamp?s.timestamp%100/1e3:0,(s.buttons.some(a=>a.pressed)||s.axes.some(a=>Math.abs(a)>.3))&&(r+=2e3),r>n&&(n=r,e=s)}return e}_hairTrigger(t,e,n,s){return e?(t>this[n]&&(this[n]=t),t<.07||this[n]-t>.14&&t<.52?(this[s]=t,!1):!0):(t<this[s]&&(this[s]=t),t>.14||t>.06&&t-this[s]>.09?(this[n]=t,!0):!1)}update(){let t=this._pick();if(this.anyPressed=!1,!t){this.connected=!1,this.lx=this.ly=this.rx=this.ry=0,this.lmag=this.rmag=0,this.rAtOuter=!1,this.rOuterFactor=0,this.lt=this.rt=0,this._rtPeak=this._rtValley=this._ltPeak=this._ltValley=0;for(let l=0;l<17;l++)this.prev[l]=this.down[l],this.down[l]=!1,this.pressed[l]=!1,this.released[l]=this.prev[l];return}this._gp=t,this.connected=!0,this.index=t.index,this.id=t.id,this.standard=t.mapping==="standard"||!!this.fake;let e=t.axes;this.rawLx=e[0]||0,this.rawLy=e[1]||0,this.rawRx=e[2]||0,this.rawRy=e[3]||0;let n=_s(),s=Math.max(.5,1-(n.outerThreshold||.02)),r=Th(this.rawLx,this.rawLy,n.dzMove,.98);this.lx=r[0],this.ly=r[1],this.lmag=r[2],r=Th(this.rawRx,this.rawRy,n.dzLook,s),this.rx=r[0],this.ry=r[1],this.rmag=r[2],this.rAtOuter=r[3],this.rOuterFactor=r[4];let o=t.buttons,a=l=>o[l]?o[l].value:0;this.lt=a(te.LT),this.rt=a(te.RT);for(let l=0;l<17;l++){let c=o[l]?!!o[l].pressed:!1;l===te.LT&&(c=this._hairTrigger(this.lt,this.down[l],"_ltPeak","_ltValley")),l===te.RT&&(c=this._hairTrigger(this.rt,this.down[l],"_rtPeak","_rtValley")),this.prev[l]=this.down[l],this.down[l]=c,this.pressed[l]=c&&!this.prev[l],this.released[l]=!c&&this.prev[l],this.pressed[l]&&(this.anyPressed=!0)}(this.anyPressed||this.lmag>.2||this.rmag>.2)&&(this.lastActive=performance.now())}rumble(t,e,n=60,s=1){let r=rt.rumble;if(r<=0)return;let o=this._gp,a=o&&o.vibrationActuator;if(!a||!a.playEffect)return;let l=performance.now();if(!(l<this.rumbleUntil&&s<this.rumblePriority)&&!(l<this.rumbleUntil-10&&s===1&&n<=40)){this.rumbleUntil=l+n,this.rumblePriority=s;try{let c=a.playEffect("dual-rumble",{startDelay:0,duration:n,strongMagnitude:Math.min(1,Math.max(0,t*r)),weakMagnitude:Math.min(1,Math.max(0,e*r))});c&&c.catch&&c.catch(()=>{})}catch{}}}},ut=new Sl;var kt=null,sn=null,ta=null,fn=null,Ue=null,Vs=null,Tl=null,ea=null,Rh={};function di(i,t){let e=1/(2*Math.PI*i),n=1/t,s=n/(e+n),r=0;return o=>r+=s*(o-r)}function Gs(i,t){let e=1/(2*Math.PI*i),n=1/t,s=e/(e+n),r=0,o=0;return a=>(r=s*(r+a-o),o=a,r)}function El(i,t){let e=Math.floor(i*t.dur),n=kt.createBuffer(1,e,i),s=n.getChannelData(0),r=di(t.bodyCut,i),o=Gs(t.bodyHP,i),a=di(t.crackCut,i),l=Gs(t.crackHP,i),c=di(t.airCut,i),h=Gs(t.mechHP,i),u=.96+Math.random()*.08,f=t.subF0*u,p=t.subF1,g=t.mechDelay+(Math.random()-.5)*.002,x=t.mechF1*(.95+Math.random()*.1),m=x*1.63,d=0;for(let b=0;b<e;b++){let _=b/i,v=Math.random()*2-1,U=0;if(_<t.nDur){let Y=_/t.nDur;U=Y<.14?Y/.14:1-1.55*((Y-.14)/.86),U*=Math.exp(-Y*2.2)*t.nGain}let T=Math.exp(-_*t.crackDecay),R=a(l(v))*T*t.crackGain,I=(1-Math.exp(-_*1600))*Math.exp(-_*t.bodyDecay),S=r(o(v))*I*t.bodyGain,M=Math.exp(-_*t.airDecay),A=c(v)*M*t.airGain,k=p+(f-p)*Math.exp(-_*t.subSlide);d+=2*Math.PI*k/i;let B=Math.exp(-_*t.subDecay),G=Math.sin(d)*B*t.subGain,j=0,q=_-g;if(q>0&&q<.035){let Y=Math.exp(-q*190),ht=Math.sin(2*Math.PI*x*q)*.6+Math.sin(2*Math.PI*m*q)*.4;j=(h(v)*.55+ht*.45)*Y*t.mechGain}let nt=U+R+S+A+G+j;s[b]=Math.tanh(nt*t.sat)/Math.tanh(t.sat)}return n}function jm(i){let e=Math.floor(i*.78),n=kt.createBuffer(2,e,i),s=n.getChannelData(0),r=n.getChannelData(1),o=[[.011,.42,.34],[.019,.28,.38],[.031,.3,.22],[.047,.2,.26],[.068,.16,.14],[.095,.11,.13],[.132,.08,.09]];for(let[u,f,p]of o){let g=Math.floor(u*i);g<e&&(s[g]+=f,r[Math.min(e-1,g+Math.floor(.0018*i))]+=p)}let a=di(2200,i),l=di(2200,i),c=di(780,i),h=di(780,i);for(let u=0;u<e;u++){let f=u/i;if(f<.012)continue;let p=Math.exp(-f*5.2)*Math.min(1,(f-.012)/.018),g=Math.random()*2-1,x=Math.random()*2-1,m=Math.min(1,f/.35),d=a(g)*(1-m)+c(g)*m,b=l(x)*(1-m)+h(x)*m;s[u]+=d*p*.28,r[u]+=b*p*.28}return n}function Qm(i){let e=Math.floor(i*.48),n=kt.createBuffer(1,e,i),s=n.getChannelData(0),r=Gs(2600,i),o=di(11500,i),a=Gs(4200,i),l=[],c=[2580,3140,3690,4120,4680,5240,5890,6420,7150,2920,3480,4410,5580,6820];for(let h=0;h<c.length;h++)l.push({t0:h<4?h*.0045:.02+(h-4)*.024+Math.random()*.008,f1:c[h],f2:c[h]*(1.27+h%3*.14),decay:26+h%5*9,amp:h<4?.34:.24*(1-h*.042)});for(let h=0;h<e;h++){let u=h/i,f=Math.random()*2-1,p=0;if(u<.09){let d=Math.exp(-u*48)+(u>.009?Math.exp(-(u-.009)*65)*.85:0)+(u>.022?Math.exp(-(u-.022)*55)*.65:0);p=o(r(f))*d*1.15}let g=u>.015?Math.exp(-(u-.015)*9.5)*Math.min(1,(u-.015)/.012):0,x=a(f)*g*.48,m=0;for(let d=0;d<l.length;d++){let b=l[d],_=u-b.t0;if(_>0&&_<.18){let v=Math.exp(-_*b.decay);m+=(Math.sin(2*Math.PI*b.f1*_)*.65+Math.sin(2*Math.PI*b.f2*_)*.35)*v*b.amp}}s[h]=Math.tanh((p+x+m)*1.25)}return n}var wl={m4:{dur:.16,nDur:.0042,nGain:.95,crackCut:9500,crackHP:2200,crackDecay:62,crackGain:1.45,bodyCut:2400,bodyHP:220,bodyDecay:28,bodyGain:1.35,airCut:650,airDecay:20,airGain:.55,subF0:145,subF1:48,subSlide:55,subDecay:34,subGain:.55,mechDelay:.014,mechHP:3400,mechF1:3650,mechGain:.3,sat:1.55,vol:.96,rev:.44},s9:{dur:.095,nDur:.0028,nGain:.82,crackCut:10500,crackHP:2600,crackDecay:92,crackGain:1.35,bodyCut:2900,bodyHP:320,bodyDecay:48,bodyGain:1.12,airCut:780,airDecay:38,airGain:.38,subF0:170,subF1:62,subSlide:78,subDecay:52,subGain:.44,mechDelay:.01,mechHP:4e3,mechF1:4300,mechGain:.32,sat:1.45,vol:.88,rev:.3},ak:{dur:.21,nDur:.0052,nGain:1.05,crackCut:8200,crackHP:1800,crackDecay:48,crackGain:1.38,bodyCut:1850,bodyHP:150,bodyDecay:21,bodyGain:1.62,airCut:520,airDecay:15,airGain:.72,subF0:122,subF1:38,subSlide:42,subDecay:24,subGain:.72,mechDelay:.018,mechHP:2400,mechF1:2350,mechGain:.36,sat:1.68,vol:1.02,rev:.52},v8:{dur:.26,nDur:.0062,nGain:1.2,crackCut:11e3,crackHP:2e3,crackDecay:38,crackGain:1.65,bodyCut:2200,bodyHP:160,bodyDecay:16,bodyGain:1.68,airCut:580,airDecay:13,airGain:.8,subF0:132,subF1:36,subSlide:36,subDecay:19,subGain:.82,mechDelay:.012,mechHP:3200,mechF1:3180,mechGain:.34,sat:1.72,vol:1.08,rev:.64},g9:{dur:.34,nDur:.0085,nGain:1.3,crackCut:7800,crackHP:1350,crackDecay:28,crackGain:1.55,bodyCut:1650,bodyHP:95,bodyDecay:11.5,bodyGain:1.92,airCut:420,airDecay:9.5,airGain:.98,subF0:102,subF1:28,subSlide:26,subDecay:13,subGain:.96,mechDelay:.024,mechHP:2100,mechF1:1920,mechGain:.32,sat:1.75,vol:1.12,rev:.72}};function ys(){if(kt){kt.state==="suspended"&&kt.resume();return}try{kt=new(window.AudioContext||window.webkitAudioContext),sn=kt.createGain(),sn.gain.value=rt.volume;let i=kt.createDynamicsCompressor();i.threshold.value=-1.5,i.knee.value=4,i.ratio.value=10,i.attack.value=.0015,i.release.value=.055,sn.connect(i),i.connect(kt.destination),ta=kt.createGain(),ta.gain.value=.92,fn=kt.createGain(),fn.gain.value=1;let t=kt.createBiquadFilter();t.type="peaking",t.frequency.value=3200,t.Q.value=.85,t.gain.value=2.5;let e=kt.createBiquadFilter();e.type="lowshelf",e.frequency.value=135,e.gain.value=2.8,ta.connect(fn),fn.connect(e),e.connect(t),t.connect(sn),Vs=kt.createGain(),Vs.gain.value=1;let n=kt.createConvolver();n.buffer=jm(kt.sampleRate);let s=kt.createGain();s.gain.value=.58,Vs.connect(n),n.connect(s),s.connect(fn),Ue=kt.createGain(),Ue.gain.value=1.48,Ue.connect(sn),Tl=kt.createBuffer(1,kt.sampleRate*1.2,kt.sampleRate);let r=Tl.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;for(let[o,a]of Object.entries(wl))Rh[o]=[El(kt.sampleRate,a),El(kt.sampleRate,a),El(kt.sampleRate,a)];ea=Qm(kt.sampleRate)}catch{kt=null}}function Ch(i){sn&&(sn.gain.value=i)}function Ah(i=.36,t=.16,e=.16){if(!kt||!fn)return;let n=kt.currentTime;fn.gain.cancelScheduledValues(n),fn.gain.setValueAtTime(fn.gain.value,n),fn.gain.linearRampToValueAtTime(i,n+.008),fn.gain.setValueAtTime(i,n+.008+t),fn.gain.linearRampToValueAtTime(1,n+.008+t+e)}function Ee(i,t,e,n,s="lowpass",r,o=0,a=null,l=0){if(!kt)return;let c=kt.currentTime+o,h=kt.createBufferSource();h.buffer=Tl;let u=kt.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(t,c),u.Q.value=e,r&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r),c+i);let f=kt.createGain();f.gain.setValueAtTime(Math.max(1e-4,n),c),l>0&&f.gain.setValueAtTime(Math.max(1e-4,n),c+Math.min(l,i*.4)),f.gain.exponentialRampToValueAtTime(8e-4,c+i),h.connect(u),u.connect(f),f.connect(a||sn),h.start(c,Math.random()*.5),h.stop(c+i+.025)}function Pt(i,t,e,n,s,r=0,o=null,a=0){if(!kt)return;let l=kt.currentTime+r,c=kt.createOscillator();c.type=e,c.frequency.setValueAtTime(i,l),s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s),l+t);let h=kt.createGain();h.gain.setValueAtTime(Math.max(1e-4,n),l),a>0&&h.gain.setValueAtTime(Math.max(1e-4,n),l+Math.min(a,t*.4)),h.gain.exponentialRampToValueAtTime(8e-4,l+t),c.connect(h),h.connect(o||sn),c.start(l),c.stop(l+t+.025)}var se={shoot(i,t="",e=0){if(!kt)return;let n=t||i;wl[n]||(i==="shotgun"?n="g9":i==="pistol"?n="v8":i==="smg"?n="s9":n="m4");let s=wl[n],r=Rh[n];if(!r||!r.length)return;let o=kt.currentTime,a=r[Math.random()*r.length|0],l=kt.createBufferSource();l.buffer=a,l.playbackRate.setValueAtTime(.97+Math.random()*.06,o);let c=kt.createGain();if(c.gain.setValueAtTime(s.vol,o),l.connect(c),c.connect(ta||sn),Vs){let h=kt.createGain();h.gain.setValueAtTime(s.vol*s.rev,o),l.connect(h),h.connect(Vs)}if(l.start(o),e>0){let h=1580+e*1020;Pt(h,.045,"triangle",.16+e*.14,h*.88,.012,Ue)}},hit(i,t=!1){if(!kt)return;let e=Ue||sn,n=.96+Math.random()*.08;t?(Pt(2150*n,.055,"triangle",.56,1520,0,e),Pt(3280*n,.048,"sine",.42,2540,.003,e),Ee(.036,5600,2,.44,"bandpass",2800,0,e),Pt(340,.042,"sine",.34,145,0,e)):(Pt(210*n,.075,"sine",.78,52,0,e,.012),Pt(138*n,.058,"triangle",.46,44,.004,e),Ee(.05,1280*n,1.35,.72,"bandpass",360,0,e,.008),Ee(.026,2800,1.8,.36,"bandpass",880,.005,e)),i&&(Pt(2620*n,.125,"triangle",.72,2400,0,e),Pt(3930*n,.145,"sine",.52,3620,.006,e),Pt(5240*n,.09,"sine",.3,4880,.01,e),Ee(.032,6e3,2.2,.42,"highpass",3400,0,e))},shieldBreak(){if(!kt)return;let i=Ue||sn,t=kt.currentTime;if(Ah(.32,.17,.16),ea){let e=kt.createBufferSource();e.buffer=ea,e.playbackRate.setValueAtTime(1+(Math.random()-.5)*.06,t);let n=kt.createGain();n.gain.setValueAtTime(1.45,t),e.connect(n),n.connect(i),e.start(t);let s=kt.createBufferSource();s.buffer=ea,s.playbackRate.setValueAtTime(1.26,t+.016);let r=kt.createGain();r.gain.setValueAtTime(.82,t+.016),s.connect(r),r.connect(i),s.start(t+.016)}Pt(1480,.28,"triangle",.62,165,.008,i),Pt(2220,.2,"sine",.42,420,.014,i),Pt(145,.24,"sine",.92,36,0,i,.018)},kill(i=1){if(!kt)return;let t=Ue||sn;Ah(.55,.09,.12);let e=580+Math.min(i,5)*68;Pt(112,.2,"sine",.72,36,0,t,.016),Ee(.06,3100,1.6,.42,"bandpass",1100,0,t),Pt(e,.085,"triangle",.4,null,0,t),Pt(e*1.25,.095,"triangle",.4,null,.048,t),Pt(e*1.5,.19,"sine",.46,null,.098,t)},chokeReady(){Pt(1120,.05,"sine",.26,1480,0,Ue),Pt(1680,.08,"triangle",.22,1760,.045,Ue)},crouch(i=!0){Ee(.06,i?720:980,1.2,.14,"bandpass",i?420:1250)},enemyShoot(){Ee(.09,1700,1.1,.36,"bandpass",540),Pt(180,.075,"triangle",.14,85)},reload(i=!1){i?(Ee(.045,2500,3,.42,"bandpass"),Pt(540,.048,"triangle",.32,760,.22),Ee(.055,2e3,3,.5,"bandpass",null,.52)):(Ee(.055,2100,3,.46,"bandpass"),Pt(310,.055,"square",.34,210,.68),Ee(.065,1600,3,.52,"bandpass",null,1.05),Pt(700,.05,"triangle",.3,880,1.25))},pickup(i=1){let t=460+i*110;Pt(t,.06,"triangle",.28),Pt(t*1.35,.09,"sine",.3,null,.055),Ee(.04,2600,2,.2,"bandpass")},startGong(){Pt(220,.25,"triangle",.42,330),Pt(440,.22,"triangle",.38,660,.08),Pt(880,.3,"sine",.38,null,.16),Ee(.14,2200,1.5,.32,"bandpass")},bossSpawn(){Pt(110,.35,"sawtooth",.42,85),Pt(82,.45,"sawtooth",.46,58,.18)},goldKill(){Pt(1046,.08,"sine",.4,null,0,Ue),Pt(1318,.09,"sine",.4,null,.06,Ue),Pt(1568,.18,"triangle",.42,null,.12,Ue)},fever(){Pt(523,.08,"triangle",.34),Pt(659,.08,"triangle",.34,null,.075),Pt(784,.08,"triangle",.36,null,.15),Pt(1046,.22,"sine",.4,null,.225)},empty(){Pt(1250,.035,"square",.24)},jump(){Ee(.1,650,1,.22,"lowpass"),Pt(150,.07,"sine",.12,240)},land(i=1){let t=Math.min(1.4,Math.max(.5,i));Ee(.12,320,1,.48*t,"lowpass"),Pt(75,.12,"sine",.42*t,38)},slide(){Ee(.55,1300,1,.24,"bandpass",480)},pad(){Pt(240,.4,"sine",.52,1180),Ee(.22,1800,1.2,.28,"bandpass",3600)},melee(){Ee(.12,2500,1,.52,"bandpass",500)},meleeSwing(i){i==="blade"?(Ee(.16,3600,1.4,.48,"bandpass",850),Pt(1600,.14,"sine",.24,480)):i==="neon"?(Ee(.14,4200,1.8,.42,"bandpass",1200),Pt(2200,.03,"triangle",.26),Pt(2600,.03,"triangle",.26,null,.055)):(Ee(.18,1200,.8,.58,"lowpass",300),Pt(180,.14,"triangle",.28,70))},meleeHit(i){Pt(105,.24,"triangle",.65,36,0,Ue),Pt(72,.22,"sine",.72,30,0,Ue),Ee(.2,1800,.7,.82,"lowpass",240,0,Ue),i==="blade"?Pt(950,.15,"triangle",.4,320,0,Ue):i==="neon"&&Pt(1450,.12,"triangle",.35,620,0,Ue)},hurt(){Pt(120,.2,"sawtooth",.44,60),Ee(.15,500,1,.44)},swap(){Pt(420,.045,"triangle",.22),Pt(640,.05,"triangle",.22,null,.048)},ui(){Pt(800,.05,"triangle",.2)},uiOk(){Pt(600,.06,"triangle",.25),Pt(900,.08,"triangle",.25,null,.06)},flip(){Pt(1400,.12,"triangle",.34,700,0,Ue),Ee(.1,3e3,2,.28,"bandpass",null,0,Ue)},end(){Pt(500,.2,"square",.25),Pt(400,.2,"square",.25,null,.2),Pt(300,.4,"square",.25,null,.4)}};function Ws(i,t){let e=[];for(let n=0;n<i;n++)e.push(t(n));return e}var Be=[{id:"m4",name:"M4-\u8FC5\u5F71 \u7A81\u51FB\u6B65\u67AA",short:"\u8FC5\u5F71",kind:"ar",rpm:810,mag:28,auto:!0,dmg:14,head:25,pellets:1,hipSpread:1.1,adsSpread:.12,reload:2,range:220,recoil:Ws(28,i=>[i<8?.1+i*.01:i<18?.22:-.2,.55-Math.min(i,14)*.012]),camKick:.7,camShake:.0115,fovPunch:.0128,recoilRecover:.58,rumble:[.28,.4,28,1],color:3029834,accent:16079616,len:.62,optic:"dot"},{id:"s9",name:"S9-\u75BE\u98CE \u51B2\u950B\u67AA",short:"\u75BE\u98CE",kind:"smg",rpm:1080,mag:24,auto:!0,dmg:11,head:17,pellets:1,hipSpread:1.5,adsSpread:.2,reload:1.9,range:160,recoil:Ws(24,i=>[Math.sin(i*1.9)*.1,.42+(i<6?i*.02:.1)]),camKick:.52,camShake:.0085,fovPunch:.0095,recoilRecover:.52,rumble:[.2,.4,22,1],color:3880240,accent:16758832,len:.5,optic:"dot"},{id:"ak",name:"AK-\u91CD\u9524 \u91CD\u578B\u6B65\u67AA",short:"\u91CD\u9524",kind:"ar",rpm:600,mag:25,auto:!0,dmg:18,head:32,pellets:1,hipSpread:1.2,adsSpread:.1,reload:2.7,range:240,recoil:Ws(25,i=>[(Math.floor(i/3)%2===0?1:-1)*(.16+i%3*.06),.62-Math.min(i,12)*.014]),camKick:.98,camShake:.016,fovPunch:.018,recoilRecover:.56,rumble:[.4,.38,34,1],color:4862249,accent:3718648,len:.68,optic:"dot"},{id:"v8",name:"V8-\u7A7F\u7532 \u5DE6\u8F6E\u624B\u67AA",short:"\u5DE6\u8F6E",kind:"pistol",rpm:165,mag:8,auto:!1,dmg:45,head:86,pellets:1,hipSpread:1.8,adsSpread:.02,reload:2.1,range:300,recoil:Ws(8,i=>[i%2?-.18:.18,2.35]),camKick:2.08,camShake:.027,fovPunch:.029,recoilRecover:.88,rumble:[.7,.56,62,2],color:2966334,accent:16731469,len:.36,optic:"iron"},{id:"g9",name:"G9-\u661F\u7206 \u84C4\u80FD\u9730\u5F39\u67AA",short:"\u661F\u7206",kind:"shotgun",rpm:68,mag:5,auto:!1,dmg:11,head:14,pellets:9,hipSpread:4.2,adsSpread:2.6,reload:2.2,range:60,choke:1.2,recoil:Ws(5,i=>[i%2?-.3:.3,3.1]),camKick:2.68,camShake:.037,fovPunch:.039,recoilRecover:.9,rumble:[.92,.7,105,2],color:3877958,accent:16765498,len:.58,optic:"iron"}],Tn=[{name:"1x \u7EA2\u70B9\u955C",short:"1x\u7EA2\u70B9",mul:.72,sensMul:1,tier:1},{name:"2x \u6218\u672F\u955C",short:"2x\u6218\u672F",mul:.5,sensMul:.72,tier:2},{name:"3x \u4E2D\u8DDD\u955C",short:"3x\u4E2D\u8DDD",mul:.34,sensMul:.52,tier:3},{name:"1x \u70ED\u611F\u7EA2\u6846\u955C",short:"1x\u70ED\u611F",mul:.72,sensMul:1,tier:4,threat:!0}],Ms=[{name:"\u767D\u677F",short:"\u65E0",color:"#94a3b8",hex:9741240},{name:"1\u7EA7\xB7\u767D",short:"\u767D",color:"#cbd5e1",hex:14870768},{name:"2\u7EA7\xB7\u84DD",short:"\u84DD",color:"#3b82f6",hex:3900150},{name:"3\u7EA7\xB7\u7D2B",short:"\u7D2B",color:"#a855f7",hex:11032055},{name:"4\u7EA7\xB7\u91D1",short:"\u91D1",color:"#f59e0b",hex:16096779}],Cl={m4:[28,32,36,40,40],s9:[24,28,32,36,36],ak:[25,29,33,37,37],v8:[8,10,12,14,14],g9:[5,6,7,8,8]},Ph=[1,.88,.78,.68,.6],Ih=[1,.85,.75,.65,.55],Lh=[1,.85,.75,.65,.58],Dh=[1,.94,.88,.82,.76],Uh=[1,1.15,1.25,1.35,1.45],Ni=null;function tg(){if(Ni)return Ni;let i=document.createElement("canvas");i.width=128,i.height=128;let t=i.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,128,128);for(let e=0;e<600;e++){let n=108+Math.floor(Math.random()*40);t.fillStyle=`rgb(${n},${n},${n})`,t.fillRect(Math.random()*128,Math.random()*128,10+Math.random()*24,1)}return Ni=new je(i),Ni.wrapS=Ni.wrapT=Ai,Ni.repeat.set(2,2),Ni}var Al={};function Dn(i,t={}){let e=i+JSON.stringify(t);if(!Al[e]){let n=t.bump!==!1&&!t.map,s={...t};delete s.bump,Al[e]=new ce({color:i,roughness:.4,metalness:.62,...n?{bumpMap:tg(),bumpScale:.004}:{},...s})}return Al[e]}function Dt(i,t,e,n,s=0,r=0,o=0,a=0,l=0,c=0){let h=new tt(new Ft(i,t,e),n);return h.position.set(s,r,o),(a||l||c)&&h.rotation.set(a,l,c),h}function En(i,t,e,n=0,s=0,r=0,o=14){let a=new tt(new fe(i,i,t,o),e);return a.rotation.x=Math.PI/2,a.position.set(n,s,r),a}var Xs=null;function Nh(){if(Xs)return Xs;let i=document.createElement("canvas");i.width=64,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#4a4138"),e.addColorStop(.28,"#7d6c56"),e.addColorStop(.58,"#edb842"),e.addColorStop(1,"#f9d458"),t.fillStyle=e,t.fillRect(0,0,64,256),Xs=new je(i),Xs.colorSpace=Te,Xs}function Rl(i,t,e){let n=new re,s=Dn(16777215,{map:Nh(),roughness:.66,metalness:0,emissive:5061138,emissiveIntensity:.18,bump:!1}),r=Dn(2303790,{roughness:.72,metalness:.15}),o=Dn(14248735,{roughness:.5,metalness:.2,bump:!1}),a=Dn(4866102,{roughness:.78,metalness:.04,bump:!1}),l=new N(...i),c=new N(...t),h=c.length(),u=c.clone().normalize(),f=new cn().setFromUnitVectors(new N(0,1,0),u),p=[new zt(.024,0),new zt(.031,h*.18),new zt(.038,h*.52),new zt(.045,h*.88),new zt(.047,h)],g=new us(p,16),x=new tt(g,s);x.position.copy(l),x.quaternion.copy(f),n.add(x);let m=new tt(new fe(.035,.032,.052,16),r);m.position.copy(l).addScaledVector(u,.042),m.quaternion.copy(f),n.add(m);let d=new tt(new fe(.0355,.0355,.009,16),o);d.position.copy(l).addScaledVector(u,.064),d.quaternion.copy(f),n.add(d);let b=new tt(new Pe(.033,14,12),a);b.scale.set(.95,1.02,1.18),b.position.copy(l),n.add(b);let _=e?1:-1;for(let U=-1;U<=1;U++){let T=new tt(new Pe(.013,10,8),a);T.scale.set(.9,.88,1.65),T.position.set(l.x+_*.023,l.y+U*.013,l.z-.016),n.add(T)}let v=new tt(new Pe(.013,10,8),a);return v.scale.set(.95,1.35,1),v.position.set(l.x+_*.016,l.y+.025,l.z-.008),n.add(v),n}function eg(i,t,e,n,s){let r=-t*.22;i.add(Dt(.04,.01,.088,e,0,.042,r)),i.add(En(.0045,.044,n,0,.042,r+.022,8)),i.add(En(.0045,.044,n,0,.042,r-.022,8)),i.add(Dt(.038,.008,.064,s,0,.049,r));let o=r-.016,a=.0034;i.add(Dt(a,.044,.016,e,-.022,.072,o)),i.add(Dt(a,.044,.016,e,.022,.072,o)),i.add(Dt(.046,a,.018,e,0,.094,o)),i.add(Dt(.0045,.026,.024,n,-.025,.064,o+.002)),i.add(Dt(.0045,.026,.024,n,.025,.064,o+.002));let l=new tt(new fe(.0065,.0065,.008,10),n);l.rotation.z=Math.PI/2,l.position.set(.028,.056,r+.01),i.add(l);let c=new tt(new Ce(.041,.042),new Ct({color:9168127,transparent:!0,opacity:.11,depthTest:!1}));c.position.set(0,.072,o),c.renderOrder=9,i.add(c);let h=new tt(new Ii(.0026,12),new Ct({color:16721446,depthTest:!1}));h.position.set(0,.072,o-.008),h.renderOrder=10,i.add(h);let u=new tt(new In(.0082,.0092,20),new Ct({color:16726832,transparent:!0,opacity:.55,depthTest:!1}));return u.position.set(0,.072,o-.008),u.renderOrder=10,i.add(u),i.userData.dot=h,.072}function ng(i){let t=new re,e=Dn(i.color,{roughness:.44,metalness:.46}),n=Dn(1777445,{roughness:.36,metalness:.72}),s=Dn(2303789,{roughness:.74,metalness:.16}),r=Dn(5989488,{roughness:.28,metalness:.84}),o=Dn(12884549,{roughness:.32,metalness:.8}),a=Dn(i.accent,{emissive:i.accent,emissiveIntensity:.55,roughness:.32,metalness:.3,bump:!1}),l=i.len,c=null,h=.072;if(i.id==="v8"){t.add(Dt(.042,.056,.17,e,0,-.006,-.09)),t.add(Dt(.036,.016,.24,n,0,.032,-.17));let b=new re;b.position.set(0,.002,-.11),b.add(En(.027,.068,r,0,0,0,14));for(let v=0;v<6;v++){let U=v/6*Math.PI*2;b.add(En(.0075,.07,n,Math.cos(U)*.017,Math.sin(U)*.017,0,8))}t.add(b),t.add(Dt(.028,.044,.22,e,0,.012,-.26)),t.add(En(.013,.23,n,0,.02,-.26)),t.add(En(.019,.045,r,0,.02,-.37));for(let v=0;v<3;v++)t.add(Dt(.031,.009,.018,n,0,.032,-.2-v*.045));t.add(Dt(.01,.022,.018,r,0,.032,-.005,-.45)),t.add(Dt(.026,.008,.008,n,0,.046,-.04)),t.add(Dt(.004,.004,.004,new Ct({color:2278750}),-.009,.05,-.038)),t.add(Dt(.004,.004,.004,new Ct({color:2278750}),.009,.05,-.038)),t.add(Dt(.005,.016,.01,n,0,.048,-.35)),t.add(Dt(.004,.006,.006,new Ct({color:16726832}),0,.055,-.35)),h=.055;let _=Dt(.038,.135,.052,s,0,-.095,-.02,.32);t.add(_),t.add(Dt(.04,.09,.008,a,0,-.095,.005,.32)),t.add(Dt(.012,.006,.055,n,0,-.045,-.075))}else if(i.id==="g9"){t.add(Dt(.054,.064,l*.56,e,0,.002,-l*.22)),t.add(Dt(.04,.016,l*.54,n,0,.038,-l*.22)),t.add(En(.017,l*.62,n,0,.024,-l*.72)),t.add(En(.015,l*.56,r,0,-.01,-l*.68)),t.add(Dt(.062,.028,l*.38,n,0,.008,-l*.64));for(let _=0;_<4;_++)t.add(Dt(.066,.007,.018,r,0,.022,-l*.48-_*.045));let b=Dt(.01,.01,l*.48,new Ct({color:16765498}),0,.048,-l*.44);b.scale.set(1,1,.01),t.add(b),t.userData.glow=b,t.add(Dt(.058,.042,.16,s,0,-.012,-l*.55)),t.add(Dt(.044,.046,.055,r,0,.018,-l*.99)),t.add(Dt(.042,.135,.052,s,0,-.095,-l*.04,.34)),t.add(Dt(.038,.062,.19,e,0,-.012,l*.14)),t.add(Dt(.004,.02,.008,n,-.014,.056,-l*.06)),t.add(Dt(.004,.02,.008,n,.014,.056,-l*.06)),t.add(Dt(.032,.004,.008,n,0,.066,-l*.06)),t.add(Dt(.005,.018,.01,n,0,.056,-l*.94)),t.add(Dt(.005,.006,.006,new Ct({color:16765498}),0,.065,-l*.94)),h=.062}else{t.add(Dt(.046,.046,l*.52,e,0,-.008,-l*.24)),t.add(Dt(.05,.036,.088,n,0,-.032,-l*.32)),t.add(Dt(.042,.026,l*.54,n,0,.022,-l*.24)),t.add(Dt(.03,.01,l*.8,r,0,.036,-l*.42));let b=i.kind==="smg"?8:11;for(let R=0;R<b;R++)t.add(Dt(.024,.005,.012,n,0,.041,-l*.08-R*.036));t.add(Dt(.036,.009,.024,r,0,.032,l*.04)),t.add(Dt(.044,.034,.016,n,0,.004,l*.03)),t.add(Dt(.026,.004,.006,a,0,.024,l*.042)),t.add(Dt(.006,.018,.068,r,.023,.018,-l*.22)),t.add(Dt(.004,.012,.052,o,.022,.018,-l*.22)),i.id==="ak"&&t.add(Dt(.024,.008,.012,r,.032,.02,-l*.26)),t.add(Dt(.048,.005,l*.34,a,0,.014,-l*.24));let _=l*.36,v=-l*.66;t.add(Dt(.048,.044,_,e,0,.006,v)),t.add(Dt(.052,.014,_*.9,n,0,.006,v));for(let R=0;R<4;R++)t.add(Dt(.054,.008,.018,r,0,.022,v+_*.34-R*(_*.22)));let U=Dt(.024,.052,.032,s,0,-.038,-l*.56,-.22);t.add(U),t.add(En(.012,l*.42,n,0,.016,-l*.8)),t.add(Dt(.018,.026,.026,r,0,.02,-l*.86)),t.add(En(.017,.056,r,0,.016,-l*1.01)),t.add(Dt(.038,.01,.028,n,0,.016,-l*1.01)),t.add(Dt(.04,.13,.05,s,0,-.098,-l*.06,.32)),t.add(Dt(.012,.006,.062,n,0,-.048,-l*.14));let T=i.kind==="smg"?.21:.16;c=Dt(.038,T,.058,n,0,-.125,-l*.32,i.id==="ak"?.24:i.kind==="ar"?.14:-.08),c.userData.baseY=-.125,t.add(c),t.add(En(.015,.19,r,0,.006,l*.12)),t.add(Dt(.036,.072,.11,s,0,-.012,l*.18)),h=eg(t,l,n,r,e)}t.userData.mag=c,t.userData.muzzle=new N(0,.018,-l*1.06);let u=new Ct({color:16751156,transparent:!0,opacity:.58,depthWrite:!1}),f=new Ct({color:16775136,transparent:!0,opacity:.74,depthWrite:!1}),p=new Ct({color:16757575,transparent:!0,opacity:.4,side:Se,depthWrite:!1}),g=new re,x=i.kind==="shotgun"?.76:i.kind==="pistol"?.62:i.id==="ak"?.55:.48;for(let b=0;b<4;b++){let _=new tt(new Ce(.11*x,.014*x),u);_.rotation.z=b*Math.PI/4,g.add(_)}let m=new tt(new Ii(.02*x,8),f);m.position.z=.002,g.add(m);let d=new tt(new Li(.016*x,.1*x,6,1,!0),p);return d.rotation.x=-Math.PI/2,d.position.z=-.05*x,g.add(d),g.position.copy(t.userData.muzzle),g.visible=!1,t.add(g),t.userData.flash=g,t.userData.sightY=h,t.add(Rl([.03,-.095,-l*.06],[.14,-.17,.18],!1)),i.kind==="pistol"?t.add(Rl([-.028,-.102,-l*.07],[-.16,-.15,.2],!0)):t.add(Rl([-.028,-.036,-l*.52],[-.18,-.16,.22],!0)),t}function ig(){let i=()=>new re,t=(_,v={})=>new ce({color:_,roughness:v.roughness??.5,metalness:v.metalness??.35,...v.emissive?{emissive:v.emissive,emissiveIntensity:v.emissiveIntensity??.8}:{}}),e=(_,v,U,T=0,R=0,I=0,S=0,M=0,A=0)=>{let k=new tt(v,U);return k.position.set(T,R,I),(S||M||A)&&k.rotation.set(S,M,A),_.add(k),k},n=t(2040617,{metalness:.6}),s=t(16079616,{emissive:16079616,emissiveIntensity:.4}),r=new ce({map:Nh(),roughness:.64,metalness:0,emissive:5915668,emissiveIntensity:.24}),o=t(5129274,{roughness:.78,metalness:.03}),a=new In(.16,.38,24,1,-.95,1.9);function l(_,v,U,T){let R=e(_,new fe(.036,.056,.22,14),r,v+.02,U-.04,T+.1,-Math.PI/2);R.rotation.z=-.15,e(_,new Pe(.038,12,10),o,v,U,T);for(let I=-1;I<=1;I++)e(_,new Pe(.013,8,6),o,v-.026,U+I*.013,T-.012)}let c=i();l(c,.015,-.02,.02),e(c,new fe(.011,.011,.11,10),n,0,0,-.01,Math.PI/2),e(c,new bn(.022,.005,8,16),t(16742938,{emissive:16079616,emissiveIntensity:1.3}),0,0,.055);let h=new tt(new Li(.036,.24,4),t(2303533,{metalness:.85,roughness:.2,emissive:11817737,emissiveIntensity:.55}));h.rotation.x=-Math.PI/2,h.scale.set(1,1,.32),h.position.set(0,0,-.18),c.add(h),e(c,new Ft(.008,.01,.18),new Ct({color:16757575}),0,.005,-.17);let u=new tt(a,new Ct({color:16742938,transparent:!0,opacity:0,side:Se,depthTest:!1}));u.rotation.set(.25,.15,.55),u.position.set(-.04,.02,-.18),u.renderOrder=12,c.add(u),c.userData.slash=u;let f=i();l(f,.015,-.02,.02),e(f,new Ft(.015,.016,.12),n,-.014,0,-.01),e(f,new Ft(.015,.016,.12),n,.014,0,-.01),e(f,new fe(.014,.007,.2,10),new Ct({color:3718648}),0,0,-.17,-Math.PI/2),e(f,new Ft(.008,.022,.17),t(13686237,{metalness:.85,roughness:.2}),0,.008,-.16);let p=new tt(a,new Ct({color:3718648,transparent:!0,opacity:0,side:Se,depthTest:!1}));p.rotation.set(.25,.15,.55),p.position.set(-.04,.02,-.18),p.renderOrder=12,f.add(p),f.userData.slash=p;let g=i();e(g,new fe(.05,.072,.24,14),r,.02,-.03,.12,-Math.PI/2),e(g,new Pe(.062,14,12),o,0,0,-.04).scale.set(1.08,.96,1.08);for(let _=-1;_<=1;_++)e(g,new Pe(.022,10,8),o,_*.028,.018,-.088).scale.set(.9,1.1,1.2);let m=new tt(new In(.08,.15,20),new Ct({color:16751164,transparent:!0,opacity:0,side:Se,depthTest:!1}));m.position.set(0,0,-.13),m.renderOrder=12,g.add(m),g.userData.slash=m;let d=i();e(d,new fe(.052,.088,.26,16),r,.02,-.05,.12,-Math.PI/2.2),e(d,new Ft(.11,.042,.16),o,0,-.03,-.04,.45);for(let _=-1;_<=1;_++)e(d,new fe(.014,.02,.1,8),o,_*.044,.02,-.11,-.35,0,_*-.25);let b=new tt(new In(.12,.22,22),new Ct({color:16747069,transparent:!0,opacity:0,side:Se,depthTest:!1}));return b.position.set(0,-.08,-.18),b.renderOrder=12,d.add(b),d.userData.slash=b,{blade:c,neon:f,fist:g,kick:d}}var na=class{constructor(t){this.scene=t,this.holder=new re,this.scene.add(this.holder),this.root=new re,this.holder.add(this.root),this.models=Be.map(ng),this.models.forEach(e=>{e.visible=!1,this.root.add(e)}),this.cur=0,this.models[0].visible=!0,this.meleeRoot=new re,this.meleeModels=ig(),Object.values(this.meleeModels).forEach(e=>{e.visible=!1,this.meleeRoot.add(e)}),this.meleeRoot.visible=!1,this.holder.add(this.meleeRoot),this.meleeT=0,this.meleeTotal=.5,this.meleeKind="blade",this.meleeHit=!1,this.kickPos=0,this.kickVel=0,this.rotPos=0,this.rotVel=0,this.kickYaw=0,this.kickRoll=0,this.jitterX=0,this.jitterY=0,this.pump=0,this.swapT=1,this.bob=0,this.adsT=0,this.sprintT=0,this.slideT=0,this.strafeTilt=0,this.landSmooth=0,this.sway=new zt,this.flash=new Yr(16757844,0,5.5),this.scene.add(this.flash),this.flashT=0}setVisible(t){this.holder.visible=t}setWeapon(t){this.models[this.cur].visible=!1,this.cur=t,this.models[t].visible=!0,this.swapT=0,this.pump=0,this.kickPos=0,this.kickVel=0,this.rotPos=0,this.rotVel=0}triggerMelee(t,e){this.meleeKind=this.meleeModels[t]?t:"blade",this.meleeTotal=.5,this.meleeT=.5,this.meleeHit=!!e,Object.entries(this.meleeModels).forEach(([n,s])=>{s.visible=n===this.meleeKind}),this.meleeRoot.visible=!0}fire(){let t=this.cur===4?1.56:this.cur===3?1.32:this.cur===2?1:this.cur===1?.66:.82;this.kickVel+=1.38*t,this.kickPos=Math.min(.11,this.kickPos+.028*t),this.rotVel+=3.35*t,this.rotPos=Math.min(.28,this.rotPos+.058*t),this.kickYaw=(Math.random()-.5)*.048*t,this.kickRoll=(Math.random()<.5?-1:1)*(.036+Math.random()*.04)*t,this.jitterX=(Math.random()-.5)*.012*t,this.jitterY=(.0035+Math.random()*.0068)*t,this.flashT=this.cur===4?.036:this.cur===3?.03:.024,this.pump=this.cur===4?1:0}update(t,e){this.adsT+=(e.ads-this.adsT)*Math.min(1,t*16),this.swapT=Math.min(1,this.swapT+t*4.5);let n=265,s=23;this.kickVel+=(-n*this.kickPos-s*this.kickVel)*t,this.kickPos=Math.max(-.02,Math.min(.115,this.kickPos+this.kickVel*t));let r=235,o=20;this.rotVel+=(-r*this.rotPos-o*this.rotVel)*t,this.rotPos=Math.max(-.04,Math.min(.32,this.rotPos+this.rotVel*t));let a=Math.pow(25e-5,t);this.kickYaw*=a,this.kickRoll*=Math.pow(4e-4,t),this.jitterX*=a,this.jitterY*=a,this.pump=Math.max(0,this.pump-t*1.45),this.bob+=t*(6+e.speed*.55)*(e.grounded?1:.25);let l=e.sprint&&!e.ads&&!(e.reloadP>=0)?1:0,c=e.slide&&!e.ads?1:0;this.sprintT+=(l-this.sprintT)*Math.min(1,t*11),this.slideT+=(c-this.slideT)*Math.min(1,t*12);let h=(e.strafe||0)*(1-this.adsT*.72);this.strafeTilt+=(h-this.strafeTilt)*Math.min(1,t*10);let u=e.landDip||0;this.landSmooth+=(u-this.landSmooth)*Math.min(1,t*18),this.sway.x+=(-e.lookX*65e-5-this.sway.x)*Math.min(1,t*9),this.sway.y+=(-e.lookY*65e-5-this.sway.y)*Math.min(1,t*9);let f=0;if(this.meleeT>0){this.meleeT=Math.max(0,this.meleeT-t);let A=1-this.meleeT/this.meleeTotal;f=A<.7?Math.min(1,A/.14):Math.max(0,(1-A)/.3);let B=this.meleeModels[this.meleeKind].userData.slash;if(this.meleeKind==="kick"){let G=A<.32?A/.32:Math.max(0,1-(A-.32)/.68);this.meleeRoot.position.set(.12*(1-G),-.18+G*.13,-.34-G*.18),this.meleeRoot.rotation.set(G*.25,0,-.12*G),B&&(B.material.opacity=A>.06&&A<.65?(1-(A-.06)/.59)*(this.meleeHit?.95:.65):0,B.scale.setScalar(.8+G*.9))}else if(this.meleeKind==="fist"){let G=A<.28?A/.28:Math.max(0,1-(A-.28)/.72);this.meleeRoot.position.set(.22-G*.17,-.14+G*.08,-.26-G*.2),this.meleeRoot.rotation.set(0,.2-G*.3,-.35*G),B&&(B.material.opacity=A>.06&&A<.6?(1-(A-.06)/.54)*(this.meleeHit?.95:.6):0,B.scale.setScalar(.7+G*1.1))}else{let G=A<.34?Math.sin(A/.34*Math.PI*.5):Math.max(0,1-(A-.34)/.66),j=A<.36?A/.36*2-1:1;this.meleeRoot.position.set(.16-j*.14,-.06-Math.abs(j)*.04,-.34-G*.12),this.meleeRoot.rotation.set(-.2+G*.35,.35-j*.75,-.45+(A>.4?(A-.4)*10.5:j*.5)),B&&(B.material.opacity=A>.05&&A<.55?Math.sin((A-.05)/.5*Math.PI)*(this.meleeHit?.95:.78):0)}this.meleeT<=0&&(this.meleeRoot.visible=!1)}else this.meleeRoot.visible=!1;let p=this.adsT,g=this.models[this.cur],x=g.userData.sightY,m=1-p*.16;this.root.scale.setScalar(m);let d=new N(.22,-.22,-.42),b=new N(0,-x*m,-.37),_=d.clone().lerp(b,p),v=(1-p*.9)*Math.min(1,e.speed/7.5)*.013;_.x+=Math.sin(this.bob)*v+this.sway.x*(1-p*.72)+this.jitterX*(1-p*.65),_.y+=Math.abs(Math.cos(this.bob))*v+this.sway.y*(1-p*.72)-this.landSmooth*.18+this.jitterY*(1-p*.6),_.z+=this.kickPos*(1-p*.38);let U=1-Math.pow(1-this.swapT,3);_.y-=(1-U)*.26+f*.42;let T=this.rotPos*(1-p*.54)-f*.5-this.landSmooth*.25,R=this.kickYaw*(1-p*.6),I=-this.strafeTilt*.085+this.kickRoll*(1-p*.55);this.sprintT>.001&&(_.x-=.065*this.sprintT,_.y-=.042*this.sprintT,T+=-.16*this.sprintT,R+=.22*this.sprintT,I+=.28*this.sprintT),this.slideT>.001&&(_.x-=.03*this.slideT,_.y-=.035*this.slideT,I+=.34*this.slideT);let S=g.userData.mag;if(S&&(S.position.y=S.userData.baseY),e.reloadP>=0){let A=Math.min(1,e.reloadP),k=!!e.reloadTactical,B=Math.sin(A*Math.PI);if(_.y-=B*.09,_.x+=B*.035,T+=(A<.65?-.32:-.18)*B,I+=.55*B,S){if(A<.35){let G=A/.35;S.position.y=S.userData.baseY-G*.22}else if(A<.72){let G=(A-.35)/.37;S.position.y=S.userData.baseY-(1-G)*.22,G>.82&&(_.y+=Math.sin((G-.82)/.18*Math.PI)*.028)}}if(!k&&A>=.7&&A<=.94){let G=(A-.7)/.24,j=Math.sin(G*Math.PI);_.z+=j*.045,T+=j*.12}}this.root.position.copy(_),this.root.rotation.set(T,R,I),this.cur===4?g.position.z=Math.sin(this.pump*Math.PI)*.07:g.position.z=0,g.userData.glow&&(g.userData.glow.scale.z=.01+e.choke),this.flashT=Math.max(0,this.flashT-t);let M=g.userData.muzzle.clone().applyMatrix4(this.root.matrixWorld);if(this.flash.position.copy(M),this.flash.intensity=this.flashT>0?6:0,g.userData.flash){g.userData.flash.visible=this.flashT>0,g.userData.flash.rotation.z=Math.random()*Math.PI;let A=(.72+Math.random()*.32)*(1-p*.45);g.userData.flash.scale.setScalar(A)}}};function Kn(i,t,e,n,s=!0){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new je(r);return s&&(o.colorSpace=Te),n&&(o.wrapS=o.wrapT=Ai,o.repeat.set(n[0],n[1])),o.anisotropy=4,o}function Fi(i,t,e,n,s=52,r=!0){i.fillStyle=n,i.fillRect(0,0,t,e);for(let o=0;o<42;o++){let a=Math.random()*t,l=Math.random()*e,c=24+Math.random()*88,h=i.createRadialGradient(a,l,2,a,l,c),u=Math.random()>.35;h.addColorStop(0,u?"rgba(20,23,28,0.14)":"rgba(200,206,214,0.09)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(a-c,l-c,c*2,c*2)}for(let o=0;o<5500;o++){let a=Math.random()*s/255;i.fillStyle=Math.random()>.48?`rgba(18,20,24,${a})`:`rgba(218,222,228,${a*.72})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2.2,1+Math.random()*2.2)}if(r){i.strokeStyle="rgba(18,20,24,0.42)",i.lineWidth=3,i.strokeRect(1.5,1.5,t-3,e-3),i.strokeStyle="rgba(20,22,26,0.20)",i.lineWidth=1.5,i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,e),i.moveTo(0,e/2),i.lineTo(t,e/2),i.stroke(),i.fillStyle="rgba(16,18,22,0.45)";for(let o of[t*.14,t*.36,t*.64,t*.86])for(let a of[e*.25,e*.75])i.beginPath(),i.arc(o,a,3,0,Math.PI*2),i.fill()}}function Fh(i,t,e,n,s=!1){i.fillStyle=s?"#808080":n,i.fillRect(0,0,t,e);let r=12,o=t/r;for(let a=0;a<r;a++){let l=a*o,c=i.createLinearGradient(l,0,l+o,0);s?(c.addColorStop(0,"#444444"),c.addColorStop(.25,"#dcdcdc"),c.addColorStop(.65,"#c4c4c4"),c.addColorStop(1,"#383838")):(c.addColorStop(0,"rgba(10,12,15,0.45)"),c.addColorStop(.22,"rgba(255,255,255,0.12)"),c.addColorStop(.65,"rgba(0,0,0,0.04)"),c.addColorStop(1,"rgba(8,10,12,0.52)")),i.fillStyle=c,i.fillRect(l,0,o,e)}if(!s){for(let a=0;a<1200;a++)i.fillStyle=Math.random()>.5?"rgba(220,226,232,0.05)":"rgba(10,12,14,0.09)",i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*3,1+Math.random()*2);i.fillStyle="rgba(18,21,26,0.68)",i.fillRect(0,0,t,e*.08),i.fillRect(0,e*.92,t,e*.08),i.fillStyle="rgba(180,190,200,0.35)";for(let a=0;a<10;a++){let l=(a+.5)*(t/10);i.beginPath(),i.arc(l,e*.04,2.5,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(l,e*.96,2.5,0,Math.PI*2),i.fill()}}}function Bh(i,t="#d98a2b"){let e=document.createElement("canvas");e.width=256,e.height=128;let n=e.getContext("2d");n.fillStyle=t,n.font='900 76px "Segoe UI", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i,128,64),n.globalCompositeOperation="destination-out";for(let r=0;r<320;r++)n.fillStyle=`rgba(0,0,0,${.12+Math.random()*.28})`,n.fillRect(Math.random()*256,Math.random()*128,2+Math.random()*6,1+Math.random()*3);let s=new je(e);return s.colorSpace=Te,s}function Oh(i){let t={boxes:[],ramps:[],pads:[],flips:[],pickups:[],lootVisible:!1,startSignVisible:!1,campaignArena:!1,activeBounds:null,bounds:{minX:-44,maxX:44,minZ:-104,maxZ:26}};i.background=new ee(9412784),i.fog=new Hr(9938612,70,260);let e=new tt(new Pe(420,28,18),new un({side:Ge,depthWrite:!1,fog:!1,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
      varying vec3 vP;
      void main(){
        vec3 d = normalize(vP);
        float h = clamp(d.y * 1.35 + 0.08, 0.0, 1.0);
        vec3 zenith = vec3(0.28, 0.44, 0.62);
        vec3 midSky = vec3(0.50, 0.60, 0.70);
        vec3 hor    = vec3(0.72, 0.76, 0.79);
        vec3 col = mix(hor, mix(midSky, zenith, pow(h, 0.85)), pow(h, 0.45));
        vec3 sunDir = normalize(vec3(-0.48, 0.58, 0.34));
        float sunGlow = pow(max(dot(d, sunDir), 0.0), 12.0) * 0.28;
        col += vec3(1.0, 0.86, 0.68) * sunGlow;
        gl_FragColor = vec4(col, 1.0);
      }
    `}));i.add(e),t.sky=e,i.add(new fs(14215416,6449264,1.22));let n=new ui(16771532,2.55);n.position.set(-48,72,34),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.left=-58,n.shadow.camera.right=58,n.shadow.camera.top=75,n.shadow.camera.bottom=-118,n.shadow.camera.near=10,n.shadow.camera.far=220,n.shadow.bias=-45e-5,i.add(n);let s=new ui(10207462,.78);s.position.set(42,30,-45),i.add(s);let r=Kn(512,512,(y,C,L)=>{Fi(y,C,L,"#787e85",52,!0),y.strokeStyle="rgba(24,26,30,0.14)",y.lineWidth=8;for(let D=0;D<6;D++){let W=Math.random()*L;y.beginPath(),y.moveTo(0,W),y.lineTo(C,W+(Math.random()-.5)*40),y.stroke()}},[36,36],!0),o=Kn(512,512,(y,C,L)=>Fi(y,C,L,"#808080",85,!0),[36,36],!1),a=new tt(new Ce(420,420),new ce({map:r,bumpMap:o,bumpScale:.035,roughness:.9,metalness:.04}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let l=new Ct({color:13204260,transparent:!0,opacity:.72});[15,30,50,75].forEach(y=>{let C=new tt(new Ce(82,.22),l);C.rotation.x=-Math.PI/2,C.position.set(0,.018,-y),i.add(C);let L=new tt(new Ce(4.8,2.4),new Ct({map:Bh(y+"M","#d88b2e"),transparent:!0}));L.rotation.x=-Math.PI/2,L.position.set(-4.2,.025,-y+1.6),i.add(L)});let c=new tt(new Ce(.14,110),new Ct({color:13358561,transparent:!0,opacity:.28}));c.rotation.x=-Math.PI/2,c.position.set(0,.016,-50),i.add(c);let h=Kn(256,256,(y,C,L)=>{Fi(y,C,L,"#8f959c",48,!0),y.save(),y.beginPath(),y.rect(0,L*.8,C,L*.14),y.clip(),y.fillStyle="#25292e",y.fillRect(0,L*.8,C,L*.14),y.fillStyle="#b97722";for(let D=-4;D<12;D++)y.beginPath(),y.moveTo(D*34,L*.94),y.lineTo(D*34+16,L*.94),y.lineTo(D*34+34,L*.8),y.lineTo(D*34+18,L*.8),y.closePath(),y.fill();y.restore()},null,!0),u=Kn(256,256,(y,C,L)=>Fi(y,C,L,"#808080",90,!0),null,!1),f=Kn(256,256,(y,C,L)=>Fh(y,C,L,"#4f5a66",!1),null,!0),p=Kn(256,256,(y,C,L)=>Fh(y,C,L,"#808080",!0),null,!1),g=new ce({map:h,bumpMap:u,bumpScale:.03,roughness:.86,metalness:.08}),x=new ce({map:f,bumpMap:p,bumpScale:.045,roughness:.56,metalness:.52}),m=new ce({color:3817802,roughness:.48,metalness:.62}),d=new ce({color:7765381,bumpMap:u,bumpScale:.02,roughness:.88,metalness:.05});function b(y,C,L,D,W){let H=new re,Z=new tt(new Ft(y,C,L),D);if(Z.castShadow=!0,Z.receiveShadow=!0,H.add(Z),W){let at=Math.min(.14,C*.08),X=new tt(new Ft(y+.05,at,L+.05),m);X.position.y=C/2-at/2+.01,X.castShadow=!0,X.receiveShadow=!0,H.add(X);let it=new tt(new Ft(y+.06,at*1.15,L+.06),m);it.position.y=-C/2+at*.55,it.receiveShadow=!0,H.add(it);let ot=.11;for(let mt of[-1,1])for(let ft of[-1,1]){let It=new tt(new Ft(ot,C+.02,ot),m);It.position.set(mt*(y/2-ot*.35),0,ft*(L/2-ot*.35)),It.castShadow=!0,H.add(It)}}else{let at=Math.min(.2,C*.15),X=new tt(new Ft(y+.08,at,L+.08),d);X.position.y=-C/2+at/2,X.receiveShadow=!0,H.add(X);let it=Math.min(.11,C*.09),ot=new tt(new Ft(y+.04,it,L+.04),d);ot.position.y=C/2-it/2+.015,ot.castShadow=!0,ot.receiveShadow=!0,H.add(ot);for(let mt of[-1,1])for(let ft of[-1,1]){let It=new tt(new Ft(.09,C*.92,.09),m);It.position.set(mt*(y/2-.02),0,ft*(L/2-.02)),H.add(It)}}return H}function _(y,C,L,D,W,H,Z=0,at=!1){let X;return at?(X=new tt(new Ft(L,W,D),H),X.castShadow=!0,X.receiveShadow=!0):X=b(L,W,D,H,H===x),X.position.set(y,Z+W/2,C),i.add(X),t.boxes.push({minX:y-L/2,maxX:y+L/2,minZ:C-D/2,maxZ:C+D/2,minY:Z,maxY:Z+W,mesh:X}),X}_(10,-13,3,1.6,1.4,g),_(-11,-13,2,2,1.2,g),_(-11,-13,2,2,1.2,g,1.2),_(15,-26,4,1.4,2.4,x),_(-14,-34,1.6,6,2.2,x),_(3,-44,5,1.6,1.6,g),_(-24,-52,3,3,1.4,g),_(24,-58,6,1.6,2.8,x),_(8,-66,2.4,2.4,1.4,g),_(-4,-78,8,1.4,1.8,x);let v=Kn(512,512,(y,C,L)=>Fi(y,C,L,"#5b6169",50,!0),[2,2],!0),U=new ce({map:v,bumpMap:u,bumpScale:.025,roughness:.85,metalness:.1});_(-22,-2,12,16,3.2,U,0,!0);let T=new tt(new Ft(12.16,.24,16.16),m);T.position.set(-22,3.12,-2),T.castShadow=!0,T.receiveShadow=!0,i.add(T);let R=new tt(new Ft(12,.06,.06),m);R.position.set(-22,4.2,-9.9),R.castShadow=!0,i.add(R);let I=new tt(new Ft(12,.04,.04),m);I.position.set(-22,3.72,-9.9),i.add(I);for(let y=0;y<=6;y++){let C=new tt(new Ft(.07,1.05,.07),m);C.position.set(-28+y*2,3.72,-9.9),C.castShadow=!0,i.add(C)}let S={minX:-28,maxX:-16,z0:6,z1:22,h0:3.2,h1:0};t.ramps.push(S);let M=Math.hypot(S.z1-S.z0,S.h0-S.h1),A=new tt(new Ft(12,.3,M),U);A.position.set(-22,(S.h0+S.h1)/2-.15,(S.z0+S.z1)/2),A.rotation.x=Math.atan2(S.h0-S.h1,S.z1-S.z0),A.castShadow=!0,A.receiveShadow=!0,i.add(A);let k=new tt(new Ft(.24,.02,M),new Ct({color:13204260}));k.position.copy(A.position),k.position.y+=.17,k.rotation.copy(A.rotation),i.add(k);let B=t.boxes.length,j=[[-3.8,-5.5,3.2,1.1,1.22,g],[3.8,-5.5,3.2,1.1,1.22,g],[-9.5,-8.5,2.2,2,2.4,x],[9.5,-8.5,2.2,2,2.4,x],[0,-16.5,3.6,1.3,1.25,g],[2.6,-16.5,1.8,1.8,2.3,x],[-15.5,-19.5,3.4,1.4,2.2,x],[15.5,-19.5,3.4,1.4,2.2,x],[-5.5,-24.8,3.6,1.3,1.3,g],[5.5,-24.8,3.6,1.3,1.3,g],[-9.5,-20.5,2.8,1.4,2.1,x],[9.5,-21.5,2.8,1.4,2.1,x],[0,-29,3.8,1.4,2.2,x],[-19.2,-33,3.2,1.4,2.2,x],[16,-33,3.2,1.4,2.2,x],[-8.5,-38,3.6,1.4,2.2,x],[8.5,-38,3.6,1.4,2.2,x]].map(([y,C,L,D,W,H])=>{let Z=b(L,W,D,H,H===x);return Z.position.set(y,W/2,C),Z.visible=!1,i.add(Z),{minX:y-L/2,maxX:y+L/2,minZ:C-D/2,maxZ:C+D/2,minY:0,maxY:W,mesh:Z}}),q=new Set([0,1,4,6,7,10,11,12]);t.setDuelLayout=y=>{t.boxes.length=B;for(let C of j)C.mesh.visible=!!y,y&&t.boxes.push(C)},t.setStageCovers=y=>{t.boxes.length=B,j.forEach((C,L)=>{let D=!!y&&q.has(L);C.mesh.visible=D,D&&t.boxes.push(C)})};let nt=[9741240,14870768,3900150,11032055,16096779],Y=["#94a3b8","#f1f5f9","#3b82f6","#a855f7","#f59e0b"];function ht(y,C,L){let D=document.createElement("canvas");D.width=512,D.height=192;let W=D.getContext("2d");W.fillStyle="#181c22",W.fillRect(0,0,512,192),W.fillStyle=L,W.fillRect(0,0,512,22),W.fillRect(0,170,512,22),W.fillStyle="#ffffff",W.font='bold 54px "Microsoft YaHei", sans-serif',W.textAlign="center",W.textBaseline="middle",W.fillText(y,256,80),W.fillStyle="#ffd27a",W.font='bold 28px "Microsoft YaHei", sans-serif',W.fillText(C,256,136);let H=new je(D);return H.colorSpace=Te,H}function gt(y,C){let L=document.createElement("canvas");L.width=256,L.height=72;let D=L.getContext("2d");D.fillStyle="rgba(20, 24, 30, 0.88)",D.fillRect(8,8,240,56),D.fillStyle=C,D.fillRect(8,8,10,56),D.fillStyle="#ffffff",D.font='bold 30px "Microsoft YaHei", sans-serif',D.textAlign="center",D.textBaseline="middle",D.fillText(y,134,36);let W=new je(L);return W.colorSpace=Te,W}let vt=new re;vt.visible=!1,i.add(vt);function Vt(y,C,L){let D=new ce({color:2501426,metalness:.65,roughness:.45}),W=new ce({color:3883595,metalness:.45,roughness:.55}),H=new tt(new Ft(4.4,.12,2),W);H.position.set(y,.78,C),H.castShadow=!0,H.receiveShadow=!0,vt.add(H);let Z=new tt(new Ft(4.44,.05,2.04),new Ct({color:16079616}));Z.position.set(y,.75,C),vt.add(Z);for(let X of[-1.85,1.85])for(let it of[-.75,.75]){let ot=new tt(new Ft(.14,.74,.14),D);ot.position.set(y+X,.37,C+it),ot.castShadow=!0,vt.add(ot)}let at=new tt(new Ce(2.6,.65),new Ct({map:gt(L,"#F55B00"),transparent:!0,side:Se}));at.position.set(y,1.72,C),vt.add(at)}Vt(-5.2,-6,"\u5F39\u5323 & \u67AA\u53E3\u914D\u4EF6\u53F0"),Vt(5.2,-6,"\u67AA\u6258 & \u7784\u5177\u914D\u4EF6\u53F0");function $t(y,C,L,D){let W=nt[D.tier]||16096779,H=Y[D.tier]||"#f59e0b",Z=new re;Z.position.set(y,C,L);let at=new tt(new bn(.28,.03,8,22),new Ct({color:W}));at.rotation.x=Math.PI/2,Z.add(at);let X=new re;X.position.y=.24;let it=new ce({color:W,emissive:W,emissiveIntensity:.45,metalness:.45,roughness:.3}),ot;D.kind==="mag"?ot=new Ft(.16,.26,.12):D.kind==="muzzle"?ot=new fe(.08,.09,.28,12):D.kind==="stock"?ot=new Ft(.28,.14,.12):D.kind==="scope"?ot=new fe(.09,.09,.24,14):ot=new Ft(.38,.24,.28);let mt=new tt(ot,it);(D.kind==="muzzle"||D.kind==="scope")&&(mt.rotation.z=Math.PI/2),X.add(mt),Z.add(X);let ft=new tt(new Ce(.86,.24),new Ct({map:gt(D.short,H),transparent:!0,side:Se}));ft.position.set(0,.56,0),Z.add(ft),vt.add(Z),t.pickups.push({...D,x:y,y:C+.24,z:L,r:.44,root:Z,item:X,lbl:ft})}for(let y=1;y<=4;y++){let C=-5.2+(y-2.5)*1.02,L=["","\u767D","\u84DD","\u7D2B","\u91D1"][y];$t(C,.85,-6.45,{kind:"mag",tier:y,label:`${L}\xB7\u6269\u5BB9\u5F39\u5323`,short:`${L}\u5F39\u5323`}),$t(C,.85,-5.55,{kind:"muzzle",tier:y,label:`${L}\xB7\u67AA\u53E3\u7A33\u5B9A\u5668`,short:`${L}\u67AA\u53E3`})}let et=[{scopeIdx:0,tier:1,label:"1x \u7EA2\u70B9\u955C",short:"1x\u7EA2\u70B9"},{scopeIdx:1,tier:2,label:"2x \u6218\u672F\u955C",short:"2x\u6218\u672F"},{scopeIdx:2,tier:3,label:"3x \u4E2D\u8DDD\u955C",short:"3x\u4E2D\u8DDD"},{scopeIdx:3,tier:4,label:"1x \u70ED\u611F\u7EA2\u6846\u955C",short:"1x\u70ED\u611F"}];for(let y=1;y<=4;y++){let C=5.2+(y-2.5)*1.02,L=["","\u767D","\u84DD","\u7D2B","\u91D1"][y];$t(C,.85,-6.45,{kind:"stock",tier:y,label:`${L}\xB7\u6218\u672F\u67AA\u6258`,short:`${L}\u67AA\u6258`});let D=et[y-1];$t(C,.85,-5.55,{kind:"scope",tier:D.tier,scopeIdx:D.scopeIdx,label:D.label,short:D.short})}let ct=new tt(new Ft(1.1,.55,.9),m);ct.position.set(-2.4,.275,-4.4),ct.castShadow=!0,ct.receiveShadow=!0,vt.add(ct),$t(-2.4,.56,-4.4,{kind:"fullGold",tier:4,label:"\u5168\u5957\u91D1\u8272\u6EE1\u914D",short:"\u4E00\u952E\u91D1\u914D"}),t.setLootTables=y=>{t.lootVisible=!!y,vt.visible=!!y};let St=new re;St.position.set(0,0,-7.2),St.visible=!1,i.add(St);for(let y of[-1.25,1.25]){let C=new tt(new Ft(.14,1.15,.14),m);C.position.set(y,.575,0),C.castShadow=!0,St.add(C)}let pt=new re;pt.position.set(0,1.15,0),St.add(pt);let Nt=new tt(new Ft(3.2,1.25,.12),new ce({map:ht("\u5C04\u51FB\u6B64\u724C \xB7 \u5F00\u59CB\u95EF\u5173","\u53EF\u5148\u5230\u4E24\u4FA7\u6311\u914D\u4EF6 / \u5FEB\u6377\u7BB1\u53D6\u6EE1\u914D","#F55B00"),roughness:.45}));Nt.position.set(0,.62,0),Nt.castShadow=!0,pt.add(Nt);let Et={hit:!1,anim:0,x:0,y:1.77,z:-7.2,halfW:1.65,halfH:.68};t.setStartSign=y=>{t.startSignVisible=!!y,St.visible=!!y,Et.hit=!1,Et.anim=0,pt.rotation.x=0},t.rayStartSign=(y,C,L)=>{if(!t.startSignVisible||Et.hit||Math.abs(C.z)<1e-5)return null;let D=(Et.z-y.z)/C.z;if(D<=0||D>L)return null;let W=y.x+C.x*D,H=y.y+C.y*D;return Math.abs(W-Et.x)<=Et.halfW&&Math.abs(H-Et.y)<=Et.halfH?{dist:D,point:new N(W,H,Et.z)}:null},t.triggerStartSign=()=>{Et.hit=!0},t.rayPickups=(y,C,L)=>{if(!t.lootVisible)return null;let D=null;for(let W of t.pickups){let H=y.x-W.x,Z=y.y-W.y,at=y.z-W.z,X=H*C.x+Z*C.y+at*C.z,it=H*H+Z*Z+at*at-W.r*W.r,ot=X*X-it;if(ot<0)continue;let mt=-X-Math.sqrt(ot);mt>0&&mt<L&&(!D||mt<D.dist)&&(D={pickup:W,dist:mt})}return D},t.findNearPickup=(y,C)=>{if(!t.lootVisible)return null;let L=null,D=.72;for(let W of t.pickups){let H=W.x-y.x,Z=W.y-y.y,at=W.z-y.z,X=Math.hypot(H,Z,at);if(X>3.2||X<.2)continue;let it=(H*C.x+Z*C.y+at*C.z)/X;it>D&&(D=it,L=W)}return L};function Tt(y,C,L,D){let W=new tt(new fe(1.58,1.72,.14,24),m);W.position.set(y,.07,C),W.receiveShadow=!0,i.add(W);let H=new tt(new fe(1.26,1.38,.16,24),new ce({color:959977,emissive:165063,emissiveIntensity:.85,roughness:.35,metalness:.5}));H.position.set(y,.11,C),i.add(H);let Z=new tt(new bn(1.05,.06,8,28),new Ct({color:16747069}));Z.rotation.x=Math.PI/2,Z.position.set(y,.22,C),i.add(Z);let at=new tt(new Ft(1.3,.02,.16),new Ct({color:16777215}));at.position.set(y,.2,C),i.add(at);let X=new tt(new Ft(.16,.02,1.3),new Ct({color:16777215}));X.position.set(y,.2,C),i.add(X),t.pads.push({x:y,z:C,r:1.4,up:L,boost:D,ring:Z,cd:0})}Tt(12,-4,14.2,13.5),Tt(-8,-22,13.5,14.5),[[-12,-70],[-4,-72],[4,-72],[12,-70],[-20,-62],[20,-62]].forEach(([y,C])=>{let L=new re;L.position.set(y,0,C),i.add(L);let D=new tt(new Ft(.14,1,.14),m);D.position.y=.5,D.castShadow=!0,L.add(D);let W=new tt(new fe(.55,.55,.06,20),new ce({color:14245656,metalness:.62,roughness:.38}));W.rotation.x=Math.PI/2,W.position.set(0,1.5,0),W.castShadow=!0,L.add(W);let H=new tt(new fe(.25,.25,.07,16),new ce({color:15265266,metalness:.3,roughness:.5}));H.rotation.x=Math.PI/2,H.position.set(0,1.5,0),L.add(H),t.flips.push({pivot:L,plate:W,x:y,y:1.5,z:C,r:.55,state:0,target:0,t:0})});let Xt=Kn(512,256,(y,C,L)=>{Fi(y,C,L,"#878e96",50,!0);let D=y.createLinearGradient(0,L*.65,0,L);D.addColorStop(0,"rgba(18,20,24,0)"),D.addColorStop(1,"rgba(18,20,24,0.48)"),y.fillStyle=D,y.fillRect(0,L*.65,C,L*.35),y.fillStyle="rgba(205,128,32,0.75)",y.fillRect(0,L*.78,C,L*.045)},[16,1],!0),Zt=Kn(512,256,(y,C,L)=>Fi(y,C,L,"#808080",92,!0),[16,1],!1),ie=new ce({map:Xt,bumpMap:Zt,bumpScale:.04,roughness:.88,metalness:.06});function F(y,C,L,D){let H=new tt(new Ft(L,4.4,D),ie);H.position.set(y,4.4/2,C),H.castShadow=!0,H.receiveShadow=!0,i.add(H);let Z=new tt(new Ft(L+.25,.24,D+.25),d);Z.position.set(y,4.4+.12,C),Z.castShadow=!0,i.add(Z);let at=L>D,X=Math.max(L,D),it=Math.max(4,Math.floor(X/10));for(let ot=0;ot<=it;ot++){let mt=at?y-L/2+L/it*ot:y,ft=at?C:C-D/2+D/it*ot,It=new tt(new Ft(at?.55:L+.55,4.4+.75,at?D+.55:.55),m);It.position.set(mt,(4.4+.75)/2,ft),It.castShadow=!0,It.receiveShadow=!0,i.add(It);let Ot=new tt(new Ft(at?.75:L+1,1.1,at?D+1:.75),d);Ot.position.set(mt,.55,ft),Ot.receiveShadow=!0,i.add(Ot)}}F(-46,-40,1.6,150),F(46,-40,1.6,150),F(0,-108,94,1.6),F(0,30,94,1.6);let we=new Ct({color:16773332});[-30,-62].forEach((y,C)=>{for(let Z of[-1,1]){let at=new tt(new Ft(.85,9.6,.85),m);at.position.set(Z*40,4.8,y),at.castShadow=!0,i.add(at);let X=new tt(new Ft(1.5,.9,1.5),d);X.position.set(Z*40,.45,y),i.add(X)}let L=new tt(new Ft(81.5,.45,.75),m);L.position.set(0,9.5,y),L.castShadow=!0,i.add(L);let D=new tt(new Ft(81.5,.45,.75),m);D.position.set(0,8.35,y),D.castShadow=!0,i.add(D);for(let Z=-36;Z<=36;Z+=6){let at=new tt(new Ft(.24,1.15,.45),m);at.position.set(Z,8.92,y),i.add(at)}for(let Z of[-24,-10,10,24]){let at=new tt(new Ft(1.4,.35,.6),m);at.position.set(Z,8.05,y+.25),i.add(at);let X=new tt(new Ce(1.2,.26),we);X.position.set(Z,7.87,y+.28),X.rotation.x=Math.PI/2,i.add(X)}let W=new tt(new Ft(7.2,2.1,.16),m);W.position.set(0,7.5,y+.42),i.add(W);let H=new tt(new Ce(6.8,1.8),new Ct({map:Bh(C===0?"30M":"62M","#e29634"),transparent:!0,side:Se}));H.position.set(0,7.5,y+.52),i.add(H)});let Gt=[new ce({color:7173502,roughness:.96,metalness:.04,flatShading:!0}),new ce({color:8094604,roughness:.94,metalness:.05,flatShading:!0}),new ce({color:6186607,roughness:.98,metalness:.03,flatShading:!0})];function Yt(y,C,L,D,W,H){let Z=new Gr(1,1),at=Z.attributes.position;for(let it=0;it<at.count;it++){let ot=at.getX(it),mt=at.getY(it),ft=at.getZ(it),It=.78+.42*Math.abs(Math.sin(ot*3.1+H)*Math.cos(ft*2.7+H*1.3));at.setXYZ(it,ot*L*It,Math.max(-.2,mt)*D*(.85+.25*Math.sin(ot*2+H)),ft*W*It)}Z.computeVertexNormals();let X=new tt(Z,Gt[H%Gt.length]);X.position.set(y,-1.5,C),X.rotation.y=H*.9,i.add(X)}for(let y=0;y<8;y++)Yt(-76-y%2*14,24-y*24,24+y%3*6,26+y%3*10,22+y%2*8,y*3+1),Yt(76+y%2*14,24-y*24,24+(y+1)%3*6,28+(y+1)%3*10,22+y%2*8,y*3+2);Yt(-26,-142,42,36,24,29),Yt(30,-148,46,44,26,31),Yt(0,62,52,22,20,37);let Ut=new Ct({color:8161944,fog:!0});for(let y=0;y<24;y++){let C=y/24*Math.PI*2,L=275+y%3*24,D=42+y*37%62,W=48+y*19%36,H=new tt(new Li(W,D,6),Ut);H.position.set(Math.cos(C)*L,D*.42-4,Math.sin(C)*L),H.scale.set(1.3,1,.75),H.rotation.y=C,i.add(H)}t.rampHeight=(y,C)=>{for(let L of t.ramps)if(y>=L.minX&&y<=L.maxX&&C>=L.z0&&C<=L.z1){let D=(C-L.z0)/(L.z1-L.z0);return L.h0+(L.h1-L.h0)*D}return-1},t.groundAt=(y,C,L,D=.35)=>{let W=0;for(let Z of t.boxes)y>Z.minX-D*.6&&y<Z.maxX+D*.6&&C>Z.minZ-D*.6&&C<Z.maxZ+D*.6&&Z.maxY<=L+.45&&(W=Math.max(W,Z.maxY));let H=t.rampHeight(y,C);return H>W&&H<=L+.6&&(W=H),W};let ne=new re;ne.visible=!1,i.add(ne);let Bt=new Ct({color:16729344,transparent:!0,opacity:.24,side:Se,depthWrite:!1}),P=new Ct({color:16739098});function E(y,C,L,D,W=2){let H=Math.hypot(L-y,D-C),Z=(y+L)/2,at=(C+D)/2,X=-Math.atan2(D-C,L-y),it=new tt(new Ce(H,W),Bt);it.position.set(Z,W/2,at),it.rotation.y=X,ne.add(it);let ot=new tt(new Ft(H,.06,.06),P);ot.position.set(Z,.05,at),ot.rotation.y=X,ne.add(ot);let mt=ot.clone();mt.position.y=W,ne.add(mt)}return E(-21,-48,21,-48),E(21,-48,21,6),E(21,6,-15.2,6),E(-15.2,6,-15.2,-10.8,3.6),E(-15.2,-10.8,-21,-10.8,3.6),E(-21,-10.8,-21,-48),t.setCampaignArena=y=>{t.campaignArena=!!y,t.activeBounds=y?{minX:-21,maxX:21,minZ:-48,maxZ:6}:null,ne.visible=!!y},t.collide=(y,C,L)=>{let D=!1;for(let H of t.boxes){if(y.y>=H.maxY-.4||y.y+L<=H.minY)continue;let Z=Math.max(H.minX,Math.min(y.x,H.maxX)),at=Math.max(H.minZ,Math.min(y.z,H.maxZ)),X=y.x-Z,it=y.z-at,ot=X*X+it*it;if(ot<C*C)if(D=!0,ot>1e-6){let mt=Math.sqrt(ot);y.x=Z+X/mt*C,y.z=at+it/mt*C}else{let mt=y.x-H.minX,ft=H.maxX-y.x,It=y.z-H.minZ,Ot=H.maxZ-y.z,oe=Math.min(mt,ft,It,Ot);oe===mt?y.x=H.minX-C:oe===ft?y.x=H.maxX+C:oe===It?y.z=H.minZ-C:y.z=H.maxZ+C}}if(t.campaignArena){let H=-15.2+C,Z=-10.8-C;y.x<H&&y.z>Z&&(D=!0,H-y.x<=y.z-Z?y.x=H:y.z=Z)}let W=t.activeBounds||t.bounds;return y.x<W.minX+C?(y.x=W.minX+C,D=!0):y.x>W.maxX-C&&(y.x=W.maxX-C,D=!0),y.z<W.minZ+C?(y.z=W.minZ+C,D=!0):y.z>W.maxZ-C&&(y.z=W.maxZ-C,D=!0),D},t.raycast=(y,C,L)=>{let D=L;if(C.y<-1e-5){let W=-y.y/C.y;W>0&&W<D&&(D=W)}for(let W of t.boxes){let H=0,Z=D,at=!0;for(let X of["X","Y","Z"]){let it=W["min"+X],ot=W["max"+X],mt=y[X.toLowerCase()],ft=C[X.toLowerCase()];if(Math.abs(ft)<1e-8){if(mt<it||mt>ot){at=!1;break}}else{let It=(it-mt)/ft,Ot=(ot-mt)/ft;if(It>Ot){let oe=It;It=Ot,Ot=oe}if(H=Math.max(H,It),Z=Math.min(Z,Ot),H>Z){at=!1;break}}}at&&H<D&&H>0&&(D=H)}for(let W of t.ramps)for(let H=.5;H<Math.min(D,80);H+=.5){let Z=y.x+C.x*H,at=y.y+C.y*H,X=y.z+C.z*H,it=t.rampHeight(Z,X);if(it>=0&&at<=it){D=Math.min(D,H);break}}return D},t.rayFlips=(y,C,L)=>{let D=null;for(let W of t.flips){if(W.target===1)continue;let H=W.x-y.x,Z=W.y-y.y,at=W.z-y.z,X=H*C.x+Z*C.y+at*C.z;if(X<0||X>L)continue;let it=y.x+C.x*X-W.x,ot=y.y+C.y*X-W.y,mt=y.z+C.z*X-W.z;it*it+ot*ot+mt*mt<W.r*W.r&&(!D||X<D.dist)&&(D={flip:W,dist:X})}return D},t.update=(y,C)=>{for(let L of t.flips)L.target===1&&(L.t+=y,L.t>3&&(L.target=0,L.t=0)),L.state+=(L.target-L.state)*Math.min(1,y*12),L.pivot.rotation.x=-L.state*Math.PI/2*.98;for(let L of t.pads)L.ring.scale.setScalar(1+Math.sin(C*4)*.06),L.cd=Math.max(0,L.cd-y);if(t.lootVisible)for(let L=0;L<t.pickups.length;L++){let D=t.pickups[L];D.item.rotation.y=C*1.6+L*.4,D.item.position.y=.24+Math.sin(C*3+L)*.035}t.startSignVisible&&Et.hit&&Et.anim<1&&(Et.anim=Math.min(1,Et.anim+y*6),pt.rotation.x=-Et.anim*Math.PI/2)},t.spawn={x:0,z:0,yaw:0},t}var Un=[{name:"\u65E0\u7532",hp:0,color:8947848},{name:"\u767D\u7532",hp:50,color:15263976},{name:"\u84DD\u7532",hp:75,color:4033535},{name:"\u7D2B\u7532",hp:100,color:11554303},{name:"\u7EA2\u7532",hp:125,color:16726843},{name:"\u91D1\u7532",hp:100,color:16096779}],kh=[{name:"\u70ED\u8EAB\u54E8\u5175",covers:!1,spawns:[{role:"normal",x:-8,z:-22,armor:1,pose:"stand"},{role:"normal",x:0,z:-26,armor:1,pose:"cheer"},{role:"normal",x:8,z:-22,armor:1,pose:"sassy"}]},{name:"\u63A9\u4F53\u4EA4\u706B",covers:!0,spawns:[{role:"cover",spot:0,armor:1,pose:"sassy"},{role:"cover",spot:1,armor:2,pose:"stand"},{role:"normal",x:-4,z:-26,armor:1,pose:"cheer"},{role:"normal",x:5,z:-34,armor:2,pose:"squat"}]},{name:"\u66B4\u8D70\u7A81\u88AD",covers:!0,spawns:[{role:"rush",x:-14,z:-26,armor:2,pose:"run"},{role:"rush",x:0,z:-30,armor:2,pose:"run"},{role:"rush",x:14,z:-26,armor:2,pose:"run"},{role:"normal",x:-7,z:-38,armor:2,pose:"stand"},{role:"normal",x:7,z:-38,armor:2,pose:"cheer"}]},{name:"\u7ACB\u4F53\u538B\u5236",covers:!0,spawns:[{role:"cover",spot:0,armor:2,pose:"sassy"},{role:"cover",spot:2,armor:3,pose:"stand"},{role:"rush",x:-12,z:-24,armor:2,pose:"run"},{role:"rush",x:12,z:-24,armor:2,pose:"run"},{role:"normal",x:-16,z:-44,armor:2,pose:"squat"},{role:"normal",x:16,z:-44,armor:3,pose:"cheer"}]},{name:"\u9636\u6BB5Boss \xB7 \u5976\u5A03\u961F\u957F",covers:!0,isBoss:!0,spawns:[{role:"boss",x:0,z:-30,armor:3,shield:200,hp:320,scale:1.48,fanCount:3,label:"Boss \u5976\u5A03\u961F\u957F",pose:"sassy"},{role:"rush",x:-12,z:-24,armor:2,pose:"run"},{role:"rush",x:12,z:-24,armor:2,pose:"run"},{role:"cover",spot:2,armor:2,pose:"stand"}]},{name:"\u94C1\u58C1\u5408\u56F4",covers:!0,spawns:[{role:"cover",spot:0,armor:3,pose:"stand"},{role:"cover",spot:1,armor:3,pose:"sassy"},{role:"cover",spot:2,armor:3,pose:"cheer"},{role:"rush",x:-14,z:-26,armor:3,pose:"run"},{role:"rush",x:0,z:-24,armor:3,pose:"run"},{role:"rush",x:14,z:-26,armor:3,pose:"run"}]},{name:"\u6781\u901F\u56F4\u730E",covers:!0,spawns:[{role:"rush",x:-18,z:-22,armor:3,pose:"run"},{role:"rush",x:-9,z:-27,armor:3,pose:"run"},{role:"rush",x:0,z:-24,armor:3,pose:"run"},{role:"rush",x:9,z:-27,armor:3,pose:"run"},{role:"rush",x:18,z:-22,armor:3,pose:"run"},{role:"normal",x:-12,z:-42,armor:3,pose:"squat"},{role:"normal",x:12,z:-42,armor:3,pose:"squat"}]},{name:"\u706B\u529B\u5C01\u9501",covers:!0,spawns:[{role:"cover",spot:0,armor:3,pose:"sassy"},{role:"cover",spot:1,armor:3,pose:"stand"},{role:"cover",spot:2,armor:4,pose:"cheer"},{role:"cover",spot:5,armor:3,pose:"squat"},{role:"normal",x:-12,z:-36,armor:3,pose:"stand"},{role:"normal",x:0,z:-38,armor:4,pose:"cheer"},{role:"normal",x:12,z:-36,armor:3,pose:"sassy"},{role:"rush",x:0,z:-25,armor:4,pose:"run"}]},{name:"\u7CBE\u9510\u6B7B\u6597",covers:!0,spawns:[{role:"cover",spot:0,armor:4,pose:"sassy"},{role:"cover",spot:1,armor:4,pose:"stand"},{role:"cover",spot:2,armor:4,pose:"cheer"},{role:"rush",x:-16,z:-26,armor:4,pose:"run"},{role:"rush",x:-6,z:-28,armor:4,pose:"run"},{role:"rush",x:6,z:-28,armor:4,pose:"run"},{role:"rush",x:16,z:-26,armor:4,pose:"run"},{role:"normal",x:0,z:-42,armor:4,pose:"squat"}]},{name:"\u7EC8\u6781Boss \xB7 \u5DE8\u65E0\u9738\u5976\u5A03\u738B",covers:!0,isBoss:!0,spawns:[{role:"boss",x:0,z:-32,armor:4,shield:320,hp:480,scale:1.68,fanCount:5,label:"\u5DE8\u65E0\u9738\u5976\u5A03\u738B",pose:"cheer"},{role:"cover",spot:0,armor:4,pose:"sassy"},{role:"cover",spot:1,armor:4,pose:"stand"},{role:"rush",x:-15,z:-25,armor:4,pose:"run"},{role:"rush",x:15,z:-25,armor:4,pose:"run"}]}],Jn=["stand","cheer","sassy","run","squat"],Ll={stand:"\u4E56\u5DE7\u5976\u5A03",cheer:"\u6B22\u547C\u5976\u5A03",sassy:"\u53C9\u8170\u5976\u5A03",run:"\u66B4\u8D70\u5976\u5A03",squat:"\u8E66\u8DF3\u5976\u5A03"};function sg(i,t,e,n,s){let r=i.x-e.x,o=i.y-e.y,a=i.z-e.z,l=r*t.x+o*t.y+a*t.z,c=r*r+o*o+a*a-n*n,h=l*l-c;if(h<0)return-1;let u=-l-Math.sqrt(h);return u>0&&u<s?u:c<0?0:-1}function zh(i,t,e,n,s){let r=0,o=s;for(let a of["x","y","z"]){let l=t[a],c=i[a];if(Math.abs(l)<1e-8){if(c<e[a]||c>n[a])return-1}else{let h=(e[a]-c)/l,u=(n[a]-c)/l;if(h>u){let f=h;h=u,u=f}if(r=Math.max(r,h),o=Math.min(o,u),r>o)return-1}}return r}var sa=class{constructor(t,e=120){this.scene=t,this.items=[];let n=new Pe(.04,6,4);for(let h=0;h<e;h++){let u=new tt(n,new Ct({color:16777215,transparent:!0}));u.visible=!1,t.add(u),this.items.push({m:u,v:new N,life:0,max:1,grav:9})}this.tracers=[];let s=new fe(.013,.013,1,4);s.rotateX(Math.PI/2),s.translate(0,0,.5);for(let h=0;h<18;h++){let u=new tt(s,new Ct({color:16769184,transparent:!0}));u.visible=!1,t.add(u),this.tracers.push({m:u,life:0})}this.shells=[];let r=new fe(.011,.011,.044,6);r.rotateZ(Math.PI/2);for(let h=0;h<36;h++){let u=new tt(r,new ce({color:16042062,emissive:4862472,emissiveIntensity:.35,metalness:.72,roughness:.28,transparent:!0}));u.visible=!1,t.add(u),this.shells.push({m:u,v:new N,rv:new N,life:0,max:.9})}this.waves=[];let o=new In(.32,.46,28);for(let h=0;h<12;h++){let u=new tt(o,new Ct({color:16777215,transparent:!0,side:Se,depthWrite:!1}));u.visible=!1,u.renderOrder=8,t.add(u),this.waves.push({m:u,life:0,max:.3,s0:.3,s1:1.8})}this.arcs=[];let a=new In(.55,.92,24,1,-.9,1.8);for(let h=0;h<6;h++){let u=new tt(a,new Ct({color:16742938,transparent:!0,side:Se,depthWrite:!1}));u.visible=!1,u.renderOrder=8,t.add(u),this.arcs.push({m:u,life:0,max:.32})}this.beams=[];let l=new fe(.18,.42,6.5,14,1,!0);l.translate(0,3.25,0);for(let h=0;h<4;h++){let u=new tt(l,new Ct({color:16765498,transparent:!0,opacity:.65,side:Se,depthWrite:!1}));u.visible=!1,u.renderOrder=8,t.add(u),this.beams.push({m:u,life:0,max:.55})}this.stars=[];let c=new Os(.085,0);for(let h=0;h<48;h++){let u=new tt(c,new Ct({color:16765498,transparent:!0}));u.visible=!1,t.add(u),this.stars.push({m:u,v:new N,rv:new N,life:0,max:1})}}burst(t,e,n,s,r=1,o=.5){let a=0;for(let l of this.items)if(!(l.life>0)&&(l.life=l.max=o*(.6+Math.random()*.6),l.m.position.copy(t),l.m.visible=!0,l.m.material.color.setHex(e),l.m.scale.setScalar(r*(.6+Math.random()*.8)),l.v.set(Math.random()-.5,Math.random()*.8+.1,Math.random()-.5).normalize().multiplyScalar(s*(.4+Math.random())),++a>=n))break}tracer(t,e,n=16769184){for(let s of this.tracers)if(!(s.life>0)){s.life=.08,s.m.visible=!0,s.m.material.color.setHex(n),s.m.position.copy(t),s.m.lookAt(e),s.m.scale.set(1,1,t.distanceTo(e));return}}shell(t,e,n,s,r="ar"){for(let o of this.shells){if(o.life>0)continue;o.life=o.max=.75+Math.random()*.25,o.m.position.copy(t),o.m.visible=!0,o.m.material.opacity=1;let a=r==="shotgun";o.m.material.color.setHex(a?14431522:15778381),o.m.scale.set(a?1.6:1,a?1.5:1,a?1.5:1);let l=2+Math.random()*1.1,c=1.4+Math.random()*.8,h=(Math.random()-.35)*.8;o.v.set(e.x*l+n.x*c+s.x*h,e.y*l+n.y*c+s.y*h,e.z*l+n.z*c+s.z*h),o.rv.set(12+Math.random()*14,10+Math.random()*14,14+Math.random()*14);return}}shockwave(t,e=16777215,n=1.6,s=.28){for(let r of this.waves)if(!(r.life>0)){r.life=r.max=s,r.s0=.3,r.s1=n,r.m.position.copy(t),r.m.material.color.setHex(e),r.m.material.opacity=.95,r.m.scale.setScalar(r.s0),r.m.visible=!0;return}}slashArc(t,e,n=16742938){for(let s of this.arcs)if(!(s.life>0)){s.life=s.max=.32,s.m.position.copy(t),s.m.quaternion.copy(e),s.m.rotateZ((Math.random()-.5)*.8),s.m.rotateX(.35),s.m.material.color.setHex(n),s.m.material.opacity=.9,s.m.scale.setScalar(.85),s.m.visible=!0;return}}elimBurst(t,e=16079616){for(let r of this.beams)if(!(r.life>0)){r.life=r.max=.55,r.m.position.set(t.x,Math.max(0,t.y-.85),t.z),r.m.material.color.setHex(e||16765498),r.m.material.opacity=.65,r.m.scale.set(1.2,.3,1.2),r.m.visible=!0;break}this.shockwave(t,e||16765498,2.2,.38),this.shockwave(new N(t.x,Math.max(.06,t.y-.7),t.z),16747034,2.7,.45),this.burst(t,16777215,14,6.2,1.25,.55);let n=[16765498,16079616,16240982,3718648,e||16742938],s=0;for(let r of this.stars)if(!(r.life>0)&&(r.life=r.max=.65+Math.random()*.45,r.m.position.copy(t),r.m.visible=!0,r.m.material.color.setHex(n[s%n.length]),r.m.scale.setScalar(.8+Math.random()*.8),r.v.set((Math.random()-.5)*2,.6+Math.random()*1.4,(Math.random()-.5)*2).normalize().multiplyScalar(4.5+Math.random()*5),r.rv.set(Math.random()*12,Math.random()*12,Math.random()*12),++s>=28))break}update(t,e){for(let n of this.items)if(!(n.life<=0)){if(n.life-=t,n.life<=0){n.m.visible=!1;continue}n.v.y-=n.grav*t,n.m.position.addScaledVector(n.v,t),n.m.position.y<.02&&(n.m.position.y=.02,n.v.multiplyScalar(.4),n.v.y=Math.abs(n.v.y)*.3),n.m.material.opacity=Math.min(1,n.life/n.max*1.5)}for(let n of this.tracers)n.life<=0||(n.life-=t,n.m.material.opacity=Math.max(0,n.life/.08),n.life<=0&&(n.m.visible=!1));for(let n of this.shells)if(!(n.life<=0)){if(n.life-=t,n.life<=0){n.m.visible=!1;continue}n.v.y-=14*t,n.m.position.addScaledVector(n.v,t),n.m.position.y<.02&&(n.m.position.y=.02,n.v.y=Math.abs(n.v.y)*.38,n.v.x*=.6,n.v.z*=.6,n.rv.multiplyScalar(.6)),n.m.rotation.x+=n.rv.x*t,n.m.rotation.y+=n.rv.y*t,n.m.rotation.z+=n.rv.z*t,n.m.material.opacity=Math.min(1,n.life/n.max*2.2)}for(let n of this.waves){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.m.visible=!1;continue}let s=1-n.life/n.max;n.m.scale.setScalar(n.s0+(n.s1-n.s0)*Math.sqrt(s)),n.m.material.opacity=(1-s)*.9,e&&n.m.quaternion.copy(e)}for(let n of this.arcs){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.m.visible=!1;continue}let s=1-n.life/n.max;n.m.scale.setScalar(.85+s*.55),n.m.material.opacity=(1-s)*.85}for(let n of this.beams){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.m.visible=!1;continue}let s=1-n.life/n.max;n.m.scale.set(Math.max(.15,1.3-s*1.1),.3+s*.9,Math.max(.15,1.3-s*1.1)),n.m.material.opacity=(1-s)*.62}for(let n of this.stars)if(!(n.life<=0)){if(n.life-=t,n.life<=0){n.m.visible=!1;continue}n.v.y-=13*t,n.m.position.addScaledVector(n.v,t),n.m.position.y<.05&&(n.m.position.y=.05,n.v.y=Math.abs(n.v.y)*.45,n.v.x*=.7,n.v.z*=.7),n.m.rotation.x+=n.rv.x*t,n.m.rotation.y+=n.rv.y*t,n.m.rotation.z+=n.rv.z*t,n.m.material.opacity=Math.min(1,n.life/n.max*1.6)}}},Ys=null,qs=null,ia=null,Pl={};function rg(){if(Ys)return Ys;let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,1024);e.addColorStop(0,"#fff08a"),e.addColorStop(.14,"#fce068"),e.addColorStop(.38,"#fad353"),e.addColorStop(.65,"#f2be42"),e.addColorStop(1,"#e2a532"),t.fillStyle=e,t.fillRect(0,0,1024,1024);let n=t.createRadialGradient(512,614,60,512,614,185);return n.addColorStop(0,"#f8f4ea"),n.addColorStop(.8,"#f5f0e2"),n.addColorStop(.95,"rgba(245,240,226,0.55)"),n.addColorStop(1,"rgba(245,240,226,0)"),t.save(),t.translate(512,614),t.scale(.96,1.01),t.translate(-512,-614),t.fillStyle=n,t.beginPath(),t.arc(512,614,185,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="#4b3d2b",t.lineWidth=7,t.lineCap="round",t.beginPath(),t.arc(512,168,42,Math.PI*.3,Math.PI*.7),t.stroke(),Ys=new je(i),Ys.colorSpace=Te,Ys}function ag(){if(qs)return qs;let i=document.createElement("canvas");i.width=64,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#f9d254"),e.addColorStop(.45,"#ecb53f"),e.addColorStop(.78,"#6e6051"),e.addColorStop(1,"#494139"),t.fillStyle=e,t.fillRect(0,0,64,256),qs=new je(i),qs.colorSpace=Te,qs}function og(){if(ia)return ia;let i=[[.01,.46],[.18,.48],[.3,.54],[.4,.66],[.44,.8],[.43,.96],[.38,1.12],[.3,1.24],[.23,1.36],[.195,1.48],[.19,1.59],[.165,1.66],[.11,1.7],[0,1.72]].map(([s,r])=>new zt(s,r)),t=new us(i,32,-Math.PI,Math.PI*2),e=t.attributes.position,n=t.attributes.uv;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s);n.setY(s,Math.max(0,Math.min(1,(o-.46)/1.26)));let l=Math.max(.14,Math.hypot(r,a));if(o>=.65&&o<=1.25&&(r*=1.06),a*=.84,a>0&&o>=.54&&o<=1.3){let c=(o-.54)/.76,h=Math.sin(c*Math.PI)*Math.max(0,a/l);a+=.135*h}else if(a<0&&o>=.54&&o<=1.26){let c=(o-.54)/.72;a-=.03*Math.sin(c*Math.PI)*Math.max(0,-a/l)}e.setXYZ(s,r,o,a)}return t.computeVertexNormals(),ia=t,ia}function lg(i,t="#F55B00"){let e=i+"|"+t;if(Pl[e])return Pl[e];let n=document.createElement("canvas");n.width=256,n.height=64;let s=n.getContext("2d");s.fillStyle="rgba(22, 26, 32, 0.78)",s.fillRect(8,8,240,48),s.fillStyle=t,s.fillRect(8,8,10,48),s.fillStyle="#ffffff",s.font='bold 26px "Microsoft YaHei", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i||"\u5976\u5A03",134,33);let r=new je(n);return r.colorSpace=Te,Pl[e]=r,r}var Il=new Map;function pn(i,t){return Il.has(i)||Il.set(i,t()),Il.get(i)}function cg(i,t={}){let e=new re,n=new re;e.add(n);let s=[],r=!!t.gold,o=!!t.boss,a=t.role==="rush",l=r?10055690:o?7020560:5915668,c=r?.55:.24,h=new ce({map:rg(),color:r?16768875:o?16770232:16777215,roughness:r?.35:.62,metalness:r?.35:0,emissive:l,emissiveIntensity:c}),u=new ce({map:ag(),color:r?16768875:16777215,roughness:r?.35:.64,metalness:r?.3:0,emissive:l,emissiveIntensity:c});s.push(h,u);let f=pn("paw",()=>new ce({color:5129274,roughness:.78,metalness:.03})),p=pn("shd",()=>new ce({color:16372308,roughness:.64,emissive:5915668,emissiveIntensity:.24})),g=pn("eg",()=>new ce({color:8305779,roughness:.42,emissive:1452818,emissiveIntensity:.35})),x=pn("eb",()=>new Ct({color:1119506})),m=pn("eh",()=>new Ct({color:16777215})),d=new tt(og(),h);n.add(d);let b=new re;n.add(b);for(let Tt of[-1,1]){let Xt=new re;Xt.position.set(Tt*.095,1.585,.148),Xt.rotation.y=Tt*.3;let Zt=new tt(new Pe(.052,16,14),g);Zt.scale.set(.96,1.04,.76),Xt.add(Zt);let ie=new tt(new Pe(.036,14,12),x);ie.scale.set(.95,1.02,.55),ie.position.set(0,0,.022),Xt.add(ie);let F=new tt(new Pe(.0075,8,6),m);F.position.set(.011,.012,.038),Xt.add(F),b.add(Xt)}let _=pn("upGeo2",()=>new fe(.102,.08,.27,14)),v=pn("loGeo2",()=>new fe(.078,.058,.24,14)),U=pn("fGeo2",()=>new Pe(.019,8,6)),T=pn("pGeo2",()=>new Pe(.056,12,10));function R(Tt){let Xt=new re;Xt.position.set(Tt*.315,1.15,.01);let Zt=new tt(new Pe(.112,14,12),p);Xt.add(Zt);let ie=new tt(_,p);ie.position.set(0,-.135,0),Xt.add(ie);let F=new re;F.position.set(0,-.25,0),Xt.add(F);let we=new tt(v,u);we.position.set(0,-.11,0),F.add(we);let Gt=new tt(T,f);Gt.scale.set(.88,1.12,.96),Gt.position.set(0,-.22,0),F.add(Gt);for(let Ut=-1;Ut<=1;Ut++){let ne=new tt(U,f);ne.scale.set(.82,1.5,.82),ne.position.set(Tt*-.008,-.275,Ut*.025),F.add(ne)}let Yt=new tt(U,f);return Yt.scale.set(.75,1.35,.75),Yt.position.set(Tt*-.024,-.25,.042),F.add(Yt),n.add(Xt),{pivot:Xt,elbow:F}}let I=R(-1),S=R(1),M=I.pivot,A=S.pivot,k=pn("legGeo2",()=>new fe(.145,.056,.5,16)),B=pn("toeGeo2",()=>new fe(.015,.022,.14,8)),G=pn("footGeo2",()=>new Ft(.13,.045,.2));function j(Tt){let Xt=new re;Xt.position.set(Tt*.175,.56,-.01);let Zt=new tt(k,u);Zt.position.set(0,-.25,0),Xt.add(Zt);let ie=new re;ie.position.set(0,-.51,.04);let F=new tt(G,f);F.position.set(0,0,.02),ie.add(F);for(let we=-1;we<=1;we++){let Gt=new tt(B,f);Gt.rotation.x=Math.PI/2,Gt.rotation.z=we*-.32,Gt.position.set(we*.052,-.006,.125),ie.add(Gt)}return Xt.add(ie),n.add(Xt),Xt}let q=j(-1),nt=j(1);i==="stand"?(M.rotation.set(.06,0,-.22),A.rotation.set(.06,0,.22),I.elbow.rotation.z=.28,S.elbow.rotation.z=-.28,q.rotation.z=-.09,nt.rotation.z=.09):i==="cheer"?(M.rotation.set(.12,0,-2.35),A.rotation.set(.12,0,2.35),q.rotation.z=-.1,nt.rotation.z=.1):i==="sassy"?(M.rotation.set(0,0,-.85),A.rotation.set(0,0,.85),I.elbow.rotation.z=1.65,S.elbow.rotation.z=-1.65,q.rotation.z=-.12,nt.rotation.z=.12):i==="run"?(n.rotation.x=.22,M.rotation.set(-.65,0,-.24),A.rotation.set(.65,0,.24),q.rotation.x=.55,nt.rotation.x=-.55):i==="squat"&&(M.rotation.set(.1,0,-1.25),A.rotation.set(.1,0,1.25),q.rotation.set(-.35,0,-.22),nt.rotation.set(-.35,0,.22),n.position.y=-.08);let Y=new tt(new Ii(.42,18),new Ct({color:2762274,transparent:!0,opacity:.24}));Y.rotation.x=-Math.PI/2,Y.position.y=.012,e.add(Y);let ht=new Ct({color:15263976}),gt=new tt(new bn(.5,.024,8,30),ht);gt.rotation.x=Math.PI/2,gt.position.set(0,.025,0),e.add(gt);let vt=null;if(o){vt=new tt(new bn(.66,.032,8,32),new Ct({color:16726832})),vt.rotation.x=Math.PI/2,vt.position.set(0,.04,0),e.add(vt);let Tt=new tt(new fe(.14,.1,.14,5),new ce({color:16765498,emissive:16096779,emissiveIntensity:.6,metalness:.5}));Tt.position.set(0,1.78,0),n.add(Tt)}else if(r){let Tt=new tt(new Os(.13,0),new Ct({color:16770140}));Tt.position.set(0,1.85,0),n.add(Tt)}else if(a){let Tt=new tt(new bn(.32,.022,8,20),new Ct({color:16729344}));Tt.rotation.x=Math.PI/2,Tt.position.set(0,1.18,0),n.add(Tt)}let Vt=new re,$t=new tt(new Ce(.92,.095),new Ct({color:1711652,depthTest:!1,transparent:!0,opacity:.85})),et=new tt(new Ce(.92,.042),new Ct({color:16777215,depthTest:!1})),ct=new tt(new Ce(.92,.042),new Ct({color:16777215,depthTest:!1}));et.position.set(0,.018,.001),ct.position.set(0,-.018,.001);let St=t.label||(a?"\u66B4\u8D70\u7A81\u51FB":Ll[i]||"\u5976\u5A03"),pt=r?"#f59e0b":o?"#ff3b3b":a?"#ff6b00":"#F55B00",Nt=new tt(new Ce(1.16,.28),new Ct({map:lg(St,pt),transparent:!0,depthTest:!1}));Nt.position.set(0,.2,.001),[$t,et,ct,Nt].forEach(Tt=>{Tt.renderOrder=7,Vt.add(Tt)}),Vt.position.y=o?2.08:1.98,e.add(Vt);let Et=t.scale||1;return Et!==1&&e.scale.setScalar(Et),{g:e,bodyRoot:n,face:b,legL:q,legR:nt,armL:M,armR:A,hitFlashMats:s,baseEmissive:l,baseEmInt:c,shieldRing:gt,shieldRingMat:ht,bossRing:vt,bar:Vt,shBar:et,hpBar:ct,pose:i,scale:Et}}var ra=class{constructor(t,e,n){this.scene=t,this.world=e,this.fx=n,this.list=[],this.projectiles=[],this.queue=[],this.mode="free",this.wave=0,this.waveTimer=0,this.prep=!1,this.stageTimeLeft=0,this.expoElapsed=0,this.expoGoldCd=32,this.expoFever=!1,this._expoSeq=0,this.threatOn=!1,this.onWave=null,this.onFever=null,this.onStageTimeout=null,this._v=new N,this._tmpPos=new N,this.projGeo=new Pe(.12,8,6),this.projMat=new Ct({color:16724016}),this.flickSpots=[[-10,-18,0],[12,-22,0],[-18,-30,0],[20,-35,0],[0,-45,0],[-22,-8,3.2],[6,-30,0],[-8,-55,0],[28,-48,0],[-30,-45,0]],this.duelSpots=[[-9.5,-22.2],[9.5,-23.1],[0,-30.8],[-19.2,-34.8],[16,-34.8],[-15.5,-21.3],[15.5,-21.3],[15,-28],[-8.5,-39.8],[8.5,-39.8]]}setThreatHighlight(t){this.threatOn=!!t}clear(){for(let t of this.list)this.scene.remove(t.model.g);this.list=[],this.queue=[];for(let t of this.projectiles)this.scene.remove(t.m);this.projectiles=[]}spawn(t,e,n,s={}){let r=s.pose||Jn[Math.floor(Math.random()*Jn.length)],o=cg(r,s),a=s.shield??Un[n].hp,l=s.hp??100,c={model:o,type:r,pose:r,x:t,z:e,y:s.y||0,armor:n,maxShield:a,shield:a,maxHp:l,hp:l,scale:s.scale||1,role:s.role||(s.duel?"cover":"normal"),boss:!!s.boss,gold:!!s.gold,fanCount:s.fanCount||1,ttl:s.ttl??-1,bossJumpCd:3.5+Math.random()*2,expoKind:s.expoKind||"",expoPts:s.expoPts||0,alive:!0,deadT:0,strafe:!!s.strafe,minX:s.minX??t-8,maxX:s.maxX??t+8,vx:0,vz:0,dir:Math.random()<.5?-1:1,speed:s.speed||4,changeT:0,stopT:0,crouch:0,crouchT:0,shoot:!!s.shoot,fireT:.9+Math.random()*1.4,hitFlash:0,hitFlashColor:16777215,hitKick:0,headKick:0,hitTwist:0,respawnT:s.respawnT??3,jumpV:0,spot:s.spot??-1,home:[t,e,s.y||0],opts:{...s,pose:r},phase:Math.random()*6,kbVx:0,kbVz:0,staggerT:0,_popFx:!1,duel:!!s.duel,coverX:t,duelState:"cover",duelT:s.duelT??.4+Math.random()*.8,peekDir:Math.random()<.5?-1:1,burstLeft:0,noLosT:0,losCd:.1+Math.random()*.2,hasLos:!0,pursuing:!1,stuckT:0,bypassDir:Math.random()<.5?-1:1};return o.shieldRingMat.color.setHex(Un[n].color),o.g.position.set(t,c.y,e),this.scene.add(o.g),this._barUpdate(c),this.list.push(c),c}setMode(t){if(this.clear(),this.mode=t,this.wave=0,this.waveTimer=0,this.prep=!1,this.stageTimeLeft=0,this.expoElapsed=0,this.expoGoldCd=32,this.expoFever=!1,this._expoSeq=0,t==="free")this.spawn(-6,-15,1,{respawnT:2,pose:"stand"}),this.spawn(8,-30,2,{respawnT:2,pose:"cheer"}),this.spawn(-14,-50,3,{respawnT:2,pose:"sassy"}),this.spawn(0,-25,3,{strafe:!0,minX:-14,maxX:14,speed:4,respawnT:2,pose:"run"}),this.spawn(0,-40,4,{strafe:!0,minX:-18,maxX:18,speed:5.5,respawnT:2,pose:"squat"});else if(t==="track")this.spawn(-6,-22,3,{strafe:!0,minX:-14,maxX:14,speed:5,respawnT:.8,pose:"run"}),this.spawn(6,-30,4,{strafe:!0,minX:-18,maxX:18,speed:6,respawnT:.8,pose:"squat"});else if(t==="flick")for(let e=0;e<4;e++)this._spawnFlick(Jn[e%Jn.length]);else t==="wave"?(this.prep=!0,this.world.setStageCovers(!1)):t==="expo100"?(this._spawnExpoTarget("normal",-16),this._spawnExpoTarget("normal",-22),this._spawnExpoTarget("normal",-28)):t==="duel"&&this._nextDuel()}startCampaign(){this.mode!=="wave"||!this.prep||(this.prep=!1,this._nextStage())}_nextStage(){this.wave++;let t;if(this.wave<=kh.length)t=kh[this.wave-1],this.stageTimeLeft=this.wave===5?75:this.wave===10?90:this.wave<=4?60:70;else{let e=Math.min(12,7+Math.floor((this.wave-10)/2)),n=this.wave%5===0,s=[];n&&s.push({role:"boss",x:0,z:-32,armor:4,shield:340+(this.wave-10)*30,hp:500+(this.wave-10)*40,scale:1.65,fanCount:5,label:`\u65E0\u5C3D\u5976\u5A03\u738B Lv.${this.wave}`,pose:"cheer"});let r=this.wave%2===0?Math.min(4,Math.floor(e/3)):0;for(let a=0;a<r;a++)s.push({role:"cover",spot:a,armor:4,pose:Jn[(this.wave+a)%5]});let o=e-r;for(let a=0;a<o;a++){let l=o>1?-19+38/(o-1)*a:0,c=a%2===0?"rush":"normal";s.push({role:c,x:l,z:-24-a%3*7,armor:4,pose:c==="rush"?"run":Jn[a%5]})}t={name:`\u65E0\u5C3D\u51B2\u699C \xB7 \u7B2C ${this.wave} \u5173`,covers:r>0,isBoss:n,spawns:s},this.stageTimeLeft=45}this.world.setStageCovers(!!t.covers);for(let e=0;e<t.spawns.length;e++){let n=t.spawns[e];if(n.role==="cover"){let[s,r]=this.duelSpots[(n.spot??0)%5];this.spawn(s,r,n.armor,{duel:!0,role:"cover",speed:4.8+Math.min(2,this.wave*.25),shoot:!0,respawnT:-1,duelT:.35+e%4*.35+Math.random()*.35,pose:n.pose||"sassy"})}else if(n.role==="boss")se.bossSpawn(),this._tmpPos.set(n.x,0,n.z),this.world.collide(this._tmpPos,.85,2.5),this.spawn(this._tmpPos.x,this._tmpPos.z,n.armor,{role:"boss",boss:!0,shield:n.shield,hp:n.hp,scale:n.scale,fanCount:n.fanCount,label:n.label,strafe:!0,minX:-16,maxX:16,speed:3.6+Math.min(1.5,this.wave*.1),shoot:!0,respawnT:-1,pose:n.pose||"cheer"});else{this._tmpPos.set(n.x,0,n.z),this.world.collide(this._tmpPos,.55,1.7);let s=this._tmpPos.x,r=this._tmpPos.z,o=n.role==="rush";this.spawn(s,r,n.armor,{role:n.role,strafe:!o,minX:Math.max(-19.5,s-8),maxX:Math.min(19.5,s+8),speed:(o?5.6:3.4)+Math.min(2.4,this.wave*.2),shoot:!0,respawnT:-1,pose:n.pose||(o?"run":"stand")})}}this.onWave&&this.onWave(this.wave,t.spawns.length,{name:t.name,isBoss:!!t.isBoss,endless:this.wave>10})}_spawnExpoTarget(t,e=null){let n=t==="fast"?"run":t==="gold"?"cheer":Jn[Math.floor(Math.random()*5)];if(t==="gold"){let o=(Math.random()-.5)*26,a=-18-Math.random()*14;return this.spawn(o,a,5,{shield:40,hp:60,strafe:!0,minX:-20,maxX:20,speed:5.2,shoot:!1,respawnT:-1,pose:n,gold:!0,label:"\u91D1\u8FD0\u5976\u5A03 +600",ttl:8,expoKind:"gold",expoPts:600})}if(t==="far"){let o=(Math.random()-.5)*40,a=e??-44-Math.random()*14;return this.spawn(o,a,0,{hp:80,strafe:!0,minX:-26,maxX:26,speed:2.4+Math.random()*.9,shoot:!1,respawnT:-1,pose:n,label:"\u8FDC\u9776 +350",expoKind:"far",expoPts:350})}if(t==="fast"){let o=(Math.random()-.5)*32,a=e??-20-Math.random()*15;return this.spawn(o,a,2,{shield:60,hp:70,strafe:!0,minX:-24,maxX:24,speed:6.2+Math.random()*1.4,shoot:!1,respawnT:-1,pose:n,label:"\u75BE\u901F\u9776 +300",expoKind:"fast",expoPts:300})}let s=(Math.random()-.5)*28,r=e??-15-Math.random()*15;return this.spawn(s,r,1,{hp:70,strafe:!0,minX:-20,maxX:20,speed:3.6+Math.random()*1.1,shoot:!1,respawnT:-1,pose:n,expoKind:"normal",expoPts:200})}_nextDuel(){this.wave++;let t=$n(),e=Math.min(this.duelSpots.length,t.duelCap,t.duelBase+this.wave),n=Math.min(4,1+t.armorBonus+Math.floor((this.wave-1)/2));for(let s=0;s<e;s++){let[r,o]=this.duelSpots[s];this.spawn(r,o,Math.min(4,n+(s%3===0?1:0)),{duel:!0,speed:(4.8+this.wave*.35)*t.speedMul,shoot:!0,respawnT:-1,duelT:.35+s%4*.35+Math.random()*.4,pose:Jn[(this.wave+s)%Jn.length]})}this.onWave&&this.onWave(this.wave,e)}_spawnFlick(t){let e=new Set;for(let r of this.list)r.spot>=0&&e.add(r.spot);for(let r of this.queue)r.spot>=0&&e.add(r.spot);let n;do n=Math.floor(Math.random()*this.flickSpots.length);while(e.has(n));let s=this.flickSpots[n];this.spawn(s[0],s[1],Math.random()<.5?1:2,{y:s[2],spot:n,respawnT:-1,pose:t})}_barUpdate(t){let e=t.model,n=t.maxShield>0?t.shield/t.maxShield:0;e.shBar.visible=t.maxShield>0&&t.shield>0,e.shBar.scale.x=Math.max(.001,n),e.shBar.position.x=-.46*(1-n),e.shBar.material.color.setHex(Un[t.armor].color);let s=t.hp/(t.maxHp||100);e.hpBar.scale.x=Math.max(.001,s),e.hpBar.position.x=-.46*(1-s),e.shieldRing.visible=t.shield>0}knockback(t,e,n,s=10,r=4){let o=t.boss?.35:1,a=Math.hypot(e,n)||1;t.kbVx=e/a*s*o,t.kbVz=n/a*s*o,t.jumpV=Math.max(t.jumpV,r*o),t.staggerT=.35*o}raycast(t,e,n){let s=null,r=(o,a,l)=>{o>=0&&(!s||o<s.dist)&&(s={enemy:a,part:l,dist:o})};for(let o of this.list){if(!o.alive)continue;let a=o.scale||1,l=(1-o.crouch*.28)*a,c=o.x,h=o.y,u=o.z;r(sg(t,e,this._v.set(c,h+1.58*l,u),.23*a,n),o,"head"),r(zh(t,e,{x:c-.38*a,y:h+.56*l,z:u-.34*a},{x:c+.38*a,y:h+1.4*l,z:u+.38*a},n),o,"body"),r(zh(t,e,{x:c-.28*a,y:h,z:u-.22*a},{x:c+.28*a,y:h+.56*l,z:u+.22*a},n),o,"legs")}return s}damage(t,e,n){if(!t.alive)return null;e==="legs"&&(n*=.9);let s=t.shield>0,r=n,o=!1;if(t.shield>0){let l=Math.min(t.shield,r);t.shield-=l,r-=l,t.shield<=0&&(o=!0)}if(r>0&&(t.hp-=r),t.hitKick=1,t.hitTwist=(Math.random()<.5?-1:1)*(e==="head"?1.25:.9),e==="head"&&(t.headKick=1),o){t.boss||(t.staggerT=Math.max(t.staggerT,.24));let l=Un[t.armor].color||8246268,c=new N(t.x,t.y+1.15*(t.scale||1),t.z);this.fx.shockwave(c,l,2.3,.38),this.fx.shockwave(c,16777215,1.5,.26)}let a=!1;if(t.hp<=0){t.hp=0,a=!0,t.alive=!1,t.deadT=0,t.jumpV=Math.max(t.jumpV,t.boss?2:3.4),t._popFx=!0;let l=t.gold?16765498:t.boss?16726832:Un[t.armor].color||16240982;this.fx.elimBurst(new N(t.x,t.y+.9*(t.scale||1),t.z),l),t.gold&&se.goldKill()}return t.hitFlashColor=o?16777215:s?Un[t.armor].color||8246268:16726064,t.hitFlash=o?.2:.14,this._barUpdate(t),{dealt:n,shieldBroken:o,killed:a,wasShielded:s}}update(t,e){let n=e.pos,s=this.world.activeBounds||this.world.bounds;if(this.mode==="expo100"){this.expoElapsed+=t,!this.expoFever&&this.expoElapsed>=75&&(this.expoFever=!0,se.fever(),this._spawnExpoTarget("gold"),this.expoGoldCd=10,this.onFever&&this.onFever());let o=this.expoElapsed<30?3:this.expoElapsed<75?4:5;if(this.list.filter(l=>!l.gold).length<o)if(this.expoElapsed<30)this._spawnExpoTarget("normal");else{let l=["normal","fast","normal","far","fast"];this._spawnExpoTarget(l[this._expoSeq++%l.length])}this.expoElapsed>=30&&(this.expoGoldCd-=t,this.expoGoldCd<=0&&(this.list.some(c=>c.gold&&c.alive)||this._spawnExpoTarget("gold"),this.expoGoldCd=this.expoFever?10:13))}if(this.mode==="wave"&&!this.prep&&this.wave>0&&this.stageTimeLeft>0&&this.list.some(o=>o.alive)&&(this.stageTimeLeft=Math.max(0,this.stageTimeLeft-t),this.stageTimeLeft<=0&&this.onStageTimeout)){this.onStageTimeout(this.wave);return}let r=this.mode==="duel"?$n():null;for(let o=this.list.length-1;o>=0;o--){let a=this.list[o],l=a.model;if(Math.abs(a.kbVx)>.05||Math.abs(a.kbVz)>.05){a.x=Math.max(s.minX+1,Math.min(s.maxX-1,a.x+a.kbVx*t)),a.z=Math.max(s.minZ+1,Math.min(s.maxZ-1,a.z+a.kbVz*t));let c=Math.pow(.03,t);a.kbVx*=c,a.kbVz*=c}if((a.jumpV!==0||a.y>a.home[2])&&(a.jumpV-=18*t,a.y+=a.jumpV*t,a.y<=a.home[2]&&(a.y=a.home[2],a.jumpV=0)),a.alive){if(a.ttl>0&&(a.ttl-=t,a.ttl<=0&&(a.alive=!1,a.deadT=.72,a.respawnT=-1,this.fx.burst(new N(a.x,a.y+1,a.z),16765498,12,4,1.1,.4))),this.mode==="wave"&&e.alive){let x=n.x-a.x,m=n.z-a.z,d=Math.hypot(x,m)||1;if(a.losCd-=t,a.losCd<=0){a.losCd=.25;let b=a.scale||1,_=new N(a.x,a.y+1.25*b,a.z),v=new N(n.x,n.y+e.eye*.75,n.z).sub(_),U=v.length();a.hasLos=U<=1||this.world.raycast(_,v.divideScalar(U),U)>=U-.6,a.noLosT=a.hasLos?Math.max(0,a.noLosT-.5):a.noLosT+.25}a.role!=="rush"&&(!a.pursuing&&(d>32||a.noLosT>(a.duel?5.5:3.5))?(a.pursuing=!0,a.stuckT=0):a.pursuing&&d<18&&a.hasLos&&a.noLosT<=.2&&(a.pursuing=!1,a.coverX=a.x,a.strafe&&(a.minX=Math.max(s.minX+1.2,a.x-8),a.maxX=Math.min(s.maxX-1.2,a.x+8))))}if(a.role==="rush"||a.pursuing){let x=n.x-a.x,m=n.z-a.z,d=Math.hypot(x,m)||1,b=-m/d,_=x/d,v,U;if(a.stuckT>.15)v=x/d*.22+b*a.bypassDir*.98,U=m/d*.22+_*a.bypassDir*.98;else{a.changeT-=t,a.changeT<=0&&(a.changeT=.8+Math.random()*.7,a.dir*=-1);let G=a.pursuing&&!a.hasLos?.92:d>9.5?.78:d<5.5?-.35:.1,j=a.pursuing&&!a.hasLos?.35:.75;v=x/d*G+b*a.dir*j,U=m/d*G+_*a.dir*j}let T=Math.hypot(v,U)||1,R=a.speed*(a.pursuing&&a.role!=="rush"?1.15:1);a.vx=v/T*R;let I=U/T*R;a.vz=I;let S=a.x,M=a.z;a.x+=a.vx*t,a.z+=I*t,this._tmpPos.set(a.x,a.y,a.z);let A=this.world.collide(this._tmpPos,a.boss?.78:.46,1.7*(a.scale||1));a.x=this._tmpPos.x,a.z=this._tmpPos.z;let k=Math.hypot(a.x-S,a.z-M),B=R*t;A||k<B*.4?(a.stuckT+=t,(a.stuckT>1.6||a.stuckT>.45&&k<B*.35)&&(a.bypassDir*=-1,a.stuckT=.2)):a.stuckT=Math.max(0,a.stuckT-t*2.5),a.boss&&(a.bossJumpCd-=t,a.bossJumpCd<=0&&a.jumpV===0&&(a.jumpV=7.2,a.bossJumpCd=4+Math.random()*2),l.bossRing&&(l.bossRing.rotation.z+=t*1.8)),a.shoot&&e.alive&&(a.fireT-=t,a.fireT<=0&&(!a.pursuing||a.hasLos||d<12?(a.fireT=a.boss?1.65:Math.max(.65,1.85-this.wave*.08)*(.75+Math.random()*.5),this._fire(a,e)):a.fireT=.35))}else if(a.duel){a.vz=0;let x=r?r.coverTimeMul:1,m=r?r.burstCount:3,d=r?r.burstInterval:.22;a.duelT-=t;let b=a.coverX;if(a.duelState==="cover")b=a.coverX,a.duelT<=0&&(a.duelState="peek",a.duelT=Math.max(.45,.75*x),a.peekDir=Math.random()<.5?-1:1);else if(a.duelState==="peek")b=a.coverX+a.peekDir*2.5,a.duelT<=0&&(a.duelState="burst",a.burstLeft=m,a.duelT=Math.max(.85,m*d+.32),a.fireT=.08);else if(a.duelState==="burst"){if(b=a.coverX+a.peekDir*2.6,a.fireT-=t,a.fireT<=0&&a.burstLeft>0&&e.alive){let v=new N(a.x,a.y+1.25,a.z),U=new N(n.x,n.y+e.eye*.75,n.z).sub(v),T=U.length();T>1&&this.world.raycast(v,U.clone().divideScalar(T),T)>=T-.5&&this._fire(a,e),a.burstLeft--,a.fireT=d}a.duelT<=0&&(a.duelState="cover",a.duelT=(.9+Math.random()*.6)*x)}let _=b-a.x;a.vx=Math.abs(_)>.08?Math.sign(_)*Math.min(a.speed,Math.abs(_)*8):0,a.x+=a.vx*t,this._tmpPos.set(a.x,a.y,a.z),this.world.collide(this._tmpPos,.42,1.7),a.x=this._tmpPos.x,a.z=this._tmpPos.z}else{if(a.vz=0,a.strafe){a.changeT-=t,a.stopT>0?(a.stopT-=t,a.vx*=.8):(a.changeT<=0&&(a.changeT=this.mode==="expo100"&&a.expoKind==="fast"?.45+Math.random()*.7:.5+Math.random()*1.2,Math.random()<.55&&(a.dir*=-1),Math.random()<.18&&this.mode!=="expo100"&&(a.stopT=.2+Math.random()*.3),(this.mode==="track"||a.expoKind==="fast")&&Math.random()<.22&&(a.crouchT=.45),(this.mode==="track"||a.expoKind==="fast")&&Math.random()<.14&&a.jumpV===0&&(a.jumpV=5.2)),a.vx+=(a.dir*a.speed-a.vx)*Math.min(1,t*7)),a.x+=a.vx*t;let x=Math.max(a.minX,s.minX+.8),m=Math.min(a.maxX,s.maxX-.8);a.x<x?(a.x=x,a.dir=1):a.x>m&&(a.x=m,a.dir=-1)}a.boss&&(a.bossJumpCd-=t,a.bossJumpCd<=0&&a.jumpV===0&&(a.jumpV=7.2,a.bossJumpCd=4+Math.random()*2),l.bossRing&&(l.bossRing.rotation.z+=t*1.8)),a.shoot&&e.alive&&(a.fireT-=t,a.fireT<=0&&(a.boss?a.fireT=1.65:a.fireT=Math.max(.55,2-this.wave*.08)*(.7+Math.random()*.65),this._fire(a,e)))}a.crouchT=Math.max(0,a.crouchT-t),a.crouch+=((a.crouchT>0?1:0)-a.crouch)*Math.min(1,t*12),a.staggerT=Math.max(0,a.staggerT-t),a.hitKick=Math.max(0,a.hitKick-t*6.5),a.headKick=Math.max(0,a.headKick-t*5.5),a.hitTwist*=Math.pow(.001,t);let c=Math.hypot(a.vx,a.kbVx);a.phase+=t*(3.2+c*1.5);let h=a.phase,u=0,f=0,p=0;if(a.pose==="stand")p=Math.sin(h*.8)*.012,f=Math.sin(h*.6)*.025,l.armL.rotation.z=-.22+Math.sin(h*.8)*.04,l.armR.rotation.z=.22-Math.sin(h*.8)*.04;else if(a.pose==="cheer")p=Math.abs(Math.sin(h*1.3))*.05,f=Math.sin(h*1.3)*.06,l.armL.rotation.z=-2.35+Math.sin(h*2.2)*.2,l.armR.rotation.z=2.35-Math.sin(h*2.2)*.2;else if(a.pose==="sassy")f=Math.sin(h*.9)*.06;else if(a.pose==="run"){u=.24;let x=Math.sin(h*1.8)*.72;l.legL.rotation.x=x,l.legR.rotation.x=-x,l.armL.rotation.x=-x*.9,l.armR.rotation.x=x*.9,p=Math.abs(Math.sin(h*1.8))*.04}else if(a.pose==="squat"){let x=.5+.5*Math.sin(h*1.2);p=-.05-x*.07,l.legL.rotation.x=-.25-x*.25,l.legR.rotation.x=-.25-x*.25,l.armL.rotation.z=-1.1-x*.25,l.armR.rotation.z=1.1+x*.25}if(c>.3&&a.pose!=="run"){let x=Math.min(.5,c*.1)*Math.sin(h*1.8);l.legL.rotation.x=x,l.legR.rotation.x=-x}l.bodyRoot.position.y=p,l.bodyRoot.rotation.set(u+(a.staggerT>0?-Math.sin(a.staggerT/.35*Math.PI)*.46:0)-a.hitKick*.28-a.headKick*.38,a.hitTwist*.22,f+a.hitTwist*.1),l.g.position.set(a.x,a.y,a.z);let g=a.scale||1;if(l.g.scale.set(g,g*(1-a.crouch*.28),g),l.g.rotation.y=Math.atan2(n.x-a.x,n.z-a.z),l.bar.quaternion.copy(e.camQuat),l.bar.visible=!0,a.hitFlash>0){a.hitFlash-=t;for(let x of l.hitFlashMats)x.emissive.setHex(a.hitFlashColor||16777215),x.emissiveIntensity=.92}else if(this.threatOn)for(let x of l.hitFlashMats)x.emissive.setHex(16720904),x.emissiveIntensity=1.15;else for(let x of l.hitFlashMats)x.emissive.setHex(l.baseEmissive),x.emissiveIntensity=l.baseEmInt}else{a.deadT+=t,l.g.position.set(a.x,a.y,a.z),l.g.rotation.x=-Math.min(1,a.deadT*5)*Math.PI/2,l.bar.visible=!1,!a._popFx&&a.deadT>.22&&(a._popFx=!0,this.fx.burst(new N(a.x,a.y+.5,a.z),Un[a.armor].color||16240982,14,5.2,1.2,.55)),a.deadT>.55&&l.g.scale.setScalar((a.scale||1)*Math.max(.001,1-(a.deadT-.55)*3.5));let c=this.mode==="expo100"?.78:1;a.deadT>c&&(this.scene.remove(l.g),this.list.splice(o,1),a.respawnT>=0?this.queue.push({t:Math.max(.1,a.respawnT-1),e:a}):this.mode==="flick"&&this._spawnFlick(a.pose))}}for(let o=this.queue.length-1;o>=0;o--){let a=this.queue[o];if(a.t-=t,a.t<=0){this.queue.splice(o,1);let l=a.e,c=l.home;this.spawn(c[0],c[1],l.armor,{...l.opts,y:c[2]})}}for(let o=this.projectiles.length-1;o>=0;o--){let a=this.projectiles[o];a.m.position.addScaledVector(a.v,t),a.life-=t;let l=a.life<=0;if(!l&&e.alive){let c=a.m.position.x-n.x,h=a.m.position.z-n.z,u=a.m.position.y-(n.y+e.eye*.55);c*c+h*h<.45*.45&&Math.abs(u)<.95&&(e.hurt(a.dmg,a.m.position),l=!0)}if(!l){let c=a.m.position;for(let h of this.world.boxes)if(c.x>=h.minX&&c.x<=h.maxX&&c.y>=h.minY&&c.y<=h.maxY&&c.z>=h.minZ&&c.z<=h.maxZ){this.fx.burst(c,16755268,5,3.2,.8,.25),l=!0;break}}!l&&a.m.position.y<0&&(l=!0),l&&(this.scene.remove(a.m),this.projectiles.splice(o,1))}(this.mode==="wave"||this.mode==="duel")&&!this.prep&&this.wave>0&&this.list.length===0&&(this.waveTimer+=t,this.waveTimer>2&&(this.waveTimer=0,this.mode==="duel"?this._nextDuel():this._nextStage()))}_fire(t,e){let n=this.mode==="duel"?$n():null,s=n?n.projSpeed:38+Math.min(10,this.wave*.8),r=n?n.spreadMul:Math.max(.7,1.05-this.wave*.03),o=8+Math.min(10,this.wave)+(n?n.dmgBonus:t.boss?4:0),a=t.scale||1,l=new N(t.x,t.y+1.25*a,t.z),c=e.vel.clone().multiplyScalar(l.distanceTo(e.pos)/s*.6),h=new N(e.pos.x+c.x,e.pos.y+e.eye*.6,e.pos.z+c.z);h.x+=(Math.random()-.5)*1.3*r,h.y+=(Math.random()-.5)*.7*r;let u=h.sub(l).normalize(),f=t.fanCount||1,p=f>1?.11:0,g=(f-1)/2,x=new N(0,1,0);for(let m=0;m<f;m++){let d=new tt(this.projGeo,this.projMat);t.boss&&d.scale.setScalar(1.35);let b=u.clone().applyAxisAngle(x,(m-g)*p);d.position.copy(l),this.scene.add(d),this.projectiles.push({m:d,v:b.multiplyScalar(s),life:3,dmg:o})}se.enemyShoot()}};var Wt={keys:new Set,pressed:new Set,mdx:0,mdy:0,mb:[!1,!1,!1],lastActive:0,wheel:0},Me=Math.PI/180,Oe=(i,t,e)=>Math.max(t,Math.min(e,i)),aa=class{constructor(t,e,n,s){this.world=t,this.enemies=e,this.fx=n,this.gun=s,this.pos=new N,this.vel=new N,this.camQuat=new cn,this.camPos=new N,this.eye=1.65,this.radius=.4,this.ev={},this.device="pad",this.reset()}reset(){let t=this.world.spawn;this.pos.set(t.x,0,t.z),this.vel.set(0,0,0),this.yaw=0,this.pitch=0,this.pendYaw=0,this.pendPitch=0,this.recoilPitchAcc=0,this.recoilYawAcc=0,this.visKickPitch=0,this.visKickYaw=0,this.fovPunch=0,this.camRoll=0,this.landDip=0,this.strafeNorm=0,this.hp=100,this.shield=100,this.shieldRegenCap=100,this.alive=!0,this.sinceHurt=99,this.grounded=!0,this.coyoteT=0,this.jumpBuf=0,this.sliding=!1,this.slideT=0,this.slideDirSign=1,this._slideFxT=0,this.crouching=!1,this.sprinting=!1,this.sprintOff=0,this.eye=1.65,this.attach={mag:0,muzzle:0,stock:0},this.weapon=0,this.lastWeapon=1,this.ammo=Be.map((e,n)=>this.getMag(n)),this.goldReloadT=Be.map(()=>0),this.fireCd=0,this.shotIdx=0,this.sinceShot=9,this.semiBuf=0,this.trigPrev=!1,this.reloading=!1,this.tacticalReload=!1,this.reloadT=0,this.reloadTotal=1,this.swapT=.3,this.ads=0,this.scope=0,this.choke=0,this._chokeReadyPlayed=!1,this.meleeCd=0,this.meleeT=0,this.meleeKind="blade",this.shakeT=0,this.shakeMag=0,this.shakeDur=.22,this.rollKick=0,this.hitstopT=0,this.moveSpeed=0,this.outerHoldT=0,this.nearPickup=null,this.assistTarget=null,this.assistOn=!1,this.slowZone=!1,this.magId=0,this.stats=this.newStats(),this.streak=0,this.lastKillT=-99,this.crouchLatch=!1,this._crouchReleaseWait=!1,this.sprintLatch=!1,this._yawRateDeg=0,this.gun&&(this.gun.setWeapon(0),this.gun.meleeT=0)}newStats(){return{shots:0,hits:0,damage:0,kills:0,oneClips:0,heads:0,padShots:0,kbShots:0,mouseAimPx:0,kbMoveT:0,padActiveT:0,padName:""}}getInputAudit(){let t=this.stats,e=t.kbShots>0||t.mouseAimPx>45||t.kbMoveT>.25,n=t.padShots>0||t.padActiveT>.25;return n&&!e?{status:"pure_pad",code:"P",label:"\u7EAF\u624B\u67C4\u8BA4\u8BC1",short:"\u7EAF\u624B\u67C4",detail:t.padName||"XInput \u6807\u51C6\u624B\u67C4",cls:"pure"}:n&&e?{status:"mixed",code:"M",label:"\u68C0\u6D4B\u5230\u952E\u9F20\u4ECB\u5165",short:"\u952E\u9F20\u4ECB\u5165",detail:"\u5BF9\u5C40\u4E2D\u68C0\u6D4B\u5230\u9F20\u6807/\u952E\u76D8\u64CD\u4F5C\uFF0C\u4E0D\u8BA1\u5165\u7EAF\u624B\u67C4\u699C",cls:"mixed"}:{status:"kb",code:"K",label:"\u952E\u9F20\u6E38\u73A9",short:"\u952E\u9F20",detail:"\u672A\u68C0\u6D4B\u5230\u624B\u67C4\u64CD\u4F5C\uFF0C\u4E0D\u8BA1\u5165\u7EAF\u624B\u67C4\u699C",cls:"kb"}}get def(){return Be[this.weapon]}getMag(t=this.weapon){let e=Be[t];return Cl[e.id]&&Cl[e.id][this.attach.mag]||e.mag}setPresetLoadout(t={mag:0,muzzle:0,stock:0},e=0){this.attach={mag:t.mag||0,muzzle:t.muzzle||0,stock:t.stock||0},this.scope=e||0,this.ammo=Be.map((n,s)=>this.getMag(s)),this.reloading=!1}equipAttachment(t){t&&(t.kind==="fullGold"?(this.attach={mag:4,muzzle:4,stock:4},this.scope=3,this.ammo=Be.map((e,n)=>this.getMag(n)),this.reloading=!1):t.kind==="mag"?(this.attach.mag=t.tier,this.ammo=Be.map((e,n)=>this.getMag(n)),this.reloading=!1):t.kind==="muzzle"?this.attach.muzzle=t.tier:t.kind==="stock"?this.attach.stock=t.tier:t.kind==="scope"&&(this.scope=t.scopeIdx,this.ev.onScope&&this.ev.onScope(Tn[this.scope])),se.pickup(t.tier||1),ut.rumble(.25,.35,70,2),this.ev.onPickup&&this.ev.onPickup(t))}fovFactor(){let t=1+(Tn[this.scope].mul-1)*this.ads,e=this.meleeT>.3?1.05:1,s=1+((this.sliding?1.075:this.moveSpeed>9.5?1.055:this.sprinting?1.03:1)-1)*(1-this.ads*.8);return t*s*e*(1-this.fovPunch)}addShake(t,e=.12){(t>=this.shakeMag||this.shakeT<=.02)&&(this.shakeMag=t,this.shakeDur=e,this.shakeT=e)}hurt(t,e){if(!this.alive)return;this.sinceHurt=0;let n=t;if(this.shield>0){let s=Math.min(this.shield,n);this.shield-=s,n-=s}this.hp-=n,se.hurt(),this.addShake(.022,.16),ut.rumble(.65,.35,125,3),this.ev.onHurt&&this.ev.onHurt(t,e),this.hp<=0&&(this.hp=0,this.alive=!1,this.ev.onDeath&&this.ev.onDeath())}readIntent(){let t={mx:0,my:0,rx:0,ry:0,lookMag:0,rAtOuter:!1,rOuterFactor:0,fire:!1,ads:!1,jump:!1,crouchP:!1,crouchH:!1,reload:!1,swapLast:!1,next:0,melee:!1,sprintBtn:!1,scope:!1,num:-1};this.device=Wt.lastActive>ut.lastActive?"kb":ut.connected?"pad":"kb",ut.connected&&(t.mx+=ut.lx,t.my+=-ut.ly,t.rx=ut.rx,t.ry=ut.ry,t.lookMag=ut.rmag,t.rAtOuter=ut.rAtOuter,t.rOuterFactor=ut.rOuterFactor||0,t.fire=t.fire||ut.down[te.RT],t.ads=t.ads||ut.down[te.LT],t.jump=t.jump||ut.pressed[te.A],t.crouchP=t.crouchP||ut.pressed[te.B],t.crouchH=t.crouchH||ut.down[te.B],t.reload=t.reload||ut.pressed[te.X],t.swapLast=t.swapLast||ut.pressed[te.Y],ut.pressed[te.LB]&&(t.next=-1),ut.pressed[te.RB]&&(t.next=1),t.melee=t.melee||ut.pressed[te.R3],t.sprintBtn=t.sprintBtn||ut.pressed[te.L3],t.scope=t.scope||ut.pressed[te.UP],ut.pressed[te.RIGHT]&&(t.next=1),ut.pressed[te.LEFT]&&(t.next=-1));let e=Wt.keys,n=Wt.pressed,s=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),r=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0);if(s||r){let a=Math.hypot(s,r);t.mx+=s/a,t.my+=r/a}let o=Math.hypot(t.mx,t.my);if(o>1&&(t.mx/=o,t.my/=o),Wt.mdx||Wt.mdy){let a=1+((Tn[this.scope].sensMul??1)-1)*this.ads,l=(this.ads>.5?.048:.07)*a;this.yaw-=Wt.mdx*l*Me,this.pitch-=Wt.mdy*l*Me}t.fire=t.fire||Wt.mb[0],t.ads=t.ads||Wt.mb[2],t.jump=t.jump||n.has("Space"),t.crouchP=t.crouchP||n.has("KeyC")||n.has("ControlLeft"),t.crouchH=t.crouchH||e.has("KeyC"),t.reload=t.reload||n.has("KeyR"),t.swapLast=t.swapLast||n.has("KeyX"),n.has("KeyQ")&&(t.next=-1),n.has("KeyE")&&(t.next=1),t.melee=t.melee||n.has("KeyF"),t.sprintBtn=t.sprintBtn||n.has("ShiftLeft"),t.scope=t.scope||n.has("KeyZ");for(let a=1;a<=5;a++)n.has("Digit"+a)&&(t.num=a-1);return Wt.wheel&&(t.next=Wt.wheel>0?1:-1),t}findAssistTarget(t,e){let n=null,s=1/0,r=this.ads>.5?2.6:1.9;for(let o of this.enemies.list){if(!o.alive)continue;let a=o.scale||1,l=o.y+1.18*(1-o.crouch*.28)*a,c=o.x-t.x,h=l-t.y,u=o.z-t.z,f=Math.hypot(c,h,u);if(f>55||f<.9)continue;let p=Oe(Math.atan2(1.08*a,f)+r*Me,2.2*Me,15.5*Me),g=Math.acos(Oe((c*e.x+h*e.y+u*e.z)/f,-1,1));if(g<p){let x=g/p;if(x<s){let m=new N(c/f,h/f,u/f);if(this.world.raycast(t,m,f)<f-.6)continue;n={e:o,dist:f,angle:g,slowCone:p,normA:x,dx:c,dy:h,dz:u},s=x}}}return n}update(t,e){this.sinceShot+=t,this.sinceHurt+=t,this.meleeCd=Math.max(0,this.meleeCd-t),this.meleeT=Math.max(0,this.meleeT-t),this.shakeT=Math.max(0,this.shakeT-t),this.rollKick*=Math.pow(.0015,t),this.fovPunch*=Math.pow(12e-5,t),this.landDip*=Math.pow(25e-5,t),this.hitstopT=Math.max(0,this.hitstopT-t),this.swapT=Math.max(0,this.swapT-t),this.alive||(e={mx:0,my:0,rx:0,ry:0,lookMag:0,rAtOuter:!1,rOuterFactor:0,fire:!1,ads:!1,jump:!1,crouchP:!1,crouchH:!1,reload:!1,swapLast:!1,next:0,melee:!1,sprintBtn:!1,scope:!1,num:-1});let n=new N(this.pos.x,this.pos.y+this.eye,this.pos.z),s=new N(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));this.nearPickup=this.alive?this.world.findNearPickup(n,s):null,e.swapLast&&this.switchTo(this.lastWeapon),e.next&&this.switchTo((this.weapon+e.next+Be.length)%Be.length),e.num>=0&&this.switchTo(e.num),e.scope&&(this.scope=(this.scope+1)%Tn.length,se.ui(),this.ev.onScope&&this.ev.onScope(Tn[this.scope])),e.reload&&(this.nearPickup?this.equipAttachment(this.nearPickup):this.startReload()),e.melee&&this.meleeCd<=0&&this.melee();let r=e.ads&&this.swapT<=.1;if(this.ads+=((r?1:0)-this.ads)*Math.min(1,t*13*Uh[this.attach.stock]),this.ads<.003&&(this.ads=0),this.weapon===4&&r&&!this.reloading){let v=this.choke;this.choke=Math.min(1,this.choke+t/Be[4].choke),this.choke>=1&&v<1&&!this._chokeReadyPlayed&&(this._chokeReadyPlayed=!0,se.chokeReady(),ut.rumble(.18,.42,45,2))}else this.choke=Math.max(0,this.choke-t*3),this.choke<.7&&(this._chokeReadyPlayed=!1);if(this.enemies.setThreatHighlight(!!(Tn[this.scope].threat&&this.ads>.35&&this.alive)),this.alive){ut.connected&&(this.stats.padName||(this.stats.padName=(ut.id||"").replace(/\s*\(XInput\s+STANDARD\s+GAMEPAD\)/i," \xB7 XInput").replace(/\s*\(STANDARD\s+GAMEPAD.*?\)/i,"").trim().slice(0,34)||"XInput \u6807\u51C6\u624B\u67C4"),(ut.lmag>.15||ut.rmag>.15||ut.down[te.RT]||ut.down[te.LT]||ut.anyPressed)&&(this.stats.padActiveT+=t));let v=Math.hypot(Wt.mdx||0,Wt.mdy||0);v>0&&(this.stats.mouseAimPx+=v);let U=Wt.keys;(U.has("KeyW")||U.has("KeyA")||U.has("KeyS")||U.has("KeyD")||U.has("Space")||U.has("ShiftLeft")||U.has("KeyC")||U.has("KeyR")||U.has("KeyF"))&&(this.stats.kbMoveT+=t)}let o=_s();e.rAtOuter?this.outerHoldT+=t*(.4+.6*e.rOuterFactor):this.outerHoldT=Math.max(0,this.outerHoldT-t*4.5);let a=0,l=0,c=ut.connected&&e.lookMag>0;if(c){let v=e.lookMag,T=wh(v,o.curveType,o.alcCurve)/v,R=(e.rx||0)*T,I=(e.ry||0)*T,S=this.ads,M=1+((Tn[this.scope].sensMul??1)-1)*S,A=o.yaw+(o.adsYaw-o.yaw)*S,k=o.pitch+(o.adsPitch-o.pitch)*S,B=o.extraYaw+(o.adsExtraYaw-o.extraYaw)*S,G=o.extraPitch+(o.adsExtraPitch-o.extraPitch)*S,j=o.rampDelay+(o.adsRampDelay-o.rampDelay)*S,q=o.rampTime+(o.adsRampTime-o.rampTime)*S,nt=0;this.outerHoldT>j&&(nt=q>0?Oe((this.outerHoldT-j)/q,0,1):1,nt*=e.rAtOuter?.35+.65*e.rOuterFactor:.65);let Y=(e.rx||0)/v,ht=(e.ry||0)/v;a=(-R*A-Y*B*nt)*M,l=(-I*k-ht*G*nt)*(rt.invertY?-1:1)*M}if(l<-2&&this.recoilPitchAcc>0&&(this.recoilPitchAcc=Math.max(0,this.recoilPitchAcc+l*Me*t)),this.assistOn=ut.connected&&this.device==="pad"&&rt.assist!=="off"&&this.alive,this.assistTarget=null,this.slowZone=!1,this.assistOn){let v=this.findAssistTarget(n,s);if(this.assistTarget=v,v){let U=v.dist>32?Oe(1-(v.dist-32)/24,.25,1):1,T=(rt.assist==="console"?.62:.42)*U,R=1-Oe(v.normA,0,1),I=(rt.assist==="console"?.44:.34)*U,S=1-I*Math.min(1,R*1.65),M=c&&(rt.invertY?e.ry>.12:e.ry<-.12),A=M?1-I*.45*Math.min(1,R*1.4):S;if(c&&(a*=S,l*=A,this.slowZone=!0),ut.lmag>.14||c){let k=v.e,B=(k.vx||0)-this.vel.x,G=(k.vz||0)-this.vel.z,j=(k.jumpV||0)-this.vel.y,q=Math.cos(this.yaw),nt=-Math.sin(this.yaw),ht=-(B*q+G*nt)/v.dist,gt=j/v.dist,vt=ut.lmag>.14?1:.72;this.pendYaw+=ht*T*vt*t,M||(this.pendPitch+=gt*T*.28*vt*t);let $t=Math.atan2(-v.dx,-v.dz)-this.yaw;for(;$t>Math.PI;)$t-=Math.PI*2;for(;$t<-Math.PI;)$t+=Math.PI*2;Math.abs($t)<v.slowCone&&(this.pendYaw+=$t*T*1.15*vt*t)}}}this.yaw+=a*Me*t,this.pitch+=l*Me*t,this._yawRateDeg=Math.abs(a),this.updateMovement(t,e),this.updateWeapon(t,e);let h=Math.min(1,t*28);if(this.yaw+=this.pendYaw*h,this.pendYaw-=this.pendYaw*h,this.pitch+=this.pendPitch*h,this.pendPitch-=this.pendPitch*h,this.sinceShot>.11&&(Math.abs(this.recoilPitchAcc)>2e-4||Math.abs(this.recoilYawAcc)>2e-4)){let v=this.def.auto?6.5:10.5,U=Math.min(1,t*v),T=this.recoilPitchAcc*U,R=this.recoilYawAcc*U;this.pitch-=T,this.yaw-=R,this.recoilPitchAcc-=T,this.recoilYawAcc-=R}this.visKickPitch*=Math.pow(38e-5,t),this.visKickYaw*=Math.pow(65e-5,t),this.pitch=Oe(this.pitch,-85*Me,85*Me),this.alive&&this.sinceHurt>5&&this.shield<this.shieldRegenCap&&(this.shield=Math.min(this.shieldRegenCap,this.shield+12*t));let u=Math.cos(this.yaw),f=-Math.sin(this.yaw),p=this.vel.x*u+this.vel.z*f;this.strafeNorm=Oe(p/6,-1,1);let g=this.sliding?this.slideDirSign*7.2*Me*(1-this.ads*.55):-this.strafeNorm*1.8*Me*(1-this.ads*.65);this.camRoll+=(g-this.camRoll)*Math.min(1,t*11),this.camPos.set(this.pos.x,this.pos.y+this.eye-this.landDip,this.pos.z);let x=this.shakeT>0?this.shakeMag*(this.shakeT/Math.max(.05,this.shakeDur)):0,m=x?(Math.random()-.5)*x:0,d=x?(Math.random()-.5)*x:0,b=Oe(this.pitch+this.visKickPitch+m,-85*Me,85*Me),_=this.yaw+this.visKickYaw+d;this.camQuat.setFromEuler(new hn(b,_,this.camRoll+this.rollKick,"YXZ"))}switchTo(t){t===this.weapon||t<0||t>=Be.length||(this.lastWeapon=this.weapon,this.weapon=t,this.reloading=!1,this.tacticalReload=!1,this.swapT=.35*Lh[this.attach.stock],this.fireCd=Math.max(0,this.fireCd),this.shotIdx=0,this.choke=0,this._chokeReadyPlayed=!1,this.recoilPitchAcc=0,this.recoilYawAcc=0,this.gun.setWeapon(t),se.swap(),this.ev.onSwitch&&this.ev.onSwitch(Be[t]))}startReload(){let t=this.def,e=this.ammo[this.weapon],n=this.getMag();if(this.reloading||e>=n||this.swapT>0||!this.alive)return;let s=e>0,r=Math.max(.55,t.reload-(s?.6:0));this.tacticalReload=s,this.reloading=!0,this.reloadT=0,this.reloadTotal=Math.max(.55,r*Dh[this.attach.stock]),se.reload(s)}melee(){this.meleeCd=.7,this.meleeT=.5,this.meleeKind=this.grounded?rt.meleeStyle||"blade":"kick";let t=-Math.sin(this.yaw),e=-Math.cos(this.yaw),n=null,s=4.4;for(let f of this.enemies.list){if(!f.alive)continue;let p=f.x-this.pos.x,g=f.z-this.pos.z,x=Math.hypot(p,g);x<s&&(p*t+g*e)/(x||1)>.62&&(s=x,n=f)}let r=t,o=e;if(n){let f=n.x-this.pos.x,p=n.z-this.pos.z,g=Math.hypot(f,p)||1;r=f/g,o=p/g;let x=g>1.8?11.5:4.2;this.vel.x=r*x,this.vel.z=o*x}else this.vel.x+=t*7.5,this.vel.z+=e*7.5;this.rollKick=(Math.random()<.5?-1:1)*.05;let a=this.meleeKind==="blade"?16742938:this.meleeKind==="neon"?3718648:16751164,l=this.camPos.clone().add(new N(0,0,-1.35).applyQuaternion(this.camQuat));this.fx.slashArc(l,this.camQuat,a);let c=null,h=3.6;for(let f of this.enemies.list){if(!f.alive)continue;let p=f.x-this.pos.x,g=f.z-this.pos.z,x=Math.hypot(p,g);x<h&&(p*r+g*o)/(x||1)>.55&&(h=x,c=f)}let u=!1;if(c){u=!0;let f=new N(c.x,c.y+1.25,c.z);this.registerHit(c,"body",30,f,!1,!0),this.enemies.knockback(c,r,o,10.5,4.2),this.fx.shockwave(f,a,1.9,.38),this.fx.burst(f,a,20,6.5,1.35,.55),this.fx.burst(f,16777215,10,4.8,1.1,.45),this.addShake(.045,.22),this.rollKick=(Math.random()<.5?-1:1)*.09,this.hitstopT=.038,se.meleeHit(this.meleeKind),ut.rumble(1,.9,190,4)}else se.meleeSwing(this.meleeKind),ut.rumble(.22,.45,90,2);this.gun&&this.gun.triggerMelee(this.meleeKind,u),this.ev.onMelee&&this.ev.onMelee({kind:this.meleeKind,hit:u,color:a})}updateMovement(t,e){let n=this.world,s=this.grounded,r=this.crouching,o=this.vel.y,a=Math.hypot(this.vel.x,this.vel.z),l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),f=l*e.my+h*e.mx,p=c*e.my+u*e.mx,g=Math.min(1,Math.hypot(f,p));if(g>0){let T=Math.hypot(f,p);f/=T,p/=T}e.jump?this.jumpBuf=.11:this.jumpBuf=Math.max(0,this.jumpBuf-t),this.grounded?this.coyoteT=.11:this.coyoteT=Math.max(0,this.coyoteT-t),e.sprintBtn&&(this.sprintLatch=!this.sprintLatch),g<.2&&(this.sprintLatch=!1);let x=(rt.autoSprint?g>.85:this.sprintLatch)&&e.my>.3;if((e.fire||this.ads>.4)&&(this.sprintOff=.35),this.sprintOff=Math.max(0,this.sprintOff-t),this.sprinting=x&&this.sprintOff<=0&&!this.reloading&&!this.sliding&&this.alive,e.crouchP&&this.alive)if(this.grounded&&a>5.2&&!this.sliding&&(this.sprinting||this.moveSpeed>5.8)){this.sliding=!0,this.slideT=0,this._slideFxT=0,this.slideDirSign=e.mx<-.15?1:(e.mx>.15,-1);let T=Math.max(a*1.12,10.2),R=T/(a||1);this.vel.x*=R,this.vel.z*=R,se.slide(),ut.rumble(.24,.35,220,2)}else this.sliding&&this.slideT>.22?this.sliding=!1:!this.sliding&&rt.crouchMode!=="hold"&&(this.crouchLatch=!this.crouchLatch);if(e.crouchH||(this._crouchReleaseWait=!1),this.crouching=(rt.crouchMode==="hold"?e.crouchH&&!this._crouchReleaseWait:this.crouchLatch)&&!this.sliding,this.crouching!==r&&this.grounded&&!this.sliding&&se.crouch(this.crouching),this.sliding){this.slideT+=t,this._slideFxT-=t;let T=Math.hypot(this.vel.x,this.vel.z);if(T>.1){let R=this.vel.x/T,I=this.vel.z/T,S=n.groundAt(this.pos.x,this.pos.z,this.pos.y+.5),M=n.groundAt(this.pos.x+R*.8,this.pos.z+I*.8,this.pos.y+.5),A=(S-M)/.8,k=Oe(T+(A>.05?A*38*t:-3.1*t),0,22);R+=h*e.mx*t*1.75,I+=u*e.mx*t*1.75;let B=Math.hypot(R,I)||1;this.vel.x=R/B*k,this.vel.z=I/B*k}this.grounded&&this._slideFxT<=0&&T>4.5&&(this._slideFxT=.07,this.fx.burst(new N(this.pos.x,this.pos.y+.08,this.pos.z),14208962,2,1.8,.8,.25)),Math.hypot(this.vel.x,this.vel.z)<3.2&&(this.sliding=!1)}let m=this.sprinting?7.6:this.crouching?3.1:5.4;if(this.ads>.3&&(m*=.72),!this.sliding){let T=f*m*g,R=p*m*g,I=T-this.vel.x,S=R-this.vel.z,M=Math.hypot(I,S);if(this.grounded){if(M>0){let k=Math.min(M,45*t)/M;I*=k,S*=k}this.vel.x+=I,this.vel.z+=S}else if(g>.05){let A=Math.hypot(this.vel.x,this.vel.z),k=16.5;if(M>0){let j=Math.min(M,k*t)/M;I*=j,S*=j}this.vel.x+=I,this.vel.z+=S;let B=Math.hypot(this.vel.x,this.vel.z),G=Math.max(A,m);B>G&&(this.vel.x*=G/B,this.vel.z*=G/B)}}this.jumpBuf>0&&this.coyoteT>0&&this.alive&&(this.crouching&&!this.sliding?(this.crouchLatch=!1,this.crouching=!1,this.jumpBuf=0,rt.crouchMode==="hold"&&(this._crouchReleaseWait=!0)):(this.vel.y=7.45,this.grounded=!1,this.coyoteT=0,this.jumpBuf=0,this.sliding&&(this.sliding=!1,this.vel.x*=1.14,this.vel.z*=1.14),se.jump())),this.vel.y-=18*t;let d=this.pos.y;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t;let b=this.pos.x,_=this.pos.z;if(n.collide(this.pos,this.radius,this.eye+.1)){let T=this.pos.x-b,R=this.pos.z-_,I=Math.hypot(T,R);if(I>1e-6){let S=T/I,M=R/I,A=this.vel.x*S+this.vel.z*M;A<0&&(this.vel.x-=S*A,this.vel.z-=M*A)}}for(let T of this.enemies.list){if(!T.alive||Math.abs(this.pos.y-T.y)>1.7)continue;let R=this.pos.x-T.x,I=this.pos.z-T.z,S=Math.hypot(R,I),M=.85;if(S<M){let A=S>1e-4?R/S:0,k=S>1e-4?I/S:1;this.pos.x=T.x+A*M,this.pos.z=T.z+k*M;let B=this.vel.x*A+this.vel.z*k;B<0&&(this.vel.x-=A*B,this.vel.z-=k*B)}}this.pos.y+=this.vel.y*t;let v=n.groundAt(this.pos.x,this.pos.z,d);if(this.vel.y<=0&&this.pos.y<=v+(s?.55:0)){if(this.pos.y=v,this.vel.y=0,this.grounded=!0,!s&&o<-2.2){let T=Oe(Math.abs(o)/11,.4,1.35);this.landDip=Math.min(.18,T*.13),se.land(T),ut.rumble(.32*T,.12*T,85,2)}}else this.grounded=!1;if(this.alive&&this.pos.y<=.65&&this.vel.y<=1.5){for(let T of n.pads)if(T.cd<=0&&Math.hypot(this.pos.x-T.x,this.pos.z-T.z)<T.r){T.cd=.55;let R,I,S,M;a>1?(R=this.vel.x/a,I=this.vel.z/a,S=this.sliding?Math.max(T.boost*1.3,a*1.25):Math.max(T.boost,a*1.15),M=this.sliding?T.up*.8:T.up):g>.15?(R=f,I=p,S=T.boost,M=T.up):(R=l,I=c,S=4,M=T.up+1.5),this.vel.set(R*S,M,I*S),this.grounded=!1,this.sliding=!1,this.coyoteT=0,se.pad(),ut.rumble(.8,.5,190,3);break}}this.pos.y<-20&&(this.pos.set(0,0,0),this.vel.set(0,0,0));let U=this.sliding||this.crouching?1.05:1.65;this.eye+=(U-this.eye)*Math.min(1,t*18),this.moveSpeed=Math.hypot(this.vel.x,this.vel.z)}updateWeapon(t,e){let n=this.def,s=!1;if(this.reloading&&(this.reloadT+=t,this.reloadT>=this.reloadTotal&&(this.reloading=!1,this.tacticalReload=!1,this.ammo[this.weapon]=this.getMag(),this.magId++,this.fireCd=Math.max(0,this.fireCd),s=!0)),this.attach.mag>=4)for(let h=0;h<Be.length;h++){if(h===this.weapon){this.goldReloadT[h]=0;continue}this.ammo[h]<this.getMag(h)?(this.goldReloadT[h]+=t,this.goldReloadT[h]>=2.4&&(this.ammo[h]=this.getMag(h),this.goldReloadT[h]=0)):this.goldReloadT[h]=0}let r=e.fire&&this.alive;r&&!this.trigPrev&&(this.semiBuf=.16),this.semiBuf=Math.max(0,this.semiBuf-t),this.trigPrev=r;let o=!this.reloading&&this.swapT<=0&&this.alive,a=n.auto?r:this.semiBuf>0;o&&a&&!s?this.fireCd=Math.max(this.fireCd-t,-t):this.fireCd=Math.max(0,this.fireCd-t),this.sinceShot>.32&&(this.shotIdx=0);let l=60/n.rpm,c=0;for(;!this.reloading&&this.swapT<=0&&this.alive&&this.fireCd<=0&&c++<6&&(n.auto?r:this.semiBuf>0);){if(this.ammo[this.weapon]<=0){this._emptyPlayed||(se.empty(),this._emptyPlayed=!0),this.semiBuf=0,this.startReload();break}this._emptyPlayed=!1,this.shoot(n),this.fireCd+=l,n.auto||(this.semiBuf=0)}r||(this._emptyPlayed=!1)}shoot(t){this.ammo[this.weapon]--,this.sinceShot=0,this.stats.shots++,Wt.mb[0]&&!ut.down[te.RT]?this.stats.kbShots++:ut.connected&&(ut.down[te.RT]||this.device==="pad")?this.stats.padShots++:this.stats.kbShots++;let e=new N(0,0,-1).applyQuaternion(this.camQuat),n=new N(1,0,0).applyQuaternion(this.camQuat),s=new N(0,1,0).applyQuaternion(this.camQuat),r=this.camPos,o=1+Math.min(1.2,this.moveSpeed/7)*(this.grounded?.5:1.2),a=Ih[this.attach.muzzle],l=(this.ads>.5?t.adsSpread*(1+this.moveSpeed*.02):t.hipSpread*o*a)*Me;t.id==="g9"&&(l*=1-.92*this.choke);let c=!1,h=r.clone().addScaledVector(e,.7).addScaledVector(n,.15*(1-this.ads)).addScaledVector(s,-.12*(1-this.ads));if(this.fx.shell){let I=r.clone().addScaledVector(e,.42).addScaledVector(n,.17*(1-this.ads*.38)).addScaledVector(s,-.09*(1-this.ads*.35));this.fx.shell(I,n,s,e,t.kind)}let u=t.id==="g9"&&this.choke>=.95?16770155:16769184;for(let I=0;I<t.pellets;I++){let S=0,M=0;if(t.pellets>1){if(I>0){let Y=(I-1)*Math.PI/4+(Math.random()-.5)*.3,ht=l*(.65+Math.random()*.35);S=Math.cos(Y)*ht,M=Math.sin(Y)*ht}}else{let Y=Math.random()*Math.PI*2,ht=l*Math.sqrt(Math.random());S=Math.cos(Y)*ht,M=Math.sin(Y)*ht}let A=e.clone().addScaledVector(n,Math.tan(S)).addScaledVector(s,Math.tan(M)).normalize(),k=this.world.raycast(r,A,t.range),B=this.world.rayStartSign(r,A,k),G=this.world.rayPickups(r,A,k),j=this.enemies.raycast(r,A,k),q=this.world.rayFlips(r,A,k),nt=k;if(B&&(!j||B.dist<j.dist)&&(!G||B.dist<G.dist))nt=B.dist,this.world.triggerStartSign(),se.startGong(),this.fx.burst(B.point,16747069,16,6,1.3,.6),c=!0,this.ev.onStartCampaign&&I===0&&this.ev.onStartCampaign();else if(G&&(!j||G.dist<j.dist)&&(!q||G.dist<q.dist)){nt=G.dist;let Y=r.clone().addScaledVector(A,nt);this.fx.burst(Y,Ms[G.pickup.tier||4].hex,10,4,1.1,.45),I===0&&this.equipAttachment(G.pickup),c=!0}else if(q&&(!j||q.dist<j.dist))nt=q.dist,q.flip.target=1,q.flip.t=0,se.flip(),c=!0,this.fx.burst(r.clone().addScaledVector(A,nt),16755251,6,3,1,.4);else if(j){nt=j.dist;let Y=r.clone().addScaledVector(A,nt),ht=j.part==="head"?t.head:t.dmg;t.id==="g9"&&(ht*=1-Oe((nt-12)/40,0,.5)),this.registerHit(j.enemy,j.part,ht,Y,j.part==="head",!1)&&(c=!0)}else nt<t.range&&this.fx.burst(r.clone().addScaledVector(A,nt),13616816,3,2,.8,.3);I<4&&this.fx.tracer(h,r.clone().addScaledVector(A,Math.min(nt,120)),u)}let f=t.recoil[this.shotIdx%t.recoil.length];this.shotIdx++;let p=Ph[this.attach.muzzle]*.85,g=f[0]*p,x=f[1]*p;this.ads>.5&&(g*=.85,x*=.85);let m=this._yawRateDeg||0;m>35&&(g*=1-.75*Oe((m-35)/45,0,1));let d=-g*Me,b=x*Me;this.pendYaw+=d,this.pendPitch+=b;let _=t.recoilRecover??.55;this.recoilPitchAcc=Oe(this.recoilPitchAcc+b*_,0,14*Me),this.recoilYawAcc=Oe(this.recoilYawAcc+d*.45,-6*Me,6*Me),this.visKickPitch=Oe(this.visKickPitch+(t.camKick||.8)*p*Me,0,5.8*Me),this.visKickYaw=Oe(this.visKickYaw+(Math.random()-.5)*.62*Me,-2.2*Me,2.2*Me),this.fovPunch=Math.min(.056,this.fovPunch+(t.fovPunch||.015)),this.addShake((t.camShake||.012)*(1-this.ads*.25),t.auto?.085:.16),this.rollKick+=(Math.random()<.5?-1:1)*(t.auto?.0068:.024),this.gun.fire();let v=this.ammo[this.weapon],U=Math.min(5,Math.max(2,Math.ceil(this.getMag()*.22))),T=v<=U?Oe((U-v+1)/(U+1),0,1):0;se.shoot(t.kind,t.id,T);let R=t.rumble||[.3,.35,30,1];ut.rumble(R[0],R[1],R[2],R[3]),this.ev.onShoot&&this.ev.onShoot(t),c&&this.stats.hits++,this.ammo[this.weapon]<=0&&this.startReload()}registerHit(t,e,n,s,r,o){t.firstMag===void 0?t.firstMag=this.magId:t.firstMag!==this.magId&&(t.multi=!0);let a=this.enemies.damage(t,e,n);if(!a)return null;this.stats.damage+=a.dealt,r&&this.stats.heads++,se.hit(r,a.wasShielded),r&&!a.shieldBroken&&!a.killed&&ut.rumble(.22,.72,42,2);let l=Un[t.armor]&&Un[t.armor].color||8246268;if(a.shieldBroken?(se.shieldBreak(),this.hitstopT=Math.max(this.hitstopT,.032),this.addShake(.024,.14),ut.rumble(1,.92,155,3),this.fx.burst(s,16777215,18,6.8,1.5,.72),this.fx.burst(s,l,18,5.8,1.45,.76)):r?(this.fx.burst(s,16769354,9,4.8,1.15,.4),this.fx.burst(s,a.wasShielded?l:16726832,6,3.8,.95,.34)):a.wasShielded?(this.fx.burst(s,l,7,4.2,.95,.32),this.fx.burst(s,16777215,3,3.4,.72,.22)):(this.fx.burst(s,14427686,8,4,1,.34),this.fx.burst(s,16740442,4,3,.75,.25)),a.killed){this.stats.kills++;let c=performance.now()/1e3;this.streak=c-this.lastKillT<4.5?this.streak+1:1,this.lastKillT=c,se.kill(this.streak),this.hitstopT=Math.max(this.hitstopT,.038),this.addShake(.022,.14),ut.rumble(.92,.95,160,4),t.armor>=3&&!t.multi&&!o&&this.stats.oneClips++}return this.ev.onHit&&this.ev.onHit({enemy:t,dealt:a.dealt,head:r,broke:a.shieldBroken,killed:a.killed,wasShielded:a.wasShielded,point:s,armor:t.armor,isMelee:o,streak:this.streak,pose:t.pose}),a}};var hg=["#ffffff","#e2e8f0","#38bdf8","#c084fc","#ff4d4d","#fbbf24"];function Dl(i,t){let e=i.getContext("2d"),n=i.width,s=i.height;e.clearRect(0,0,n,s);let r=Math.min(s*.4,n*.17),o=[[n*.2,s*.5,ut.rawLx,ut.rawLy,"\u5DE6"],[n*.62,s*.5,ut.rawRx,ut.rawRy,"\u53F3"]];e.lineWidth=1.5,e.font='11px "Microsoft YaHei", sans-serif',e.textAlign="center",o.forEach((l,c)=>{let[h,u,f,p,g]=l;e.strokeStyle="#c3c8cf",e.beginPath(),e.arc(h,u,r,0,Math.PI*2),e.stroke();let x=_s(),m=c===0?x.dzMove:x.dzLook;e.strokeStyle="#F55B00",e.setLineDash([3,3]),e.beginPath(),e.arc(h,u,r*m,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle="#e3e6ea",e.beginPath(),e.moveTo(h-r,u),e.lineTo(h+r,u),e.moveTo(h,u-r),e.lineTo(h,u+r),e.stroke();let d=Math.hypot(f,p);e.fillStyle=d>m?"#F55B00":"#8a919b",e.beginPath(),e.arc(h+f*r,u+p*r,5,0,Math.PI*2),e.fill(),e.fillStyle="#5b6470",e.fillText(g+"\u6447\u6746 "+d.toFixed(2),h,u+r+14)}),[[n*.84,ut.lt,"LT"],[n*.93,ut.rt,"RT"]].forEach(([l,c,h])=>{e.fillStyle="#e3e6ea",e.fillRect(l-8,10,16,s-36),e.fillStyle=c>.14?"#F55B00":"#9aa1ab";let u=(s-36)*c;e.fillRect(l-8,10+(s-36)-u,16,u),e.fillStyle="#5b6470",e.fillText(h,l,s-8)}),e.fillStyle=t?"#1f9d55":"#c3c8cf",e.beginPath(),e.arc(n*.08,14,5,0,Math.PI*2),e.fill(),e.fillStyle="#5b6470",e.textAlign="left",e.fillText("\u8F85\u52A9",n*.08+9,18),ut.connected||(e.fillStyle="rgba(255,255,255,0.8)",e.fillRect(0,0,n,s),e.fillStyle="#5b6470",e.textAlign="center",e.font='14px "Microsoft YaHei"',e.fillText("\u672A\u68C0\u6D4B\u5230\u624B\u67C4\uFF0C\u6309\u4EFB\u610F\u952E\u5524\u9192",n/2,s/2))}var oa=class{constructor(t){this.cv=t,this.ctx=t.getContext("2d"),this.hit=0,this.hitType="body",this.hitShielded=!1,this.hitColor="#ff3b30",this.bloom=0,this.breakT=0,this.breakColor="#38bdf8",this.killT=0,this.meleeT=0,this.meleeHit=!1,this.meleeKind="blade",this.meleeColor="#ff7a1a",this.hurtT=0,this.hurtFrom=null,this.speedLines=0,this.resize()}resize(){let t=Math.min(window.devicePixelRatio||1,2);this.cv.width=innerWidth*t,this.cv.height=innerHeight*t,this.d=t}onHurt(t){t&&(this.hurtT=.65,this.hurtFrom=t.clone())}onShoot(t){let e=t&&t.kind==="shotgun"?18:t&&t.kind==="pistol"?13:7.5;this.bloom=Math.min(28,this.bloom+e)}onMelee(t){this.meleeT=.38,this.meleeHit=!!(t&&t.hit),this.meleeKind=t&&t.kind||"blade",this.meleeColor=this.meleeKind==="blade"?"#ff7a1a":this.meleeKind==="neon"?"#38bdf8":"#ff9a3c"}onHit(t){let e=hg[t.armor||0]||"#38bdf8";t.killed&&(this.killT=.56),t.broke&&(this.breakT=.52,this.breakColor=e),this.hit=t.head?.25:.18,this.hitType=t.head?"head":"body",this.hitShielded=!!t.wasShielded,this.hitColor=t.head?"#ffd23a":t.wasShielded?e:"#ff453a"}draw(t,e,n,s){let r=this.ctx,o=this.cv.width,a=this.cv.height,l=this.d;if(r.clearRect(0,0,o,a),this.hit=Math.max(0,this.hit-t),this.breakT=Math.max(0,this.breakT-t),this.killT=Math.max(0,this.killT-t),this.meleeT=Math.max(0,this.meleeT-t),this.hurtT=Math.max(0,this.hurtT-t),this.bloom*=Math.pow(8e-4,t),!n)return;let c=o/2,h=a/2,u=e.ads,f=e.sliding||e.moveSpeed>8.6?Math.min(1,(e.moveSpeed-7)/5+(e.sliding?.35:0)):0;if(this.speedLines+=(f-this.speedLines)*Math.min(1,t*10),this.speedLines>.04){r.save(),r.strokeStyle=`rgba(255,255,255,${this.speedLines*.28})`,r.lineWidth=1.8*l;let p=performance.now()*.012;for(let g=0;g<16;g++){let x=g/16*Math.PI*2+Math.sin(g*1.7)*.08,m=(p+g*3.1)%1*.08,d=Math.min(o,a)*(.43-m*.35),b=Math.max(o,a)*.64;r.beginPath(),r.moveTo(c+Math.cos(x)*d,h+Math.sin(x)*d),r.lineTo(c+Math.cos(x)*b,h+Math.sin(x)*b),r.stroke()}r.restore()}if(!(u>.6&&s.optic==="dot")&&!(u>.6&&s.optic==="iron")){let p=(6+e.moveSpeed*.85+s.hipSpread*3*(1-u)+this.bloom*(1-u*.55))*l*(1-u*.7),g=9*l;r.strokeStyle=e.assistTarget?"#ffb27a":"#ffffff",r.lineWidth=2.4*l,r.shadowColor="rgba(0,0,0,0.75)",r.shadowBlur=3*l,r.beginPath(),r.moveTo(c-p-g,h),r.lineTo(c-p,h),r.moveTo(c+p,h),r.lineTo(c+p+g,h),r.moveTo(c,h+p),r.lineTo(c,h+p+g),s.id!=="v8"&&(r.moveTo(c,h-p-g),r.lineTo(c,h-p)),r.stroke(),r.fillStyle=e.assistTarget?"#ff7a33":"#fff",r.beginPath(),r.arc(c,h,1.7*l,0,Math.PI*2),r.fill(),r.shadowBlur=0}if(u>.65&&e.scope===1)r.strokeStyle="#ff3b30",r.lineWidth=3*l,r.beginPath(),r.moveTo(c-16*l,h+14*l),r.lineTo(c,h-2*l),r.lineTo(c+16*l,h+14*l),r.stroke(),r.fillStyle="#ff3b30",r.beginPath(),r.arc(c,h-2*l,2*l,0,Math.PI*2),r.fill();else if(u>.65&&e.scope===2)r.strokeStyle="#38bdf8",r.lineWidth=2.4*l,r.beginPath(),r.moveTo(c-14*l,h+12*l),r.lineTo(c,h-2*l),r.lineTo(c+14*l,h+12*l),r.moveTo(c-32*l,h),r.lineTo(c-10*l,h),r.moveTo(c+10*l,h),r.lineTo(c+32*l,h),r.moveTo(c,h+14*l),r.lineTo(c,h+44*l),r.moveTo(c-8*l,h+24*l),r.lineTo(c+8*l,h+24*l),r.moveTo(c-5*l,h+36*l),r.lineTo(c+5*l,h+36*l),r.stroke();else if(u>.65&&e.scope===3){r.strokeStyle="rgba(255, 59, 48, 0.85)",r.lineWidth=2.6*l;let p=64*l,g=46*l,x=14*l;r.beginPath();for(let m of[-1,1])for(let d of[-1,1])r.moveTo(c+m*p,h+d*(g-x)),r.lineTo(c+m*p,h+d*g),r.lineTo(c+m*(p-x),h+d*g);r.stroke(),r.fillStyle="#ff3b30",r.beginPath(),r.arc(c,h,2.5*l,0,Math.PI*2),r.fill()}if(s.id==="g9"){let p=e.choke,g=(90-70*p)*l;r.strokeStyle=p>=1?"#ffd23a":"rgba(255,255,255,0.85)",r.lineWidth=(p>=1?3.5:2.8)*l;let x=16*l;for(let m of[-1,1])for(let d of[-1,1])r.beginPath(),r.moveTo(c+m*g,h+d*(g-x)),r.lineTo(c+m*g,h+d*g),r.lineTo(c+m*(g-x),h+d*g),r.stroke()}if(e.reloading&&e.reloadTotal>0){let p=Math.min(1,e.reloadT/e.reloadTotal),g=26*l,x=Math.PI*.22,m=Math.PI*.78;r.save(),r.lineCap="round",r.strokeStyle="rgba(0,0,0,0.45)",r.lineWidth=4*l,r.beginPath(),r.arc(c,h,g,x,m),r.stroke(),r.strokeStyle=e.tacticalReload?"#38bdf8":"#F55B00",r.lineWidth=3*l,r.beginPath(),r.arc(c,h,g,x,x+(m-x)*p),r.stroke(),r.restore()}if(this.hit>0){let p=this.hitType==="head"?.25:.18,g=1-this.hit/p,x=(1-g)*(this.hitType==="head"?8:4),m=(10+g*11)*l,d=((this.hitType==="head"?14:11)+x)*l;r.save(),r.lineCap="round",r.strokeStyle="rgba(0,0,0,0.72)",r.lineWidth=(this.hitType==="head"?6.8:5.4)*l,r.beginPath();for(let[b,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.moveTo(c+b*m,h+_*m),r.lineTo(c+b*(m+d),h+_*(m+d));r.stroke(),r.strokeStyle=this.hitColor,r.lineWidth=(this.hitType==="head"?4.4:3.4)*l,r.stroke(),this.hitType==="head"&&g<.5&&(r.strokeStyle=`rgba(255,225,90,${(1-g/.5)*.92})`,r.lineWidth=2.6*l,r.beginPath(),r.arc(c,h,(15+g*34)*l,0,Math.PI*2),r.stroke()),r.restore()}if(this.breakT>0){let p=this.breakT/.52,g=1-p,x=(22+g*105)*l;r.save(),g<.18&&(r.fillStyle=`rgba(255,255,255,${(1-g/.18)*.22})`,r.beginPath(),r.arc(c,h,(34+g*70)*l,0,Math.PI*2),r.fill()),r.strokeStyle=this.breakColor,r.globalAlpha=Math.min(1,p*1.15),r.lineWidth=5.2*l,r.beginPath(),r.arc(c,h,x,0,Math.PI*2),r.stroke(),r.strokeStyle="#ffffff",r.globalAlpha=p*.95,r.lineWidth=2.8*l,r.beginPath(),r.arc(c,h,(14+g*64)*l,0,Math.PI*2),r.stroke();for(let m=0;m<10;m++){let d=m/10*Math.PI*2+.22,b=(22+g*86+m%2*16)*l,_=(9-g*5)*l,v=c+Math.cos(d)*b,U=h+Math.sin(d)*b;r.save(),r.translate(v,U),r.rotate(d+g*2.5),r.fillStyle=m%2===0?this.breakColor:"#ffffff",r.beginPath(),r.moveTo(_,0),r.lineTo(0,_*.48),r.lineTo(-_,0),r.lineTo(0,-_*.48),r.closePath(),r.fill(),r.restore()}r.restore()}if(this.killT>0){let p=this.killT/.56,g=1-p,x=(14+g*22)*l,m=(19-g*4)*l;r.save(),r.strokeStyle=`rgba(255,210,70,${p*.92})`,r.lineWidth=4.2*l,r.beginPath(),r.arc(c,h,(22+g*72)*l,0,Math.PI*2),r.stroke(),r.strokeStyle=`rgba(255,48,36,${p})`,r.lineWidth=5.6*l,r.lineCap="round",r.beginPath();for(let[d,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.moveTo(c+d*x,h+b*x),r.lineTo(c+d*(x+m),h+b*(x+m));r.stroke(),r.strokeStyle=`rgba(255,255,255,${p})`,r.lineWidth=2.4*l,r.stroke(),r.restore()}if(this.hurtT>0&&this.hurtFrom){let p=this.hurtFrom.x-e.pos.x,g=this.hurtFrom.z-e.pos.z,m=Math.atan2(-p,-g)-e.yaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;let d=-Math.PI/2-m;r.save(),r.strokeStyle=`rgba(255,45,45,${this.hurtT/.65*.88})`,r.lineWidth=8*l,r.lineCap="round",r.beginPath(),r.arc(c,h,108*l,d-.36,d+.36),r.stroke(),r.restore()}if(this.meleeT>0){let p=this.meleeT/.38,g=1-p;r.save(),r.strokeStyle=`rgba(255,255,255,${p*.48})`,r.lineWidth=2.2*l;for(let x=0;x<14;x++){let m=x/14*Math.PI*2+.2,d=Math.min(o,a)*(.38-g*.05),b=Math.max(o,a)*.65;r.beginPath(),r.moveTo(c+Math.cos(m)*d,h+Math.sin(m)*d),r.lineTo(c+Math.cos(m)*b,h+Math.sin(m)*b),r.stroke()}if(r.globalAlpha=Math.min(1,p*1.4),r.shadowColor=this.meleeColor,r.shadowBlur=18*l,r.strokeStyle=this.meleeColor,r.lineWidth=(this.meleeHit?12:8)*l*p,r.lineCap="round",r.beginPath(),this.meleeKind==="kick"||this.meleeKind==="fist"?r.arc(c,h,(48+g*95)*l,0,Math.PI*2):(r.moveTo(c+185*l,h-115*l),r.quadraticCurveTo(c-25*l,h+45*l,c-210*l,h+125*l)),r.stroke(),r.strokeStyle="#ffffff",r.lineWidth=3*l*p,r.stroke(),this.meleeHit){let x=(24+g*78)*l;r.strokeStyle="#ffffff",r.lineWidth=3.5*l*p,r.beginPath(),r.arc(c,h,x,0,Math.PI*2),r.stroke();for(let m=0;m<8;m++){let d=m/8*Math.PI*2;r.beginPath(),r.moveTo(c+Math.cos(d)*(12*l),h+Math.sin(d)*(12*l)),r.lineTo(c+Math.cos(d)*(36+g*45)*l,h+Math.sin(d)*(36+g*45)*l),r.stroke()}}r.restore()}}},la=class{constructor(t){this.layer=t,this.items=[],this.stacks=new Map,this.v=new N}add(t,e){let n=rt.stackDamage,s=t.wasShielded&&t.armor>=2?" s"+t.armor:"",r="dmg"+(t.head?" head":"")+s,o=Math.round(t.dealt),a=t.head||t.broke?1.52:1.28;if(n){let u=this.stacks.get(t.enemy);if(u&&u.t>0){u.total+=o,u.t=1.1,u.el.textContent=u.total,u.el.className=r,u.el.style.transform=`translate(-50%,-50%) scale(${a})`,u.point.copy(t.point),u.age=0;return}}let l=document.createElement("div");l.className=r,l.textContent=o,l.style.transform=`translate(-50%,-50%) scale(${a})`,this.layer.appendChild(l);let c=(Math.random()-.5)*26,h={el:l,point:t.point.clone(),t:1.1,age:0,total:o,enemy:t.enemy,driftX:c};this.items.push(h),n&&this.stacks.set(t.enemy,h)}update(t,e){for(let n=this.items.length-1;n>=0;n--){let s=this.items[n];if(s.t-=t,s.age+=t,s.t<=0){s.el.remove(),this.items.splice(n,1),this.stacks.get(s.enemy)===s&&this.stacks.delete(s.enemy);continue}if(this.v.copy(s.point),this.v.y+=Math.min(.85,s.age*.95-s.age*s.age*.25)+.18,this.v.project(e),this.v.z>1){s.el.style.display="none";continue}s.el.style.display="block",s.el.style.left=(this.v.x*.5+.5)*innerWidth+24+s.driftX*Math.min(1,s.age*2)+"px",s.el.style.top=(-this.v.y*.5+.5)*innerHeight+"px",s.el.style.opacity=Math.min(1,s.t/.35),s.age>.09&&(s.el.style.transform="translate(-50%,-50%) scale(1)")}}clear(){this.items.forEach(t=>t.el.remove()),this.items=[],this.stacks.clear()}},ca=class{constructor(t){this.el=t,this.items=[],this.focus=0,this.stickRepeat=0,this.stickHeld=!1,this.dpadRepeat=0,this.dpadCool=0,this.onBack=null}setItems(t){this.items=t,this.focus=this.items.findIndex(e=>e.type!=="sep"),this.dpadRepeat=.25,this.stickRepeat=.25,this.dpadCool=0,this.render()}_val(t){if(t.type==="choice"){let e=t.options.find(n=>n.v===t.get());return e?e.t:""}return t.type==="slider"?t.fmt?t.fmt(t.get()):String(t.get()):t.type==="toggle"?t.get()?"\u5F00":"\u5173":""}render(){this.el.innerHTML="",this.items.forEach((e,n)=>{let s=document.createElement("div");s.className="mi "+(e.type==="action"?"action ":"")+(e.type==="sep"?"sep ":"")+(n===this.focus?"focus":""),e.type==="sep"?s.textContent=e.label:e.type==="action"?s.innerHTML=`<span>${e.label}</span>`:s.innerHTML=`<span>${e.label}</span><span class="v">${n===this.focus?"\u25C0 ":""}${this._val(e)}${n===this.focus?" \u25B6":""}</span>`,s.onclick=()=>{e.type!=="sep"&&(this.focus=n,e.type==="action"?this.activate():this.adjust(1),this.render())},this.el.appendChild(s)});let t=this.el.querySelector(".focus");t&&t.scrollIntoView({block:"nearest"})}move(t){let e=this.focus;do e=(e+t+this.items.length)%this.items.length;while(this.items[e].type==="sep");this.focus=e,se.ui(),this.render()}adjust(t){let e=this.items[this.focus];if(e.type==="choice"){let s=(e.options.findIndex(r=>r.v===e.get())+t+e.options.length)%e.options.length;e.set(e.options[s].v),se.ui()}else if(e.type==="slider"){let n=Math.max(e.min,Math.min(e.max,+(e.get()+t*e.step).toFixed(3)));e.set(n),se.ui()}else e.type==="toggle"?(e.set(!e.get()),se.ui()):e.type;this.render()}activate(){let t=this.items[this.focus];t.type==="action"?(se.uiOk(),t.run()):(t.type==="toggle"||t.type==="choice")&&this.adjust(1)}update(t){let e=Wt.pressed;this.dpadCool=Math.max(0,this.dpadCool-t);let n=0,s=0;(ut.pressed[te.UP]||e.has("ArrowUp"))&&(n=-1),(ut.pressed[te.DOWN]||e.has("ArrowDown"))&&(n=1),e.has("ArrowLeft")&&(s=-1),e.has("ArrowRight")&&(s=1),!s&&this.dpadCool<=0&&(ut.pressed[te.LEFT]?s=-1:ut.pressed[te.RIGHT]&&(s=1),s&&(this.dpadCool=.06,this.dpadRepeat=.42));let r=this.items[this.focus],o=(ut.down[te.LEFT]?-1:0)+(ut.down[te.RIGHT]?1:0);o?r&&r.type==="slider"&&!s&&(this.dpadRepeat-=t,this.dpadRepeat<=0&&(s=o,this.dpadRepeat=.08)):this.dpadRepeat=0;let a=ut.connected?ut.ly:0,l=ut.connected?ut.lx:0;if(!(Math.abs(a)>.6||Math.abs(l)>.6))this.stickRepeat=0,this.stickHeld=!1;else if(this.stickRepeat-=t,this.stickRepeat<=0&&!n&&!s){Math.abs(a)>=Math.abs(l)?n=a>0?1:-1:s=l>0?1:-1;let h=!n&&r&&(r.type==="choice"||r.type==="toggle");this.stickRepeat=this.stickHeld?h?.36:.18:.36,this.stickHeld=!0}n&&this.move(n),s&&this.adjust(s),(ut.pressed[te.A]||e.has("Enter"))&&this.activate(),(ut.pressed[te.B]||e.has("Backspace"))&&this.onBack&&this.onBack()}};Sh();var Ht=i=>document.getElementById(i),Ul=Ht("gl"),An=new zr({canvas:Ul,antialias:!0,powerPreference:"high-performance"});An.setPixelRatio(Math.min(window.devicePixelRatio||1,2));An.toneMapping=hl;An.toneMappingExposure=1.06;An.shadowMap.enabled=!0;An.shadowMap.type=cl;An.autoClear=!1;var ua=new Bs,Js=new Bs,rn=new Fe(70,1,.05,700);rn.rotation.order="YXZ";var Nl=new Fe(64,1,.01,10);Js.add(new fs(14214901,3883080,1.35));var Gh=new ui(16773596,2.45);Gh.position.set(.6,1.1,.8);Js.add(Gh);var Wh=new ui(8169176,1.15);Wh.position.set(-.9,.5,-.7);Js.add(Wh);var ke=Oh(ua),Zs=new sa(ua),pe=new ra(ua,ke,Zs),Fl=new na(Js),lt=new aa(ke,pe,Zs,Fl),Oi=new oa(Ht("xhair")),da=new la(Ht("dmg-layer")),Xh=[{v:"free",t:"\u81EA\u7531\u9776\u573A",dur:0},{v:"wave",t:"\u95EF\u5173\u6A21\u5F0F",dur:0},{v:"expo100",t:"100\u79D2\u6253\u9776",dur:100},{v:"duel",t:"\u5BF9\u67AA\u8BAD\u7EC3",dur:0},{v:"track",t:"\u79FB\u52A8\u8DDF\u67AA 60 \u79D2",dur:60},{v:"flick",t:"\u6025\u901F\u62C9\u67AA 60 \u79D2",dur:60}],J={state:"lobby",mode:"free",modeSel:"free",time:0,left:0,score:0,menu:null,menuKind:"",resultT:0,hintT:0,t:0,campaignStartTime:0,expo:{score:0,combo:0,maxCombo:0,comboT:0,goldKills:0,fever:!1}},wn=new ca(Ht("menu-list"));function Bi(i){return Xh.find(t=>t.v===i)}function Ze(i,t=1400){let e=Ht("toast");e.textContent=i,e.classList.add("on"),clearTimeout(Ze._t),Ze._t=setTimeout(()=>e.classList.remove("on"),t)}function ug(i,t,e,n,s,r,o,a){let u=[i.charCodeAt(0)^90,t,e,n,s,r,o,a],f=3693315170,p=921934792;for(let x=0;x<u.length;x++){let m=((u[x]|0)^964382037+x*524114809)>>>0;f=Math.imul(f^m,16777619)>>>0,p=Math.imul((p<<7|p>>>25)^m,2246822507)>>>0}f^=f>>>16,f=Math.imul(f,2246822507)>>>0,f^=f>>>13,f=Math.imul(f,3266489909)>>>0,f^=f>>>16,p^=p>>>15,p=Math.imul(p,668265261)>>>0,p^=p>>>13;let g=(f^p)>>>0&16777215;return`MJ-${i}-${g.toString(16).toUpperCase().padStart(6,"0")}`}function Yh(){let i=lt.stats;if(J.mode==="expo100")return Math.round(J.expo.score);if(J.mode==="wave"){let t=pe.prep?0:Math.max(0,pe.wave-1),e=Math.round(i.damage);return t*1e3+i.kills*120+Math.round(e*.4)}return J.mode==="duel"?Math.max(0,pe.wave-1)*1e3+i.kills*100:J.mode==="flick"?i.kills*100+Math.round(i.damage/2):Math.round(i.damage)+i.kills*50}function Hh(i){let t=Ht("killfeed"),e=document.createElement("div");e.className="kf";let n=i.enemy,s=n&&n.gold?"\u91D1\u8FD0\u5976\u5A03":n&&n.boss?"\u5976\u5A03Boss":Ll[i.pose]||"\u5976\u5A03",r=i.isMelee?"\u8FD1\u6218":i.head?"\u7206\u5934":"";for(e.innerHTML=`\u6DD8\u6C70 ${s}${r?`<em>${r}</em>`:""}`,t.prepend(e);t.children.length>4;)t.lastElementChild.remove();setTimeout(()=>e.remove(),2800)}lt.ev.onHit=i=>{Oi.onHit(i),da.add(i,rn);let t=i.enemy;if(J.mode==="expo100"){let e=J.expo.fever?1.5:1;if(J.expo.score+=i.dealt*e,i.killed){Hh(i),J.expo.combo=J.expo.comboT>0?J.expo.combo+1:1,J.expo.comboT=4,J.expo.maxCombo=Math.max(J.expo.maxCombo,J.expo.combo);let n=J.expo.combo>=8?1.3:J.expo.combo>=5?1.2:J.expo.combo>=3?1.1:1,s=t&&t.expoPts||200,r=!!(t&&!t.multi&&!i.isMelee),o=(i.head?80:0)+(r?60:0),a=Math.round((s+o)*n*e);J.expo.score+=a,t&&t.gold?(J.expo.goldKills++,Ze(`\u91D1\u8FD0\u5976\u5A03 +${a} \u5206\uFF01`,1500)):i.streak>=2&&Ze(`${["","","\u53CC\u8FDE\u51FB\uFF01","\u4E09\u8FDE\u6DD8\u6C70\uFF01","\u56DB\u8FDE\u72C2\u6F6E\uFF01","\u4E94\u8FDE\u4E3B\u5BB0\uFF01"][Math.min(5,i.streak)]} +${a}`,1100)}return}if(i.killed){Hh(i),J.mode==="wave"?t&&t.boss?(lt.shield=100,lt.hp=Math.min(100,lt.hp+50),Ze("\u51FB\u8D25 Boss\uFF01+100 \u7532 +50 \u8840",1800)):lt.shield=Math.min(100,lt.shield+35):J.mode==="duel"&&(lt.shield=Math.min(100,lt.shield+50),lt.hp=Math.min(100,lt.hp+25));let e=["","","\u53CC\u6740\uFF01","\u4E09\u8FDE\u6DD8\u6C70\uFF01","\u56DB\u8FDE\u8D85\u795E\uFF01","\u4E94\u8FDE\u4E3B\u5BB0\uFF01"];i.streak>=2&&!(t&&t.boss)?Ze(e[Math.min(5,i.streak)]):J.mode==="duel"&&Ze("\u51FB\u5012 +50\u7532 +25\u8840")}};lt.ev.onShoot=i=>{Oi.onShoot(i)};lt.ev.onHurt=(i,t)=>{Oi.onHurt(t);let e=Ht("fx-hurt");e.classList.add("on"),setTimeout(()=>e.classList.remove("on"),60)};lt.ev.onMelee=i=>{Oi.onMelee(i),i&&i.hit&&i.kind==="kick"&&Ze("\u98DE\u8E22\u547D\u4E2D")};lt.ev.onPickup=i=>{Ze(`\u5DF2\u88C5\u5907\uFF1A${i.label}`,1200)};lt.ev.onStartCampaign=()=>{if(J.state!=="play"||J.mode!=="wave"||!pe.prep)return;let i=lt.getInputAudit().status==="pure_pad",t=lt.stats.padName;ke.setLootTables(!1),J.campaignStartTime=J.time,setTimeout(()=>{J.state==="play"&&J.mode==="wave"&&pe.prep&&(lt.stats=lt.newStats(),i&&ut.connected&&(lt.stats.padActiveT=.3,lt.stats.padName=t),ke.setStartSign(!1),pe.startCampaign())},260)};lt.ev.onDeath=()=>{setTimeout(()=>{J.state==="play"&&kl("\u9635\u4EA1")},900)};pe.onWave=(i,t,e)=>{if(J.state!=="play")return;if(J.mode==="wave"){i>1&&((i-1)%5===0?(lt.hp=100,lt.shield=100):(lt.hp=Math.min(100,lt.hp+40),lt.shield=Math.min(100,lt.shield+50)));let s=e&&e.name||`\u7B2C ${i} \u5173`;Ze(`\u7B2C ${i} \u5173 \xB7 ${s}\uFF08${t} \u654C\uFF09`,e&&e.isBoss?2400:1800);return}let n=$n();Ze(`\u7B2C ${i} \u56DE\u5408 \xB7 \u63A9\u4F53\u5BF9\u67AA\uFF08${n.label} \xB7 ${t} \u540D\u5976\u5A03\uFF09`,1800)};pe.onFever=()=>{J.state==="play"&&J.mode==="expo100"&&(J.expo.fever=!0,Ze("\u6700\u540E 25 \u79D2 \xB7 \u5168\u573A\u5F97\u5206 \xD71.5 \u500D\uFF01",2200))};pe.onStageTimeout=()=>{J.state==="play"&&J.mode==="wave"&&kl("\u8D85\u65F6")};function dg(){let i=Object.entries(vs).map(([t,e])=>({v:t,t:e.t}));return i.push({v:"custom",t:"\u81EA\u5B9A\u4E49 (ALC)"}),{type:"choice",label:"\u624B\u611F\u9884\u8BBE",options:i,get:()=>rt.alcEnabled?"custom":vs[rt.feelPreset]?rt.feelPreset:"43_classic",set:t=>Ml(t)}}function qh(){return{type:"choice",label:"\u8F85\u52A9\u7784\u51C6",options:[{v:"console",t:"\u4E3B\u673A\u6863"},{v:"pc",t:"PC \u6863"},{v:"off",t:"\u5173\u95ED"}],get:()=>rt.assist,set:i=>{rt.assist=i,dn()}}}function Zh(){return{type:"choice",label:"\u5BF9\u67AA\u5F3A\u5EA6",options:[{v:"normal",t:xs.normal.menuLabel},{v:"hard",t:xs.hard.menuLabel},{v:"insane",t:xs.insane.menuLabel}],get:()=>rt.combatLevel,set:i=>{rt.combatLevel=i,dn()}}}function $h(){return{type:"choice",label:"\u8FD1\u6218\u5175\u5668",options:[{v:"blade",t:"\u78B3\u7EA4\u77ED\u5203"},{v:"neon",t:"\u8109\u51B2\u6298\u5200"},{v:"fist",t:"\u6218\u672F\u91CD\u62F3"}],get:()=>rt.meleeStyle,set:i=>{rt.meleeStyle=i,dn()}}}var We=(i,t,e,n,s,r)=>({type:"slider",label:i,min:e,max:n,step:s,fmt:r||(o=>String(o)),get:()=>rt[t],set:o=>{rt[t]=o,dn(),t==="volume"&&Ch(o)}}),ha=(i,t)=>({type:"toggle",label:i,get:()=>rt[t],set:e=>{rt[t]=e,dn()}}),bs=i=>Math.round(i*100)+"%";function fg(){let i=bl();return[{type:"choice",label:"\u8BAD\u7EC3\u6A21\u5F0F",options:Xh.map(t=>({v:t.v,t:t.t})),get:()=>J.modeSel,set:t=>{J.modeSel=t}},dg(),Zh(),qh(),$h(),{type:"action",label:"\u5F00\u59CB\u8BAD\u7EC3",run:()=>$s(J.modeSel)},{type:"action",label:"\u8BE6\u7EC6\u8C03\u6821\uFF08\u5B8C\u6574\u624B\u67C4 & ALC\uFF09",run:()=>fi("settings","lobby")},{type:"sep",label:i[J.modeSel]?"\u672C\u6A21\u5F0F\u6700\u9AD8\u5206\uFF1A"+i[J.modeSel]:""}]}function Vh(i){let t=wn.focus;fi("settings",i),wn.focus=Math.min(t,wn.items.length-1),wn.render()}function pg(i){let t=(n,s,r)=>({type:"choice",label:n,options:r,get:()=>rt[s],set:o=>{rt[s]=o,rt.alcEnabled=!1,Qr(),dn()}}),e=[{type:"choice",label:"\u624B\u611F\u9884\u8BBE",options:[...Object.entries(vs).map(([n,s])=>({v:n,t:s.t})),{v:"custom",t:"\u81EA\u5B9A\u4E49 (ALC)"}],get:()=>rt.alcEnabled?"custom":vs[rt.feelPreset]?rt.feelPreset:"43_classic",set:n=>{Ml(n),Vh(i)}},{type:"toggle",label:"\u9AD8\u7EA7\u89C6\u89D2\u8C03\u6821\uFF08ALC\uFF09",get:()=>rt.alcEnabled,set:n=>{n&&!rt.alcEnabled&&Qr(),rt.alcEnabled=n,n&&(rt.feelPreset="custom"),dn(),Vh(i)}}];if(rt.alcEnabled)e.push(We("ALC \xB7 \u89C6\u89D2\u6B7B\u533A","dzLook",0,.3,.01,bs),We("ALC \xB7 \u79FB\u52A8\u6B7B\u533A","dzMove",0,.35,.01,bs),We("ALC \xB7 \u5916\u5708\u9608\u503C","outerThreshold",.01,.3,.01,bs),We("ALC \xB7 \u54CD\u5E94\u66F2\u7EBF","alcCurve",0,30,1,n=>n===0?"0 (\u7EAF\u7EBF\u6027)":String(n)),We("ALC \xB7 \u5DE6\u53F3\u8F6C\u5411\u901F\u5EA6","yawSpeed",40,560,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u4E0A\u4E0B\u4FEF\u4EF0\u901F\u5EA6","pitchSpeed",40,500,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u989D\u5916\u5DE6\u53F3\u52A0\u901F","extraYaw",0,260,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u989D\u5916\u4E0A\u4E0B\u52A0\u901F","extraPitch",0,260,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u52A0\u901F\u63D0\u901F\u65F6\u95F4","rampTime",0,1,.05,bs),We("ALC \xB7 \u5F00\u955C\u5DE6\u53F3\u901F\u5EA6","adsYaw",20,380,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u5F00\u955C\u4E0A\u4E0B\u901F\u5EA6","adsPitch",20,300,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u5F00\u955C\u989D\u5916\u5DE6\u53F3","adsExtraYaw",0,150,10,n=>n+"\xB0/\u79D2"),We("ALC \xB7 \u5F00\u955C\u989D\u5916\u4E0A\u4E0B","adsExtraPitch",0,150,10,n=>n+"\xB0/\u79D2"));else{let n=Array.from({length:8},(o,a)=>({v:a+1,t:`${a+1} \u6863`})),s=Object.entries(jr).map(([o,a])=>({v:o,t:a.label})),r=Object.entries(Ln).map(([o,a])=>({v:o,t:a.label}));e.push(t("\u8170\u5C04\u7075\u654F\u5EA6","lookSens",n),t("\u5F00\u955C\u7075\u654F\u5EA6","adsSens",n),t("\u54CD\u5E94\u66F2\u7EBF","curve",s),t("\u89C6\u89D2\u6B7B\u533A","lookDzPreset",r),t("\u79FB\u52A8\u6B7B\u533A","moveDzPreset",r))}return e.push(qh(),Zh(),ha("\u81EA\u52A8\u51B2\u523A","autoSprint"),We("\u89C6\u91CE\uFF08\u6C34\u5E73\uFF09","fov",80,120,2,n=>n+"\xB0"),ha("\u53CD\u8F6C Y \u8F74","invertY"),We("\u9707\u52A8\u5F3A\u5EA6","rumble",0,1,.1,bs),$h(),{type:"choice",label:"\u8E72\u4E0B\u65B9\u5F0F",options:[{v:"toggle",t:"\u5207\u6362"},{v:"hold",t:"\u957F\u6309"}],get:()=>rt.crouchMode,set:n=>{rt.crouchMode=n,dn()}},We("\u97F3\u91CF","volume",0,1,.1,bs),ha("\u4F24\u5BB3\u98D8\u5B57\u7D2F\u52A0","stackDamage"),ha("\u53F3\u4E0A\u89D2\u624B\u67C4\u9065\u6D4B","telemetry"),{type:"action",label:"\u8FD4\u56DE",run:()=>fi(i,null)}),e}function mg(){return[{type:"action",label:"\u7EE7\u7EED",run:Ol},{type:"action",label:"\u91CD\u5F00\u672C\u8F6E",run:()=>$s(J.mode)},{type:"action",label:"\u8C03\u6821\u4E0E\u8BBE\u7F6E",run:()=>fi("settings","pause")},{type:"action",label:"\u8FD4\u56DE\u5927\u5385",run:Kh}]}var gg={lobby:"\u5341\u5B57\u952E/\u5DE6\u6447\u6746\uFF1A\u9009\u62E9\u3000A\uFF1A\u786E\u8BA4\u3000\u5DE6\u53F3\uFF1A\u4FEE\u6539",pause:"\u5341\u5B57\u952E/\u5DE6\u6447\u6746\uFF1A\u9009\u62E9\u3000A\uFF1A\u786E\u8BA4\u3000Start\uFF1A\u7EE7\u7EED",settings:"\u5DE6\u53F3\uFF1A\u4FEE\u6539\u6570\u503C\u3000B\uFF1A\u8FD4\u56DE"};function fi(i,t){J.menuKind=i;let e={lobby:["\u58A8\u5C06\u9776\u573A","MOJHON XInput \u624B\u67C4\u5C04\u51FB\u4F53\u9A8C\u573A \xB7 v2.9.1"],pause:["\u5DF2\u6682\u505C",Bi(J.mode).t],settings:["\u8C03\u6821\u4E0E\u8BBE\u7F6E","\u6240\u6709\u6539\u52A8\u5373\u65F6\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58"]};Ht("scr-title").textContent=e[i][0],Ht("scr-sub").textContent=e[i][1],Ht("scr-foot").textContent=gg[i],i==="lobby"?(wn.setItems(fg()),wn.onBack=null):i==="pause"?(wn.setItems(mg()),wn.onBack=Ol):(wn.setItems(pg(t||"lobby")),wn.onBack=()=>fi(t||"lobby",null)),Ht("screen").classList.remove("hidden"),Ht("result").classList.add("hidden"),i==="settings"&&(J._settingsFrom=t||"lobby"),Ht("side-text").innerHTML=xg()}function xg(){return'<div class="key-grid"><kbd>RT</kbd><span>\u5C04\u51FB / \u6253\u724C\u5F00\u6218</span><kbd>LT</kbd><span>\u5F00\u955C\uFF08\u661F\u7206\u84C4\u80FD\uFF09</span><kbd>A</kbd><span>\u8DF3\u8DC3 / \u7A7A\u4E2D\u98DE\u8E22</span><kbd>B</kbd><span>\u8E72\u4E0B / \u6ED1\u94F2</span><kbd>X</kbd><span>\u6362\u5F39\uFF08\u4F59\u5F39-0.6s\uFF09/\u62FE\u53D6</span><kbd>Y</kbd><span>\u5207\u56DE\u4E0A\u4E00\u628A</span><kbd>LB / RB</kbd><span>\u4E0A / \u4E0B\u4E00\u628A\u67AA</span><kbd>L3 / R3</kbd><span>\u51B2\u523A / \u8FD1\u6218</span><kbd>\u5341\u5B57\u952E\u2191</kbd><span>\u5207\u6362\u7784\u5177</span><kbd>\u5341\u5B57\u952E\u2190\u2192</kbd><span>\u6362\u67AA</span><kbd>\u5341\u5B57\u952E\u2193</kbd><span>\u5237\u65B0\u9776\u5B50</span><kbd>View</kbd><span>\u91CD\u5F00\u672C\u8F6E</span><kbd>Start</kbd><span>\u6682\u505C / \u8C03\u6821</span></div>'}function $s(i){ys(),J.mode=i,J.state="play",J.time=0,J.left=Bi(i).dur,J.score=0,J.hintT=8,J.campaignStartTime=0,J.expo={score:0,combo:0,maxCombo:0,comboT:0,goldKills:0,fever:!1},ke.setDuelLayout(i==="duel"),ke.setStageCovers(!1),ke.setCampaignArena(i==="wave"),ke.setLootTables(i==="free"||i==="wave"),ke.setStartSign(i==="wave"),pe.setMode(i),lt.reset(),lt.shieldRegenCap=i==="wave"?25:100,i==="expo100"?lt.setPresetLoadout({mag:2,muzzle:2,stock:2},0):i==="duel"&&lt.setPresetLoadout({mag:2,muzzle:1,stock:1},0),da.clear(),Ht("killfeed").innerHTML="",Ht("pickup-prompt").classList.add("hidden"),Ht("combo-badge").classList.add("hidden"),Ht("hud-timer").classList.remove("fever"),Ht("screen").classList.add("hidden"),Ht("result").classList.add("hidden"),Ht("hud").classList.remove("hidden"),document.body.classList.add("playing"),Ht("hud-mode").textContent=i==="duel"?`${Bi(i).t} \xB7 ${$n().label}`:Bi(i).t,i==="wave"?Ze("\u4E24\u4FA7\u6311\u914D\u4EF6\u6216\u6253\u7206\u91D1\u7BB1\uFF0C\u5C04\u51FB\u524D\u65B9\u6A59\u724C\u5F00\u7B2C 1 \u5173\uFF01",2800):i==="expo100"&&Ze("100 \u79D2\u5C55\u4F1A\u6253\u9776\u5F00\u59CB\uFF01\u6700\u540E 25 \u79D2 1.5 \u500D\u5F97\u5206\uFF01",2200),se.uiOk()}function Kh(){J.state="lobby",ke.setDuelLayout(!1),ke.setStageCovers(!1),ke.setCampaignArena(!1),ke.setLootTables(!1),ke.setStartSign(!1),pe.setMode("free"),lt.reset(),da.clear(),Ht("killfeed").innerHTML="",Ht("hud").classList.add("hidden"),document.body.classList.remove("playing"),document.pointerLockElement&&document.exitPointerLock(),fi("lobby")}function Ks(){J.state==="play"&&(J.state="pause",document.body.classList.remove("playing"),document.pointerLockElement&&document.exitPointerLock(),fi("pause"))}function Ol(){J.state="play",Ht("screen").classList.add("hidden"),document.body.classList.add("playing")}function kl(i){if(J.state!=="play")return;J.state="result",J.resultT=0,J.score=Yh();let t=Eh(J.mode,J.score),e=lt.stats,n=e.shots?Math.round(e.hits/e.shots*100):0,s=Math.max(1,J.mode==="wave"?J.time-J.campaignStartTime:J.time),r=lt.getInputAudit(),o=J.mode==="duel"?` \xB7 ${$n().label}`:"",a=i==="\u9635\u4EA1"?"\u9635\u4EA1 \xB7 ":i==="\u8D85\u65F6"?"\u51B2\u699C\u7ED3\u675F \xB7 ":"\u6311\u6218\u7ED3\u675F \xB7 ";Ht("res-title").textContent=a+Bi(J.mode).t+o;let l=`<div class="audit-banner ${r.cls}"><span class="a-tag">${r.label}</span><span class="a-sub">${r.detail}</span></div>`;if(J.mode==="expo100"){let c=bh(J.score);l+=`<div class="grade-banner" style="border-color:${c.color}"><span class="g-title" style="color:${c.color}">\u5C55\u4F1A\u8BC4\u5B9A \xB7 ${c.title}</span><span class="g-tag" style="color:${c.color}">${c.grade} \u7EA7</span></div>`}if(l+=`<div class="big"><span>\u5F97\u5206${t?"\uFF08\u65B0\u7EAA\u5F55\uFF09":""}</span><b>${J.score}</b></div>`,J.mode==="wave"){let c=pe.prep?0:Math.max(0,pe.wave-1),h=Math.round(e.damage),u=Math.max(10,Math.round(s*10)),f=ug(r.code,c,pe.wave,e.kills,h,n,u,J.score);l+=`<div><span>\u5DF2\u901A\u5173\u6570</span><b>${c} \u5173</b></div><div><span>\u6B62\u6B65\u5173\u5361</span><b>\u7B2C ${pe.wave} \u5173</b></div><div><span>\u51FB\u5012</span><b>${e.kills}</b></div><div><span>\u7528\u65F6</span><b>${(u/10).toFixed(1)} \u79D2</b></div><div><span>\u9020\u6210\u4F24\u5BB3</span><b>${h}</b></div><div><span>\u547D\u4E2D\u7387</span><b>${n}%</b></div><div class="verify-code">\u5B98\u53F7\u6D3B\u52A8\u6821\u9A8C\u7801\uFF1A<b>${f}</b></div>`,Ht("res-foot").textContent="A \u518D\u6765\u4E00\u5C40\u3000B \u8FD4\u56DE\u5927\u5385\uFF08\u5B8C\u6574\u622A\u56FE\u5373\u53EF\u53C2\u52A0\u5B98\u53F7\u6D3B\u52A8\uFF09"}else J.mode==="expo100"?(l+=`<div><span>\u51FB\u5012\u9776\u6570</span><b>${e.kills}</b></div><div><span>\u91D1\u8FD0\u5976\u5A03</span><b>${J.expo.goldKills} \u53EA</b></div><div><span>\u6700\u9AD8\u8FDE\u51FB</span><b>${J.expo.maxCombo} \u8FDE\u51FB</b></div><div><span>\u7206\u5934</span><b>${e.heads}</b></div><div><span>\u9020\u6210\u4F24\u5BB3</span><b>${Math.round(e.damage)}</b></div><div><span>\u547D\u4E2D\u7387</span><b>${n}%</b></div>`,Ht("res-foot").textContent="A / View \u7ACB\u523B\u6362\u4E0B\u4E00\u4F4D\u3000B \u8FD4\u56DE\u5927\u5385"):(l+=`<div><span>\u9020\u6210\u4F24\u5BB3</span><b>${Math.round(e.damage)}</b></div><div><span>\u6BCF\u79D2\u4F24\u5BB3</span><b>${(e.damage/s).toFixed(1)}</b></div><div><span>\u51FB\u5012</span><b>${e.kills}</b></div><div><span>\u4E00\u68AD\u5B50\u51FB\u5012</span><b>${e.oneClips}</b></div><div><span>\u547D\u4E2D\u7387</span><b>${n}%</b></div><div><span>\u7206\u5934</span><b>${e.heads}</b></div>`+(J.mode==="duel"?`<div><span>\u5230\u8FBE\u6CE2\u6B21</span><b>${pe.wave}</b></div><div><span>\u5BF9\u6297\u5F3A\u5EA6</span><b>${$n().label}</b></div>`:""),Ht("res-foot").textContent="A \u518D\u6765\u4E00\u5C40\u3000B \u8FD4\u56DE\u5927\u5385");Ht("res-body").innerHTML=l,Ht("result").classList.remove("hidden"),Ht("hud").classList.add("hidden"),document.body.classList.remove("playing"),document.pointerLockElement&&document.exitPointerLock(),se.end()}addEventListener("keydown",i=>{["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat||Wt.pressed.add(i.code),Wt.keys.add(i.code),Wt.lastActive=performance.now(),ys(),(i.code==="Escape"&&J.state==="play"||(i.code==="KeyP"||i.code==="Tab")&&J.state==="play")&&Ks()});addEventListener("keyup",i=>{Wt.keys.delete(i.code)});addEventListener("mousedown",i=>{if(Wt.mb[i.button]=!0,ys(),J.state==="play"&&(Wt.lastActive=performance.now(),!document.pointerLockElement&&Ul.requestPointerLock))try{let t=Ul.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}});addEventListener("mouseup",i=>{Wt.mb[i.button]=!1});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("mousemove",i=>{document.pointerLockElement&&(Wt.mdx+=i.movementX,Wt.mdy+=i.movementY,Wt.lastActive=performance.now())});addEventListener("wheel",i=>{J.state==="play"&&(Wt.wheel=Math.sign(i.deltaY))},{passive:!0});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&J.state==="play"&&lt.device==="kb"&&Ks()});addEventListener("blur",()=>{Wt.keys.clear(),Wt.mb=[!1,!1,!1],J.state==="play"&&Ks()});addEventListener("gamepadconnected",()=>{ys()});function Jh(){let i=innerWidth,t=innerHeight;An.setSize(i,t,!1),rn.aspect=i/t,Nl.aspect=i/t,rn.updateProjectionMatrix(),Nl.updateProjectionMatrix(),Oi.resize()}addEventListener("resize",Jh);Jh();function vg(){let i=lt.stats,t=lt.def,e=(_,v)=>{let U=Ht(_),T=String(v);U.textContent!==T&&(U.textContent=T)};e("st-kills",i.kills),e("st-acc",(i.shots?Math.round(i.hits/i.shots*100):0)+"%"),e("st-head",i.heads),e("st-oneclip",i.oneClips);let n=lt.getInputAudit(),s=Ht("st-dev");s&&(s.textContent!==n.short&&(s.textContent=n.short),s.className=n.cls),e("hud-score",Yh());let r=Ht("hud-timer"),o=J.mode==="wave"&&!pe.prep&&pe.stageTimeLeft>0&&pe.stageTimeLeft<=10;r.classList.toggle("fever",J.mode==="expo100"&&J.expo.fever||o),J.left>0||Bi(J.mode).dur?e("hud-timer",Math.ceil(J.left)+" \u79D2"):J.mode==="duel"?e("hud-timer","\u7B2C "+pe.wave+" \u56DE\u5408"):J.mode==="wave"?e("hud-timer",pe.prep?"\u6574\u5907\u4E2D":`\u7B2C ${pe.wave} \u5173 \xB7 ${Math.ceil(pe.stageTimeLeft)}s`):e("hud-timer","\u221E");let a=Ht("combo-badge");if(J.mode==="expo100"&&(J.expo.fever||J.expo.combo>=2)){a.classList.remove("hidden"),a.classList.toggle("fever",J.expo.fever);let _=[];J.expo.fever&&_.push("\u51B2\u523A \xD71.5 \u500D"),J.expo.combo>=2&&_.push(`${J.expo.combo} \u8FDE\u51FB`),a.textContent=_.join(" \xB7 ")}else a.classList.add("hidden");e("hp-text",Math.ceil(lt.hp)),e("sh-text",Math.ceil(lt.shield)),Ht("hp-bar").style.width=lt.hp+"%";let l=Ht("sh-segs").children;for(let _=0;_<4;_++)l[_].style.setProperty("--f",Math.max(0,Math.min(1,(lt.shield-_*25)/25))*100+"%");let c=Ht("wp-slots");if(c.dataset.cur!==String(lt.weapon)){c.dataset.cur=String(lt.weapon);let _=["\u8FC5\u5F71","\u75BE\u98CE","\u91CD\u9524","\u5DE6\u8F6E","\u661F\u7206"];c.innerHTML=Be.map((v,U)=>`<span class="${U===lt.weapon?"cur":""}">${U+1} ${_[U]||v.short}</span>`).join("")}let h=lt.getMag();e("wp-name",t.name);let u=Ht("wp-ammo"),f=lt.ammo[lt.weapon];u.innerHTML=`<b>${f}</b><span>/ ${h}</span>`,u.classList.toggle("low",f<=Math.ceil(h*.25));let p=lt.reloading?lt.tacticalReload?"\u3000\u6218\u672F\u6362\u5F39 -0.6s":"\u3000\u6362\u5F39\u4E2D":"";e("wp-sub",Tn[lt.scope].name+p+(t.id==="g9"&&lt.choke>=1?"\u3000\u5DF2\u84C4\u80FD":""));let g=Ht("rl-bar");g.style.width=lt.reloading?Math.min(100,lt.reloadT/lt.reloadTotal*100)+"%":"0%",g.classList.toggle("tactical",!!(lt.reloading&&lt.tacticalReload));let x=Ht("wp-attach"),m=Tn[lt.scope];x.innerHTML=`<span class="t${lt.attach.mag}">\u5F39\u5323:${Ms[lt.attach.mag].short}</span><span class="t${lt.attach.muzzle}">\u67AA\u53E3:${Ms[lt.attach.muzzle].short}</span><span class="t${lt.attach.stock}">\u67AA\u6258:${Ms[lt.attach.stock].short}</span><span class="t${m.tier||1}">${m.short}</span>`;let d=Ht("pickup-prompt");lt.nearPickup?(d.classList.remove("hidden"),d.textContent=`\u6309 X / R \u62FE\u53D6\uFF08\u6216\u76F4\u63A5\u5F00\u67AA\u51FB\u4E2D\uFF09\uFF1A${lt.nearPickup.label}`):d.classList.add("hidden");let b=Ht("hud-hint");J.hintT>0?(b.style.display="block",b.textContent=J.mode==="wave"&&pe.prep?"\u5148\u5F80\u4E24\u4FA7\u6361/\u5C04\u914D\u4EF6\uFF0C\u518D\u5F00\u67AA\u6253\u5012\u6B63\u524D\u65B9\u300C\u5F00\u59CB\u95EF\u5173\u300D\u9776\u724C\uFF01":"RT \u5C04\u51FB\u3000LT \u5F00\u955C\u3000LB/RB \u5207\u67AA\u3000X \u6218\u672F\u6362\u5F39(-0.6s)\u3000R3 \u8FD1\u6218"):b.style.display="none"}function _g(){Ht("telemetry").style.display=J.state==="play"&&rt.telemetry?"block":"none";let i=innerWidth/innerHeight,t=Math.tan(rt.fov*Math.PI/360),e=J.state==="lobby"?1:lt.fovFactor();rn.fov=2*Math.atan(t/i*e)*180/Math.PI,rn.updateProjectionMatrix()}var Bl=performance.now();function yg(i,t=!1){let e=Math.min(Math.max(i,1e-4),.05);J.t+=e,ut.update(),ut.anyPressed&&ys();let n=Ht("pad-badge"),s=ut.connected?"\u624B\u67C4\u5DF2\u8FDE\u63A5 \xB7 "+(ut.standard?"XInput \u6807\u51C6\u6620\u5C04":"\u975E\u6807\u51C6\u6620\u5C04")+" \xB7 "+ut.id.slice(0,28):"\u672A\u68C0\u6D4B\u5230\u624B\u67C4\uFF0C\u8BF7\u6309\u4EFB\u610F\u952E\u5524\u9192";if(n.textContent!==s&&(n.textContent=s,n.className="badge "+(ut.connected?"on":"off")),J.state==="play")if(ut.pressed[te.START])Ks();else{let o=lt.readIntent();if(ut.pressed[te.BACK]||Wt.pressed.has("KeyT"))$s(J.mode);else{(ut.pressed[te.DOWN]||Wt.pressed.has("KeyG"))&&(J.mode==="wave"?$s("wave"):(pe.setMode(J.mode),Ze("\u9776\u5B50\u5DF2\u5237\u65B0"))),J.time+=e,J.hintT=Math.max(0,J.hintT-e),J.expo.comboT>0&&(J.expo.comboT=Math.max(0,J.expo.comboT-e),J.expo.comboT<=0&&(J.expo.combo=0));let a=lt.hitstopT>0?e*.12:e;lt.update(e,o),ke.update(a,J.t),pe.update(a,lt),Zs.update(a,rn.quaternion);let l=Bi(J.mode).dur;l&&(J.left=Math.max(0,l-J.time),J.left<=0&&kl("\u65F6\u95F4\u5230"))}}else(J.state==="lobby"||J.state==="pause")&&wn.update(e),J.state==="pause"&&ut.pressed[te.START]&&Ol(),J.state==="lobby"&&(ke.update(e,J.t),pe.update(e,lt),Zs.update(e)),J.state==="result"&&(J.resultT+=e,J.resultT>.6&&(ut.pressed[te.A]||ut.pressed[te.BACK]||Wt.pressed.has("Enter")?$s(J.mode):(ut.pressed[te.B]||Wt.pressed.has("Backspace")||Wt.pressed.has("Escape"))&&Kh()),ke.update(e,J.t),pe.update(e,lt),Zs.update(e));if(J.state==="lobby"||J.state==="result"){let o=J.t*.12;rn.position.set(Math.sin(o)*9,3.4+Math.sin(o*1.7)*.6,6+Math.cos(o)*3),rn.lookAt(Math.sin(o*.7)*6,1.3,-26)}else rn.position.copy(lt.camPos),rn.quaternion.copy(lt.camQuat);_g();let r=(J.state==="play"||J.state==="pause")&&lt.alive;if(Fl.setVisible(r),r&&J.state==="play"&&Fl.update(e,{ads:lt.ads,sprint:lt.sprinting,slide:lt.sliding,strafe:lt.strafeNorm,landDip:lt.landDip,speed:lt.moveSpeed,grounded:lt.grounded,reloadP:lt.reloading?lt.reloadT/lt.reloadTotal:-1,reloadTactical:lt.tacticalReload,lookX:ut.rx*60+Wt.mdx,lookY:ut.ry*60+Wt.mdy,choke:lt.choke}),t){Wt.pressed.clear(),Wt.mdx=0,Wt.mdy=0,Wt.wheel=0;return}An.clear(),An.render(ua,rn),r&&(An.clearDepth(),An.render(Js,Nl)),J.state==="play"?(vg(),Oi.draw(e,lt,!0,lt.def),da.update(e,rn),rt.telemetry&&Dl(Ht("tele"),lt.assistOn&&!!lt.assistTarget)):(Oi.draw(e,lt,!1,lt.def),(J.state==="lobby"||J.state==="pause")&&Dl(Ht("tele2"),!1)),Wt.pressed.clear(),Wt.mdx=0,Wt.mdy=0,Wt.wheel=0}function jh(i){let t=(i-Bl)/1e3;Bl=i,yg(t),requestAnimationFrame(jh)}pe.setMode("free");fi("lobby");requestAnimationFrame(i=>{Bl=i,jh(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
